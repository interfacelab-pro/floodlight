import { getCached, setCache } from "./cache";
import { IO_API_BASE } from "./constants";
import type { IoExtra } from "./types";

const IO_CACHE_TTL = 120_000;

const KEY = process.env.FOOTBALL_DATA_IO_KEY;

interface IoTeam {
  team_id: number;
  team_name: string;
  team_logo: string;
}

interface IoScore {
  home: number;
  away: number;
  total_goals: number;
}

interface IoXg {
  home: number;
  away: number;
  total: number;
}

interface IoOdds {
  home_win: number;
  draw: number;
  away_win: number;
}

interface IoProbabilities {
  home_win: number;
  draw: number;
  away_win: number;
}

interface IoVenue {
  stadium_name: string;
  stadium_location: string;
}

interface IoMatch {
  match_id: number;
  match_date: string;
  date_unix: number;
  status: string;
  round_id: number;
  game_week: number;
  league: { league_id: number; name: string; country: string; competition_name: string; image: string };
  season: { season_id: number; year: number };
  home_team: IoTeam;
  away_team: IoTeam;
  score: IoScore;
  xg: IoXg;
  odds: IoOdds;
  probabilities: IoProbabilities;
  venue: IoVenue;
}

interface IoTodaysResponse {
  success: boolean;
  data: { date: string; matches: IoMatch[] };
  meta: Record<string, unknown>;
}

export async function getIoTodaysFixtures(): Promise<IoMatch[]> {
  if (!KEY) return [];

  const cacheKey = "io-today";
  const cached = getCached<IoMatch[]>(cacheKey);
  if (cached) return cached;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5_000);
    const res = await fetch(`${IO_API_BASE}/fixtures/today`, {
      headers: { Authorization: `Bearer ${KEY}` },
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return [];
    const json = (await res.json()) as IoTodaysResponse;
    if (!json.success) return [];
    const matches = json.data?.matches ?? [];
    setCache(cacheKey, matches, IO_CACHE_TTL);
    return matches;
  } catch {
    return [];
  }
}

function dateOnly(dateStr: string): string {
  return dateStr.split(" ")[0] ?? dateStr;
}

function stripAccents(s: string): string {
  return s.normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function normalizeName(name: string): string {
  return stripAccents(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

export function matchIoExtra(
  ioMatches: IoMatch[],
  homeName: string,
  awayName: string,
  matchDate: string
): IoExtra | null {
  const date = matchDate.split("T")[0] ?? matchDate;

  const match = ioMatches.find((m) => {
    const mDate = dateOnly(m.match_date);
    if (mDate !== date) return false;
    return (
      normalizeName(m.home_team.team_name) === normalizeName(homeName) &&
      normalizeName(m.away_team.team_name) === normalizeName(awayName)
    );
  });

  if (!match) return null;

  return {
    xg: match.xg
      ? { home: match.xg.home, away: match.xg.away, total: match.xg.total }
      : null,
    odds: match.odds
      ? { homeWin: match.odds.home_win, draw: match.odds.draw, awayWin: match.odds.away_win }
      : null,
    probabilities: match.probabilities
      ? { homeWin: match.probabilities.home_win, draw: match.probabilities.draw, awayWin: match.probabilities.away_win }
      : null,
  };
}
