import type { Metadata } from "next";
import { getStandings, getFixtures } from "@/lib/api";
import KnockoutContent from "@/components/KnockoutContent";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Standings & Knockout — Floodlight",
  description: "Live FIFA World Cup 2026 group standings and Round of 32 knockout bracket. All 12 groups A–L with points, goal difference, and qualification zones.",
  alternates: { canonical: "https://playfloodlight.com/standings" },
  openGraph: {
    title: "Standings & Knockout — Floodlight",
    description: "Live FIFA World Cup 2026 group standings and Round of 32 knockout bracket.",
    type: "website",
  },
};

export default async function StandingsPage() {
  const [groups, fixtures] = await Promise.all([
    getStandings(),
    getFixtures(),
  ]);

  const knockoutMatches = fixtures.filter(
    (m) =>
      m.stage === "LAST_32" ||
      m.stage === "LAST_16" ||
      m.stage === "QUARTER_FINALS" ||
      m.stage === "SEMI_FINALS" ||
      m.stage === "THIRD_PLACE" ||
      m.stage === "FINAL"
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          FIFA World Cup 2026
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Standings
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          Group tables and knockout bracket. Top 2 advance automatically, plus 8 best third-placed teams.
        </p>
      </div>
      <KnockoutContent groups={groups} knockoutMatches={knockoutMatches} />
    </div>
  );
}
