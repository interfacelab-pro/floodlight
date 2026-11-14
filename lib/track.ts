/**
 * Usage tracking: records what coaches do (plan built, printed, Amazon link clicked…)
 * so we can see which parts of Floodlight are actually used.
 *
 * Sends each action to Google Tag Manager (which forwards it to Google Analytics) and
 * to Microsoft Clarity. Never send anything personal: no names, no emails.
 */

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    clarity?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
    if (typeof window.clarity === "function") {
      window.clarity("event", event);
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined) window.clarity("set", k, String(v));
      }
    }
  } catch {
    // Tracking must never break the page.
  }
}
