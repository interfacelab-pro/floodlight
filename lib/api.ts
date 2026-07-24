import { kvGet, kvSet, kvStaleGet } from "./kv";
import { API_BASE, WORLD_CUP_COMPETITION_ID, CACHE_TTL_FIXTURES, CACHE_TTL_STANDINGS, CACHE_TTL_SCORERS } from "./constants";
import type { Match, GroupData, ScoreDetail, Referee, Goal, ScorerEntry, TeamDetail } from "./types";
import { matchTeamPairFromSlug } from "./utils";

function compCacheKey(prefix: string, competitionId: number): string {
  return `${prefix}:${competitionId}`;
}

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
  const s = raw.toUpperCase();
  if (s === "IN_PLAY" || s === "PAUSED" || s === "LIVE") return "live";
  if (s === "FINISHED") return "finished";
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
  winner: string | null;
  duration: string;
  fullTime: FDScoreDetail;
  halfTime: FDScoreDetail | null;
  regularTime: FDScoreDetail | null;
  extraTime: FDScoreDetail | null;
  penalties: FDScoreDetail | null;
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
  minute: number | null;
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

export async function getFixtures(force = false, competitionId = WORLD_CUP_COMPETITION_ID): Promise<Match[]> {
  const cacheKey = compCacheKey("fixtures", competitionId);
  if (!force) {
    const cached = await kvGet<Match[]>(cacheKey);
    if (cached) return cached;
  }

  const data = await dedupedFetch<FDMatchResponse | null>(cacheKey, () => {
    return fetchJSON<FDMatchResponse>(`/competitions/${competitionId}/matches`);
  });

  if (data?.matches) {
    const fixtures = data.matches.map(mapMatch);

    await kvSet(cacheKey, fixtures, CACHE_TTL_FIXTURES);
    return fixtures;
  }

  console.log(`[API] fixtures failed for comp ${competitionId} — trying stale`);
  const stale = await kvStaleGet<Match[]>(cacheKey);
  if (stale) return stale;

  return [];
}

function mapMatch(m: FDMatch): Match {
  const halfTimeScore: ScoreDetail | null = m.score?.halfTime
    ? { home: m.score.halfTime.home, away: m.score.halfTime.away }
    : null;
  const penaltyScore: ScoreDetail | null = m.score?.penalties
    ? { home: m.score.penalties.home, away: m.score.penalties.away }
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
  // Use regularTime for 90-min score, add extraTime for 120-min score
  const rt = m.score?.regularTime;
  const et = m.score?.extraTime;
  let homeScore = rt?.home ?? m.score?.fullTime?.home ?? null;
  let awayScore = rt?.away ?? m.score?.fullTime?.away ?? null;
  if (rt && et && et.home != null && et.away != null && rt.home != null && rt.away != null) {
    homeScore = rt.home + et.home;
    awayScore = rt.away + et.away;
  }
  return {
    id: m.id,
    date: m.utcDate?.split("T")[0] ?? "",
    time: (m.utcDate?.split("T")[1]?.slice(0, 5) ?? ""),
    utcDate: m.utcDate ?? "",
    status: parseStatus(m.status),
    rawStatus: m.status,
    minute: m.minute ?? null,
    homeTeam: { id: m.homeTeam.id, name: m.homeTeam.name || "TBD", crest: m.homeTeam.crest },
    awayTeam: { id: m.awayTeam.id, name: m.awayTeam.name || "TBD", crest: m.awayTeam.crest },
    homeScore,
    awayScore,
    halfTimeScore,
    penaltyScore,
    group: (m.group ?? "").replace(/^GROUP[ _]?/i, ""),
    stage: m.stage ?? "",
    venue: m.venue ?? null,
    referees,
    goals,
  };
}

