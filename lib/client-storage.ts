const PREFIX = "floodlight:";

interface CacheEntry<T> {
  data: T;
  expiry: number;
}

export function loadCached<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const entry = JSON.parse(raw) as CacheEntry<T>;
    if (Date.now() > entry.expiry) {
      localStorage.removeItem(PREFIX + key);
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

export function saveCached<T>(key: string, data: T, ttlMs: number): void {
  if (typeof window === "undefined") return;
  try {
    const entry: CacheEntry<T> = { data, expiry: Date.now() + ttlMs };
    localStorage.setItem(PREFIX + key, JSON.stringify(entry));
  } catch {
    // localStorage might be full or blocked — silently ignore
  }
}

export const CACHE_TTL = {
  fixtures: 60 * 1000,
  finishedMatches: 60 * 60 * 1000,
  standings: 10 * 60 * 1000,
  scorers: 15 * 60 * 1000,
} as const;
