import type { Metadata } from "next";
import { getStandings } from "@/lib/api";
import StandingsContent from "@/components/StandingsContent";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Group Standings — Floodlight",
  description: "Live FIFA World Cup 2026 group standings. All 12 groups A–L with points, goal difference, and qualification zones for the Round of 32.",
  openGraph: {
    title: "Group Standings — Floodlight",
    description: "Live FIFA World Cup 2026 group standings. All 12 groups A–L with points, goal difference, and qualification zones.",
    type: "website",
  },
};

export default async function StandingsPage() {
  const groups = await getStandings();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          FIFA World Cup 2026
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Group Standings
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          All 12 groups &mdash; top 2 advance automatically, plus 8 best third-placed teams.
        </p>
        <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-stone-400">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm bg-green-500/60" />Qualification</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm bg-red-500/40" />Elimination</span>
        </div>
      </div>
      <StandingsContent groups={groups} />
    </div>
  );
}
