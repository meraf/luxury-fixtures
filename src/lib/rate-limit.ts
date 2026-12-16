// Small in-memory limiter. On serverless each warm instance keeps its own counters,
// so this slows brute-force attempts but is not a global guarantee.
type Hit = { count: number; reset: number };
const store = new Map<string, Hit>();

export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  if (store.size > 5000) for (const [k, v] of store) if (v.reset < now) store.delete(k);
  const hit = store.get(key);
  if (!hit || hit.reset < now) {
    store.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  hit.count += 1;
  return hit.count > max
    ? { ok: false, retryAfter: Math.ceil((hit.reset - now) / 1000) }
    : { ok: true, retryAfter: 0 };
}

export const clearLimit = (key: string) => void store.delete(key);

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}
