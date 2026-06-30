"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import type { Match } from "@/lib/types";
import { matchSlug } from "@/lib/utils";

function localDate(m: Match, useLocal: boolean): string {
  if (!m.utcDate) return m.date;
  try {
    const d = new Date(m.utcDate);
    if (!useLocal) {
      return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
    }
    return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  } catch {
    return m.date;
  }
}

function formatTime(m: Match, useLocal: boolean): string {
  if (!m.utcDate) return m.time;
  try {
    if (!useLocal) {
      return new Date(m.utcDate).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "UTC" });
    }
    return new Date(m.utcDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
  } catch {
    return m.time;
  }
}

export default function KnockoutTable({
  matches,
  stage,
}: {
  matches: Match[];
  stage: string;
}) {
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const stageMatches = matches
    .filter((m) => m.stage === stage)
    .sort((a, b) => a.utcDate.localeCompare(b.utcDate));

  if (stageMatches.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
        <p className="text-sm text-stone-400">No matches scheduled for this stage yet.</p>
      </div>
    );
  }

  const knownCount = stageMatches.filter(
    (m) => m.homeTeam.name !== "TBD" && m.awayTeam.name !== "TBD"
  ).length;
  const partialCount = stageMatches.filter(
    (m) =>
      (m.homeTeam.name === "TBD") !== (m.awayTeam.name === "TBD")
  ).length;

  return (
    <div>
      <p className="mb-4 text-xs text-stone-400">
        {knownCount} of {stageMatches.length} matchups confirmed
        {partialCount > 0 && ` · ${partialCount} partially filled`}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {stageMatches.map((m, i) => {
          const isTBD = m.homeTeam.name === "TBD" || m.awayTeam.name === "TBD";
          const hasScore = m.homeScore !== null && m.awayScore !== null;
          const isFinished = m.status === "finished";
          const isLive = m.status === "live";
          const hasPens = m.penaltyScore?.home !== null && m.penaltyScore?.home !== undefined;

          return (
            <div
              key={m.id}
              className={`card-lift animate-fade-up rounded-xl border bg-[var(--surface)] px-4 py-3 ${
                isLive
                  ? "border-green-500/40 glow-live"
                  : isFinished
                    ? "border-[var(--line)] opacity-80"
                    : isTBD
                      ? "border-[var(--line)] opacity-70"
                      : "border-[var(--line)]"
              }`}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {/* Status line */}
              <div className="mb-2 flex items-center justify-between text-[10px]">
                {isLive ? (
                  <span className="flex items-center gap-1 font-semibold text-green-400">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-green-400" />
                    LIVE
                  </span>
                ) : isFinished ? (
                  <span className="font-medium uppercase tracking-wide text-stone-400">
                    {hasPens ? "FT" : "Full Time"}
                  </span>
                ) : (
                  <span className="font-medium uppercase tracking-wide text-stone-400">
                    {localDate(m, mounted)}
                  </span>
                )}
                <span className="text-stone-400">
                  {isLive || isFinished ? "" : formatTime(m, mounted)}
                </span>
              </div>

              {/* Teams */}
              <Link
                href={`/worldcup/${matchSlug(m)}`}
                onClick={(e) => {
                  if (isTBD) e.preventDefault();
                }}
                className="block"
              >
                {/* Home team */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    {m.homeTeam.crest ? (
                      <img src={m.homeTeam.crest} alt="" className="h-4 w-4 shrink-0 object-contain" />
                    ) : (
                      <div className="h-4 w-4 shrink-0 rounded-full border border-[var(--line)]" />
                    )}
                    <span className={`truncate text-sm font-medium ${m.homeTeam.name === "TBD" ? "text-stone-500" : "text-stone-100"}`}>
                      {m.homeTeam.name}
                    </span>
                  </div>
                  {hasScore && (
                    <span className="shrink-0 text-sm font-bold tabular-nums text-stone-100">
                      {m.homeScore}
                    </span>
                  )}
                </div>

                {/* Away team */}
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    {m.awayTeam.crest ? (
                      <img src={m.awayTeam.crest} alt="" className="h-4 w-4 shrink-0 object-contain" />
                    ) : (
                      <div className="h-4 w-4 shrink-0 rounded-full border border-[var(--line)]" />
                    )}
                    <span className={`truncate text-sm font-medium ${m.awayTeam.name === "TBD" ? "text-stone-500" : "text-stone-100"}`}>
                      {m.awayTeam.name}
                    </span>
                  </div>
                  {hasScore && (
                    <span className="shrink-0 text-sm font-bold tabular-nums text-stone-100">
                      {m.awayScore}
                    </span>
                  )}
                </div>
              </Link>
              {hasPens && (
                <div className="mt-1.5 text-right text-[10px] text-stone-500">
                  {m.penaltyScore!.home}–{m.penaltyScore!.away} pens
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}