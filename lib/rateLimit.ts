/**
 * Basic per-IP rate limit: 5 submissions per 10 minutes.
 * In-memory, so it is per server instance and best-effort. That's enough to stop casual
 * spam on a small site; a durable limit would need a store such as Upstash (extra cost).
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, number[]>();

export function rateLimited(ip: string, now = performance.timeOrigin + performance.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX;
}
