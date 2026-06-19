"use client";

import type { Match } from "@/lib/types";

export default function LiveBadge({ match }: { match: Match }) {
  const pastHalftime = match.goals.some((g) => g.minute > 45);

  if (match.rawStatus === "PAUSED" && !pastHalftime) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        Half Time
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
