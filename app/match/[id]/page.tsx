import { getMatchById } from "@/lib/api";
import { matchIdFromSlug } from "@/lib/utils";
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
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id: rawId } = await params;
  const id = matchIdFromSlug(rawId) ?? rawId;
  const match = await getMatchById(id);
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
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = matchIdFromSlug(rawId) ?? rawId;
  const match = await getMatchById(id);
  if (!match) notFound();

  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const hasHT = match.halfTimeScore?.home != null && match.halfTimeScore?.away != null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(matchJsonLd(match)) }}
      />
      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="mx-auto max-w-xl overflow-hidden rounded-lg border border-stone-200 bg-white">
          {/* Header */}
          <div className="relative border-b border-stone-100 bg-stone-50 px-5 py-3 text-center text-xs font-semibold uppercase tracking-widest text-stone-400">
            <Link
              href="/"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-stone-400 hover:text-stone-700 transition-colors"
            >
              &larr;
            </Link>
            {stageLabel(match.stage)}
            {match.group && <span className="ml-2 text-[var(--accent)]">Group {match.group}</span>}
          </div>

          {/* Scoreboard */}
          <div className="px-5 py-8">
            <div className="flex items-center justify-center gap-4">
              {/* Home team */}
              <div className="flex flex-1 flex-col items-center gap-3">
                {match.homeTeam.crest && (
                  <img
                    src={match.homeTeam.crest}
                    alt={`${match.homeTeam.name} crest`}
                    className="h-14 w-14 object-contain"
                  />
                )}
                <span className="text-center text-sm font-bold text-stone-800 leading-tight">
                  {match.homeTeam.name}
                </span>
              </div>

              {/* Score / vs */}
              <div className="flex flex-col items-center gap-2">
                {hasScore ? (
                  <div className="text-5xl font-black tracking-tight text-stone-900 tabular-nums">
                    <span>{match.homeScore}</span>
                    <span className="mx-2 text-stone-300">&ndash;</span>
                    <span>{match.awayScore}</span>
                  </div>
                ) : (
                  <div className="text-2xl font-bold text-stone-300">VS</div>
                )}
                {hasHT && (
                  <div className="text-xs text-stone-400 tabular-nums">
                    HT {match.halfTimeScore?.home} &ndash; {match.halfTimeScore?.away}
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
              <div className="flex flex-1 flex-col items-center gap-3">
                {match.awayTeam.crest && (
                  <img
                    src={match.awayTeam.crest}
                    alt={`${match.awayTeam.name} crest`}
                    className="h-14 w-14 object-contain"
                  />
                )}
                <span className="text-center text-sm font-bold text-stone-800 leading-tight">
                  {match.awayTeam.name}
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="mx-5 border-t border-stone-100" />

          {/* Info section */}
          <div className="px-5 py-4">
            <div className="text-center text-sm text-stone-500">
              <LocalTimeDisplay utcDate={match.utcDate} date={match.date} time={match.time} />
            </div>

            {match.status === "scheduled" && (
              <div className="mt-2 text-center text-sm font-medium text-[var(--accent)]">
                Kickoff in <Countdown targetUtc={match.utcDate} />
              </div>
            )}
          </div>

          {/* Divider */}
          {(match.venue || match.referees.length > 0) && (
            <>
              <div className="mx-5 border-t border-stone-100" />
              <div className="px-5 py-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {match.venue && (
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
                        Venue
                      </span>
                      <p className="mt-1 text-stone-700">{match.venue}</p>
                    </div>
                  )}
                  {match.referees.length > 0 && (
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
                        Referee
                      </span>
                      <p className="mt-1 text-stone-700">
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
