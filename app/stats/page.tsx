import type { Metadata } from "next";
import { getTopScorers } from "@/lib/api";
import { LEAGUES, getDefaultActiveLeague } from "@/lib/constants";
import type { LeagueConfig } from "@/lib/constants";
import StatsContent from "@/components/StatsContent";

const CLUB_LEAGUES: LeagueConfig[] = LEAGUES.filter((l) => l.type === "LEAGUE");

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Top Scorers — Floodlight",
  description: "Top scorers leaderboard across top football leagues.",
  alternates: { canonical: "https://playfloodlight.com/stats" },
  openGraph: {
    title: "Top Scorers — Floodlight",
    description: "Top scorers leaderboard across top football leagues.",
    type: "website",
  },
};

export default async function StatsPage() {
  const defaultConfig = getDefaultActiveLeague();
  const defaultScorers = await getTopScorers(defaultConfig.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Top Scorers
        </h1>
      </div>
      <StatsContent
        leagues={CLUB_LEAGUES}
        defaultLeague={defaultConfig.slug}
        initialLeague={defaultConfig}
        initialScorers={defaultScorers}
      />
    </div>
  );
}
