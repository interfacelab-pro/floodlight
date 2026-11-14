import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { resend, FROM_EMAIL } from "@/lib/resend";
import { kvGet, kvSet } from "@/lib/kv";
import { BASE_URL } from "@/lib/subscribers";
import { buildWeeklyEmail, isInSeason, weeklyEmailHtml, weeklyEmailText } from "@/lib/coaching/weekly";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * Sends the weekly practice plan email. Vercel runs this every Monday (see vercel.json).
 *
 * Safety:
 * - Needs the CRON_SECRET setting. Vercel sends it automatically; without it nothing happens.
 * - Only goes to people who joined the coaching list (on or after COACHING_LIST_START), not the
 *   old World Cup newsletter list, and never to anyone who unsubscribed.
 * - Only sends during the spring and fall seasons, and only once per week.
 *
 * Extra modes for the owner (add ?key=<CRON_SECRET>):
 * - ?mode=preview  shows this week's email in the browser, sends nothing
 * - ?mode=dry      says who would get it and how many, sends nothing
 */

/** People who joined before this date signed up for the old World Cup newsletter. */
const COACHING_LIST_START = "2026-11-12";
const BATCH_SIZE = 100;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("mode") ?? "send";
  const secret = process.env.CRON_SECRET;
  const bearerOk = Boolean(secret) && request.headers.get("authorization") === `Bearer ${secret}`;
  // The ?key= option is only for previewing and dry runs, never for sending.
  const keyOk = Boolean(secret) && url.searchParams.get("key") === secret && mode !== "send";
  if (!bearerOk && !keyOk) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const email = buildWeeklyEmail(now);

  if (mode === "preview") {
    return new NextResponse(weeklyEmailHtml(email, `${BASE_URL}/unsubscribe`), {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }

  const force = url.searchParams.get("force") === "1";
  if (!isInSeason(now) && !force) {
    return NextResponse.json({ ok: true, skipped: "Off-season: weekly emails run 1 Mar–15 Jun and 15 Aug–30 Nov." });
  }

  const sentKey = `weekly-plan-sent:${email.week}`;
  if (mode === "send" && !force && (await kvGet<boolean>(sentKey))) {
    return NextResponse.json({ ok: true, skipped: `Already sent for week ${email.week}.` });
  }

  const { data: subscribers, error } = await supabaseAdmin
    .from("subscribers")
    .select("email, unsubscribe_token")
    .eq("unsubscribed", false)
    .gte("created_at", COACHING_LIST_START)
    .not("unsubscribe_token", "is", null)
    .order("id", { ascending: true });

  if (error) {
    console.error("[weekly-plan] supabase error:", error.message);
    return NextResponse.json({ error: "Could not load subscribers" }, { status: 500 });
  }

  const list = (subscribers ?? []) as { email: string; unsubscribe_token: string }[];

  if (mode === "dry") {
    return NextResponse.json({ ok: true, dryRun: true, week: email.week, subject: email.subject, recipients: list.length });
  }
  if (mode !== "send") {
    return NextResponse.json({ error: "Unknown mode" }, { status: 400 });
  }
  if (list.length === 0) {
    return NextResponse.json({ ok: true, sent: 0, message: "No coaching subscribers yet." });
  }

  let sent = 0;
  const errors: string[] = [];
  for (let i = 0; i < list.length; i += BATCH_SIZE) {
    const batch = list.slice(i, i + BATCH_SIZE);
    try {
      const res = await resend.batch.send(
        batch.map((s) => {
          const unsubLink = `${BASE_URL}/unsubscribe?token=${s.unsubscribe_token}`;
          return {
            from: FROM_EMAIL,
            to: s.email,
            subject: email.subject,
            html: weeklyEmailHtml(email, unsubLink),
            text: weeklyEmailText(email, unsubLink),
            headers: { "List-Unsubscribe": `<${unsubLink}>` },
          };
        }),
      );
      if (res.error) errors.push(`Batch ${i / BATCH_SIZE + 1}: ${res.error.message}`);
      else sent += batch.length;
    } catch (e) {
      errors.push(`Batch ${i / BATCH_SIZE + 1}: ${e instanceof Error ? e.message : "unknown error"}`);
    }
    if (i + BATCH_SIZE < list.length) await new Promise((r) => setTimeout(r, 600));
  }

  if (sent > 0) await kvSet(sentKey, true, 10 * 24 * 3600 * 1000);
  console.log(`[weekly-plan] week ${email.week}: sent ${sent}/${list.length}`, errors);

  return NextResponse.json(
    { ok: errors.length === 0, week: email.week, subject: email.subject, sent, total: list.length, errors: errors.length ? errors : undefined },
    { status: sent === 0 && errors.length ? 500 : 200 },
  );
}
