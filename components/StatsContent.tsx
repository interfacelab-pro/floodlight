"use client";

import { useState } from "react";
import type { LeagueConfig } from "@/lib/constants";
import type { ScorerEntry } from "@/lib/types";

interface StatsContentProps {
  leagues: LeagueConfig[];
  defaultLeague: string;
  initialLeague: LeagueConfig;
  initialScorers: ScorerEntry[];
}

export default function StatsContent({ leagues, defaultLeague, initialLeague, initialScorers }: StatsContentProps) {
  const [selectedSlug, setSelectedSlug] = useState(defaultLeague);
  const [scorers, setScorers] = useState<ScorerEntry[]>(initialScorers);
  const [loading, setLoading] = useState(false);
  const [currentLeague, setCurrentLeague] = useState(initialLeague);

  async function switchLeague(slug: string) {
    setSelectedSlug(slug);
    const league = leagues.find((l) => l.slug === slug);
    if (!league) return;
    setCurrentLeague(league);
    setLoading(true);
    try {
      const res = await fetch(`/api/scorers?league=${slug}`);
      const data = await res.json();
      if (Array.isArray(data)) setScorers(data);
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
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] animate-fade-up">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--line)] bg-white/[0.03] text-[10px] text-stone-400 sm:text-xs">
                <th className="px-2 py-2 text-left font-medium sm:px-4 sm:py-3">#</th>
                <th className="px-2 py-2 text-left font-medium sm:px-4 sm:py-3">Player</th>
                <th className="px-2 py-2 text-left font-medium sm:px-4 sm:py-3">Team</th>
                <th className="px-1.5 py-2 text-center font-medium sm:px-3 sm:py-3">Goals</th>
                <th className="hidden px-1.5 py-2 text-center font-medium sm:table-cell sm:px-3 sm:py-3">Assists</th>
                <th className="hidden px-1.5 py-2 text-center font-medium sm:table-cell sm:px-3 sm:py-3">Pen</th>
                <th className="hidden px-1.5 py-2 text-center font-medium sm:table-cell sm:px-3 sm:py-3">Played</th>
              </tr>
            </thead>
            <tbody>
              {scorers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm text-stone-400">
                    No scorer data available for {currentLeague.name}.
                  </td>
                </tr>
              ) : (
                scorers.map((s) => {
                  const leader = s.position === 1;
                  return (
                    <tr
                      key={`${selectedSlug}-${s.position}`}
                      className={`border-b border-white/[0.04] last:border-0 ${
                        leader ? "bg-white/[0.04] border-l-2 border-l-stone-600" : ""
                      }`}
                    >
                      <td className="px-2 py-2 font-medium text-stone-400 sm:px-4 sm:py-3">
                        {s.position}
                      </td>
                      <td className="max-w-[100px] truncate px-2 py-2 sm:max-w-none sm:px-4 sm:py-3">
                        <span className={`font-medium ${leader ? "text-stone-100" : "text-stone-200"}`}>{s.playerName}</span>
                      </td>
                      <td className="max-w-[80px] truncate px-2 py-2 sm:max-w-none sm:px-4 sm:py-3">
                        <span className="flex items-center gap-1.5 sm:gap-2">
                          {s.teamCrest && (
                            <img src={s.teamCrest} alt="" className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 object-contain" />
                          )}
                          <span className="truncate text-stone-400">{s.teamName}</span>
                        </span>
                      </td>
                      <td className="px-1.5 py-2 text-center font-bold text-stone-100 sm:px-3 sm:py-3">
                        {s.goals}
                      </td>
                      <td className="hidden px-1.5 py-2 text-center text-stone-400 sm:table-cell sm:px-3 sm:py-3">
                        {s.assists ?? "\u2014"}
                      </td>
                      <td className="hidden px-1.5 py-2 text-center text-stone-400 sm:table-cell sm:px-3 sm:py-3">
                        {s.penalties ?? "\u2014"}
                      </td>
                      <td className="hidden px-1.5 py-2 text-center text-stone-400 sm:table-cell sm:px-3 sm:py-3">
                        {s.played}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
