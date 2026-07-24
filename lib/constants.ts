export const API_BASE = "https://api.football-data.org/v4";

export const WORLD_CUP_COMPETITION_ID = 2000;

export const CACHE_TTL_FIXTURES = 30_000;
export const CACHE_TTL_STANDINGS = 300_000;
export const CACHE_TTL_SCORERS = 600_000;

export const GROUPS = [
  "A", "B", "C", "D", "E", "F",
  "G", "H", "I", "J", "K", "L",
];

export interface LeagueConfig {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  emblem: string;
  region: string;
  type: "LEAGUE" | "CUP";
  startDate: string; // ISO date string (YYYY-MM-DD) — when the season starts
}

export const LEAGUES: LeagueConfig[] = [
  { id: 2021, slug: "premier-league", name: "Premier League", shortName: "Premier League", emblem: "https://crests.football-data.org/PL.png", region: "Europe", type: "LEAGUE", startDate: "2026-08-22" },
  { id: 2014, slug: "la-liga", name: "La Liga", shortName: "La Liga", emblem: "https://crests.football-data.org/laliga.png", region: "Europe", type: "LEAGUE", startDate: "2026-08-16" },
  { id: 2019, slug: "serie-a", name: "Serie A", shortName: "Serie A", emblem: "", region: "Europe", type: "LEAGUE", startDate: "2026-08-23" },
  { id: 2002, slug: "bundesliga", name: "Bundesliga", shortName: "Bundesliga", emblem: "https://crests.football-data.org/BL1.png", region: "Europe", type: "LEAGUE", startDate: "2026-08-22" },
  { id: 2015, slug: "ligue-1", name: "Ligue 1", shortName: "Ligue 1", emblem: "https://crests.football-data.org/FL1.png", region: "Europe", type: "LEAGUE", startDate: "2026-08-16" },
  { id: 2003, slug: "eredivisie", name: "Eredivisie", shortName: "Eredivisie", emblem: "https://crests.football-data.org/ED.png", region: "Europe", type: "LEAGUE", startDate: "2026-08-09" },
  { id: 2017, slug: "primeira-liga", name: "Primeira Liga", shortName: "Primeira Liga", emblem: "https://crests.football-data.org/PPL.png", region: "Europe", type: "LEAGUE", startDate: "2026-08-09" },
  { id: 2016, slug: "championship", name: "Championship", shortName: "Championship", emblem: "https://crests.football-data.org/ELC.png", region: "Europe", type: "LEAGUE", startDate: "2026-08-01" },
  { id: 2013, slug: "brasileirao", name: "Campeonato Brasileiro Série A", shortName: "Brasileirão", emblem: "https://crests.football-data.org/bsa.png", region: "South America", type: "LEAGUE", startDate: "2026-03-29" },
  { id: 2000, slug: "worldcup-2026", name: "FIFA World Cup 2026", shortName: "World Cup", emblem: "https://crests.football-data.org/wm26.png", region: "World", type: "CUP", startDate: "2026-06-11" },
];

export const DEFAULT_LEAGUE = "premier-league";

const LEAGUE_WARM_DAYS = 3;

export function isLeagueActive(league: LeagueConfig, now = new Date()): boolean {
  const start = new Date(league.startDate + "T00:00:00Z");
  const windowStart = new Date(start);
  windowStart.setDate(windowStart.getDate() - LEAGUE_WARM_DAYS);
  return now >= windowStart;
}

export function formatStartDate(league: LeagueConfig): string {
  try {
    return new Date(league.startDate + "T00:00:00Z").toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  } catch {
    return "soon";
  }
}

export function getDefaultActiveLeague(): LeagueConfig {
  const clubLeagues = LEAGUES.filter((l) => l.type === "LEAGUE");
  return clubLeagues.find((l) => isLeagueActive(l)) ?? clubLeagues.find((l) => l.slug === DEFAULT_LEAGUE)!;
}

export function getLeagueBySlug(slug: string): LeagueConfig | undefined {
  return LEAGUES.find((l) => l.slug === slug);
}

export function getLeagueByCompetitionId(id: number): LeagueConfig | undefined {
  return LEAGUES.find((l) => l.id === id);
}
