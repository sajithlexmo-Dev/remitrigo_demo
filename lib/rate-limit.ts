// Small in-memory rate limiter for Server Actions (forms and admin sign-in). Server only.
// Counts live in this server process, so they reset on restart and are not shared between
// instances. That is enough to blunt spam and password guessing on a single server; for several
// instances, move the counts to a shared store (for example Redis).
import { headers } from "next/headers";

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

/**
 * Records one attempt against `key` and says whether it is still within `limit` per `windowMs`.
 * Call `rateLimit.peek` first when only failures should count (see admin sign-in).
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  // Drop expired entries now and then, so the map can't grow without bound
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  }
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= limit) return false;
  bucket.count++;
  return true;
}

/** True when `key` has already used up `limit` attempts in its current window (records nothing). */
rateLimit.peek = (key: string, limit: number): boolean => {
  const bucket = buckets.get(key);
  return !!bucket && bucket.resetAt > Date.now() && bucket.count >= limit;
};

rateLimit.clear = (key: string) => {
  buckets.delete(key);
};

/**
 * Best guess at the visitor's address. Hosts such as Vercel set x-forwarded-for themselves;
 * on a server that isn't behind such a proxy the header can be faked, which is why every
 * per-address limit in this project is paired with an overall limit.
 */
export async function clientAddress(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}
