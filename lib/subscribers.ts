import { randomBytes } from "crypto";
import { supabaseAdmin } from "@/lib/supabase";
import { resend, FROM_EMAIL, AUDIENCE_ID } from "@/lib/resend";

export const BASE_URL = "https://playfloodlight.com";
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
    console.error("[subscribers] resend contact sync failed:", e);
  }
}

export type SubscribeResult =
  | { status: "new" | "resubscribed"; unsubLink: string }
  | { status: "existing" }
  | { status: "error" };

/** Add someone to the weekly practice plan list. Sends a welcome email to new subscribers. */
export async function addSubscriber(email: string, opts: { sendWelcome?: boolean } = {}): Promise<SubscribeResult> {
  const token = randomBytes(32).toString("hex");

  const { data: inserted, error } = await supabaseAdmin
    .from("subscribers")
    .upsert({ email, unsubscribe_token: token, unsubscribed: false }, { onConflict: "email", ignoreDuplicates: true })
    .select("id, unsubscribe_token")
    .maybeSingle();

  if (error) {
    if (error.code === "23505") return { status: "existing" };
    console.error("[subscribers] supabase error:", error.message);
    return { status: "error" };
  }

  let unsubToken: string | null = inserted?.unsubscribe_token ?? null;
  let status: "new" | "resubscribed" = "new";

  if (inserted === null) {
    const { data: existing } = await supabaseAdmin
      .from("subscribers")
      .select("unsubscribe_token, unsubscribed")
      .eq("email", email)
      .maybeSingle();

    if (!existing?.unsubscribed) {
      await syncResendContact(email);
      return { status: "existing" };
    }
    unsubToken = randomBytes(32).toString("hex");
    status = "resubscribed";
    await supabaseAdmin.from("subscribers").update({ unsubscribed: false, unsubscribe_token: unsubToken }).eq("email", email);
  }

  const unsubLink = `${BASE_URL}/unsubscribe?token=${unsubToken}`;

  if (opts.sendWelcome !== false) {
    try {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: "You're in: a fresh practice plan every week",
        html: welcomeHtml(unsubLink),
        text: `Welcome to Floodlight!\n\nEach week of the season we'll send you a new, ready-to-run practice plan for your team.\n\nNeed one right now? ${BASE_URL}/practice-plan\n\n---\nDon't want these emails? Unsubscribe: ${unsubLink}`,
      });
    } catch (e) {
      console.error("[subscribers] welcome email failed:", e);
    }
  }

  await syncResendContact(email);
  return { status, unsubLink };
}

function welcomeHtml(unsubLink: string): string {
  return `<!DOCTYPE html>
<html>
  <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f6f3ea;color:#16241b;padding:24px;margin:0;">
    <div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px;border:1px solid #ddd5c2;">
      <h1 style="font-size:24px;margin:0 0 12px;color:#16241b;">You're in, coach.</h1>
      <p style="color:#56645a;font-size:15px;line-height:1.6;margin:0 0 24px;">Each week of the season we'll send you a fresh, ready-to-run practice plan. Timed, with what to say, and how to make each drill easier or harder.</p>
      <p style="margin:0 0 24px;">
        <a href="${BASE_URL}/practice-plan" style="display:inline-block;background:#1d5a34;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700;">Build a practice now</a>
      </p>
      <hr style="border:0;border-top:1px solid #ddd5c2;margin:24px 0;" />
      <p style="color:#8a948c;font-size:12px;margin:0;">Floodlight: free practice plans for volunteer youth soccer coaches.</p>
      <p style="color:#8a948c;font-size:11px;margin:8px 0 0;"><a href="${unsubLink}" style="color:#8a948c;text-decoration:underline;">Unsubscribe</a></p>
    </div>
  </body>
</html>`;
}
