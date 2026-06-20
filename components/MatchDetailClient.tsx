"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import type { Match } from "@/lib/types";
import { matchTeamPairFromSlug } from "@/lib/utils";
import { loadCached } from "@/lib/client-storage";
import LocalTimeDisplay from "./LocalTimeDisplay";
import Countdown from "./Countdown";
import LiveBadge from "./LiveBadge";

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

function matchJsonLd(match: Match): object {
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
      score: `${match.homeScore}\u2013${match.awayScore}`,
      homeTeam: { "@type": "SportsTeam", name: home },
      awayTeam: { "@type": "SportsTeam", name: away },
    }),
  };
}

function findMatchInCache(slug: string): Match | null {
  const fixtures = loadCached<Match[]>("fixtures");
  if (!fixtures) return null;

  const idMatch = slug.match(/^(\d+)-/);
  if (idMatch) {
    const byId = fixtures.find((m) => m.id.toString() === idMatch[1]);
    if (byId) return byId;
  }

  const pair = matchTeamPairFromSlug(slug);
  if (!pair) return null;

  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const candidates = fixtures.filter((m) => {
    const homeName = m.homeTeam?.name;
    const awayName = m.awayTeam?.name;
    if (!homeName || !awayName) return false;
    return normalize(homeName) === normalize(pair.home) && normalize(awayName) === normalize(pair.away);
  });

  if (candidates.length === 0) return null;
  return candidates.length === 1
    ? candidates[0]
    : (candidates.find((m) => m.status === "live")
      ?? candidates.find((m) => m.status === "scheduled")
      ?? candidates.sort((a, b) => new Date(b.utcDate).getTime() - new Date(a.utcDate).getTime())[0]);
}

type LoadState = "loading" | "found" | "error";

export default function MatchDetailClient({ slug }: { slug: string }) {
  const [match, setMatch] = useState<Match | null>(null);
  const [state, setState] = useState<LoadState>("loading");
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(async () => {
      if (cancelled) return;

      const idMatch = slug.match(/^(\d+)-/);
      const matchId = idMatch?.[1];

      const cached = findMatchInCache(slug);

      if (cached) {
        setMatch(cached);
        setState("found");

        if (cached.status !== "live") return;
      }

      if (!matchId) {
        if (!cached) setState("error");
        return;
      }

      try {
        const res = await fetch(`/api/match/${matchId}`);
        if (cancelled) return;
        if (!res.ok) {
          if (!cached) setState("error");
          return;
        }
        const data = (await res.json()) as Match;
        if (cancelled) return;
        setMatch(data);
        setState("found");
      } catch {
        if (!cancelled && !cached) setState("error");
      }
    });

    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }

    if (match?.status === "live") {
      const idMatch = slug.match(/^(\d+)-/);
      const matchId = idMatch?.[1];
      if (!matchId) return;

      pollRef.current = setInterval(async () => {
        try {
          const res = await fetch(`/api/match/${matchId}`);
          if (res.ok) {
            const data = (await res.json()) as Match;
            setMatch(data);
          }
        } catch {
          // keep previous data
        }
      }, 30_000);
    }

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [match?.status, slug]);

  if (state === "loading") {
    return (
      <div className="mx-auto max-w-4xl px-3 py-4 sm:px-4 sm:py-6">
        <div className="mx-auto max-w-xl overflow-hidden rounded-lg border border-stone-200 bg-white">
          <div className="flex items-center border-b border-stone-100 bg-stone-50 px-3 py-2.5 sm:px-5 sm:py-3">
            <div className="h-3 w-3 rounded bg-stone-200" />
            <div className="mx-auto h-3 w-32 rounded bg-stone-200" />
            <div className="h-3 w-3" />
          </div>
          <div className="px-3 py-8 sm:px-5 sm:py-12">
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              <div className="flex flex-1 flex-col items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-stone-100 sm:h-14 sm:w-14" />
                <div className="h-3 w-20 rounded bg-stone-100 sm:w-28" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="h-8 w-16 rounded bg-stone-100 sm:h-12 sm:w-24" />
                <div className="h-4 w-12 rounded-full bg-stone-100" />
              </div>
              <div className="flex flex-1 flex-col items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-stone-100 sm:h-14 sm:w-14" />
                <div className="h-3 w-20 rounded bg-stone-100 sm:w-28" />
              </div>
            </div>
          </div>
          <div className="mx-4 border-t border-stone-100 sm:mx-5" />
          <div className="px-4 py-4 sm:px-5">
            <div className="mx-auto h-3 w-48 rounded bg-stone-100" />
          </div>
        </div>
      </div>
    );
  }

  if (state === "error" || !match) {
    return (
      <div className="mx-auto max-w-4xl px-3 py-16 sm:px-4">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-stone-100">
            <svg className="h-6 w-6 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-stone-800">Couldn&apos;t load match details</h2>
          <p className="mt-2 text-sm text-stone-500">
            The match data service is temporarily unavailable. Please try again.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-lg bg-stone-800 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-700"
          >
            Back to matches
          </Link>
        </div>
      </div>
    );
  }

  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const hasHT = match.halfTimeScore?.home != null && match.halfTimeScore?.away != null;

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

          {/* xG & Odds from footballdata.io */}
          {match.ioExtra && match.ioExtra.xg && (
            <>
              <div className="mx-4 border-t border-stone-100 sm:mx-5" />
              <div className="px-4 py-3 sm:px-5 sm:py-4">
                <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 sm:text-[10px]">xG</span>
                    <div className="mt-1 flex items-center gap-3">
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-stone-600">
                          <span>{match.homeTeam.name}</span>
                          <span className="font-semibold tabular-nums">{match.ioExtra.xg.home.toFixed(1)}</span>
                        </div>
                        <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                          <div
                            className="h-full rounded-full bg-stone-600 transition-all"
                            style={{ width: `${Math.min((match.ioExtra.xg.home / 4) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-stone-600">
                          <span>{match.awayTeam.name}</span>
                          <span className="font-semibold tabular-nums">{match.ioExtra.xg.away.toFixed(1)}</span>
                        </div>
                        <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                          <div
                            className="h-full rounded-full bg-stone-600 transition-all"
                            style={{ width: `${Math.min((match.ioExtra.xg.away / 4) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  {match.ioExtra.odds && match.status !== "finished" && (
                    <div>
                      <span className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 sm:text-[10px]">Odds</span>
                      <div className="mt-1 space-y-0.5 text-stone-600">
                        <div className="flex justify-between">
                          <span>{match.homeTeam.name}</span>
                          <span className="font-semibold tabular-nums">{match.ioExtra.odds.homeWin.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Draw</span>
                          <span className="font-semibold tabular-nums">{match.ioExtra.odds.draw.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{match.awayTeam.name}</span>
                          <span className="font-semibold tabular-nums">{match.ioExtra.odds.awayWin.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Divider */}
          {(match.venue || match.referees.length > 0) && (
            <>
              <div className="mx-4 border-t border-stone-100 sm:mx-5" />
              <div className="px-4 py-3 sm:px-5 sm:py-4">
                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 sm:gap-4 sm:text-sm">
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
                          ?? "\u2014"}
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
