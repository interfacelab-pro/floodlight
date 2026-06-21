import { kv } from "@vercel/kv";

const PREFIX = "floodlight:";

export async function kvGet<T>(key: string): Promise<T | null> {
  try {
    return await kv.get<T>(`${PREFIX}${key}`);
  } catch {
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
  } catch {

  }
}

export async function kvStaleGet<T>(key: string): Promise<T | null> {
  try {
    return await kv.get<T>(`${PREFIX}${key}:stale`);
  } catch {
    return null;
  }
}
