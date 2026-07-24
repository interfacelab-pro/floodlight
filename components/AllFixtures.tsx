"use client";

import { useState, useMemo, useEffect } from "react";
import type { Match } from "@/lib/types";
import type { LeagueConfig } from "@/lib/constants";
import MatchCard from "./MatchCard";

interface LeagueMatches {
  league: LeagueConfig;
  matches: Match[];
}

interface UpcomingLeague {
  slug: string;
  startDateLabel: string;
}

interface AllFixturesProps {
  leagueData: LeagueMatches[];
  allLeagues?: LeagueConfig[];
  upcomingInfo?: UpcomingLeague[];
}

const UPCOMING_BATCH = 10;
const UPCOMING_INITIAL = 5;
const RECENT_BATCH = 10;
const RECENT_INITIAL = 5;

export default function AllFixtures({ leagueData, allLeagues, upcomingInfo }: AllFixturesProps) {
  const [selectedLeague, setSelectedLeague] = useState<string | null>(null);
  const [upcomingMax, setUpcomingMax] = useState(UPCOMING_INITIAL);
  const [recentMax, setRecentMax] = useState(RECENT_INITIAL);

  const leagueMap = useMemo(() => {
    const map = new Map<string, UpcomingLeague>();
    if (upcomingInfo) {
      for (const u of upcomingInfo) {
        map.set(u.slug, u);
      }
    }
    return map;
  }, [upcomingInfo]);

  const tabs = allLeagues ?? leagueData.map((d) => d.league);
  const selectedIsUpcoming = selectedLeague ? leagueMap.has(selectedLeague) : false;

  useEffect(() => {
    setUpcomingMax(UPCOMING_INITIAL);
    setRecentMax(RECENT_INITIAL);
  }, [selectedLeague]);

  const allMatches = useMemo(() => {
    const flat = leagueData.flatMap(({ league, matches }) =>
      matches.map((m) => ({ ...m, _leagueSlug: league.slug, _competitionId: league.id, _leagueName: league.shortName }))
    );
    flat.sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
    return flat;
  }, [leagueData]);

  const filtered = useMemo(() => {
    if (!selectedLeague) return allMatches;
    return allMatches.filter((m) => m._leagueSlug === selectedLeague);
  }, [allMatches, selectedLeague]);

  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);

  const threeHoursAgo = Date.now() - 3 * 60 * 60 * 1000;
  const upcoming = filtered.filter((m) => {
    if (m.status === "live") return false;
    if (m.status === "finished") return false;
    const matchTime = new Date(m.utcDate).getTime();
    if (!isNaN(matchTime) && matchTime < threeHoursAgo) return false;
    return true;
  });

  const live = filtered.filter((m) => m.status === "live");
  const recentResults = filtered.filter((m) => m.status === "finished").reverse();

  return (
    <div className="space-y-6">
      {/* League filter */}
      <div className="animate-fade-up">
        {/* Mobile dropdown */}
        <select
          value={selectedLeague ?? ""}
          onChange={(e) => setSelectedLeague(e.target.value || null)}
          className="sm:hidden block w-full cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--surface)] py-2.5 px-4 pr-10 text-xs font-semibold text-stone-200"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23a8a29e' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 0.75rem center", backgroundSize: "1rem", WebkitAppearance: "none", MozAppearance: "none", appearance: "none" }}
        >
          <option value="">All Leagues</option>
          {tabs.map((league) => (
            <option key={league.slug} value={league.slug}>
              {league.shortName}
            </option>
          ))}
        </select>

        {/* Desktop buttons */}
        <div className="hidden sm:flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedLeague(null)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
              !selectedLeague
                ? "bg-[var(--accent)] text-white shadow-sm"
                : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
            }`}
          >
            All
          </button>
          {tabs.map((league) => (
            <button
              key={league.slug}
              onClick={() => setSelectedLeague(league.slug)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                selectedLeague === league.slug
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
              }`}
            >
              {league.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Live now */}
      {live.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-green-400 sm:text-sm">
            <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
            Live Now
          </h2>
          <div className="space-y-2">
            {live.map((m) => (
              <div key={m.id}>
                <MatchCard match={m} leagueSlug={m._leagueSlug} competitionId={m._competitionId} leagueName={m._leagueName} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-400 sm:text-sm">
            Upcoming
            <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-stone-400">
              {upcoming.length}
            </span>
          </h2>
          <div className="space-y-2">
            {upcoming.slice(0, upcomingMax).map((m) => (
              <div key={m.id}>
                <MatchCard match={m} leagueSlug={m._leagueSlug} competitionId={m._competitionId} leagueName={m._leagueName} />
              </div>
            ))}
          </div>
          {upcomingMax < upcoming.length && (
            <div className="mt-5 flex justify-center">
              <button
                onClick={() => setUpcomingMax((n) => n + UPCOMING_BATCH)}
                className="cursor-pointer text-sm font-medium text-stone-400 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-stone-200 hover:decoration-stone-400"
              >
                Load more
              </button>
            </div>
          )}
        </section>
      )}

      {/* Recent Results */}
      {recentResults.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-400 sm:text-sm">
            Recent Results
            <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-stone-400">
              {recentResults.length}
            </span>
          </h2>
          <div className="space-y-2">
            {recentResults.slice(0, recentMax).map((m) => (
              <div key={m.id}>
                <MatchCard match={m} leagueSlug={m._leagueSlug} competitionId={m._competitionId} leagueName={m._leagueName} />
              </div>
            ))}
          </div>
          {recentMax < recentResults.length && (
            <div className="mt-5 flex justify-center">
              <button
                onClick={() => setRecentMax((n) => n + RECENT_BATCH)}
                className="cursor-pointer text-sm font-medium text-stone-400 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-stone-200 hover:decoration-stone-400"
              >
                Load more
              </button>
            </div>
          )}
        </section>
      )}

      {filtered.length === 0 && !selectedIsUpcoming && (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-stone-400">
          No matches found.
        </div>
      )}

      {selectedIsUpcoming && filtered.length === 0 && (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
          <p className="text-sm font-medium text-stone-200">
            Season hasn&apos;t started yet
          </p>
          <p className="mt-1 text-sm text-stone-400">
            Starts {leagueMap.get(selectedLeague!)?.startDateLabel}
          </p>
        </div>
      )}
    </div>
  );
}
