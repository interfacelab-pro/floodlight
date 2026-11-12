import type { Age } from "./types";

/**
 * Fair playing-time rotation for youth soccer games.
 * Everything runs in the browser: player names never leave the coach's device.
 */

export interface RotationSettings {
  /** Players on the field per team, including the goalkeeper if there is one */
  onField: number;
  goalkeeper: boolean;
  periods: number;
  periodMinutes: number;
  /** Make subs every N minutes (also always at the start of each period) */
  subEvery: number;
}

/** Typical league setups. Leagues set their own rules, so every value can be changed. */
export const FORMAT_PRESETS: Record<Age, RotationSettings & { label: string }> = {
  u6: { label: "U6 · 4v4, four 10-min quarters", onField: 4, goalkeeper: false, periods: 4, periodMinutes: 10, subEvery: 5 },
  u8: { label: "U8 · 4v4, four 10-min quarters", onField: 4, goalkeeper: false, periods: 4, periodMinutes: 10, subEvery: 5 },
  u10: { label: "U10 · 7v7, two 25-min halves", onField: 7, goalkeeper: true, periods: 2, periodMinutes: 25, subEvery: 5 },
  u12: { label: "U12 · 9v9, two 30-min halves", onField: 9, goalkeeper: true, periods: 2, periodMinutes: 30, subEvery: 10 },
};

export interface Segment {
  index: number;
  period: number; // 0-based
  start: number; // minute within the period
  end: number;
  minutes: number;
  keeper: number | null; // player index
  on: number[]; // player indexes on the field (keeper included)
  off: number[];
}

export interface PlayerSummary {
  index: number;
  minutes: number;
  keeperPeriods: number;
  segmentsOff: number;
}

export interface Rotation {
  segments: Segment[];
  players: PlayerSummary[];
  totalMinutes: number;
  /** Difference between the most and least minutes played */
  spread: number;
  everyonePlaysAll: boolean;
}

/** Split each period into sub windows, e.g. 25 minutes every 10 → 0–10, 10–20, 20–25. */
function windows(s: RotationSettings) {
  const out: { period: number; start: number; end: number }[] = [];
  for (let p = 0; p < s.periods; p++) {
    for (let t = 0; t < s.periodMinutes; t += s.subEvery) {
      out.push({ period: p, start: t, end: Math.min(s.periodMinutes, t + s.subEvery) });
    }
  }
  return out;
}

/**
 * Build a rotation for `count` players.
 * keeperChoice[p] can pin a keeper for period p (player index), or be null for automatic.
 */
export function buildRotation(count: number, s: RotationSettings, keeperChoice: (number | null)[] = []): Rotation {
  const minutes = Array(count).fill(0);
  const keeperPeriods = Array(count).fill(0);
  const segmentsOff = Array(count).fill(0);
  const streakOn = Array(count).fill(0);
  const streakOff = Array(count).fill(0);
  let lastOff = new Set<number>();
  const segments: Segment[] = [];
  const all = [...Array(count).keys()];
  const keeperFor: (number | null)[] = [];

  // Keepers: one per period, rotating so different players get a turn.
  for (let p = 0; p < s.periods; p++) {
    if (!s.goalkeeper || count === 0) {
      keeperFor.push(null);
      continue;
    }
    const pinned = keeperChoice[p];
    if (pinned != null && pinned < count) {
      keeperFor.push(pinned);
      keeperPeriods[pinned]++;
      continue;
    }
    const pick = [...all].sort((a, b) => keeperPeriods[a] - keeperPeriods[b] || ((a - p * 3 + count * 9) % count) - ((b - p * 3 + count * 9) % count))[0];
    keeperFor.push(pick);
    keeperPeriods[pick]++;
  }

  // Each player's fair share of field time, and how many outfield minutes are still open to them.
  const wins = windows(s);
  const fieldMinutes = wins.reduce((t, w) => t + (w.end - w.start) * Math.min(count, s.onField), 0);
  const target = count ? fieldMinutes / count : 0;
  const keeperAhead = all.map((p) => keeperFor.filter((k) => k === p).length * s.periodMinutes);
  const outfieldAhead = (p: number, from: number) =>
    wins.slice(from).reduce((t, w) => t + (keeperFor[w.period] === p ? 0 : w.end - w.start), 0);
  // How far behind their fair share a player is, compared with how much game is left for them to catch up.
  // A small nudge for kids who have been sitting a while, so sitting out is spread through the game.
  const urgency = (p: number, i: number) =>
    (target - minutes[p] - keeperAhead[p]) / Math.max(1, outfieldAhead(p, i)) + streakOff[p] * 0.08;

  wins.forEach((w, i) => {
    const len = w.end - w.start;
    const keeper = keeperFor[w.period];
    const need = Math.min(count, s.onField) - (keeper != null ? 1 : 0);
    const pool = all.filter((p) => p !== keeper);
    // Most behind first; kids who just sat get priority; nobody stays on too long in a row.
    const ranked = [...pool].sort(
      (a, b) =>
        urgency(b, i) - urgency(a, i) ||
        Number(lastOff.has(b)) - Number(lastOff.has(a)) ||
        streakOn[a] - streakOn[b] ||
        ((a + i * 5) % Math.max(1, count)) - ((b + i * 5) % Math.max(1, count)),
    );
    const on = new Set(ranked.slice(0, Math.max(0, need)));
    if (keeper != null) on.add(keeper);
    const onList = all.filter((p) => on.has(p));
    const offList = all.filter((p) => !on.has(p));
    if (keeper != null) keeperAhead[keeper] -= len;
    for (const p of onList) {
      minutes[p] += len;
      streakOn[p]++;
      streakOff[p] = 0;
    }
    for (const p of offList) {
      segmentsOff[p]++;
      streakOn[p] = 0;
      streakOff[p]++;
    }
    lastOff = new Set(offList);
    segments.push({ index: i, period: w.period, start: w.start, end: w.end, minutes: len, keeper, on: onList, off: offList });
  });

  const players = all.map((index) => ({ index, minutes: minutes[index], keeperPeriods: keeperPeriods[index], segmentsOff: segmentsOff[index] }));
  const mins = players.map((p) => p.minutes);
  return {
    segments,
    players,
    totalMinutes: s.periods * s.periodMinutes,
    spread: count ? Math.max(...mins) - Math.min(...mins) : 0,
    everyonePlaysAll: count <= s.onField,
  };
}

/** Changes at each sub point: who comes on and who comes off. */
export function subChanges(r: Rotation) {
  return r.segments.map((seg, i) => {
    const prev = i > 0 && r.segments[i - 1].period === seg.period ? r.segments[i - 1] : null;
    const inPlayers = prev ? seg.on.filter((p) => !prev.on.includes(p)) : seg.on;
    const outPlayers = prev ? prev.on.filter((p) => !seg.on.includes(p)) : [];
    return { seg, startOfPeriod: !prev, inPlayers, outPlayers };
  });
}

export function periodName(periods: number, p: number): string {
  if (periods === 2) return p === 0 ? "1st half" : "2nd half";
  if (periods === 4) return `Q${p + 1}`;
  return `Period ${p + 1}`;
}
