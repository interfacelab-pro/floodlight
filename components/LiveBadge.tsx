"use client";

import type { Match } from "@/lib/types";

export default function LiveBadge({ match }: { match: Match }) {
  const pastHalftime = match.goals.some((g) => g.minute > 45);

  if (match.rawStatus === "PAUSED" && !pastHalftime) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
        Half Time
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
      <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
      Live
    </span>
  );
}
