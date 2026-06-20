import { getMatchBySlug } from "@/lib/api";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LocalTimeDisplay from "@/components/LocalTimeDisplay";
import Countdown from "@/components/Countdown";
import LiveBadge from "@/components/LiveBadge";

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
      <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-600">
        Full Time
      </span>
    );
  }
  return (
    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-500">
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
  const match = await getMatchBySlug(slug);
  if (!match) return { title: "Match Not Found" };

  const home = match.homeTeam.name;
  const away = match.awayTeam.name;
  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const score = hasScore ? `${match.homeScore}–${match.awayScore}` : "vs";
  const statusText = match.status === "live" ? "Live" : match.status === "finished" ? "Full Time" : "Upcoming";

  const title = `${home} vs ${away}: ${score} (${statusText}) — Floodlight`;
  const description =
    match.status === "live"
      ? `${home} ${match.homeScore}–${match.awayScore} ${away} — ${stageLabel(match.stage)} live score from the FIFA World Cup 2026. Follow the action.`
      : match.status === "finished"
        ? `${home} ${match.homeScore}–${match.awayScore} ${away} — ${stageLabel(match.stage)} full-time result from the FIFA World Cup 2026.`
        : `${home} vs ${away} — ${stageLabel(match.stage)} match scheduled for the FIFA World Cup 2026. View kickoff time and match details.`;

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

function matchJsonLd(match: import("@/lib/types").Match): object {
  const home = match.homeTeam.name;
  const away = match.awayTeam.name;
  const startDate = match.utcDate;
  const status = match.status === "live" ? "EventInProgress"
    : match.status === "finished" ? "EventCompleted"
    : "EventScheduled";

  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${home} vs ${away}`,
    startDate,
    eventStatus: `https://schema.org/${status}`,
    location: match.venue ? { "@type": "Place", name: match.venue } : undefined,
    competitor: [
      { "@type": "SportsTeam", name: home },
      { "@type": "SportsTeam", name: away },
    ],
    ...(match.homeScore !== null && {
      score: `${match.homeScore}–${match.awayScore}`,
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
  if (!match) notFound();

  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const hasHT = match.halfTimeScore?.home != null && match.halfTimeScore?.away != null;
  const hasET = match.extraTimeScore?.home != null && match.extraTimeScore?.away != null;
  const hasPens = match.penaltyScore?.home != null && match.penaltyScore?.away != null;
  const wentToExtras = match.duration === "EXTRA_TIME" || match.duration === "PENALTY_SHOOTOUT";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(matchJsonLd(match)) }}
      />
      <div className="mx-auto max-w-4xl px-3 py-4 sm:px-4 sm:py-6">
        <div className="mx-auto max-w-xl overflow-hidden rounded-lg border border-stone-200 bg-white">
          {/* Header */}
          <div className="flex items-center border-b border-stone-100 bg-stone-50 px-3 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-stone-400 sm:px-5 sm:py-3 sm:text-xs">
            <Link
              href="/"
              className="shrink-0 text-sm text-stone-400 hover:text-stone-700 transition-colors leading-none"
            >
              &larr;
            </Link>
            <span className="flex-1 text-center">
              {stageLabel(match.stage)}
              {match.group && <span className="ml-2 text-[var(--accent)]">Group {match.group}</span>}
            </span>
            <span className="w-4 shrink-0 sm:w-[18px]" />
          </div>

          {/* Scoreboard */}
          <div className="px-3 py-4 sm:px-5 sm:py-8">
            <div className="flex items-center justify-center gap-1 sm:gap-4">
              {/* Home team */}
              <div className="flex flex-1 flex-col items-center gap-1 sm:gap-3">
                {match.homeTeam.crest && (
                  <img
                    src={match.homeTeam.crest}
                    alt={`${match.homeTeam.name} crest`}
                    className="h-8 w-8 object-contain sm:h-14 sm:w-14"
                  />
                )}
                <span className="max-w-[90px] truncate text-center text-[10px] font-bold text-stone-800 leading-tight sm:max-w-none sm:text-sm">
                  {match.homeTeam.name}
                </span>
              </div>

              {/* Score / vs */}
              <div className="flex flex-col items-center gap-1 sm:gap-2">
                {hasScore ? (
                  <div className="text-2xl font-black tracking-tight text-stone-900 tabular-nums sm:text-5xl">
                    <span>{match.homeScore}</span>
                    <span className="mx-0.5 text-stone-300 sm:mx-2">&ndash;</span>
                    <span>{match.awayScore}</span>
                  </div>
                ) : (
                  <div className="text-lg font-bold text-stone-300 sm:text-2xl">VS</div>
                )}
                {hasHT && (
                  <div className="text-[10px] text-stone-400 tabular-nums sm:text-xs">
                    HT {match.halfTimeScore?.home} &ndash; {match.halfTimeScore?.away}
                  </div>
                )}
                {hasET && (
                  <div className="text-[10px] text-stone-400 tabular-nums sm:text-xs">
                    ET {match.extraTimeScore?.home} &ndash; {match.extraTimeScore?.away}
                  </div>
                )}
                {hasPens && (
                  <div className="text-[10px] font-medium text-stone-500 tabular-nums sm:text-xs">
                    Pens {match.penaltyScore?.home} &ndash; {match.penaltyScore?.away}
                  </div>
                )}
                {wentToExtras && (
                  <div className="text-[9px] text-stone-300 uppercase sm:text-[10px]">
                    {match.duration === "PENALTY_SHOOTOUT" ? "After Extra Time" : "Extra Time"}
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
                    alt={`${match.awayTeam.name} crest`}
                    className="h-8 w-8 object-contain sm:h-14 sm:w-14"
                  />
                )}
                <span className="max-w-[90px] truncate text-center text-[10px] font-bold text-stone-800 leading-tight sm:max-w-none sm:text-sm">
                  {match.awayTeam.name}
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="mx-4 border-t border-stone-100 sm:mx-5" />

          {/* Info section */}
          <div className="px-4 py-3 sm:px-5 sm:py-4">
            <div className="text-center text-xs text-stone-500 sm:text-sm">
              <LocalTimeDisplay utcDate={match.utcDate} date={match.date} time={match.time} />
            </div>

            {match.status === "scheduled" && (
              <div className="mt-1.5 text-center text-xs font-medium text-[var(--accent)] sm:mt-2 sm:text-sm">
                Kickoff in <Countdown targetUtc={match.utcDate} />
              </div>
            )}
          </div>

          {/* Divider */}
          {(match.venue || match.referees.length > 0 || match.matchday > 0) && (
            <>
              <div className="mx-4 border-t border-stone-100 sm:mx-5" />
              <div className="px-4 py-3 sm:px-5 sm:py-4">
                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 sm:gap-4 sm:text-sm">
                  {match.matchday > 0 && (
                    <div>
                      <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 sm:text-[10px]">
                        Matchday
                      </span>
                      <p className="mt-0.5 text-stone-700 sm:mt-1">{match.matchday}</p>
                    </div>
                  )}
                  {match.venue && (
                    <div>
                      <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 sm:text-[10px]">
                        Venue
                      </span>
                      <p className="mt-0.5 text-stone-700 sm:mt-1">{match.venue}</p>
                    </div>
                  )}
                  {match.referees.length > 0 && (
                    <div>
                      <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 sm:text-[10px]">
                        Referee
                      </span>
                      <p className="mt-0.5 text-stone-700 sm:mt-1">
                        {match.referees.find((r) => r.type === "REFEREE")?.name
                          ?? match.referees[0]?.name
                          ?? "—"}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
