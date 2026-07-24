import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTeams } from "@/lib/api";
import { getLeagueBySlug } from "@/lib/constants";
import { teamNameToSlug, cleanTeamName } from "@/lib/utils";
import ClientLink from "@/components/ClientLink";

export const revalidate = 86400;

const BASE_URL = "https://playfloodlight.com";

interface Props {
  params: Promise<{ league: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) return { title: "Teams — Floodlight" };
  return {
    title: `${config.name} Teams — Floodlight`,
    description: `Browse all teams in the ${config.name}. View squad rosters, player details, and more.`,
    alternates: { canonical: `${BASE_URL}/${config.slug}/teams` },
    openGraph: {
      title: `${config.name} Teams — Floodlight`,
      description: `Browse all teams in the ${config.name}.`,
      type: "website",
    },
  };
}

export default async function LeagueTeamsPage({ params }: Props) {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) notFound();

  const teams = await getTeams(false, config.id);

  if (teams.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
        <div className="mb-8 animate-fade-up">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
            {config.name}
          </span>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Teams
          </h1>
          <p className="mt-2 text-sm text-stone-400 sm:text-base">
            Team data is not available yet. Check back closer to the season.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          {config.name}
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Teams
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          {teams.length} teams
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {teams
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((team, i) => (
            <ClientLink
              key={team.id}
              href={`/${config.slug}/teams/${teamNameToSlug(team.name)}`}
              className="card-lift animate-fade-up rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-all"
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <div className="flex items-center gap-4">
                {team.crest ? (
                  <img src={team.crest} alt="" className="h-10 w-10 shrink-0 object-contain" />
                ) : (
                  <div className="h-10 w-10 shrink-0 rounded-full border border-[var(--line)]" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate font-[family-name:var(--font-display)] text-base font-bold text-[var(--foreground)]">
                    {cleanTeamName(team.name)}
                  </div>
                  <div className="flex items-center gap-x-3 text-xs text-stone-400">
                    <span className="shrink-0">{team.squad.length} players</span>
                    {team.founded > 0 && <span className="shrink-0">Founded {team.founded}</span>}
                    {team.venue && <span className="truncate min-w-0">{team.venue}</span>}
                  </div>
                </div>
              </div>
            </ClientLink>
          ))}
      </div>
    </div>
  );
}
