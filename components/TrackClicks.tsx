"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * One listener for the whole site that records clicks on:
 * - Amazon shop links (event "affiliate_click", with the item and the page it was on)
 * - anything marked with data-track="event_name" (optional data-track-label)
 */
export default function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button, [data-track]") as HTMLElement | null;
      if (!el) return;
      const page = window.location.pathname;
      const named = el.closest("[data-track]") as HTMLElement | null;
      if (named) {
        track(named.dataset.track!, { label: named.dataset.trackLabel, page });
        return;
      }
      if (el instanceof HTMLAnchorElement && el.hostname.endsWith("amazon.com")) {
        let item = "";
        try {
          item = new URL(el.href).searchParams.get("k") ?? "";
        } catch {}
        track("affiliate_click", { store: "amazon", item, page });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
