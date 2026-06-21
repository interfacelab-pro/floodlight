import { kvGet, kvSet, kvStaleGet } from "./kv";
import { API_BASE, WORLD_CUP_COMPETITION_ID, CACHE_TTL_FIXTURES, CACHE_TTL_STANDINGS, CACHE_TTL_SCORERS } from "./constants";
import type { Match, GroupData, ScoreDetail, Referee, Goal, ScorerEntry } from "./types";
import { matchTeamPairFromSlug } from "./utils";

const KEY = process.env.FOOTBALL_DATA_KEY;
const inflight = new Map<string, Promise<unknown>>();

const DEFAULT_FETCH_TIMEOUT = 8_000;

async function fetchJSON<T>(endpoint: string, signal?: AbortSignal, timeoutMs = DEFAULT_FETCH_TIMEOUT): Promise<T | null> {
  if (!KEY) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const combinedSignal = signal
    ? anySignal([signal, controller.signal])
    : controller.signal;

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { "X-Auth-Token": KEY },
      cache: "no-store",
      signal: combinedSignal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

function anySignal(signals: AbortSignal[]): AbortSignal {
  const controller = new AbortController();
  for (const signal of signals) {
    if (signal.aborted) {
      controller.abort(signal.reason);
      return controller.signal;
    }
    signal.addEventListener("abort", () => controller.abort(signal.reason), { once: true });
  }
  return controller.signal;
}

async function dedupedFetch<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inflight.get(key) as Promise<T> | undefined;
  if (existing) return existing;
  const promise = fn().finally(() => inflight.delete(key));
  inflight.set(key, promise);
  return promise;
}

function parseStatus(raw: string): Match["status"] {
  if (raw === "IN_PLAY" || raw === "PAUSED") return "live";
  if (raw === "FINISHED") return "finished";
  return "scheduled";
}

interface FDTeam {
  id: number;
  name: string;
  crest: string;
}

interface FDScoreDetail {
  home: number | null;
  away: number | null;
}

interface FDScore {
  fullTime: FDScoreDetail;
  halfTime: FDScoreDetail | null;
}

interface FDReferee {
  id: number;
  name: string;
  type: string;
  nationality: string;
}

interface FDGoal {
  minute: number;
  extraTime: number | null;
  type: "GOAL" | "PENALTY" | "OWN_GOAL" | "CARD";
  team: FDTeam;
  scorer: { id: number; name: string };
  assist: { id: number; name: string } | null;
}

interface FDMatch {
  id: number;
  utcDate: string;
  status: string;
  stage: string;
  group: string | null;
  homeTeam: FDTeam;
  awayTeam: FDTeam;
  score: FDScore;
  venue: string | null;
  referees: FDReferee[];
  goals: FDGoal[];
}

interface FDMatchResponse {
  matches: FDMatch[];
}

// Individual match endpoint returns match data directly, same shape as FDMatch in the array

interface FDTableEntry {
  position: number;
  team: FDTeam;
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

interface FDStanding {
  group: string;
  table: FDTableEntry[];
}

interface FDStandingsResponse {
  standings: FDStanding[];
}

export async function getFixtures(): Promise<Match[]> {
  const cacheKey = "fixtures";
  const cached = await kvGet<Match[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDMatchResponse | null>(cacheKey, () => {
    console.log("[API] GET /competitions/2000/matches");
    return fetchJSON<FDMatchResponse>(`/competitions/${WORLD_CUP_COMPETITION_ID}/matches`);
  });

  if (data?.matches) {
    const fixtures = data.matches.map(mapMatch);

    await kvSet(cacheKey, fixtures, CACHE_TTL_FIXTURES);
    return fixtures;
  }

  console.log("[API] fixtures failed — trying stale");
  const stale = await kvStaleGet<Match[]>(cacheKey);
  if (stale) return stale;

  return [];
}

function mapMatch(m: FDMatch): Match {
  const halfTimeScore: ScoreDetail | null = m.score?.halfTime
    ? { home: m.score.halfTime.home, away: m.score.halfTime.away }
    : null;
  const referees: Referee[] = (m.referees ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    type: r.type,
    nationality: r.nationality,
  }));
  const goals: Goal[] = (m.goals ?? [])
    .filter((g) => g.type !== "CARD")
    .map((g) => ({
      minute: g.minute,
      extraTime: !!g.extraTime,
      type: g.type as Goal["type"],
      team: g.team.id === m.homeTeam.id ? "home" : "away",
      scorer: g.scorer.name,
      assist: g.assist?.name ?? null,
    }));
  return {
    id: m.id,
    date: m.utcDate?.split("T")[0] ?? "",
    time: (m.utcDate?.split("T")[1]?.slice(0, 5) ?? ""),
    utcDate: m.utcDate ?? "",
    status: parseStatus(m.status),
    rawStatus: m.status,
    minute: null,
    homeTeam: { id: m.homeTeam.id, name: m.homeTeam.name || "TBD", crest: m.homeTeam.crest },
    awayTeam: { id: m.awayTeam.id, name: m.awayTeam.name || "TBD", crest: m.awayTeam.crest },
    homeScore: m.score?.fullTime?.home ?? null,
    awayScore: m.score?.fullTime?.away ?? null,
    halfTimeScore,
    group: (m.group ?? "").replace(/^GROUP[ _]?/i, ""),
    stage: m.stage ?? "",
    venue: m.venue ?? null,
    referees,
    goals,
  };
}

