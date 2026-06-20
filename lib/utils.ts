import type { Match } from "./types";

export function matchSlug(match: Match): string {
  const home = match.homeTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const away = match.awayTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${match.id}-${home}-vs-${away}-2026`;
}

export function matchTeamPairFromSlug(slug: string): { home: string; away: string } | null {
  const cleaned = slug.replace(/^\d+-/, "");
  const withoutSuffix = cleaned.replace(/-2026$/, "");
  const parts = withoutSuffix.split("-vs-");
  if (parts.length !== 2) return null;
  const normalize = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { home: normalize(parts[0]), away: normalize(parts[1]) };
}
