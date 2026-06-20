"use client";

import Link from "next/link";
import { useEffect, type MouseEvent } from "react";
import type { Match } from "@/lib/types";
import { matchSlug } from "@/lib/utils";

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

function statusLabel(m: Match): { text: string; className: string } {
  if (m.status === "live") {
    const pastHalftime = m.goals.some((g) => g.minute > 45);
    if (m.rawStatus === "PAUSED" && !pastHalftime) {
      return { text: "HT", className: "text-amber-600 font-semibold" };
    }
    return { text: "LIVE", className: "text-green-600 font-semibold animate-pulse" };
  }
  if (m.status === "finished") {
    return { text: "FT", className: "text-stone-500" };
  }
  return { text: localTime(m), className: "text-stone-500" };
}

export default function MatchCard({ match }: { match: Match }) {
  const s = statusLabel(match);
  const hasScore = match.homeScore !== null && match.awayScore !== null;

  // 🔍 DEBUG: log match data and slug on mount
  useEffect(() => {
    try {
      const slug = matchSlug(match);
      console.log("[MATCHCARD_DEBUG] Match data:", JSON.stringify({ id: match.id, home: match.homeTeam?.name, away: match.awayTeam?.name, slug }));
    } catch (err) {
      console.error("[MATCHCARD_DEBUG] Error in matchSlug:", err, "match:", JSON.stringify(match));
    }
  }, [match]);

  const href = `/worldcup/${matchSlug(match)}`;
  console.log("[MATCHCARD_DEBUG] href:", href);

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    console.log("[MATCHCARD_CLICK] Clicked! href:", href, "matchId:", match.id);
    try {
      const slug = matchSlug(match);
      console.log("[MATCHCARD_CLICK] resolved slug:", slug);
    } catch (err) {
      console.error("[MATCHCARD_CLICK] ERROR generating slug:", err);
      e.preventDefault();
    }
    // Force full page navigation — client-side soft nav doesn't work in Ship Studio preview iframe
    e.preventDefault();
    window.location.href = href;
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2 py-2 transition-shadow hover:shadow-sm sm:gap-3 sm:px-4 sm:py-3"
    >
      <span className="w-10 shrink-0 text-center text-[9px] font-medium uppercase text-stone-400 sm:w-16 sm:text-xs">
        {match.group ? `Group ${match.group}` : ""}
      </span>

      <div className="flex min-w-0 flex-1 flex-col items-center gap-0.5">
        <span className="text-[9px] text-stone-400 sm:text-[10px]">
          {localDate(match)}
        </span>
        <div className="flex w-full items-center gap-0.5 sm:gap-1.5">
          <span className="flex min-w-0 flex-1 items-center justify-end gap-1 overflow-hidden text-right text-[11px] font-medium sm:text-sm">
            <span className="truncate">{match.homeTeam.name}</span>
            {match.homeTeam.crest && (
              <img src={match.homeTeam.crest} alt="" className="h-3 w-3 shrink-0 object-contain sm:h-4 sm:w-4" />
            )}
          </span>
          <span className="hidden shrink-0 text-[9px] text-stone-400 sm:inline sm:text-xs">vs</span>
          <span className="flex min-w-0 flex-1 items-center justify-start gap-1 overflow-hidden text-[11px] font-medium sm:text-sm">
            {match.awayTeam.crest && (
              <img src={match.awayTeam.crest} alt="" className="h-3 w-3 shrink-0 object-contain sm:h-4 sm:w-4" />
            )}
            <span className="truncate">{match.awayTeam.name}</span>
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 text-right sm:gap-4">
        {hasScore ? (
          <span className="text-sm font-bold tabular-nums sm:text-base">
            {match.homeScore}–{match.awayScore}
          </span>
        ) : null}
        <span className={`text-[10px] sm:text-xs ${s.className}`}>
          {s.text}
        </span>
      </div>
    </Link>
  );
}
