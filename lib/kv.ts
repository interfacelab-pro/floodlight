import { kv } from "@vercel/kv";

const PREFIX = "floodlight:";

// In-memory fallback for local dev when Vercel KV isn't available
const memCache = new Map<string, { data: unknown; expiry: number }>();

function memGet<T>(key: string): T | null {
  const entry = memCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiry) {
    memCache.delete(key);
    return null;
  }
  return entry.data as T;
}

function memSet<T>(key: string, data: T, ttlMs: number): void {
  memCache.set(key, { data, expiry: Date.now() + ttlMs });
}

export async function kvGet<T>(key: string): Promise<T | null> {
  // Try memory first
  const mem = memGet<T>(key);
  if (mem !== null) return mem;

  try {
    const data = await kv.get<T>(`${PREFIX}${key}`);
    if (data) {
      console.log(`[KV] HIT ${key}`);
      memSet(key, data, 30000); // mirror to memory
    } else console.log(`[KV] MISS ${key}`);
    return data;
  } catch {
    return null;
  }
}

export async function kvSet<T>(key: string, data: T, ttlMs: number): Promise<void> {
  // Always store in memory
  memSet(key, data, ttlMs);
  memSet(`${key}:stale`, data, 3600_000);

  const ttlSec = Math.max(1, Math.ceil(ttlMs / 1000));
  try {
    await Promise.all([
      kv.set(`${PREFIX}${key}`, data, { ex: ttlSec }),
      kv.set(`${PREFIX}${key}:stale`, data, { ex: 3600 }),
    ]);
  } catch {

  }
}

export async function kvStaleGet<T>(key: string): Promise<T | null> {
  // Try memory first
  const mem = memGet<T>(`${key}:stale`);
  if (mem !== null) return mem;

  try {
    const data = await kv.get<T>(`${PREFIX}${key}:stale`);
    if (data) {
      console.log(`[KV] STALE_HIT ${key}`);
      memSet(`${key}:stale`, data, 3600_000);
    }
    return data;
  } catch {
    return null;
  }
}
