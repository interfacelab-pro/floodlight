"use client";

import { useSyncExternalStore } from "react";
import type { Match } from "@/lib/types";

export default function LiveBadge({ match }: { match: Match }) {
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  if (match.rawStatus === "PAUSED") {
    // API minute field says we're past minute 45 → second half, not halftime
    if (match.minute != null && match.minute > 45) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
          <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
          Live
        </span>
      );
    }
    // Time-based fallback for stale API data (client-only, avoids hydration mismatch)
    if (mounted) {
      try {
        const matchStart = new Date(match.utcDate).getTime();
        if (!isNaN(matchStart)) {
          const elapsedMin = (Date.now() - matchStart) / 60000;
          if (elapsedMin > 65) {
            return (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
                Live
              </span>
            );
          }
        }
      } catch {
        // invalid date, fall through to Half Time
      }
    }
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
