"use client";

import { useEffect, useState, useRef } from "react";
import type { Match } from "@/lib/types";
import MatchCard from "./MatchCard";
import { loadCached, saveCached, CACHE_TTL } from "@/lib/client-storage";

const FIXTURES_KEY = "fixtures";

function SectionHeader({ title, tone = "muted", count }: { title: string; tone?: "live" | "muted"; count?: number }) {
  return (
    <h2
      className={`mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider sm:text-sm ${
        tone === "live" ? "text-green-400" : "text-stone-500"
      }`}
    >
      {tone === "live" && <span className="live-dot h-2 w-2 rounded-full bg-green-400" />}
      {title}
      {count != null && count > 0 && (
        <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-stone-400">
          {count}
        </span>
      )}
    </h2>
  );
}

export default function LiveFixtures({ initialFixtures, serverTime }: { initialFixtures?: Match[]; serverTime?: number }) {
  const [fixtures, setFixtures] = useState<Match[]>(initialFixtures ?? []);
  const [loading, setLoading] = useState(!initialFixtures);
  const [upcomingVisible, setUpcomingVisible] = useState(5);
  const [now, setNow] = useState<number>(serverTime ?? Date.now());
  const [mounted, setMounted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hadInitial = useRef(!!initialFixtures);

  useEffect(() => {
    setMounted(true);
    setNow(Date.now());
    const nowInterval = setInterval(() => setNow(Date.now()), 60_000);

    if (!hadInitial.current) {
      const cached = loadCached<Match[]>(FIXTURES_KEY);
      if (cached && cached.length > 0) {
        setFixtures(cached);
        setLoading(false);
      }
    }

    async function fetchFixtures() {
      try {
        const res = await fetch("/api/fixtures");
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setFixtures(data);
          saveCached(FIXTURES_KEY, data, CACHE_TTL.fixtures);
        }
      } catch {
        // keep previous data on error
      } finally {
        setLoading(false);
      }
    }

    if (!hadInitial.current) {
      fetchFixtures();
    } else {
      // Server provided initial data, but ISR cache may be stale.
      // Fetch fresh data after 5s to correct any stale match statuses.
      // Safe to do here: mounted is true, animate-fade-up is removed,
      // so card updates are silent (no flash).
      const timeoutId = setTimeout(fetchFixtures, 5_000);
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        clearInterval(nowInterval);
        clearTimeout(timeoutId);
      };
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      clearInterval(nowInterval);
    };
  }, []);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    const hasLive = fixtures.some((m) => m.status === "live");
    if (hasLive) {
      intervalRef.current = setInterval(async () => {
        try {
          const res = await fetch("/api/fixtures");
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setFixtures(data);
            saveCached(FIXTURES_KEY, data, CACHE_TTL.fixtures);
          }
        } catch {
          // keep previous data on error
        }
      }, 60_000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fixtures]);

  // Before mounted: use UTC for all date comparisons (identical on server and
  // client, so no hydration mismatch). After mounted: use local timezone so
  // "Today" means today in the user's timezone.
  const nowDate = new Date(now);
  const todayMidnight = new Date(nowDate);
  todayMidnight.setHours(0, 0, 0, 0);
  const todayMidnightTime = todayMidnight.getTime();
  const tomorrowMidnight = new Date(todayMidnightTime + 86400000);
  const utcToday = new Date(now).toISOString().slice(0, 10);
  const utcTomorrow = new Date(now + 86400000).toISOString().slice(0, 10);
  const todayStr = mounted ? nowDate.toDateString() : utcToday;
  const tomorrowStr = mounted ? tomorrowMidnight.toDateString() : utcTomorrow;
  const nowTime = now;

  const byDay = (m: Match, dayStr: string) => {
    try {
      if (mounted) return new Date(m.utcDate).toDateString() === dayStr;
      return (m.utcDate || "").slice(0, 10) === dayStr;
    } catch { return false; }
  };

  const todayMatches = fixtures.filter((m) => byDay(m, todayStr));
  const tomorrowMatches = fixtures.filter((m) => byDay(m, tomorrowStr));
  const pastMatches = fixtures.filter((m) => {
    try {
      if (mounted) return new Date(m.utcDate).getTime() < todayMidnightTime && m.status === "finished";
      return (m.utcDate || "").slice(0, 10) < utcToday && m.status === "finished";
    } catch { return false; }
  });
  const futureMatches = fixtures.filter((m) => {
    try {
      const t = new Date(m.utcDate).getTime();
      if (mounted) return t > nowTime && !byDay(m, todayStr) && !byDay(m, tomorrowStr);
      const matchDay = (m.utcDate || "").slice(0, 10);
      return t > now && matchDay !== utcToday && matchDay !== utcTomorrow;
    } catch { return false; }
  });

  const liveMatches = todayMatches.filter((m) => m.status === "live");
  const scheduledToday = todayMatches.filter((m) => m.status === "scheduled");
  const finishedToday = todayMatches.filter((m) => m.status === "finished");
  const recentResults = [...pastMatches, ...finishedToday];

  if (loading) {
    return (
      <div className="space-y-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton h-14 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Live Now */}
      {liveMatches.length > 0 && (
        <section>
          <SectionHeader title="Live Now" tone="live" />
          <div className="space-y-2">
            {liveMatches.map((m, i) => (
              <div key={m.id} className={!mounted ? "animate-fade-up" : ""} style={{ animationDelay: `${i * 50}ms` }}>
                <MatchCard match={m} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Today's Upcoming */}
      {scheduledToday.length > 0 && (
        <section>
          <SectionHeader title="Today's Matches" count={scheduledToday.length} />
          <div className="space-y-2">
            {scheduledToday.map((m, i) => (
              <div key={m.id} className={!mounted ? "animate-fade-up" : ""} style={{ animationDelay: `${i * 40}ms` }}>
                <MatchCard match={m} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tomorrow */}
      {tomorrowMatches.length > 0 && (
        <section>
          <SectionHeader title="Tomorrow" count={tomorrowMatches.length} />
          <div className="space-y-2">
            {tomorrowMatches.map((m, i) => (
              <div key={m.id} className={!mounted ? "animate-fade-up" : ""} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                <MatchCard match={m} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Future matches */}
      {futureMatches.length > 0 && (
        <section>
          <SectionHeader title="Upcoming" count={futureMatches.length} />
          <div className="space-y-2">
            {futureMatches.slice(0, upcomingVisible).map((m, i) => (
              <div key={m.id} className={!mounted ? "animate-fade-up" : ""} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                <MatchCard match={m} />
              </div>
            ))}
          </div>
          {futureMatches.length > upcomingVisible && (
            <div className="mt-5 flex items-center gap-1.5 px-2 sm:gap-3 sm:px-4">
              <span className="hidden shrink-0 sm:inline sm:w-16" />
              <div className="flex min-w-0 flex-1 justify-start sm:justify-center">
                <button
                  onClick={() => setUpcomingVisible((v) => v + 10)}
                  className="cursor-pointer text-xs font-medium text-stone-400 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-stone-200 hover:decoration-stone-400"
                >
                  Load more
                </button>
              </div>
              <span className="hidden shrink-0 sm:inline sm:w-[110px]" />
            </div>
          )}
        </section>
      )}

      {/* Recent results */}
      {recentResults.length > 0 && (
        <section>
          <SectionHeader title="Recent Results" count={recentResults.length} />
          <div className="space-y-2">
            {recentResults.reverse().map((m, i) => (
              <div key={m.id} className={!mounted ? "animate-fade-up" : ""} style={{ animationDelay: `${i * 30}ms` }}>
                <MatchCard match={m} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
