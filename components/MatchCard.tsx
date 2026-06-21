"use client";

import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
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
      return { text: "HT", className: "text-amber-400 font-semibold" };
    }
    return { text: "LIVE", className: "text-green-400 font-semibold" };
  }
  if (m.status === "finished") {
    return { text: "FT", className: "text-stone-500" };
  }
  return { text: localTime(m), className: "text-stone-500" };
}

export default function MatchCard({ match }: { match: Match }) {
  const s = statusLabel(match);
  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const isLive = match.status === "live";

  const scoreRef = useRef<HTMLSpanElement>(null);
  const prevScore = useRef(`${match.homeScore}-${match.awayScore}`);
  const hadScore = useRef(match.homeScore !== null && match.awayScore !== null);

  useEffect(() => {
    const cur = `${match.homeScore}-${match.awayScore}`;
    const nowHasScore = match.homeScore !== null && match.awayScore !== null;
    if (cur !== prevScore.current && nowHasScore && hadScore.current) {
      const el = scoreRef.current;
      if (el) {
        el.classList.remove("score-flash");
        void el.offsetWidth;
        el.classList.add("score-flash");
      }
    }
    prevScore.current = cur;
    hadScore.current = nowHasScore;
  }, [match.homeScore, match.awayScore]);
  const href = `/worldcup/${matchSlug(match)}`;

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.location.href = href;
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`card-lift group flex items-center gap-1.5 rounded-xl border border-[var(--line)] px-2 py-2 hover:border-[var(--line-strong)] sm:gap-3 sm:px-4 sm:py-3 ${
        isLive ? "bg-[var(--surface-2)]" : "bg-[var(--surface)]"
      }`}
    >
      <span className="w-10 shrink-0 text-center text-[9px] font-medium uppercase text-stone-500 sm:w-16 sm:text-xs">
        {match.group ? `Group ${match.group}` : ""}
      </span>

      <div className="flex min-w-0 flex-1 flex-col items-center gap-0.5">
        <span className="text-[9px] text-stone-500 sm:text-[10px]">
          {localDate(match)}
        </span>
        <div className="flex w-full items-center gap-0.5 sm:gap-1.5">
          <span className="flex w-1/2 min-w-0 items-center justify-end gap-1 overflow-hidden text-right text-[11px] font-medium text-stone-200 sm:text-sm">
            <span className="truncate">{match.homeTeam.name}</span>
            {match.homeTeam.crest && (
              <img src={match.homeTeam.crest} alt="" className="h-3 w-3 sm:h-4 sm:w-4 shrink-0 object-contain" />
            )}
          </span>
          <span className="hidden shrink-0 text-center text-[9px] text-stone-600 sm:inline sm:text-xs">vs</span>
          <span className="flex w-1/2 min-w-0 items-center justify-start gap-1 overflow-hidden text-[11px] font-medium text-stone-200 sm:text-sm">
            {match.awayTeam.crest && (
              <img src={match.awayTeam.crest} alt="" className="h-3 w-3 sm:h-4 sm:w-4 shrink-0 object-contain" />
            )}
            <span className="truncate">{match.awayTeam.name}</span>
          </span>
        </div>
      </div>

      <div className="flex w-[68px] shrink-0 items-center justify-end gap-1.5 sm:w-[110px] sm:gap-4">
        {hasScore ? (
            <span
              ref={scoreRef}
              className="rounded-md bg-white/5 px-1.5 py-0.5 text-sm font-bold tabular-nums text-stone-100 sm:px-2 sm:py-1 sm:text-base"
            >
            {match.homeScore}–{match.awayScore}
          </span>
        ) : null}
        <span className={`flex items-center gap-1.5 text-[10px] sm:text-xs ${s.className}`}>
          {isLive && s.text === "LIVE" && (
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
          )}
          {s.text}
        </span>
      </div>
    </Link>
  );
}
