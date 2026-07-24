import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTopScorers } from "@/lib/api";
import { getLeagueBySlug } from "@/lib/constants";

export const revalidate = 600;

const BASE_URL = "https://playfloodlight.com";

interface Props {
  params: Promise<{ league: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) return { title: "Top Scorers — Floodlight" };
  return {
    title: `${config.name} Top Scorers — Floodlight`,
    description: `Live ${config.name} top scorers leaderboard. Goals, assists, and matches played.`,
    alternates: { canonical: `${BASE_URL}/${config.slug}/stats` },
    openGraph: {
      title: `${config.name} Top Scorers — Floodlight`,
      description: `Live ${config.name} top scorers leaderboard.`,
      type: "website",
    },
  };
}

export default async function LeagueStatsPage({ params }: Props) {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) notFound();

  const scorers = await getTopScorers(config.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          {config.name}
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Top Scorers
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          Leading goalscorers this season.
        </p>
      </div>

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
                  No scorer data available yet.
                </td>
              </tr>
            ) : (
              scorers.map((s) => {
                const leader = s.position === 1;
                return (
                  <tr
                    key={s.position}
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
    </div>
  );
}
