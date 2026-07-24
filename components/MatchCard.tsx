"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore, type MouseEvent } from "react";
import type { Match } from "@/lib/types";
import { matchSlug, cleanTeamName } from "@/lib/utils";

function localDate(m: Match, useLocal: boolean): string {
  if (!m.utcDate) return m.date;
  try {
    const d = new Date(m.utcDate);
    if (!useLocal) {
      return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
    }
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

function statusLabel(m: Match, useLocal: boolean): { text: string; className: string } {
  if (m.status === "live") {
    if (m.rawStatus === "PAUSED") {
      // API minute field says we're past minute 45 → second half, not halftime
      if (m.minute != null && m.minute > 45) {
        return { text: "LIVE", className: "text-green-400 font-semibold" };
      }
      // Fallback: time-based check (client-only to avoid hydration mismatch)
      if (useLocal) {
        try {
          const matchStart = new Date(m.utcDate).getTime();
          if (!isNaN(matchStart)) {
            const elapsedMin = (Date.now() - matchStart) / 60000;
            // 45 min first half + ~5 min stoppage + 15 min halftime ≈ 65 min
            if (elapsedMin > 65) {
              return { text: "LIVE", className: "text-green-400 font-semibold" };
            }
          }
        } catch {
          // invalid date, fall through to HT
        }
      }
      return { text: "HT", className: "text-amber-400 font-semibold" };
    }
    return { text: "LIVE", className: "text-green-400 font-semibold" };
  }
  if (m.status === "finished") {
    return { text: "FT", className: "text-stone-400" };
  }
  return { text: formatTime(m, useLocal), className: "text-stone-400" };
}

function stageLabel(stage: string): string {
  const map: Record<string, string> = {
    REGULAR_SEASON: "",
    GROUP_STAGE: "",
    LAST_32: "Round of 32",
    LAST_16: "Round of 16",
    QUARTER_FINALS: "Quarter-finals",
    SEMI_FINALS: "Semi-finals",
    THIRD_PLACE: "Third Place",
    FINAL: "Final",
  };
  return map[stage] ?? "\u00A0";
}

export default function MatchCard({ match, leagueSlug, competitionId, leagueName }: { match: Match; leagueSlug?: string; competitionId?: number; leagueName?: string }) {
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const s = statusLabel(match, mounted);
  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const isLive = match.status === "live";
  const hasPenalties = match.penaltyScore?.home !== null && match.penaltyScore?.home !== undefined;
  const showPens = hasPenalties && match.status === "finished";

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
  const matchPath = leagueSlug ? `${leagueSlug}/match` : "worldcup";
  const suffix = competitionId ? String(competitionId) : "2026";
  const href = `/${matchPath}/${matchSlug(match, suffix)}`;

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.location.href = href;
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`card-lift group flex items-center rounded-xl border border-[var(--line)] px-2 py-2 hover:border-[var(--line-strong)] sm:gap-3 sm:px-4 sm:py-3 ${
        isLive ? "bg-[var(--surface)]" : "bg-[var(--surface)]"
      }`}
    >

      {/* Left: Round + teams (stacked, left-aligned) */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[9px] font-medium uppercase text-stone-400 sm:text-xs">
          {leagueName ?? (match.group ? `Group ${match.group}` : stageLabel(match.stage))}
        </span>
        <div className="flex items-center gap-1 text-[11px] font-medium text-stone-200 sm:text-sm">
          {match.homeTeam.crest && (
            <img src={match.homeTeam.crest} alt="" className="h-3 w-3 sm:h-4 sm:w-4 shrink-0 object-contain" />
          )}
          <span className="truncate">{cleanTeamName(match.homeTeam.name)}</span>
          <span className="text-stone-600">v</span>
          {match.awayTeam.crest && (
            <img src={match.awayTeam.crest} alt="" className="h-3 w-3 sm:h-4 sm:w-4 shrink-0 object-contain" />
          )}
          <span className="truncate">{cleanTeamName(match.awayTeam.name)}</span>
        </div>
      </div>

      {/* Right: Date above score + status */}
      <div className="flex shrink-0 flex-col items-end gap-0.5 pl-2 sm:pl-4">
        <span className="whitespace-nowrap text-[9px] text-stone-400 sm:text-[10px]">
          {isLive ? `Started at ${formatTime(match, mounted)}` : localDate(match, mounted)}
        </span>
        <div className="flex items-center gap-1.5 sm:gap-3">
          {(!isLive || s.text === "HT") && (
            <span className={`flex items-center gap-1.5 text-[10px] sm:text-xs sm:order-2 ${s.className}`}>
              {showPens ? "FT" : s.text}
            </span>
          )}
          {hasScore && (
            <span
              ref={scoreRef}
              className="order-2 sm:order-1 rounded-md bg-white/5 px-1.5 py-0.5 text-sm font-bold tabular-nums text-stone-100 sm:px-2 sm:py-1 sm:text-base"
            >
              {match.homeScore}{showPens ? ` (${match.penaltyScore!.home})` : ""}–{match.awayScore}{showPens ? ` (${match.penaltyScore!.away})` : ""}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
