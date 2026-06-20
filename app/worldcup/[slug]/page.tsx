import { getMatchBySlugCached } from "@/lib/api";
import type { Metadata } from "next";
import MatchDetailClient from "@/components/MatchDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const match = getMatchBySlugCached(slug);
  if (!match) return { title: "Match — Floodlight" };

  const home = match.homeTeam.name;
  const away = match.awayTeam.name;
  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const score = hasScore ? `${match.homeScore}\u2013${match.awayScore}` : "vs";
  const statusText = match.status === "live" ? "Live" : match.status === "finished" ? "Full Time" : "Upcoming";

  const title = `${home} vs ${away}: ${score} (${statusText}) \u2014 Floodlight`;
  const description =
    match.status === "live"
      ? `${home} ${match.homeScore}\u2013${match.awayScore} ${away} live score from the FIFA World Cup 2026. Follow the action.`
      : match.status === "finished"
        ? `${home} ${match.homeScore}\u2013${match.awayScore} ${away} \u2014 full-time result from the FIFA World Cup 2026.`
        : `${home} vs ${away} \u2014 FIFA World Cup 2026 match. View kickoff time and match details.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function MatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <MatchDetailClient key={slug} slug={slug} />;
}
