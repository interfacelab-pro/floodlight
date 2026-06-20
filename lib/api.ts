import { getCached, setCache } from "./cache";
import { API_BASE, WORLD_CUP_COMPETITION_ID, CACHE_TTL_MS } from "./constants";
import type { Match, GroupData, ScoreDetail, Referee, Goal, ScorerEntry, TeamDetail, Player } from "./types";
import { matchTeamPairFromSlug } from "./utils";

const KEY = process.env.FOOTBALL_DATA_KEY;
const inflight = new Map<string, Promise<unknown>>();

async function fetchJSON<T>(endpoint: string, signal?: AbortSignal): Promise<T | null> {
  if (!KEY) return null;
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { "X-Auth-Token": KEY },
      cache: "no-store",
      signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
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
  shortName?: string;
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
  matchday: number;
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
  const cached = getCached<Match[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDMatchResponse | null>(cacheKey, () =>
    fetchJSON<FDMatchResponse>(`/competitions/${WORLD_CUP_COMPETITION_ID}/matches`)
  );

  if (data?.matches) {
    const fixtures = data.matches.map(mapMatch);
    setCache(cacheKey, fixtures, CACHE_TTL_MS);
    return fixtures;
  }

  return [];
}

function mapMatch(m: FDMatch): Match {
  const halfTimeScore: ScoreDetail | null = m.score?.halfTime
    ? { home: m.score.halfTime.home, away: m.score.halfTime.away }
    : null;
  const extraTimeScore: ScoreDetail | null = m.score?.extraTime
    ? { home: m.score.extraTime.home, away: m.score.extraTime.away }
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
  return {
    id: m.id,
    date: m.utcDate?.split("T")[0] ?? "",
    time: (m.utcDate?.split("T")[1]?.slice(0, 5) ?? ""),
    utcDate: m.utcDate ?? "",
    status: parseStatus(m.status),
    rawStatus: m.status,
    minute: null,
    matchday: m.matchday ?? 0,
    duration: m.score?.duration ?? "REGULAR",
    homeTeam: { id: m.homeTeam.id, name: m.homeTeam.name, shortName: m.homeTeam.shortName ?? "", crest: m.homeTeam.crest },
    awayTeam: { id: m.awayTeam.id, name: m.awayTeam.name, shortName: m.awayTeam.shortName ?? "", crest: m.awayTeam.crest },
    homeScore: m.score?.fullTime?.home ?? null,
    awayScore: m.score?.fullTime?.away ?? null,
    halfTimeScore,
    extraTimeScore,
    penaltyScore,
    group: (m.group ?? "").replace(/^GROUP[ _]?/i, ""),
    stage: m.stage ?? "",
    venue: m.venue ?? null,
    referees,
    goals,
  };
}

export async function getStandings(): Promise<GroupData[]> {
  const cacheKey = "standings";
  const cached = getCached<GroupData[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDStandingsResponse | null>("standings", () =>
    fetchJSON<FDStandingsResponse>(`/competitions/${WORLD_CUP_COMPETITION_ID}/standings`)
  );

  if (data?.standings) {
    const groups = data.standings
      .filter((s) => s.group)
      .map((s) => ({
        group: s.group.replace(/^GROUP[ _]?/i, ""),
        standings: s.table.map((t) => ({
          position: t.position,
          team: { id: t.team.id, name: t.team.name, shortName: t.team.shortName ?? "", crest: t.team.crest },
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
    setCache(cacheKey, groups, CACHE_TTL_MS);
    return groups;
  }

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
  const cached = getCached<ScorerEntry[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDScorersResponse | null>(cacheKey, () =>
    fetchJSON<FDScorersResponse>(`/competitions/${WORLD_CUP_COMPETITION_ID}/scorers`)
  );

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
    setCache(cacheKey, scorers, CACHE_TTL_MS);
    return scorers;
  }

  return [];
}

export async function getMatchById(id: string, force = false): Promise<Match | null> {
  if (!force) {
    const cacheKey = `match-${id}`;
    const cached = getCached<Match>(cacheKey);
    if (cached) return cached;

    const fixtures = await getFixtures();
    const fromFixtures = fixtures.find((m) => m.id.toString() === id) ?? null;
    if (fromFixtures) {
      setCache(cacheKey, fromFixtures, CACHE_TTL_MS);
      return fromFixtures;
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  const data = await dedupedFetch<FDMatch | null>(`match-${id}`, () =>
    fetchJSON<FDMatch>(`/matches/${id}`, controller.signal)
  );
  clearTimeout(timeout);
  if (data?.id) {
    const match = mapMatch(data);
    return match;
  }

  return null;
}

export async function getMatchBySlug(slug: string): Promise<Match | null> {
  const pair = matchTeamPairFromSlug(slug);
  if (!pair) return null;

  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

  // First try: fetch match directly from API by searching fixtures
  const fixtures = await getFixtures();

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

  // For live matches, fetch fresh data directly from the individual match API
  if (match.status === "live" || match.rawStatus === "IN_PLAY" || match.rawStatus === "PAUSED") {
    const fresh = await getMatchById(match.id.toString(), true);
    if (fresh) return fresh;
  }

  return match;
}

// Team endpoints

interface FDSquadPlayer {
  id: number;
  name: string;
  position: string;
  dateOfBirth: string;
  nationality: string;
}

interface FDTeamData {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  address: string;
  website: string;
  founded: number;
  clubColors: string;
  venue: string;
  coach: { name: string } | null;
  squad: FDSquadPlayer[];
}

interface FDTeamsResponse {
  teams: FDTeamData[];
}

export async function getTeams(): Promise<TeamDetail[]> {
  const cacheKey = "teams";
  const cached = getCached<TeamDetail[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDTeamsResponse | null>(cacheKey, () =>
    fetchJSON<FDTeamsResponse>(`/competitions/${WORLD_CUP_COMPETITION_ID}/teams`)
  );

  if (data?.teams) {
    const teams: TeamDetail[] = data.teams.map((t) => ({
      id: t.id,
      name: t.name,
      shortName: t.shortName,
      tla: t.tla,
      crest: t.crest,
      address: t.address ?? "",
      website: t.website ?? "",
      founded: t.founded ?? 0,
      clubColors: t.clubColors ?? "",
      venue: t.venue ?? "",
      coach: t.coach ?? null,
      squad: (t.squad ?? []).map((p) => ({
        id: p.id,
        name: p.name,
        position: p.position,
        dateOfBirth: p.dateOfBirth,
        nationality: p.nationality,
      })),
    }));
    setCache(cacheKey, teams, CACHE_TTL_MS);
    return teams;
  }

  return [];
}

export async function getTeamById(id: number): Promise<TeamDetail | null> {
  const teams = await getTeams();
  return teams.find((t) => t.id === id) ?? null;
}

export async function getTeamByName(name: string): Promise<TeamDetail | null> {
  const teams = await getTeams();
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  return teams.find((t) => normalize(t.name) === normalize(name)) ?? null;
}

export async function getTeamMatches(teamId: number): Promise<Match[]> {
  const cacheKey = `team-matches-${teamId}`;
  const cached = getCached<Match[]>(cacheKey);
  if (cached) return cached;

  const data = await dedupedFetch<FDMatchResponse | null>(cacheKey, () =>
    fetchJSON<FDMatchResponse>(`/teams/${teamId}/matches`)
  );

  if (data?.matches) {
    const matches = data.matches.map(mapMatch);
    setCache(cacheKey, matches, CACHE_TTL_MS);
    return matches;
  }

  return [];
}

function teamSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export { teamSlug };