export async function getStandings(): Promise<GroupData[]> {
  const cacheKey = "standings";
  const cached = await kvGet<GroupData[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDStandingsResponse | null>("standings", () => {
    console.log("[API] GET /competitions/2000/standings");
    return fetchJSON<FDStandingsResponse>(`/competitions/${WORLD_CUP_COMPETITION_ID}/standings`);
  });

  if (data?.standings) {
    const groups = data.standings
      .filter((s) => s.group)
      .map((s) => ({
        group: s.group.replace(/^GROUP[ _]?/i, ""),
        standings: s.table.map((t) => ({
          position: t.position,
          team: { id: t.team.id, name: t.team.name, crest: t.team.crest },
          played: t.playedGames,
          won: t.won,
          drawn: t.draw,
          lost: t.lost,
          goalsFor: t.goalsFor,
          goalsAgainst: t.goalsAgainst,
          goalDifference: t.goalDifference,
          points: t.points,
        })),
      }));
    await kvSet(cacheKey, groups, CACHE_TTL_STANDINGS);
    return groups;
  }

  console.log("[API] standings failed — trying stale");
  const stale = await kvStaleGet<GroupData[]>(cacheKey);
  if (stale) return stale;

  return [];
}

interface FDScorerPlayer {
  id: number;
  name: string;
  nationality: string;
}

interface FDScorerTeam {
  id: number;
  name: string;
  crest: string;
}

interface FDScorer {
  player: FDScorerPlayer;
  team: FDScorerTeam;
  goals: number;
  assists: number | null;
  penalties: number | null;
  playedMatches: number;
}

interface FDScorersResponse {
  scorers: FDScorer[];
}

export async function getTopScorers(): Promise<ScorerEntry[]> {
  const cacheKey = "scorers";
  const cached = await kvGet<ScorerEntry[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDScorersResponse | null>(cacheKey, () => {
    console.log("[API] GET /competitions/2000/scorers");
    return fetchJSON<FDScorersResponse>(`/competitions/${WORLD_CUP_COMPETITION_ID}/scorers`);
  });

  if (data?.scorers) {
    const scorers: ScorerEntry[] = data.scorers.map((s, i) => ({
      position: i + 1,
      playerName: s.player.name,
      nationality: s.player.nationality,
      teamName: s.team.name,
      teamCrest: s.team.crest,
      goals: s.goals,
      assists: s.assists,
      penalties: s.penalties,
      played: s.playedMatches,
    }));
    await kvSet(cacheKey, scorers, CACHE_TTL_SCORERS);
    return scorers;
  }

  console.log("[API] scorers failed — trying stale");
  const stale = await kvStaleGet<ScorerEntry[]>(cacheKey);
  if (stale) return stale;

  return [];
}

export async function getMatchById(id: string, force = false): Promise<Match | null> {
  if (!force) {
    const cacheKey = `match-${id}`;
    const cached = await kvGet<Match>(cacheKey);
    if (cached) return cached;

    const fixtures = await getFixtures();
    const fromFixtures = fixtures.find((m) => m.id.toString() === id) ?? null;
    if (fromFixtures) {
      await kvSet(cacheKey, fromFixtures, CACHE_TTL_FIXTURES);
      return fromFixtures;
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  const data = await dedupedFetch<FDMatch | null>(`match-${id}`, () => {
    console.log(`[API] GET /matches/${id}`);
    return fetchJSON<FDMatch>(`/matches/${id}`, controller.signal);
  });
  clearTimeout(timeout);
  if (data?.id) {
    const match = mapMatch(data);
    return match;
  }

  console.log(`[API] match ${id} failed — trying stale`);
  const stale = await kvStaleGet<Match>(`match-${id}`);
  if (stale) return stale;

  return null;
}

export async function getMatchBySlugCached(slug: string): Promise<Match | null> {
  console.log("[GETMATCH_DEBUG] getMatchBySlugCached called with slug:", slug);

  const idPrefix = slug.match(/^(\d+)-/);
  if (idPrefix) {
    const cacheKey = `match-${idPrefix[1]}`;
    const cached = await kvGet<Match>(cacheKey);
    if (cached) {
      console.log("[GETMATCH_DEBUG] Found by cached ID:", idPrefix[1], "match:", cached.homeTeam?.name, "vs", cached.awayTeam?.name);
      return cached;
    }
    console.log("[GETMATCH_DEBUG] No cached match for ID:", idPrefix[1]);
  } else {
    console.log("[GETMATCH_DEBUG] No numeric ID prefix found in slug");
  }

  const fixtures = await kvGet<Match[]>("fixtures");
  if (!fixtures) {
    console.log("[GETMATCH_DEBUG] No cached fixtures available");
    return null;
  }
  console.log("[GETMATCH_DEBUG] Cached fixtures count:", fixtures.length);

  const pair = matchTeamPairFromSlug(slug);
  if (!pair) {
    console.log("[GETMATCH_DEBUG] Failed to parse team pair from slug");
    return null;
  }
  console.log("[GETMATCH_DEBUG] Lookup pair:", JSON.stringify(pair));

  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

  const candidates = fixtures.filter((m) => {
    const homeName = m.homeTeam?.name;
    const awayName = m.awayTeam?.name;
    if (!homeName || !awayName) return false;
    const match = normalize(homeName) === normalize(pair.home) && normalize(awayName) === normalize(pair.away);
    if (match) console.log("[GETMATCH_DEBUG] candidate match:", m.homeTeam?.name, "vs", m.awayTeam?.name, "id:", m.id);
    return match;
  });

  console.log("[GETMATCH_DEBUG] Candidates found:", candidates.length);

  if (candidates.length === 0) return null;

  const result = candidates.length === 1
    ? candidates[0]
    : (candidates.find((m) => m.status === "live")
      ?? candidates.find((m) => m.status === "scheduled")
      ?? candidates.sort((a, b) => new Date(b.utcDate).getTime() - new Date(a.utcDate).getTime())[0]);

  console.log("[GETMATCH_DEBUG] Selected match:", result.homeTeam?.name, "vs", result.awayTeam?.name, "id:", result.id);
  return result;
}

export async function getMatchBySlug(slug: string): Promise<Match | null> {
  console.log("[GETMATCH_DEBUG] getMatchBySlug called with slug:", slug);

  const idPrefix = slug.match(/^(\d+)-/);
  if (idPrefix) {
    const byId = await getMatchById(idPrefix[1]);
    if (byId) {
      console.log("[GETMATCH_DEBUG] Found by ID:", idPrefix[1], "match:", byId.homeTeam?.name, "vs", byId.awayTeam?.name);
      return byId;
    }
    console.log("[GETMATCH_DEBUG] Not found by ID:", idPrefix[1]);
  } else {
    console.log("[GETMATCH_DEBUG] No numeric ID prefix in slug");
  }

  const fixtures = await getFixtures();
  console.log("[GETMATCH_DEBUG] Total fixtures:", fixtures.length);

  const pair = matchTeamPairFromSlug(slug);
  if (!pair) {
    console.log("[GETMATCH_DEBUG] Failed to parse team pair from slug");
    return null;
  }
  console.log("[GETMATCH_DEBUG] Lookup pair:", JSON.stringify(pair));

  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

  const candidates = fixtures.filter((m) => {
    const homeName = m.homeTeam?.name;
    const awayName = m.awayTeam?.name;
    if (!homeName || !awayName) return false;
    const match = normalize(homeName) === normalize(pair.home) && normalize(awayName) === normalize(pair.away);
    if (match) console.log("[GETMATCH_DEBUG] candidate match:", m.homeTeam?.name, "vs", m.awayTeam?.name, "id:", m.id);
    return match;
  });

  console.log("[GETMATCH_DEBUG] Candidates found:", candidates.length);

  if (candidates.length === 0) return null;

  const match = candidates.length === 1
    ? candidates[0]
    : (candidates.find((m) => m.status === "live")
      ?? candidates.find((m) => m.status === "scheduled")
      ?? candidates.sort((a, b) => new Date(b.utcDate).getTime() - new Date(a.utcDate).getTime())[0]);

  console.log("[GETMATCH_DEBUG] Selected match:", match.homeTeam?.name, "vs", match.awayTeam?.name, "id:", match.id);

  // For live matches, fetch individual match data directly (skip cache)
  if (match.status === "live" || match.rawStatus === "IN_PLAY" || match.rawStatus === "PAUSED") {
    const fresh = await getMatchById(match.id.toString(), true);
    if (fresh) {
      console.log("[GETMATCH_DEBUG] Refreshed live match data");
      return fresh;
    }
  }

  return match;
}
