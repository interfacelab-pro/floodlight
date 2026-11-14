import { AGE_GROUPS } from "./ages";
import { DRILLS } from "./drills";
import { GUIDES } from "./guides";
import { pickDrills, planToSearch, type PlanInput } from "./plan";
import { COACH_TIPS, SEASON } from "./season";
import type { Drill } from "./types";

const BASE_URL = "https://playfloodlight.com";

/**
 * The weekly plan email. One theme a week, following the 8-week season plan,
 * with a ready-made plan for every age group (we don't know each subscriber's age).
 */

/** Only send during the main US youth soccer seasons (spring and fall). Months are 1-12. */
export const SEND_WINDOWS: { from: [number, number]; to: [number, number] }[] = [
  { from: [3, 1], to: [6, 15] }, // spring: 1 March – 15 June
  { from: [8, 15], to: [11, 30] }, // fall: 15 August – 30 November
];

export function isInSeason(date: Date): boolean {
  const md = (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
  return SEND_WINDOWS.some((w) => md >= w.from[0] * 100 + w.from[1] && md <= w.to[0] * 100 + w.to[1]);
}

/** Weeks since the current season started (0 = first week), or null outside the seasons. */
export function seasonWeek(date: Date): number | null {
  const y = date.getUTCFullYear();
  for (const w of SEND_WINDOWS) {
    const start = Date.UTC(y, w.from[0] - 1, w.from[1]);
    const end = Date.UTC(y, w.to[0] - 1, w.to[1], 23, 59);
    if (date.getTime() >= start && date.getTime() <= end) return Math.floor((date.getTime() - start) / (7 * 24 * 3600 * 1000));
  }
  return null;
}

/** A stable number for the week (Monday-based), so every send in the same week gets the same email. */
export function weekNumber(date: Date): number {
  const monday = Date.UTC(2024, 0, 1); // a Monday
  return Math.floor((date.getTime() - monday) / (7 * 24 * 3600 * 1000));
}

export interface WeeklyEmail {
  week: number;
  subject: string;
  preheader: string;
  theme: (typeof SEASON)[number];
  plans: { label: string; years: string; minutes: number; drills: Drill[]; link: string }[];
  drillOfWeek: Drill;
  tip: string;
}

export function buildWeeklyEmail(date: Date): WeeklyEmail {
  const week = weekNumber(date);
  // Follow the 8-week plan from the start of the season, then start again.
  const sw = seasonWeek(date) ?? week;
  const theme = SEASON[((sw % SEASON.length) + SEASON.length) % SEASON.length];

  const plans = AGE_GROUPS.map((a, i) => {
    const minutes = GUIDES.find((g) => g.age === a.id)?.practiceLength ?? 60;
    const input: PlanInput = { age: a.id, players: 10, length: minutes, focus: theme.focus };
    const slugs = pickDrills(input, week * 13 + i);
    return {
      label: a.label,
      years: a.years,
      minutes,
      drills: slugs.map((s) => DRILLS.find((d) => d.slug === s)!).filter(Boolean),
      link: `${BASE_URL}/practice-plan?${planToSearch(input, slugs)}`,
    };
  });

  const matching = DRILLS.filter((d) => (theme.focus === "fun" ? d.fun === 3 : d.focus.includes(theme.focus)) && d.phase !== "warmup");
  const drillOfWeek = matching[((week % matching.length) + matching.length) % matching.length];
  const tip = COACH_TIPS[((week % COACH_TIPS.length) + COACH_TIPS.length) % COACH_TIPS.length];

  return {
    week,
    subject: `This week's practice: ${theme.theme}`,
    preheader: `${theme.idea} Ready-to-run plans for U6, U8, U10 and U12, plus the drill of the week.`,
    theme,
    plans,
    drillOfWeek,
    tip,
  };
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function weeklyEmailHtml(e: WeeklyEmail, unsubLink: string): string {
  const d = e.drillOfWeek;
  const planRows = e.plans
    .map(
      (p) => `
      <tr><td style="padding:14px 0;border-top:1px solid #ddd5c2;">
        <p style="margin:0;font-size:18px;font-weight:800;color:#1d5a34;">${esc(p.label)} <span style="font-size:13px;font-weight:600;color:#56645a;">${esc(p.years)} · ${p.minutes} min</span></p>
        <p style="margin:4px 0 10px;font-size:14px;color:#56645a;line-height:1.5;">${p.drills.map((x) => esc(x.name)).join(" → ")}</p>
        <a href="${esc(p.link)}" style="display:inline-block;background:#1d5a34;color:#ffffff;padding:9px 16px;border-radius:999px;text-decoration:none;font-weight:700;font-size:14px;">Open the ${esc(p.label)} plan</a>
      </td></tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
  <head><meta name="viewport" content="width=device-width, initial-scale=1" /><meta charset="utf-8" /></head>
  <body style="margin:0;padding:0;background:#f6f3ea;">
    <span style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(e.preheader)}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f3ea;padding:24px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#16241b;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
          <tr><td style="padding:0 4px 16px;font-size:18px;font-weight:800;color:#16241b;">
            <span style="color:#f26a21;">▲</span> Floodlight
          </td></tr>

          <tr><td style="background:#123a22;border-radius:20px;padding:28px;color:#ffffff;">
            <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#cfe2c3;font-weight:700;">This week's practice</p>
            <h1 style="margin:8px 0 8px;font-size:28px;line-height:1.15;color:#ffffff;">${esc(e.theme.theme)}</h1>
            <p style="margin:0;font-size:16px;line-height:1.5;color:#e1ecd9;">${esc(e.theme.idea)} Pick your age group below for a timed plan you can run as it is.</p>
          </td></tr>

          <tr><td style="background:#ffffff;border:1px solid #ddd5c2;border-radius:20px;padding:8px 24px 18px;margin-top:12px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr><td style="padding:16px 0 4px;font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#b9460c;">Your plan, by age</td></tr>
              ${planRows}
            </table>
          </td></tr>

          <tr><td style="height:12px;"></td></tr>

          <tr><td style="background:#ffffff;border:1px solid #ddd5c2;border-radius:20px;padding:24px;">
            <p style="margin:0;font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#b9460c;">Drill of the week</p>
            <h2 style="margin:6px 0 6px;font-size:22px;color:#16241b;">${esc(d.name)}</h2>
            <p style="margin:0 0 6px;font-size:15px;line-height:1.5;color:#56645a;">${esc(d.summary)}</p>
            <p style="margin:0 0 14px;font-size:13px;color:#56645a;">Ages ${d.ages.map((a) => a.toUpperCase()).join(", ")} · ${d.minPlayers}+ players · ${esc(d.space)}</p>
            <p style="margin:0 0 14px;font-size:15px;line-height:1.5;background:#fde4d3;border-radius:12px;padding:10px 14px;font-weight:700;">“${esc(d.coachSays[0])}”</p>
            <a href="${BASE_URL}/drills/${d.slug}" style="font-weight:700;color:#1d5a34;">How to run ${esc(d.name)} →</a>
          </td></tr>

          <tr><td style="height:12px;"></td></tr>

          <tr><td style="background:#efeadc;border-radius:20px;padding:20px 24px;">
            <p style="margin:0;font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#56645a;">Coach's tip</p>
            <p style="margin:6px 0 0;font-size:16px;line-height:1.5;color:#16241b;">${esc(e.tip)}</p>
          </td></tr>

          <tr><td style="padding:20px 4px;font-size:14px;line-height:1.6;color:#56645a;">
            Game this weekend? <a href="${BASE_URL}/playing-time" style="color:#1d5a34;font-weight:700;">Plan fair playing time</a> before kick-off.
          </td></tr>

          <tr><td style="padding:12px 4px 0;border-top:1px solid #ddd5c2;font-size:12px;line-height:1.6;color:#8a948c;">
            You're getting this because you asked for a weekly practice plan from Floodlight. We send it during the spring and fall seasons.<br />
            <a href="${esc(unsubLink)}" style="color:#8a948c;">Unsubscribe</a> · <a href="${BASE_URL}/policy" style="color:#8a948c;">Privacy</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

export function weeklyEmailText(e: WeeklyEmail, unsubLink: string): string {
  const d = e.drillOfWeek;
  return [
    `THIS WEEK'S PRACTICE: ${e.theme.theme.toUpperCase()}`,
    e.theme.idea,
    "",
    "YOUR PLAN, BY AGE",
    ...e.plans.flatMap((p) => [`${p.label} (${p.years}, ${p.minutes} min): ${p.drills.map((x) => x.name).join(" > ")}`, p.link, ""]),
    "DRILL OF THE WEEK",
    `${d.name}: ${d.summary}`,
    `${BASE_URL}/drills/${d.slug}`,
    "",
    "COACH'S TIP",
    e.tip,
    "",
    `Game this weekend? Plan fair playing time: ${BASE_URL}/playing-time`,
    "",
    "---",
    `Unsubscribe: ${unsubLink}`,
  ].join("\n");
}
