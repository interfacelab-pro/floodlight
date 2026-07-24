import { getMatchBySlug, getMatchBySlugCached } from "@/lib/api";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalTimeDisplay from "@/components/LocalTimeDisplay";
import Countdown from "@/components/Countdown";
import LiveBadge from "@/components/LiveBadge";
import MatchPoll from "@/components/MatchPoll";
import BackLink from "@/components/BackLink";
import { matchSlug, cleanTeamName } from "@/lib/utils";

export const revalidate = 3600;

function stageLabel(stage: string): string {
  if (stage === "GROUP_STAGE") return "Group Stage";
  if (stage === "ROUND_OF_32") return "Round of 32";
  if (stage === "ROUND_OF_16") return "Round of 16";
  if (stage === "QUARTER_FINALS") return "Quarter-finals";
  if (stage === "SEMI_FINALS") return "Semi-finals";
  if (stage === "FINAL") return "Final";
  if (stage === "THIRD_PLACE") return "Third Place Play-off";
  return stage.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function statusBadge(status: string) {
  if (status === "finished") {
    return (
      <span className="rounded-full border border-[var(--line-strong)] bg-white/5 px-3 py-1 text-xs font-semibold text-stone-400">
        Full Time
      </span>
    );
  }
  return (
    <span className="rounded-full border border-[var(--line-strong)] bg-white/5 px-3 py-1 text-xs font-semibold text-stone-400">
      Upcoming
    </span>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const match = await getMatchBySlugCached(slug);
  if (!match) return { title: "Match — Floodlight" };

  const home = cleanTeamName(match.homeTeam.name);
  const away = cleanTeamName(match.awayTeam.name);
  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const score = hasScore ? `${match.homeScore}\u2013${match.awayScore}` : "vs";
  const statusText = match.status === "live" ? "Live" : match.status === "finished" ? "Full Time" : "Upcoming";

  const title = `${home} vs ${away}: ${score} (${statusText}) — Floodlight`;
  const description =
    match.status === "live"
      ? `${home} ${match.homeScore}\u2013${match.awayScore} ${away} — ${stageLabel(match.stage)} live score from the FIFA World Cup 2026. Follow the action.`
      : match.status === "finished"
        ? `${home} ${match.homeScore}\u2013${match.awayScore} ${away} — ${stageLabel(match.stage)} full-time result from the FIFA World Cup 2026.`
        : `${home} vs ${away} — ${stageLabel(match.stage)} match scheduled for the FIFA World Cup 2026. View kickoff time and match details.`;

  const ogUrl = `/api/og?type=match&home=${encodeURIComponent(home)}&away=${encodeURIComponent(away)}&score=${encodeURIComponent(score)}&status=${encodeURIComponent(statusText)}&homeCrest=${encodeURIComponent(match.homeTeam.crest || "")}&awayCrest=${encodeURIComponent(match.awayTeam.crest || "")}`;

  return {
    title,
    description,
    alternates: { canonical: `https://playfloodlight.com/worldcup/${slug}` },
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogUrl],
    },
  };
}

function matchJsonLd(match: import("@/lib/types").Match): object {
  const home = match.homeTeam.name;
  const away = match.awayTeam.name;
  const startDate = match.utcDate;
  const status = match.status === "live" ? "EventInProgress"
    : match.status === "finished" ? "EventCompleted"
    : "EventScheduled";
  const groupLabel = match.group ? `Group ${match.group} ` : "";

  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${home} vs ${away}`,
    description: `${groupLabel}${match.stage.replace(/_/g, " ")} match of the FIFA World Cup 2026.`,
    startDate,
    eventStatus: `https://schema.org/${status}`,
    location: {
      "@type": "Place",
      name: match.venue || "FIFA World Cup 2026",
      ...(match.venue ? {} : { address: { "@type": "PostalAddress", addressLocality: "United States, Canada, Mexico" } }),
    },
    image: "https://playfloodlight.com/floodlight-logo.png",
    offers: {
      "@type": "Offer",
      url: `https://playfloodlight.com/worldcup/${matchSlug(match)}`,
      availability: "https://schema.org/OnlineOnly",
    },
    organizer: {
      "@type": "Organization",
      name: "FIFA",
      url: "https://www.fifa.com",
    },
    performer: [
      { "@type": "SportsTeam", name: home },
      { "@type": "SportsTeam", name: away },
    ],
    competitor: [
      { "@type": "SportsTeam", name: home },
      { "@type": "SportsTeam", name: away },
    ],
    ...(match.homeScore !== null && {
      score: `${match.homeScore}\u2013${match.awayScore}`,
      homeTeam: { "@type": "SportsTeam", name: home },
      awayTeam: { "@type": "SportsTeam", name: away },
    }),
  };
}

