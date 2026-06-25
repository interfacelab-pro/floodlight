import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { resend, FROM_EMAIL } from "@/lib/resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  // Insert subscriber (upsert with ignoreDuplicates so already-subscribed = 0 rows, not error)
  const { data: insertData, error } = await supabaseAdmin
    .from("subscribers")
    .upsert({ email }, { onConflict: "email", ignoreDuplicates: true })
    .select("id")
    .maybeSingle();

  if (error) {
    // 23505 = unique_violation — already subscribed, treat as success
    if (error.code === "23505") {
      return NextResponse.json({ ok: true, message: "You're already subscribed!" });
    }
    console.error("[subscribe] supabase error:", error.message);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  // insertData === null means duplicate was ignored (already subscribed)
  if (insertData === null) {
    return NextResponse.json({ ok: true, message: "You're already subscribed!" });
  }

  // Send a welcome email (non-blocking — don't fail the signup if email fails)
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Welcome to Floodlight — World Cup 2026",
      html: welcomeHtml(),
      text: "Welcome to Floodlight!\n\nThanks for subscribing. You'll get World Cup 2026 daily recaps and match alerts in your inbox.\n\nVisit https://playfloodlight.com for live scores, standings, and stadium guides.\n\nSee you on matchday.",
    });
  } catch (e) {
    console.error("[subscribe] welcome email failed:", e);
    // still return success — the user is subscribed
  }

  return NextResponse.json({ ok: true, message: "Subscribed! Check your inbox for a welcome email." });
}

function welcomeHtml(): string {
  return `<!DOCTYPE html>
<html>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#09090b; color:#f5f5f4; padding:24px; margin:0;">
    <div style="max-width:480px; margin:0 auto;">
      <h1 style="font-size:22px; margin:0 0 16px;">Welcome to Floodlight</h1>
      <p style="color:#a8a29e; font-size:15px; line-height:1.6;">Thanks for subscribing. You'll get World Cup 2026 daily recaps and match alerts in your inbox.</p>
      <p style="margin:24px 0;">
        <a href="https://playfloodlight.com" style="display:inline-block; background:#b91c1c; color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:600;">View Live Scores</a>
      </p>
      <hr style="border:0; border-top:1px solid #27272a; margin:24px 0;" />
      <p style="color:#78716c; font-size:12px;">Floodlight — FIFA World Cup 2026 live scores, fixtures &amp; standings</p>
    </div>
  </body>
</html>`;
}