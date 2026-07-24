import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTeams, getFixtures } from "@/lib/api";
import { getLeagueBySlug } from "@/lib/constants";
import { teamNameToSlug, teamFromSlug, matchSlug, cleanTeamName } from "@/lib/utils";
import ClientLink from "@/components/ClientLink";
import Link from "next/link";

export const revalidate = 86400;

interface Props {
  params: Promise<{ league: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { league, slug } = await params;
  const config = getLeagueBySlug(league);
  if (!config) return { title: "Team — Floodlight" };
  const teams = await getTeams(false, config.id);
  const match = teamFromSlug(slug, teams);
  if (!match) return { title: "Team Not Found — Floodlight" };
  return {
    title: `${match.name} — ${config.shortName} — Floodlight`,
    description: `Full squad roster, player details, and match schedule for ${match.name} in the ${config.name}.`,
    alternates: { canonical: `https://playfloodlight.com/${config.slug}/teams/${slug}` },
    openGraph: {
      title: `${match.name} — ${config.shortName} — Floodlight`,
      description: `Full squad roster, player details, and match schedule for ${match.name}.`,
      type: "article",
    },
  };
}

const POSITION_ORDER: Record<string, number> = {
  GOALKEEPER: 0,
  DEFENDER: 1,
  MIDFIELDER: 2,
  FORWARD: 3,
};

function positionLabel(pos: string): string {
  const map: Record<string, string> = {
    GOALKEEPER: "GK",
    DEFENDER: "DF",
    MIDFIELDER: "MF",
    FORWARD: "FW",
  };
  return map[pos] ?? pos;
}

function stageLabel(stage: string): string {
  const map: Record<string, string> = {
    REGULAR_SEASON: "",
    GROUP_STAGE: "League",
    LAST_32: "Round of 32",
    LAST_16: "Round of 16",
    QUARTER_FINALS: "Quarter-finals",
    SEMI_FINALS: "Semi-finals",
    THIRD_PLACE: "Third Place",
    FINAL: "Final",
  };
  return map[stage] ?? stage;
}

export default async function LeagueTeamDetailPage({ params }: Props) {
  const { league, slug } = await params;
  const config = getLeagueBySlug(league);
  if (!config) notFound();

  const teams = await getTeams(false, config.id);
  const fixtures = await getFixtures(false, config.id);
  const match = teamFromSlug(slug, teams);
  if (!match) notFound();

  const team = teams.find((t) => t.name === match.name)!;
  const sortedSquad = [...team.squad].sort((a, b) => {
    const pa = POSITION_ORDER[a.position] ?? 99;
    const pb = POSITION_ORDER[b.position] ?? 99;
    if (pa !== pb) return pa - pb;
    return a.name.localeCompare(b.name);
  });

  const teamMatches = fixtures.filter(
    (m) => m.homeTeam.id === team.id || m.awayTeam.id === team.id
  ).sort((a, b) => a.utcDate.localeCompare(b.utcDate));

  const matchSuffix = String(config.id);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    name: team.name,
    alternateName: team.shortName || undefined,
    identifier: team.tla || undefined,
    foundingDate: team.founded > 0 ? String(team.founded) : undefined,
    location: team.address || undefined,
    url: team.website || undefined,
    memberOf: {
      "@type": "SportsEvent",
      name: config.name,
    },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-6 animate-fade-up">
        <ClientLink
          href={`/${config.slug}/teams`}
          className="inline-flex items-center gap-1 text-xs text-stone-400 hover:text-stone-200 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
          </svg>
          All Teams
        </ClientLink>
      </div>

      <div className="animate-fade-up rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-10" style={{ animationDelay: "50ms" }}>
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
          {team.crest ? (
            <img src={team.crest} alt="" className="h-28 w-28 shrink-0 object-contain sm:h-36 sm:w-36" />
          ) : (
            <div className="h-28 w-28 shrink-0 rounded-full border-2 border-[var(--line)] sm:h-36 sm:w-36" />
          )}
          <div className="text-left">
            <div className="flex flex-wrap items-baseline justify-start gap-3">
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                {cleanTeamName(team.name)}
              </h1>
              {team.tla && (
                <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-stone-300">
                  {team.tla}
                </span>
              )}
            </div>
            {team.shortName && team.shortName !== team.name && (
              <p className="mt-1 text-sm text-stone-500">{team.shortName}</p>
            )}
              <div className="mt-2 flex flex-wrap justify-start gap-x-4 gap-y-1">
                {team.founded > 0 && (
                  <p className="text-sm text-stone-300">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-500">Founded </span>
                    {team.founded}
                  </p>
                )}
                {team.venue && (
                  <p className="text-sm text-stone-300">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-500">Venue </span>
                    {team.venue}
                  </p>
                )}
              </div>
            {team.website && (
              <a
                href={team.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs text-stone-400 underline decoration-stone-600 underline-offset-2 transition-colors hover:text-stone-200 hover:decoration-stone-400"
              >
                Official website
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Squad */}
      <div className="mt-6 animate-fade-up" style={{ animationDelay: "100ms" }}>
        <h2 className="mb-3 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--foreground)]">
          Squad
        </h2>
        {sortedSquad.length === 0 ? (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center text-sm text-stone-400">
            Squad data not yet available.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-[var(--line)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface-2)] text-left text-xs uppercase tracking-wider text-stone-400">
                  <th className="px-4 py-2.5 font-medium">Player</th>
                  <th className="px-4 py-2.5 font-medium hidden sm:table-cell">Position</th>
                  <th className="px-4 py-2.5 font-medium hidden sm:table-cell">Date of Birth</th>
                  <th className="px-4 py-2.5 font-medium text-right">Nationality</th>
                </tr>
              </thead>
              <tbody>
                {sortedSquad.map((p, i) => (
                  <tr
                    key={p.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-2.5 font-medium text-stone-100">{p.name}</td>
                    <td className="px-4 py-2.5 text-stone-400 hidden sm:table-cell">
                      {positionLabel(p.position)}
                    </td>
                    <td className="px-4 py-2.5 text-stone-400 hidden sm:table-cell">
                      {p.dateOfBirth ? new Date(p.dateOfBirth).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                    </td>
                    <td className="px-4 py-2.5 text-right text-stone-400">{p.nationality}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="border-t border-[var(--line)]/30 bg-[var(--surface-2)] px-4 py-2 text-xs text-stone-500">
              {sortedSquad.length} players
            </div>
          </div>
        )}
      </div>

      {/* Matches */}
      <div className="mt-8 animate-fade-up" style={{ animationDelay: "150ms" }}>
        <h2 className="mb-3 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--foreground)]">
          Matches
        </h2>
        {teamMatches.length === 0 ? (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center text-sm text-stone-400">
            No matches scheduled yet.
          </div>
        ) : (
          <div className="grid gap-2">
            {teamMatches.map((m, i) => {
              const isHome = m.homeTeam.id === team.id;
              const opponent = isHome ? m.awayTeam : m.homeTeam;
              const hasScore = m.homeScore !== null && m.awayScore !== null;
              const teamScore = isHome ? m.homeScore : m.awayScore;
              const oppScore = isHome ? m.awayScore : m.homeScore;
              const won = hasScore && teamScore !== null && oppScore !== null && teamScore > oppScore;
              const lost = hasScore && teamScore !== null && oppScore !== null && teamScore < oppScore;
              const isLive = m.status === "live";

              return (
                <Link
                  key={m.id}
                  href={`/${config.slug}/match/${matchSlug(m, matchSuffix)}`}
                  className={`card-lift animate-fade-up flex items-center gap-3 rounded-xl border bg-[var(--surface)] px-4 py-3 ${
                    isLive
                      ? "border-green-500/40 glow-live"
                      : "border-[var(--line)]"
                  }`}
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    {opponent.crest ? (
                      <img src={opponent.crest} alt="" className="h-6 w-6 shrink-0 object-contain" />
                    ) : (
                      <div className="h-6 w-6 shrink-0 rounded-full border border-[var(--line)]" />
                    )}
                    <span className="truncate text-sm font-medium text-stone-200">
                      {isHome ? "vs" : "at"} {cleanTeamName(opponent.name)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[var(--surface-2)] px-2 py-0.5 text-[10px] font-medium uppercase text-stone-500">
                      {stageLabel(m.stage)}
                    </span>

                    {isLive ? (
                      <span className="flex items-center gap-1 text-xs font-semibold text-green-400">
                        <span className="live-dot h-1.5 w-1.5 rounded-full bg-green-400" />
                        {hasScore ? `${teamScore}-${oppScore}` : "LIVE"}
                      </span>
                    ) : hasScore ? (
                      <span className={`text-sm font-bold tabular-nums ${
                        won ? "text-green-400" : lost ? "text-red-400" : "text-stone-300"
                      }`}>
                        {teamScore}-{oppScore}
                      </span>
                    ) : (
                      <span className="text-xs text-stone-400">
                        {new Date(m.utcDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
