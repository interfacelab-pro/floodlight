"use client";

import { useState } from "react";
import type { LeagueConfig } from "@/lib/constants";
import type { GroupData } from "@/lib/types";
import LeagueTable from "./LeagueTable";
import GroupTable from "./GroupTable";

interface StandingsContentProps {
  leagues: LeagueConfig[];
  defaultLeague: string;
  initialLeague: LeagueConfig;
  initialGroups: GroupData[];
}

export default function StandingsContent({ leagues, defaultLeague, initialLeague, initialGroups }: StandingsContentProps) {
  const [selectedSlug, setSelectedSlug] = useState(defaultLeague);
  const [groups, setGroups] = useState<GroupData[]>(initialGroups);
  const [loading, setLoading] = useState(false);
  const [currentLeague, setCurrentLeague] = useState(initialLeague);

  async function switchLeague(slug: string) {
    setSelectedSlug(slug);
    const league = leagues.find((l) => l.slug === slug);
    if (!league) return;
    setCurrentLeague(league);
    setLoading(true);
    try {
      const res = await fetch(`/api/standings?league=${slug}`);
      const data = await res.json();
      if (Array.isArray(data)) setGroups(data);
    } catch {
      // keep old data
    } finally {
      setLoading(false);
    }
  }

  const isCup = currentLeague.type === "CUP";

  return (
    <div className="space-y-6">
      {/* League switcher */}
      <div className="flex flex-wrap gap-1.5 animate-fade-up">
        {leagues.map((league) => (
          <button
            key={league.slug}
            onClick={() => switchLeague(league.slug)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
              selectedSlug === league.slug
                ? "bg-[var(--accent)] text-white shadow-sm"
                : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
            }`}
          >
            {league.shortName}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-stone-400 border-t-transparent" />
        </div>
      ) : groups.length === 0 ? (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-stone-400">
          Standings not available yet for {currentLeague.name}.
        </div>
      ) : isCup ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {groups.map((g, i) => (
            <div key={g.group} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <GroupTable group={g.group} standings={g.standings} />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {groups.map((g) => (
            <LeagueTable key={g.group} standings={g.standings} leagueName={currentLeague.name} />
          ))}
        </div>
      )}
    </div>
  );
}
