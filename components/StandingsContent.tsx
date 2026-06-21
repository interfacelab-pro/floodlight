"use client";

import { useEffect, useState } from "react";
import GroupTable from "./GroupTable";
import type { Match } from "@/lib/types";

export default function StandingsContent({
  groups,
}: {
  groups: { group: string; standings: import("@/lib/types").GroupStanding[] }[];
}) {
  const [liveScores, setLiveScores] = useState<Record<number, { score: number }>>({});

  useEffect(() => {
    async function fetchLive() {
      try {
        const res = await fetch("/api/fixtures");
        const data: Match[] = await res.json();
        if (!Array.isArray(data)) return;
        const map: Record<number, { score: number }> = {};
        data
          .filter((m) => m.status === "live")
          .forEach((m) => {
            if (m.homeScore !== null) map[m.homeTeam.id] = { score: m.homeScore };
            if (m.awayScore !== null) map[m.awayTeam.id] = { score: m.awayScore };
          });
        setLiveScores(map);
      } catch {
        // ignore
      }
    }
    fetchLive();
  }, []);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {groups.map((g, i) => (
        <div key={g.group} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
          <GroupTable group={g.group} standings={g.standings} liveScores={liveScores} />
        </div>
      ))}
    </div>
  );
}
