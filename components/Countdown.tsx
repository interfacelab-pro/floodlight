"use client";

import { useState, useEffect } from "react";

export default function Countdown({ targetUtc }: { targetUtc: string }) {
  const [remaining, setRemaining] = useState("");

  useEffect(() => {
    function tick() {
      const diff = new Date(targetUtc).getTime() - Date.now();
      if (diff <= 0) {
        setRemaining("now");
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const parts: string[] = [];
      if (d > 0) parts.push(`${d}d`);
      parts.push(`${h}h`);
      parts.push(`${m}m`);
      parts.push(`${s}s`);
      setRemaining(parts.join(" "));
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [targetUtc]);

  if (!remaining) return null;

  return (
    <span className="tabular-nums text-stone-500">
      {remaining}
    </span>
  );
}