export async function getStandings(competitionId = WORLD_CUP_COMPETITION_ID): Promise<GroupData[]> {
  const cacheKey = compCacheKey("standings", competitionId);
  const cached = await kvGet<GroupData[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDStandingsResponse | null>(cacheKey, () => {
    return fetchJSON<FDStandingsResponse>(`/competitions/${competitionId}/standings`);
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

  console.log(`[API] standings failed for comp ${competitionId} — trying stale`);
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

export async function getTopScorers(competitionId = WORLD_CUP_COMPETITION_ID): Promise<ScorerEntry[]> {
  const cacheKey = compCacheKey("scorers", competitionId);
  const cached = await kvGet<ScorerEntry[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDScorersResponse | null>(cacheKey, () => {
    return fetchJSON<FDScorersResponse>(`/competitions/${competitionId}/scorers`);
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

  console.log(`[API] scorers failed for comp ${competitionId} — trying stale`);
  const stale = await kvStaleGet<ScorerEntry[]>(cacheKey);
  if (stale) return stale;

  return [];
}

interface FDTeamCompetition {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  address: string;
  website: string;
  founded: number;
  venue: string | null;
  squad: { id: number; name: string; position: string; dateOfBirth: string; nationality: string }[];
}

interface FDTeamsResponse {
  teams: FDTeamCompetition[];
}

export async function getTeams(force = false, competitionId = WORLD_CUP_COMPETITION_ID): Promise<TeamDetail[]> {
  const cacheKey = compCacheKey("teams", competitionId);
  if (!force) {
    const cached = await kvGet<TeamDetail[]>(cacheKey);
    if (cached) return cached;
  }
  const data = await dedupedFetch<FDTeamsResponse | null>(cacheKey, () => {
    return fetchJSON<FDTeamsResponse>(`/competitions/${competitionId}/teams`);
  });
  if (data?.teams) {
    const teams: TeamDetail[] = data.teams.map((t) => ({
      id: t.id,
      name: t.name,
      shortName: t.shortName,
      tla: t.tla,
      crest: t.crest,
      address: t.address,
      website: t.website,
      founded: t.founded,
      venue: t.venue,
      squad: (t.squad ?? []).map((p) => ({
        id: p.id,
        name: p.name,
        position: p.position,
        dateOfBirth: p.dateOfBirth,
        nationality: p.nationality,
      })),
    }));
    await kvSet(cacheKey, teams, 86400); // 24 hour cache
    return teams;
  }
  const stale = await kvStaleGet<TeamDetail[]>(cacheKey);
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

export async function getMatchBySlugCached(slug: string, competitionId = WORLD_CUP_COMPETITION_ID): Promise<Match | null> {
  const idPrefix = slug.match(/^(\d+)-/);
  if (idPrefix) {
    const cacheKey = `match-${idPrefix[1]}`;
    const cached = await kvGet<Match>(cacheKey);
    if (cached) return cached;
  }

  const fixtures = await kvGet<Match[]>(compCacheKey("fixtures", competitionId));
  if (!fixtures) return null;

  const pair = matchTeamPairFromSlug(slug);
  if (!pair) return null;

  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

  const candidates = fixtures.filter((m) => {
    const homeName = m.homeTeam?.name;
    const awayName = m.awayTeam?.name;
    if (!homeName || !awayName) return false;
    return normalize(homeName) === normalize(pair.home) && normalize(awayName) === normalize(pair.away);
  });

  if (candidates.length === 0) return null;

  const result = candidates.length === 1
    ? candidates[0]
    : (candidates.find((m) => m.status === "live")
      ?? candidates.find((m) => m.status === "scheduled")
      ?? candidates.sort((a, b) => new Date(b.utcDate).getTime() - new Date(a.utcDate).getTime())[0]);

  return result;
}

export async function getMatchBySlug(slug: string, competitionId = WORLD_CUP_COMPETITION_ID): Promise<Match | null> {
  const idPrefix = slug.match(/^(\d+)-/);
  if (idPrefix) {
    const byId = await getMatchById(idPrefix[1]);
    if (byId) return byId;
  }

  const fixtures = await getFixtures(false, competitionId);

  const pair = matchTeamPairFromSlug(slug);
  if (!pair) return null;

  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

  const candidates = fixtures.filter((m) => {
    const homeName = m.homeTeam?.name;
    const awayName = m.awayTeam?.name;
    if (!homeName || !awayName) return false;
    return normalize(homeName) === normalize(pair.home) && normalize(awayName) === normalize(pair.away);
  });

  if (candidates.length === 0) return null;

  const match = candidates.length === 1
    ? candidates[0]
    : (candidates.find((m) => m.status === "live")
      ?? candidates.find((m) => m.status === "scheduled")
      ?? candidates.sort((a, b) => new Date(b.utcDate).getTime() - new Date(a.utcDate).getTime())[0]);

  if (match.status === "live" || match.rawStatus === "IN_PLAY" || match.rawStatus === "PAUSED") {
    const fresh = await getMatchById(match.id.toString(), true);
    if (fresh) return fresh;
  }

  return match;
}
