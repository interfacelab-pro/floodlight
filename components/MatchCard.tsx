"use client";

import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import type { Match } from "@/lib/types";
import { matchSlug, formatMatchTime } from "@/lib/utils";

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
  return { text: formatMatchTime(m.utcDate, m.time), className: "text-stone-500" };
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
      className={`card-lift group flex items-center rounded-xl border border-[var(--line)] px-2 py-2 hover:border-[var(--line-strong)] sm:gap-3 sm:px-4 sm:py-3 ${
        isLive ? "relative overflow-hidden bg-[var(--surface)]" : "bg-[var(--surface)]"
      }`}
    >
      {isLive && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-80 w-80 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-white/[0.018] animate-heartbeat" style={{ animationDelay: "0s" }} />
            <div className="absolute inset-0 rounded-full bg-white/[0.018] animate-heartbeat" style={{ animationDelay: "1s" }} />
            <div className="absolute inset-0 rounded-full bg-white/[0.018] animate-heartbeat" style={{ animationDelay: "2s" }} />
            <div className="absolute inset-0 rounded-full bg-white/[0.018] animate-heartbeat" style={{ animationDelay: "3s" }} />
            <div className="absolute inset-0 rounded-full bg-white/[0.018] animate-heartbeat" style={{ animationDelay: "4s" }} />
          </div>
        </div>
      )}
      {/* Left: Group + teams (stacked, left-aligned) */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[9px] font-medium uppercase text-stone-500 sm:text-xs">
          {match.group ? `Group ${match.group}` : "\u00A0"}
        </span>
        <div className="flex items-center gap-1 text-[11px] font-medium text-stone-200 sm:text-sm">
          {match.homeTeam.crest && (
            <img src={match.homeTeam.crest} alt="" className="h-3 w-3 sm:h-4 sm:w-4 shrink-0 object-contain" />
          )}
          <span className="truncate">{match.homeTeam.name}</span>
          <span className="text-stone-600">v</span>
          {match.awayTeam.crest && (
            <img src={match.awayTeam.crest} alt="" className="h-3 w-3 sm:h-4 sm:w-4 shrink-0 object-contain sm:order-1" />
          )}
          <span className="truncate">{match.awayTeam.name}</span>
        </div>
      </div>

      {/* Right: Date above score + status */}
      <div className="flex shrink-0 flex-col items-end gap-0.5 pl-2 sm:pl-4">
        <span className="whitespace-nowrap text-[9px] text-stone-500 sm:text-[10px]">
          {isLive ? `Started at ${formatMatchTime(match.utcDate, match.time)}` : localDate(match)}
        </span>
        <div className="flex items-center gap-1.5 sm:gap-3">
          {!isLive && (
            <span className={`flex items-center gap-1.5 text-[10px] sm:text-xs sm:order-2 ${s.className}`}>
              {s.text}
            </span>
          )}
          {hasScore && (
            <span
              ref={scoreRef}
              className="order-2 sm:order-1 rounded-md bg-white/5 px-1.5 py-0.5 text-sm font-bold tabular-nums text-stone-100 sm:px-2 sm:py-1 sm:text-base"
            >
              {match.homeScore}–{match.awayScore}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