export default async function MatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const match = await getMatchBySlug(slug);
  if (!match) {
    notFound();
  }

  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const hasHT = match.halfTimeScore?.home != null && match.halfTimeScore?.away != null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(matchJsonLd(match)) }}
      />
      <div className="mx-auto max-w-4xl px-3 py-4 sm:px-4 sm:py-8">
        <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] animate-fade-up">
          {/* Header */}
          <div className="flex items-center border-b border-[var(--line)] bg-white/[0.03] px-3 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-stone-400 sm:px-5 sm:py-3 sm:text-xs">
            <BackLink
              href="/"
              className="shrink-0 text-base text-stone-400 transition-colors hover:text-stone-200 leading-none"
            >
              &larr;
            </BackLink>
            <span className="flex-1 text-center">
              {stageLabel(match.stage)}
              {match.group && <span className="ml-2 text-stone-400">Group {match.group}</span>}
            </span>
            <span className="w-4 shrink-0 sm:w-[18px]" />
          </div>

          {/* Scoreboard */}
          <div className="px-3 py-5 sm:px-5 sm:py-10">
            <div className="flex items-center justify-center gap-1 sm:gap-4">
              {/* Home team */}
              <div className="flex flex-1 flex-col items-center gap-1 sm:gap-3">
                {match.homeTeam.crest && (
                  <img
                    src={match.homeTeam.crest}
                    alt={`${cleanTeamName(match.homeTeam.name)} crest`}
                    className="h-10 w-10 sm:h-16 sm:w-16 shrink-0 object-contain"
                  />
                )}
                <span className="max-w-[90px] truncate text-center text-[10px] font-bold text-stone-100 leading-tight sm:max-w-none sm:text-sm">
                  {cleanTeamName(match.homeTeam.name)}
                </span>
              </div>

              {/* Score / vs */}
              <div className="flex flex-col items-center gap-1 sm:gap-2">
                {hasScore ? (
                  <div className="font-[family-name:var(--font-display)] text-3xl font-black tracking-tight tabular-nums text-stone-100 sm:text-6xl">
                    <span>{match.homeScore}</span>
                    <span className="mx-0.5 text-stone-600 sm:mx-2">&ndash;</span>
                    <span>{match.awayScore}</span>
                  </div>
                ) : (
                  <div className="font-[family-name:var(--font-display)] text-xl font-bold text-stone-600 sm:text-3xl">VS</div>
                )}
                {hasHT && (
                  <div className="text-[10px] text-stone-400 tabular-nums sm:text-xs">
                    HT {match.halfTimeScore?.home} &ndash; {match.halfTimeScore?.away}
                  </div>
                )}
                {match.penaltyScore?.home != null && (
                  <div className="text-[10px] text-stone-500 tabular-nums sm:text-xs">
                    Pens {match.penaltyScore.home} &ndash; {match.penaltyScore.away}
                  </div>
                )}
                <div>
                  {match.status === "live" ? (
                    <LiveBadge match={match} />
                  ) : (
                    statusBadge(match.status)
                  )}
                </div>
              </div>

              {/* Away team */}
              <div className="flex flex-1 flex-col items-center gap-1 sm:gap-3">
                {match.awayTeam.crest && (
                  <img
                    src={match.awayTeam.crest}
                    alt={`${cleanTeamName(match.awayTeam.name)} crest`}
                    className="h-10 w-10 sm:h-16 sm:w-16 shrink-0 object-contain"
                  />
                )}
                <span className="max-w-[90px] truncate text-center text-[10px] font-bold text-stone-100 leading-tight sm:max-w-none sm:text-sm">
                  {cleanTeamName(match.awayTeam.name)}
                </span>
              </div>
            </div>
          </div>

          {/* Info section */}
          <div className="border-t border-[var(--line)] px-4 py-3 sm:px-5 sm:py-4">
            <div className="text-center text-xs text-stone-400 sm:text-sm">
              <LocalTimeDisplay utcDate={match.utcDate} date={match.date} time={match.time} live={match.status === "live"} />
            </div>

            {match.status === "scheduled" && (
              <div className="mt-1.5 text-center text-xs font-medium sm:mt-2 sm:text-sm">
                <span className="text-stone-400">Kickoff in </span>
                <Countdown targetUtc={match.utcDate} />
              </div>
            )}
          </div>

          {/* Venue + Referee */}
          {(match.venue || match.referees.length > 0) && (
            <div className="border-t border-[var(--line)] px-4 py-3 text-center sm:px-5 sm:py-4">
              <div className="space-y-3 text-xs sm:text-sm">
                {match.venue && (
                  <div>
                    <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 sm:text-[10px]">
                      Venue
                    </span>
                    <p className="mt-0.5 text-stone-300 sm:mt-1">{match.venue}</p>
                  </div>
                )}
                {match.referees.length > 0 && (
                  <div>
                    <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 sm:text-[10px]">
                      Referee
                    </span>
                    <p className="mt-0.5 text-stone-300 sm:mt-1">
                      {match.referees.find((r) => r.type === "REFEREE")?.name
                        ?? match.referees[0]?.name
                        ?? "—"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {match.status === "scheduled" && (
          <div className="mx-auto mt-4 max-w-xl animate-fade-up" style={{ animationDelay: "120ms" }}>
            <MatchPoll matchId={match.id} homeTeam={cleanTeamName(match.homeTeam.name)} awayTeam={cleanTeamName(match.awayTeam.name)} />
          </div>
        )}
      </div>
    </>
  );
}
