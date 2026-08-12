// Rejects obviously-oversized request bodies before they're parsed. Relies
// on the Content-Length header, so it's a speed bump against sloppy abuse
// rather than a hard guarantee (a request without that header skips it).
export function isBodyTooLarge(request: Request, maxBytes: number): boolean {
  const length = Number(request.headers.get("content-length") ?? 0);
  return length > maxBytes;
}

// Accepts either a Request (API routes) or a plain Headers (server actions,
// which don't get a Request object — only next/headers()'s read-only view).
export function getClientIp(source: Request | Headers): string {
  const headers = source instanceof Headers ? source : source.headers;
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "unknown";
}

// In-memory sliding-window limiter, keyed per caller (e.g. IP). Resets on
// cold start and isn't shared across serverless instances, so it's a speed
// bump against a bot hammering a single warm instance, not a distributed
// guarantee — paired with ALTCHA's proof-of-work as the real cost to a bot.
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);

  // Sweep stale keys occasionally so the map doesn't grow unbounded across
  // many distinct IPs over the lifetime of a warm instance.
  if (hits.size > 5_000) {
    for (const [k, timestamps] of hits) {
      if (timestamps.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }

  return recent.length > limit;
}
