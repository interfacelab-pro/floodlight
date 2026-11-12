import { AGE_GROUPS, FOCUS_OPTIONS } from "./ages";
import { DRILLS } from "./drills";
import { normaliseDrills, pickDrills, planToSearch, SLOTS, TIMINGS, type PlanInput } from "./plan";
import type { Faq } from "./faq";
import type { Drill, Focus, Phase } from "./types";

// Helpers for the public drill pages (/drills and /drills/[slug]).

export const PHASE_LABEL: Record<Phase, { one: string; many: string; blurb: string }> = {
  warmup: { one: "warm-up", many: "Warm-ups", blurb: "Get every kid moving with a ball in the first ten minutes." },
  activity: { one: "skill activity", many: "Skill activities", blurb: "Short, busy games that practise one skill without anyone waiting in line." },
  game: { one: "small-sided game", many: "Games", blurb: "Real soccer with a twist, to finish practice the way kids love." },
};

export const PHASES: Phase[] = ["warmup", "activity", "game"];

export function focusLabel(f: Focus): string {
  return FOCUS_OPTIONS.find((o) => o.id === f)?.label.toLowerCase() ?? f;
}

/** e.g. ["dribbling", "fun"] → "dribbling" ; ["passing","shooting"] → "passing and shooting" */
export function skillsText(d: Drill): string {
  const skills = d.focus.filter((f) => f !== "fun").map(focusLabel);
  if (skills.length === 0) return "having fun with the ball";
  return skills.length === 1 ? skills[0] : `${skills.slice(0, -1).join(", ")} and ${skills.at(-1)}`;
}

/** e.g. "U6–U10" (the age groups are always a continuous range) */
export function ageRange(d: Drill): string {
  const first = d.ages[0].toUpperCase();
  const last = d.ages.at(-1)!.toUpperCase();
  return first === last ? first : `${first}–${last}`;
}

/** e.g. "ages 4–9" */
export function yearsText(d: Drill): string {
  const nums = AGE_GROUPS.filter((a) => d.ages.includes(a.id)).flatMap((g) => g.years.match(/\d+/g)!.map(Number));
  return `ages ${Math.min(...nums)}–${Math.max(...nums)}`;
}

/** e.g. "U6 and U8 (ages 4–7)" */
export function agesText(d: Drill): string {
  const groups = AGE_GROUPS.filter((a) => d.ages.includes(a.id));
  const labels = groups.map((g) => g.label);
  const list = labels.length === 1 ? labels[0] : `${labels.slice(0, -1).join(", ")} and ${labels.at(-1)}`;
  const nums = groups.flatMap((g) => g.years.match(/\d+/g)!.map(Number));
  return `${list} (ages ${Math.min(...nums)}–${Math.max(...nums)})`;
}

/** Shortest and longest time this kind of block gets in a plan, e.g. [10, 15]. */
export function phaseMinutes(phase: Phase): [number, number] {
  const idx = phase === "warmup" ? 0 : phase === "activity" ? 1 : 5;
  const all = Object.values(TIMINGS).map((t) => t[idx]);
  return [Math.min(...all), Math.max(...all)];
}

/** A link to a full practice plan that includes this drill. */
export function planLinkFor(d: Drill): string {
  const input: PlanInput = {
    age: d.ages.includes("u8") ? "u8" : d.ages[0],
    players: Math.max(10, d.minPlayers),
    length: 60,
    focus: d.focus.find((f) => f !== "fun") ?? "fun",
  };
  const slugs = pickDrills(input, d.slug.length * 7919);
  const slot = SLOTS.findIndex((s) => s.phase === d.phase);
  const others = slugs.filter((s, i) => i !== slot);
  if (others.includes(d.slug)) {
    // Already in the plan in another slot: just use it.
    return `/practice-plan?${planToSearch(input, slugs)}`;
  }
  slugs[slot] = d.slug;
  return `/practice-plan?${planToSearch(input, normaliseDrills(input, slugs))}`;
}

/** Drills a coach might also like: same type or skill, shared age group. */
export function relatedDrills(d: Drill, count = 3): Drill[] {
  return DRILLS.filter((o) => o.slug !== d.slug && o.ages.some((a) => d.ages.includes(a)))
    .map((o) => ({
      o,
      score:
        (o.phase === d.phase ? 2 : 0) +
        o.focus.filter((f) => f !== "fun" && d.focus.includes(f)).length * 3 +
        o.ages.filter((a) => d.ages.includes(a)).length,
    }))
    .sort((a, b) => b.score - a.score || a.o.slug.localeCompare(b.o.slug))
    .slice(0, count)
    .map((x) => x.o);
}

/** The opening paragraph: a direct answer to "what is [drill]?". */
export function drillIntro(d: Drill): string {
  return `${d.name} is a ${PHASE_LABEL[d.phase].one} for ${agesText(d)} that works on ${skillsText(d)}. ${d.summary}`;
}

export function drillFaq(d: Drill): Faq[] {
  const [lo, hi] = phaseMinutes(d.phase);
  return [
    {
      q: `How do you play ${d.name}?`,
      a: `${d.setup} ${d.steps.join(" ")}`,
    },
    {
      q: `What age is ${d.name} for?`,
      a: `${d.name} works best for ${agesText(d)}. If it's too hard for your group, make it easier: ${lowerFirst(d.easier)}`,
    },
    {
      q: `How many players do you need for ${d.name}?`,
      a: `At least ${d.minPlayers} ${d.minPlayers === 1 ? "player" : "players"}. It's set up for a space of about ${d.space}, so with more than about 12 kids, ${d.phase === "game" ? "split into two games side by side so nobody sits out" : "make the space bigger or run two groups side by side"}.`,
    },
    {
      q: `What equipment do you need for ${d.name}?`,
      a: `${capitalise(d.equipment.join(", "))}. Set it up in a space of about ${d.space}.`,
    },
    {
      q: `How long should you run ${d.name}?`,
      a: `About ${lo} to ${hi} minutes, depending on how long your practice is. Stop while kids are still having fun, not when they start to drift.`,
    },
  ];
}

function lowerFirst(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}
function capitalise(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
