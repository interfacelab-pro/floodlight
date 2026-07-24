import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getFixtures } from "@/lib/api";
import { getLeagueBySlug, DEFAULT_LEAGUE } from "@/lib/constants";
import LiveFixtures from "@/components/LiveFixtures";
import NewsletterSignup from "@/components/NewsletterSignup";

export const revalidate = 60;

const BASE_URL = "https://playfloodlight.com";

interface Props {
  params: Promise<{ league: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) return { title: "League — Floodlight" };
  return {
    title: `${config.name} Fixtures — Floodlight`,
    description: `Live scores, fixtures, and match schedule for the ${config.name}.`,
    alternates: { canonical: `${BASE_URL}/${config.slug}` },
  };
}

export default async function LeagueFixturesPage({ params }: Props) {
  const { league } = await params;
  const config = getLeagueBySlug(league);
  if (!config) notFound();

  const fixtures = await getFixtures(false, config.id);
  const serverTime = Date.now();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-12 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          {config.name}
        </span>
        <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Fixtures &amp; Live Scores
        </h1>
      </div>
      <LiveFixtures initialFixtures={fixtures} serverTime={serverTime} leagueSlug={config.slug} competitionId={config.id} />

      <div className="mt-12 animate-fade-up">
        <NewsletterSignup />
      </div>
    </div>
  );
}
