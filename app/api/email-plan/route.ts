import { NextResponse } from "next/server";
import { resend, FROM_EMAIL } from "@/lib/resend";
import { addSubscriber, BASE_URL, EMAIL_RE } from "@/lib/subscribers";
import { allow } from "@/lib/rate-limit";
import { buildPlan, normaliseDrills, parsePlanParams, planToSearch, type Plan } from "@/lib/coaching/plan";
import { getAgeGroup, FOCUS_OPTIONS } from "@/lib/coaching/ages";

const HOUR = 60 * 60 * 1000;

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill in every field, including the hidden one. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, message: "Sent! Check your inbox." });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const ip = (request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const okIp = await allow(`email-plan:ip:${ip}`, 8, HOUR);
  const okEmail = await allow(`email-plan:to:${email}`, 4, HOUR);
  if (!okIp || !okEmail) {
    return NextResponse.json({ error: "That's a lot of plans! Please try again in an hour." }, { status: 429 });
  }

  // Rebuild the plan on the server from the settings, never trust HTML from the browser.
  const { input } = parsePlanParams({
    age: String(body.age ?? ""),
    players: String(body.players ?? ""),
    length: String(body.length ?? ""),
    focus: String(body.focus ?? ""),
  });
  const rawDrills = Array.isArray(body.drills) ? body.drills.filter((d): d is string => typeof d === "string") : undefined;
  const drills = normaliseDrills(input, rawDrills);
  const plan = buildPlan(input, drills);
  const planUrl = `${BASE_URL}/practice-plan?${planToSearch(input, drills)}`;

  let unsubLink: string | null = null;
  if (body.weekly === true) {
    const sub = await addSubscriber(email, { sendWelcome: false });
    if (sub.status === "new" || sub.status === "resubscribed") unsubLink = sub.unsubLink;
  }

  const age = getAgeGroup(input.age);
  const focus = FOCUS_OPTIONS.find((f) => f.id === input.focus)?.label ?? "";
  const subject = `Your ${age.label} practice plan: ${focus}, ${input.length} minutes`;

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject,
      html: planHtml(plan, planUrl, subject, unsubLink),
      text: planText(plan, planUrl, unsubLink),
    });
    if (error) throw new Error(error.message);
  } catch (e) {
    console.error("[email-plan] send failed:", e);
    return NextResponse.json({ error: "We couldn't send the email just now. Please try again." }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    message: body.weekly === true ? "Sent! You'll also get a new plan each week." : "Sent! Check your inbox.",
  });
}

function planText(plan: Plan, url: string, unsubLink: string | null): string {
  const lines: string[] = [];
  for (const b of plan.blocks) {
    lines.push(`\n${b.start}–${b.start + b.minutes} min · ${b.label.toUpperCase()}`);
    if (b.type === "drill") {
      lines.push(b.drill.name, `Set up: ${b.drill.setup}`);
      b.drill.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
      lines.push(`Say: ${b.drill.coachSays.map((c) => `"${c}"`).join(" ")}`);
      lines.push(`Easier: ${b.drill.easier}`, `Harder: ${b.drill.harder}`);
    } else {
      lines.push(b.note);
    }
  }
  lines.push(`\nYou need: ${plan.equipment.join(", ")}`);
  lines.push(`\nFull plan with field diagrams: ${url}`);
  if (unsubLink) lines.push(`\nUnsubscribe from weekly plans: ${unsubLink}`);
  return lines.join("\n");
}

function planHtml(plan: Plan, url: string, title: string, unsubLink: string | null): string {
  const blocks = plan.blocks
    .map((b) => {
      const time = `<p style="margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#56645a;">${b.start}–${b.start + b.minutes} min · ${esc(b.label)}</p>`;
      if (b.type !== "drill") {
        return `<div style="border:1px dashed #c4baa2;border-radius:12px;padding:12px 16px;margin:0 0 12px;">${time}<p style="margin:0;font-size:14px;line-height:1.5;">${esc(b.note)}</p></div>`;
      }
      const d = b.drill;
      return `<div style="background:#fff;border:1px solid #ddd5c2;border-radius:14px;padding:18px;margin:0 0 12px;">
        ${time}
        <h2 style="margin:0 0 4px;font-size:20px;color:#16241b;">${esc(d.name)}</h2>
        <p style="margin:0 0 10px;color:#56645a;font-size:14px;">${esc(d.summary)}</p>
        <p style="margin:0 0 8px;font-size:14px;line-height:1.5;"><strong>Set up:</strong> ${esc(d.setup)}</p>
        <ol style="margin:0 0 10px;padding-left:20px;font-size:14px;line-height:1.55;">${d.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        <p style="margin:0 0 10px;padding:10px 12px;background:#fde4d3;border-radius:10px;font-size:14px;font-weight:700;">${d.coachSays.map((c) => `&ldquo;${esc(c)}&rdquo;`).join("<br/>")}</p>
        <p style="margin:0;font-size:13px;color:#56645a;line-height:1.5;"><strong style="color:#16241b;">Easier:</strong> ${esc(d.easier)}<br/><strong style="color:#16241b;">Harder:</strong> ${esc(d.harder)}</p>
      </div>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html>
  <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f6f3ea;color:#16241b;padding:16px;margin:0;">
    <div style="max-width:600px;margin:0 auto;">
      <div style="background:#123a22;color:#fff;border-radius:16px;padding:24px;margin:0 0 12px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#cfe2c3;font-weight:700;">Floodlight practice plan</p>
        <h1 style="margin:0 0 10px;font-size:24px;line-height:1.2;">${esc(title)}</h1>
        <p style="margin:0 0 14px;font-size:14px;color:#dfe9da;line-height:1.5;">${esc(plan.gameNote)}</p>
        <p style="margin:0;font-size:14px;color:#dfe9da;"><strong style="color:#fff;">Pack:</strong> ${plan.equipment.map(esc).join(", ")}, water bottles.</p>
      </div>
      ${blocks}
      <p style="text-align:center;margin:20px 0;">
        <a href="${esc(url)}" style="display:inline-block;background:#1d5a34;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700;">Open with field diagrams</a>
      </p>
      <p style="color:#8a948c;font-size:12px;text-align:center;margin:0;">You asked for this plan at playfloodlight.com.${unsubLink ? ` <a href="${esc(unsubLink)}" style="color:#8a948c;">Unsubscribe from weekly plans</a>.` : ""}</p>
    </div>
  </body>
</html>`;
}
