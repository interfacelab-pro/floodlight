import type { Match } from "./types";

export function matchSlug(match: Match): string {
  try {
    const home = match.homeTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const away = match.awayTeam.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const slug = `${match.id}-${home}-vs-${away}-2026`;
    console.log("[MATCHSLUG_DEBUG] generated slug:", slug, "from match:", JSON.stringify({ id: match.id, homeTeam: match.homeTeam?.name, awayTeam: match.awayTeam?.name }));
    return slug;
  } catch (err) {
    console.error("[MATCHSLUG_DEBUG] ERROR generating slug:", err, "match:", JSON.stringify(match));
    return "error-slug";
  }
}

export function matchTeamPairFromSlug(slug: string): { home: string; away: string } | null {
  const cleaned = slug.replace(/^\d+-/, "");
  const withoutSuffix = cleaned.replace(/-2026$/, "");
  const parts = withoutSuffix.split("-vs-");
  if (parts.length !== 2) return null;
  const normalize = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { home: normalize(parts[0]), away: normalize(parts[1]) };
}
