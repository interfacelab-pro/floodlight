"use client";

import { useEffect, useState } from "react";
import type { Match } from "@/lib/types";
import { matchSlug } from "@/lib/utils";
import Link from "next/link";

function localDate(m: Match): string {
  if (!m.utcDate) return m.date;
  try {
    const d = new Date(m.utcDate);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return "Today";
    if (d.toDateString() === tomorrow.toDateString()) return "Tomorrow";
    if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
    return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  } catch {
    return m.date;
  }
}

function localTime(m: Match): string {
  if (!m.utcDate) return m.time;
  try {
    const d = new Date(m.utcDate);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return m.time;
  }
}

function computeLiveMinute(m: Match): number | null {
  if (m.rawStatus !== "IN_PLAY") return null;
  const kickoff = new Date(m.utcDate).getTime();
  const elapsed = (Date.now() - kickoff) / 60000;
  if (elapsed < 0) return null;
  if (elapsed < 45) return Math.floor(elapsed);
  if (elapsed < 60) return 45;
  return Math.min(Math.floor(elapsed - 15), 90);
}

function statusLabel(m: Match, liveMinute: number | null): { text: string; className: string } {
  if (m.status === "live") {
    if (m.rawStatus === "PAUSED") {
      return { text: "HT", className: "text-amber-600 font-semibold" };
    }
    if (liveMinute !== null) {
      return { text: `${liveMinute}'`, className: "text-green-600 font-semibold tabular-nums" };
    }
    return { text: "LIVE", className: "text-green-600 font-semibold animate-pulse" };
  }
  if (m.status === "finished") {
    return { text: "FT", className: "text-stone-500" };
  }
  return { text: localTime(m), className: "text-stone-500" };
}

export default function MatchCard({ match }: { match: Match }) {
  const [liveMinute, setLiveMinute] = useState<number | null>(
    () => computeLiveMinute(match)
  );

  useEffect(() => {
    if (match.status !== "live" || match.rawStatus !== "IN_PLAY") return;
    setLiveMinute(computeLiveMinute(match));
    const interval = setInterval(() => {
      setLiveMinute(computeLiveMinute(match));
    }, 10_000);
    return () => clearInterval(interval);
  }, [match]);

  const s = statusLabel(match, liveMinute);
  const hasScore = match.homeScore !== null && match.awayScore !== null;

  return (
    <Link
      href={`/worldcup/${matchSlug(match)}`}
      className="flex items-center gap-3 rounded-lg border border-stone-200 bg-white px-4 py-3 transition-shadow hover:shadow-sm"
    >
      <span className="w-16 text-center text-xs font-medium uppercase text-stone-400">
        Group {match.group}
      </span>

      <div className="flex flex-1 flex-col items-center gap-0.5">
        <span className="text-[10px] text-stone-400">
          {localDate(match)}
        </span>
        <div className="flex w-full items-center gap-1.5">
          <span className="flex flex-1 items-center justify-end gap-1 overflow-hidden text-right text-sm font-medium">
            <span className="truncate">{match.homeTeam.name}</span>
            {match.homeTeam.crest && (
              <img src={match.homeTeam.crest} alt="" className="h-4 w-4 shrink-0 object-contain" />
            )}
          </span>
          <span className="shrink-0 text-xs text-stone-400">vs</span>
          <span className="flex flex-1 items-center justify-start gap-1 overflow-hidden text-sm font-medium">
            {match.awayTeam.crest && (
              <img src={match.awayTeam.crest} alt="" className="h-4 w-4 shrink-0 object-contain" />
            )}
            <span className="truncate">{match.awayTeam.name}</span>
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4 text-right">
        {hasScore ? (
          <span className="text-base font-bold tabular-nums">
            {match.homeScore}–{match.awayScore}
          </span>
        ) : null}
        <span className={`text-xs ${s.className}`}>
          {s.text}
        </span>
      </div>
    </Link>
  );
}
