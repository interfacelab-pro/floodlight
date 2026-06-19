"use client";

import { useEffect, useState } from "react";
import type { Match } from "@/lib/types";

function computeLiveMinute(m: Match): number | null {
  if (m.rawStatus !== "IN_PLAY") return null;
  const kickoff = new Date(m.utcDate).getTime();
  const elapsed = (Date.now() - kickoff) / 60000;
  if (elapsed < 0) return null;
  if (elapsed < 45) return Math.floor(elapsed);
  if (elapsed < 60) return 45;
  return Math.min(Math.floor(elapsed - 15), 90);
}

export default function LiveBadge({ match }: { match: Match }) {
  const [minute, setMinute] = useState<number | null>(() => computeLiveMinute(match));

  useEffect(() => {
    if (match.rawStatus !== "IN_PLAY") return;
    setMinute(computeLiveMinute(match));
    const interval = setInterval(() => {
      setMinute(computeLiveMinute(match));
    }, 10_000);
    return () => clearInterval(interval);
  }, [match]);

  if (match.rawStatus === "PAUSED") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        Half Time
      </span>
    );
  }

  if (minute !== null) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 tabular-nums">
        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        {minute}&apos;
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
      Live
    </span>
  );
}
