import type { Metadata } from "next";
import { getStandings } from "@/lib/api";
import { LEAGUES, getDefaultActiveLeague } from "@/lib/constants";
import type { LeagueConfig } from "@/lib/constants";
import StandingsContent from "@/components/StandingsContent";

const CLUB_LEAGUES: LeagueConfig[] = LEAGUES.filter((l) => l.type === "LEAGUE");

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Standings — Floodlight",
  description: "League standings and tables for top football leagues.",
  alternates: { canonical: "https://playfloodlight.com/standings" },
  openGraph: {
    title: "Standings — Floodlight",
    description: "League standings and tables for top football leagues.",
    type: "website",
  },
};

export default async function StandingsPage() {
  const defaultConfig = getDefaultActiveLeague();
  const defaultGroups = await getStandings(defaultConfig.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Standings
        </h1>
      </div>
      <StandingsContent
        leagues={CLUB_LEAGUES}
        defaultLeague={defaultConfig.slug}
        initialLeague={defaultConfig}
        initialGroups={defaultGroups}
      />
    </div>
  );
}
