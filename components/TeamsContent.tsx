"use client";

import { useState } from "react";
import type { LeagueConfig } from "@/lib/constants";
import type { TeamDetail } from "@/lib/types";
import { teamNameToSlug, cleanTeamName } from "@/lib/utils";
import ClientLink from "./ClientLink";

interface TeamsContentProps {
  leagues: LeagueConfig[];
  defaultLeague: string;
  initialLeague: LeagueConfig;
  initialTeams: TeamDetail[];
}

export default function TeamsContent({ leagues, defaultLeague, initialLeague, initialTeams }: TeamsContentProps) {
  const [selectedSlug, setSelectedSlug] = useState(defaultLeague);
  const [teams, setTeams] = useState<TeamDetail[]>(initialTeams);
  const [loading, setLoading] = useState(false);
  const [currentLeague, setCurrentLeague] = useState(initialLeague);

  async function switchLeague(slug: string) {
    setSelectedSlug(slug);
    const league = leagues.find((l) => l.slug === slug);
    if (!league) return;
    setCurrentLeague(league);
    setLoading(true);
    try {
      const res = await fetch(`/api/teams?league=${slug}`);
      const data = await res.json();
      if (Array.isArray(data)) setTeams(data);
    } catch {
      // keep old data
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* League switcher */}
      <div className="animate-fade-up">
        <select
          value={selectedSlug}
          onChange={(e) => switchLeague(e.target.value)}
          className="sm:hidden block w-full cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--surface)] py-2.5 px-4 pr-10 text-xs font-semibold text-stone-200"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23a8a29e' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 0.75rem center", backgroundSize: "1rem", WebkitAppearance: "none", MozAppearance: "none", appearance: "none" }}
        >
          {leagues.map((league) => (
            <option key={league.slug} value={league.slug}>
              {league.shortName}
            </option>
          ))}
        </select>

        <div className="hidden sm:flex flex-wrap gap-1.5">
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
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-stone-400 border-t-transparent" />
        </div>
      ) : teams.length === 0 ? (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm text-stone-400">
          Team data not available for {currentLeague.name}.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teams
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((team, i) => (
              <ClientLink
                key={team.id}
                href={`/${selectedSlug}/teams/${teamNameToSlug(team.name)}`}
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
      )}
    </div>
  );
}
