"use client";

import { useEffect, useState } from "react";
import type { Match } from "@/lib/types";
import MatchCard from "./MatchCard";

export default function LiveFixtures() {
  const [fixtures, setFixtures] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFixtures() {
      try {
        const res = await fetch("/api/fixtures");
        const data = await res.json();
        if (Array.isArray(data)) setFixtures(data);
      } catch {
        // keep previous data on error
      } finally {
        setLoading(false);
      }
    }

    fetchFixtures();
    const interval = setInterval(fetchFixtures, 60_000);
    return () => clearInterval(interval);
  }, []);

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
