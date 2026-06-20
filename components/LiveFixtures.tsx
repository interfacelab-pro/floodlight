"use client";

import { useEffect, useState, useRef } from "react";
import type { Match } from "@/lib/types";
import MatchCard from "./MatchCard";
import { loadCached, saveCached, CACHE_TTL } from "@/lib/client-storage";

const FIXTURES_KEY = "fixtures";

export default function LiveFixtures() {
  const [fixtures, setFixtures] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const cached = loadCached<Match[]>(FIXTURES_KEY);
    if (cached && cached.length > 0) {
      setFixtures(cached);
      setLoading(false);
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

    fetchFixtures();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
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

  const now = new Date();
  const todayStr = now.toISOString().split("T")[0];

  const todayMatches = fixtures.filter((m) => m.date === todayStr);
  const pastMatches = fixtures.filter((m) => m.date < todayStr);
  const futureMatches = fixtures.filter((m) => m.date > todayStr);

  const liveMatches = todayMatches.filter((m) => m.status === "live");
  const scheduledToday = todayMatches.filter((m) => m.status === "scheduled");
  const finishedToday = todayMatches.filter((m) => m.status === "finished");
  const recentResults = [...pastMatches, ...finishedToday];

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-stone-500">Loading matches...</div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Live Now */}
      {liveMatches.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Live Now
          </h2>
          <div className="space-y-2">
            {liveMatches.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      {/* Today's Upcoming */}
      {scheduledToday.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-500">
            Today&apos;s Matches
          </h2>
          <div className="space-y-2">
            {scheduledToday.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      {/* Future matches */}
      {futureMatches.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-500">
            Upcoming
          </h2>
          <div className="space-y-2">
            {futureMatches.slice(0, 5).map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      {/* Recent results */}
      {recentResults.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-500">
            Recent Results
          </h2>
          <div className="space-y-2">
            {recentResults.reverse().map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
