import type { Metadata } from "next";
import { getFixtures } from "@/lib/api";
import { LEAGUES, isLeagueActive, formatStartDate } from "@/lib/constants";
import type { LeagueConfig } from "@/lib/constants";
import type { Match } from "@/lib/types";
import AllFixtures from "@/components/AllFixtures";
import NewsletterSignup from "@/components/NewsletterSignup";

export const revalidate = 30;

const BASE_URL = "https://playfloodlight.com";

export const metadata: Metadata = {
  alternates: { canonical: BASE_URL },
};

interface LeagueMatches {
  league: LeagueConfig;
  matches: Match[];
}

const CLUB_LEAGUES = LEAGUES.filter((l) => l.type === "LEAGUE");
const ACTIVE_LEAGUES = CLUB_LEAGUES.filter((l) => isLeagueActive(l));
const UPCOMING_LEAGUES = CLUB_LEAGUES.filter((l) => !isLeagueActive(l));

export default async function Home() {
  const leagueData: LeagueMatches[] = [];

  for (const league of ACTIVE_LEAGUES) {
    if (leagueData.length > 0) {
      await new Promise((r) => setTimeout(r, 200));
    }
    try {
      const matches = await getFixtures(false, league.id);
      if (matches.length > 0) {
        leagueData.push({ league, matches });
      }
    } catch {
      // skip league on failure
    }
  }

  const upcomingInfo = UPCOMING_LEAGUES.map((l) => ({
    slug: l.slug,
    startDateLabel: formatStartDate(l),
  }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Matches
        </h1>
        <p className="mt-1 text-sm text-stone-400">
          All leagues &middot; Sorted by kickoff time
        </p>
      </div>

      <AllFixtures
        leagueData={leagueData}
        allLeagues={CLUB_LEAGUES}
        upcomingInfo={upcomingInfo}
      />

      <div className="mt-12 animate-fade-up">
        <NewsletterSignup />
      </div>
    </div>
  );
}
