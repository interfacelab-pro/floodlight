import { kvGet, kvSet } from "@/lib/kv";

/**
 * Simple fixed-window limit: allow `max` hits per `windowMs` for a key.
 * Not perfectly atomic, but enough to stop someone using our email form to spam people.
 */
export async function allow(key: string, max: number, windowMs: number): Promise<boolean> {
  const k = `ratelimit:${key}`;
  const entry = await kvGet<{ count: number; resetAt: number }>(k);
  const now = Date.now();
  if (!entry || entry.resetAt <= now) {
    await kvSet(k, { count: 1, resetAt: now + windowMs }, windowMs);
    return true;
  }
  if (entry.count >= max) return false;
  await kvSet(k, { count: entry.count + 1, resetAt: entry.resetAt }, entry.resetAt - now);
  return true;
}
