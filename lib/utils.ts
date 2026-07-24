import type { Match } from "./types";

const TIME_OPTS: Intl.DateTimeFormatOptions = { hour: "2-digit", minute: "2-digit", hour12: true };

export function formatMatchTime(utcDate: string, fallback: string): string {
  if (!utcDate) return fallback;
  try {
    return new Date(utcDate).toLocaleTimeString([], TIME_OPTS);
  } catch { return fallback; }
}

export function formatMatchDate(utcDate: string, fallback: string): string {
  if (!utcDate) return fallback;
  try {
    return new Date(utcDate).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
  } catch { return fallback; }
}

export function matchSlug(match: Match, suffix = "2026"): string {
  const home = match.homeTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const away = match.awayTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${match.id}-${home}-vs-${away}-${suffix}`;
}

export function matchTeamPairFromSlug(slug: string): { home: string; away: string } | null {
  const cleaned = slug.replace(/^\d+-/, "");
  const withoutSuffix = cleaned.replace(/-\d{4}$/, "");
  const parts = withoutSuffix.split("-vs-");
  if (parts.length !== 2) return null;
  const normalize = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { home: normalize(parts[0]), away: normalize(parts[1]) };
}

export function cleanTeamName(name: string): string {
  return name.replace(/\s+(FC|AFC)$/, "");
}

export function teamNameToSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function teamFromSlug(slug: string, teams: { name: string }[]): { name: string } | undefined {
  return teams.find((t) => teamNameToSlug(t.name) === slug);
}
