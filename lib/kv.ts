import { kv } from "@vercel/kv";

const PREFIX = "floodlight:";

export async function kvGet<T>(key: string): Promise<T | null> {
  try {
    const data = await kv.get<T>(`${PREFIX}${key}`);
    if (data) console.log(`[KV] HIT ${key}`);
    else console.log(`[KV] MISS ${key}`);
    return data;
  } catch {
    console.log(`[KV] ERROR ${key}`);
    return null;
  }
}

export async function kvSet<T>(key: string, data: T, ttlMs: number): Promise<void> {
  const ttlSec = Math.max(1, Math.ceil(ttlMs / 1000));
  try {
    await Promise.all([
      kv.set(`${PREFIX}${key}`, data, { ex: ttlSec }),
      kv.set(`${PREFIX}${key}:stale`, data, { ex: 3600 }),
    ]);
    console.log(`[KV] SET ${key} (${ttlSec}s)`);
  } catch {

  }
}

export async function kvStaleGet<T>(key: string): Promise<T | null> {
  try {
    const data = await kv.get<T>(`${PREFIX}${key}:stale`);
    if (data) console.log(`[KV] STALE_HIT ${key}`);
    else console.log(`[KV] STALE_MISS ${key}`);
    return data;
  } catch {
    return null;
  }
}
