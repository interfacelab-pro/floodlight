import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStandings } from "@/lib/api";
import { getLeagueBySlug } from "@/lib/constants";
import LeagueTable from "@/components/LeagueTable";

export const revalidate = 300;

const BASE_URL = "https://playfloodlight.com";

interface Props {
  params: Promise<{ league: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) return { title: "Standings — Floodlight" };
  return {
    title: `${config.name} Standings — Floodlight`,
    description: `Live ${config.name} standings, league table with points, goal difference, and form.`,
    alternates: { canonical: `${BASE_URL}/${config.slug}/standings` },
    openGraph: {
      title: `${config.name} Standings — Floodlight`,
      description: `Live ${config.name} standings.`,
      type: "website",
    },
  };
}

export default async function LeagueStandingsPage({ params }: Props) {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) notFound();

  const groups = await getStandings(config.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          {config.name}
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Standings
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          League table — {groups.length > 0 ? `${groups[0].standings.length} teams` : "No data yet"}
        </p>
      </div>

      <div className="space-y-4 animate-fade-up">
        {groups.length === 0 ? (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-stone-400">
            Standings are not available yet. Check back when the season starts.
          </div>
        ) : (
          groups.map((g) => (
            <LeagueTable key={g.group} standings={g.standings} leagueName={config.name} />
          ))
        )}
      </div>
    </div>
  );
}
