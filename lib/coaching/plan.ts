import { DRILLS, getDrill } from "./drills";
import { getAgeGroup, HUDDLE_QUESTIONS, isAge, isFocus } from "./ages";
import type { Age, Drill, Focus, Phase, SessionLength } from "./types";

export interface PlanInput {
  age: Age;
  players: number;
  length: SessionLength;
  focus: Focus;
}

/** The four drill slots in every plan, in order. */
export const SLOTS: { phase: Phase; label: string }[] = [
  { phase: "warmup", label: "Warm-up" },
  { phase: "activity", label: "Activity 1" },
  { phase: "activity", label: "Activity 2" },
  { phase: "game", label: "Game time" },
];

export type PlanBlock =
  | { type: "drill"; slot: number; label: string; minutes: number; start: number; drill: Drill }
  | { type: "break"; label: string; minutes: number; start: number; note: string };

export interface Plan {
  input: PlanInput;
  drillSlugs: string[];
  blocks: PlanBlock[];
  equipment: string[];
  gameNote: string;
}

// Minutes per block: warm-up, activity, water, activity, water, game, huddle
export const TIMINGS: Record<SessionLength, number[]> = {
  45: [8, 10, 2, 10, 0, 12, 3],
  60: [10, 12, 2, 12, 2, 18, 4],
  75: [10, 15, 2, 15, 2, 26, 5],
};

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 24;

function score(drill: Drill, focus: Focus): number {
  if (focus === "fun") return drill.fun * 4;
  return (drill.focus.includes(focus) ? 10 : 0) + drill.fun;
}

/** All drills that fit a slot, best match first. Order is stable so "swap" cycles predictably. */
export function rankCandidates(phase: Phase, input: PlanInput): Drill[] {
  const byAge = DRILLS.filter((d) => d.phase === phase && d.ages.includes(input.age));
  const fits = byAge.filter((d) => d.minPlayers <= input.players);
  const pool = fits.length > 0 ? fits : byAge;
  return [...pool].sort((a, b) => score(b, input.focus) - score(a, input.focus) || a.slug.localeCompare(b.slug));
}

function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick a fresh set of four drills. The seed adds variety so "new plan" gives a different mix. */
export function pickDrills(input: PlanInput, seed: number): string[] {
  const rand = mulberry32(seed);
  const used = new Set<string>();
  return SLOTS.map(({ phase }) => {
    const ranked = rankCandidates(phase, input).filter((d) => !used.has(d.slug));
    const best = ranked.length ? score(ranked[0], input.focus) : 0;
    // Choose randomly among drills close to the best score.
    const shortlist = ranked.filter((d) => score(d, input.focus) >= best - 3);
    const choice = shortlist[Math.floor(rand() * shortlist.length)] ?? ranked[0];
    if (choice) used.add(choice.slug);
    return choice?.slug ?? "";
  });
}

/** Replace the drill in one slot with the next-best drill not already in the plan. */
export function swapDrill(input: PlanInput, slugs: string[], slot: number): string[] {
  const ranked = rankCandidates(SLOTS[slot].phase, input);
  const others = new Set(slugs.filter((_, i) => i !== slot));
  const options = ranked.filter((d) => !others.has(d.slug));
  if (options.length <= 1) return slugs;
  const idx = options.findIndex((d) => d.slug === slugs[slot]);
  const next = options[(idx + 1) % options.length];
  const copy = [...slugs];
  copy[slot] = next.slug;
  return copy;
}

/** Make sure each slug is real, fits its slot and the age group. Fill anything invalid. */
export function normaliseDrills(input: PlanInput, slugs: string[] | undefined, seed = 1): string[] {
  const fresh = pickDrills(input, seed);
  if (!slugs || slugs.length !== SLOTS.length) return fresh;
  const result: string[] = [];
  SLOTS.forEach(({ phase }, i) => {
    const d = getDrill(slugs[i]);
    const ok = d && d.phase === phase && d.ages.includes(input.age) && !result.includes(d.slug);
    if (ok) {
      result.push(d.slug);
    } else {
      const alt = rankCandidates(phase, input).find((c) => !result.includes(c.slug) && !slugs.includes(c.slug));
      result.push(alt?.slug ?? fresh[i]);
    }
  });
  return result;
}

function gameNote(input: PlanInput): string {
  const age = getAgeGroup(input.age);
  const perSide = Number(age.gameFormat.match(/(\d+)v/g)?.pop()?.replace("v", "") ?? 4);
  const keeper = age.goalkeepers ? "with goalkeepers" : "no goalkeepers";
  if (input.players < 4) return `With ${input.players} players, play 1v1 or 2v1 with you joining in. Keep it short and silly.`;
  if (input.players > perSide * 2 + 2) {
    return `${input.players} players is enough for two small games side by side. Play ${age.gameFormat.split(" ")[0]} ${keeper} on each field so nobody sits out.`;
  }
  const a = Math.ceil(input.players / 2);
  const b = Math.floor(input.players / 2);
  return a === b
    ? `Two teams of ${a}, ${keeper}. Your league plays ${age.gameFormat}.`
    : `Teams of ${a} and ${b}, ${keeper}. Join the smaller team yourself, or rotate a sub every 3 minutes.`;
}

