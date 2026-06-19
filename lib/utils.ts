import type { Match } from "./types";

export function matchSlug(match: Match): string {
  const home = match.homeTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const away = match.awayTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${home}-vs-${away}-${match.id}`;
}

export function matchIdFromSlug(slug: string): string | null {
  const parts = slug.split("-");
  const last = parts[parts.length - 1];
  return /^\d+$/.test(last) ? last : null;
}
