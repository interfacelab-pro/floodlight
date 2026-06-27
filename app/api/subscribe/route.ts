import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { supabaseAdmin } from "@/lib/supabase";
import { resend, FROM_EMAIL, AUDIENCE_ID } from "@/lib/resend";

async function syncResendContact(email: string): Promise<void> {
  if (!AUDIENCE_ID) return;
  try {
    const res = await resend.contacts.update({
      email,
      audienceId: AUDIENCE_ID,
      unsubscribed: false,
    } as { email: string; audienceId: string; unsubscribed: boolean });
    if (res.error?.name === "not_found") {
      await resend.contacts.create({ email, audienceId: AUDIENCE_ID } as { email: string; audienceId: string });
    }
  } catch (e) {
    console.error("[subscribe] resend contact sync failed:", e);
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BASE_URL = "https://playfloodlight.com";

export async function POST(request: Request) {
  let body: { email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const token = randomBytes(32).toString("hex");

  // Insert subscriber with a unique unsubscribe token
  const { data: insertData, error } = await supabaseAdmin
    .from("subscribers")
    .upsert(
      { email, unsubscribe_token: token, unsubscribed: false },
      { onConflict: "email", ignoreDuplicates: true }
    )
    .select("id, unsubscribe_token")
    .maybeSingle();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ ok: true, message: "You're already subscribed!" });
    }
    console.error("[subscribe] supabase error:", error.message);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  // Duplicate ignored — check if they're unsubscribed and re-subscribe them
  let unsubToken: string | null = insertData?.unsubscribe_token ?? null;
  if (insertData === null) {
    const { data: existing } = await supabaseAdmin
      .from("subscribers")
      .select("unsubscribe_token, unsubscribed")
      .eq("email", email)
      .maybeSingle();

    if (existing?.unsubscribed) {
      // Re-subscribe them with a fresh token
      unsubToken = randomBytes(32).toString("hex");
      await supabaseAdmin
        .from("subscribers")
        .update({ unsubscribed: false, unsubscribe_token: unsubToken })
        .eq("email", email);
    } else {
      unsubToken = existing?.unsubscribe_token ?? null;
      // Re-sync Resend contact (in case it was deleted from Resend separately)
      await syncResendContact(email);
      return NextResponse.json({ ok: true, message: "You're already subscribed!" });
    }
  }

  const unsubLink = `${BASE_URL}/unsubscribe?token=${unsubToken}`;

  // Send a welcome email with unsubscribe link
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Welcome to Floodlight — World Cup 2026",
      html: welcomeHtml(unsubLink),
      text: `Welcome to Floodlight!\n\nThanks for subscribing. You'll get World Cup 2026 daily recaps in your inbox.\n\nVisit https://playfloodlight.com for live scores, standings, and stadium guides.\n\n---\nDon't want these emails? Unsubscribe: ${unsubLink}`,
    });
  } catch (e) {
    console.error("[subscribe] welcome email failed:", e);
  }

  // Sync to Resend contacts
  await syncResendContact(email);

  return NextResponse.json({ ok: true, message: "Subscribed! Check your inbox for a welcome email." });
}

function welcomeHtml(unsubLink: string): string {
  return `<!DOCTYPE html>
<html>
  <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f5f5f4;color:#292524;padding:24px;margin:0;">
    <div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:12px;padding:32px;">
      <h1 style="font-size:22px;margin:0 0 16px;color:#1c1917;">Welcome to Floodlight</h1>
      <p style="color:#57534e;font-size:15px;line-height:1.6;margin:0 0 24px;">Thanks for subscribing. You'll get World Cup 2026 daily recaps in your inbox.</p>
      <p style="margin:0 0 24px;">
        <a href="https://playfloodlight.com" style="display:inline-block;background:#b91c1c;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">View Live Scores</a>
      </p>
      <hr style="border:0;border-top:1px solid #e7e5e4;margin:24px 0;" />
      <p style="color:#a8a29e;font-size:12px;margin:0;">Floodlight — FIFA World Cup 2026 live scores, fixtures &amp; standings</p>
      <p style="color:#a8a29e;font-size:11px;margin:8px 0 0;"><a href="${unsubLink}" style="color:#a8a29e;text-decoration:underline;">Unsubscribe</a></p>
    </div>
  </body>
</html>`;
}