export function buildPlan(input: PlanInput, slugs: string[]): Plan {
  const t = TIMINGS[input.length];
  const drills = slugs.map((s) => getDrill(s)).filter((d): d is Drill => Boolean(d));
  const blocks: PlanBlock[] = [];
  let clock = 0;
  type NewBlock = PlanBlock extends infer B ? (B extends PlanBlock ? Omit<B, "start"> : never) : never;
  const push = (b: NewBlock) => {
    if (b.minutes <= 0) return;
    blocks.push({ ...b, start: clock } as PlanBlock);
    clock += b.minutes;
  };

  push({ type: "drill", slot: 0, label: SLOTS[0].label, minutes: t[0], drill: drills[0] });
  push({ type: "drill", slot: 1, label: SLOTS[1].label, minutes: t[1], drill: drills[1] });
  push({ type: "break", label: "Water break", minutes: t[2], note: "Everyone drinks. Use the time to set up the next activity." });
  push({ type: "drill", slot: 2, label: SLOTS[2].label, minutes: t[3], drill: drills[2] });
  push({ type: "break", label: "Water break", minutes: t[4], note: "Quick drink, then split into teams with pinnies." });
  push({ type: "drill", slot: 3, label: SLOTS[3].label, minutes: t[5], drill: drills[3] });
  push({ type: "break", label: "Huddle", minutes: t[6], note: `Ask the team: "${HUDDLE_QUESTIONS[input.focus]}" Then one high-five each and a team cheer.` });

  return { input, drillSlugs: slugs, blocks, equipment: packingList(drills, input.players), gameNote: gameNote(input) };
}

/** Turn each drill's equipment notes into one short, de-duplicated bag checklist. */
export function packingList(drills: Drill[], players: number): string[] {
  const items = drills.flatMap((d) => d.equipment.map((e) => e.toLowerCase()));
  const groupsOf = (n: number) => Math.max(1, Math.ceil(players / n));
  const list: string[] = [];

  // Balls
  let balls = 1;
  for (const e of items.filter((i) => /\bballs?\b/.test(i) && !/on (a|top)|tall/.test(i))) {
    if (e.includes("per player")) balls = Math.max(balls, players);
    else if (e.includes("per pair")) balls = Math.max(balls, groupsOf(2));
    else if (e.includes("per group") || e.includes("per team")) balls = Math.max(balls, groupsOf(4));
    else balls = Math.max(balls, Number(e.match(/(\d+)\+?/)?.[1] ?? 1));
  }
  list.push(`${balls + 2} balls (${balls} in use, 2 spares)`);

  // Cones: biggest single setup, since you re-use cones between activities
  let cones = 0;
  for (const e of items.filter((i) => i.includes("cone") && !i.includes("tall"))) {
    const n = Math.max(...(e.match(/\d+/g) ?? ["4"]).map(Number));
    const mult = /per (lane|channel|pair|group)/.test(e) ? (e.includes("pair") ? groupsOf(2) : groupsOf(3)) : 1;
    cones = Math.max(cones, n * mult);
  }
  list.push(`About ${Math.max(8, Math.ceil(cones / 4) * 4)} cones`);

  if (items.some((i) => i.includes("pinnie"))) list.push(`${Math.ceil(players / 2)} pinnies (bibs)`);
  if (items.some((i) => i.includes("goal"))) {
    list.push(items.some((i) => i.includes("4 small goals")) ? "4 small goals (or 8 cones for gates)" : "2 small goals (or cones for gates)");
  }
  if (items.some((i) => i.includes("tall"))) list.push("A few tall cones or targets to knock over");
  return list;
}

// ── URL helpers: the whole plan lives in the link, so it can be shared and bookmarked ──

export function planToSearch(input: PlanInput, slugs: string[]): string {
  const p = new URLSearchParams({
    age: input.age,
    players: String(input.players),
    length: String(input.length),
    focus: input.focus,
    drills: slugs.join(","),
  });
  return p.toString();
}

export function parsePlanParams(params: Record<string, string | string[] | undefined>): {
  input: PlanInput;
  drills?: string[];
  hasPlan: boolean;
} {
  const get = (k: string) => {
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const age = isAge(get("age")) ? (get("age") as Age) : "u8";
  const focus = isFocus(get("focus")) ? (get("focus") as Focus) : "dribbling";
  const len = Number(get("length"));
  const length: SessionLength = len === 45 || len === 75 ? len : 60;
  const rawPlayers = Math.round(Number(get("players")));
  const players = Number.isFinite(rawPlayers) && rawPlayers > 0
    ? Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, rawPlayers))
    : 10;
  const drillParam = get("drills");
  const drills = drillParam ? drillParam.split(",").slice(0, SLOTS.length) : undefined;
  return { input: { age, players, length, focus }, drills, hasPlan: Boolean(drillParam) };
}

export function formatClock(minutes: number): string {
  return `${minutes}:00`;
}
