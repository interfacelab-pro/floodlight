import { getCached, setCache } from "./cache";
import { API_BASE, WORLD_CUP_COMPETITION_ID, CACHE_TTL_MS } from "./constants";
import type { Match, GroupData, ScoreDetail, Referee, Goal, ScorerEntry } from "./types";
import { matchTeamPairFromSlug } from "./utils";

const KEY = process.env.FOOTBALL_DATA_KEY;

async function fetchJSON<T>(endpoint: string, signal?: AbortSignal): Promise<T | null> {
  if (!KEY) return null;
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { "X-Auth-Token": KEY },
      next: { revalidate: 60 },
      signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function parseStatus(raw: string): Match["status"] {
  if (raw === "IN_PLAY" || raw === "PAUSED") return "live";
  if (raw === "FINISHED") return "finished";
  return "scheduled";
}

function computeMinute(utcDate: string, rawStatus: string): number | null {
  if (rawStatus !== "IN_PLAY") return null;
  const kickoff = new Date(utcDate).getTime();
  const elapsed = (Date.now() - kickoff) / 60000;
  if (elapsed < 0) return null;
  if (elapsed < 45) return Math.floor(elapsed);
  if (elapsed < 60) return 45;
  return Math.min(Math.floor(elapsed - 15), 90);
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
  const cached = getCached<Match[]>(cacheKey);
  if (cached) return cached;

  const data = await fetchJSON<FDMatchResponse>(
    `/competitions/${WORLD_CUP_COMPETITION_ID}/matches`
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
    minute: computeMinute(m.utcDate, m.status),
    homeTeam: { id: m.homeTeam.id, name: m.homeTeam.name, crest: m.homeTeam.crest },
    awayTeam: { id: m.awayTeam.id, name: m.awayTeam.name, crest: m.awayTeam.crest },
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
  const cached = getCached<GroupData[]>(cacheKey);
  if (cached) return cached;

  const data = await fetchJSON<FDStandingsResponse>(
    `/competitions/${WORLD_CUP_COMPETITION_ID}/standings`
  );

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

  const data = await fetchJSON<FDScorersResponse>(
    `/competitions/${WORLD_CUP_COMPETITION_ID}/scorers`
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

export async function getMatchById(id: string): Promise<Match | null> {
  const cacheKey = `match-${id}`;
  const cached = getCached<Match>(cacheKey);
  if (cached) return cached;

  const fixtures = await getFixtures();
  const fromFixtures = fixtures.find((m) => m.id.toString() === id) ?? null;
  if (fromFixtures) {
    setCache(cacheKey, fromFixtures, CACHE_TTL_MS);
    return fromFixtures;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  const data = await fetchJSON<FDMatch>(`/matches/${id}`, controller.signal);
  clearTimeout(timeout);
  if (data?.id) {
    const match = mapMatch(data);
    setCache(cacheKey, match, CACHE_TTL_MS);
    return match;
  }

  return null;
}

export async function getMatchBySlug(slug: string): Promise<Match | null> {
  const fixtures = await getFixtures();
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
  if (candidates.length === 1) return candidates[0];

  const live = candidates.find((m) => m.status === "live");
  if (live) return live;
  const upcoming = candidates.find((m) => m.status === "scheduled");
  if (upcoming) return upcoming;
  return candidates.sort(
    (a, b) => new Date(b.utcDate).getTime() - new Date(a.utcDate).getTime()
  )[0];
}
