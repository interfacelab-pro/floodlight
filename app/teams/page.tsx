import type { Metadata } from "next";
import { getTeams } from "@/lib/api";
import { LEAGUES, getDefaultActiveLeague } from "@/lib/constants";
import type { LeagueConfig } from "@/lib/constants";
import TeamsContent from "@/components/TeamsContent";

const CLUB_LEAGUES: LeagueConfig[] = LEAGUES.filter((l) => l.type === "LEAGUE");

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Teams — Floodlight",
  description: "Browse squads and rosters across top football leagues.",
  alternates: { canonical: "https://playfloodlight.com/teams" },
  openGraph: {
    title: "Teams — Floodlight",
    description: "Browse squads and rosters across top football leagues.",
    type: "website",
  },
};

export default async function TeamsPage() {
  const defaultConfig = getDefaultActiveLeague();
  const defaultTeams = await getTeams(false, defaultConfig.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Teams
        </h1>
      </div>
      <TeamsContent
        leagues={CLUB_LEAGUES}
        defaultLeague={defaultConfig.slug}
        initialLeague={defaultConfig}
        initialTeams={defaultTeams}
      />
    </div>
  );
}
