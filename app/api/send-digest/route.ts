import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { resend, FROM_EMAIL } from "@/lib/resend";

export const dynamic = "force-dynamic";

const BATCH_SIZE = 100;

export async function POST(request: Request) {
  // Protect the endpoint with an admin token
  const adminToken = process.env.ADMIN_TOKEN;
  const provided =
    request.headers.get("x-admin-token") ??
    new URL(request.url).searchParams.get("token");

  if (!adminToken || provided !== adminToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { slug?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const slug = body.slug;
  if (!slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  // Fetch the digest
  const { data: digest, error: digestError } = await supabaseAdmin
    .from("daily_digests")
    .select("title, slug, date, content, excerpt")
    .eq("slug", slug)
    .maybeSingle();

  if (digestError || !digest) {
    return NextResponse.json(
      { error: "Digest not found" },
      { status: 404 }
    );
  }

  // Fetch all active subscribers (skip unsubscribed)
  const { data: subscribers, error: subError } = await supabaseAdmin
    .from("subscribers")
    .select("email, unsubscribe_token")
    .eq("unsubscribed", false)
    .order("id", { ascending: true });

  if (subError) {
    return NextResponse.json(
      { error: "Failed to load subscribers" },
      { status: 500 }
    );
  }

  if (!subscribers || subscribers.length === 0) {
    return NextResponse.json({
      ok: true,
      message: "No active subscribers — nothing to send.",
      sent: 0,
    });
  }

  const subject = digest.title;

  let sent = 0;
  let errors: string[] = [];

  // Batch in chunks of BATCH_SIZE — each email gets its own unsubscribe link
  for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
    const batch = subscribers.slice(i, i + BATCH_SIZE);

    try {
      const res = await resend.batch.send(
        batch.map((s: { email: string; unsubscribe_token: string | null }) => {
          const unsubLink = s.unsubscribe_token
            ? `https://playfloodlight.com/unsubscribe?token=${s.unsubscribe_token}`
            : "";
          return {
            from: FROM_EMAIL,
            to: s.email,
            subject,
            html: digestToHtml(digest, unsubLink),
          };
        })
      );

      // resend returns either { data: [...] } or { error }
      if (res.error) {
        errors.push(`Batch ${i}: ${res.error.message}`);
      } else {
        sent += batch.length;
      }
    } catch (e) {
      errors.push(`Batch ${i}: ${e instanceof Error ? e.message : "unknown"}`);
    }

    // Brief pause between batches to respect rate limits
    if (i + BATCH_SIZE < subscribers.length) {
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  if (errors.length > 0 && sent === 0) {
    return NextResponse.json(
      { error: "All sends failed", details: errors },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    sent,
    total: subscribers.length,
    errors: errors.length > 0 ? errors : undefined,
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function markdownToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let inList = false;

  for (const raw of lines) {
    const line = raw;

    if (/^##\s+/.test(line)) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h2 style="font-size:18px;font-weight:700;margin:24px 0 8px;color:#1c1917;">${escapeHtml(line.replace(/^##\s+/, ""))}</h2>`);
      continue;
    }
    if (/^#\s+/.test(line)) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h1 style="font-size:22px;font-weight:700;margin:24px 0 12px;color:#1c1917;">${escapeHtml(line.replace(/^#\s+/, ""))}</h1>`);
      continue;
    }
    if (/^\*\*(.+?)\*\*\s*-\s*(.+)/.test(line)) {
      if (inList) { out.push("</ul>"); inList = false; }
      const m = line.match(/^\*\*(.+?)\*\*\s*-\s*(.+)/)!;
      out.push(`<p style="margin:12px 0 4px;color:#57534e;font-size:15px;line-height:1.6;"><strong style="color:#292524;">${escapeHtml(m[1])}</strong> — ${inlineMd(m[2])}</p>`);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      if (!inList) { out.push('<ul style="margin:8px 0;padding-left:20px;color:#57534e;font-size:15px;line-height:1.6;">'); inList = true; }
      out.push(`<li style="margin:3px 0;">${inlineMd(line.replace(/^[-*]\s+/, ""))}</li>`);
      continue;
    }
    if (line.trim() === "") {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push("<p style=\"margin:8px 0;\">&nbsp;</p>");
      continue;
    }
    if (inList) { out.push("</ul>"); inList = false; }
    out.push(`<p style="margin:8px 0;color:#57534e;font-size:15px;line-height:1.6;">${inlineMd(line)}</p>`);
  }
  if (inList) out.push("</ul>");
  return out.join("\n");
}

function inlineMd(s: string): string {
  let out = escapeHtml(s);
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong style=\"color:#292524;\">$1</strong>");
  return out;
}

function digestToHtml(digest: { title: string; slug: string; date: string; content: string; excerpt?: string }, unsubLink: string): string {
  const body = markdownToHtml(digest.content);
  const url = `https://playfloodlight.com/articles/${digest.slug}`;
  const excerptsafe = digest.excerpt ? escapeHtml(digest.excerpt) : "";
  const unsubFooter = unsubLink
    ? `<p style="color:#a8a29e;font-size:11px;margin:8px 0 0;"><a href="${unsubLink}" style="color:#a8a29e;text-decoration:underline;">Unsubscribe</a></p>`
    : "";

  return `<!DOCTYPE html>
<html>
  <head><meta charset="utf-8" /></head>
  <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f5f5f4;color:#292524;padding:24px;margin:0;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;padding:32px;">
      <p style="font-size:11px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:#a8a29e;margin:0 0 8px;">Floodlight Daily Digest</p>
      <h1 style="font-size:26px;font-weight:700;margin:0 0 8px;color:#1c1917;letter-spacing:-0.01em;">${escapeHtml(digest.title)}</h1>
      <p style="font-size:13px;color:#a8a29e;margin:0 0 20px;">${escapeHtml(digest.date)}</p>

      ${excerptsafe ? `<p style="font-size:16px;line-height:1.6;color:#57534e;margin:0 0 20px;">${excerptsafe}</p>` : ""}

      ${body}

      <hr style="border:0;border-top:1px solid #e7e5e4;margin:32px 0 16px;" />
      <p style="margin:0 0 8px;">
        <a href="${url}" style="display:inline-block;background:#b91c1c;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;">Read on Floodlight</a>
      </p>
      <p style="color:#a8a29e;font-size:12px;margin:16px 0 0;">You're receiving this because you subscribed at playfloodlight.com.</p>
      ${unsubFooter}
    </div>
  </body>
</html>`;
}