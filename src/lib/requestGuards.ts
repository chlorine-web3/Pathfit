import { redis } from "@/lib/redis";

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
// cold start and, critically, is NOT shared across serverless instances —
// a burst of concurrent requests gets spread across multiple warm Vercel
// instances, each with its own counter, so this alone lets a bot blow
// straight through the limit. Kept only as the fallback below when Redis
// isn't configured, so there's still some protection rather than none.
const hits = new Map<string, number[]>();

function isRateLimitedInMemory(key: string, limit: number, windowMs: number): boolean {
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

// Redis-backed fixed-window limiter (INCR + EXPIRE) — the real guarantee,
// since every serverless instance hits the same counter. Falls back to the
// in-memory limiter (fails open on Redis errors, not closed) if Redis isn't
// configured, rather than leaving the endpoint completely unprotected.
export async function isRateLimited(key: string, limit: number, windowMs: number): Promise<boolean> {
  if (!redis) return isRateLimitedInMemory(key, limit, windowMs);
  try {
    const windowSeconds = Math.max(1, Math.round(windowMs / 1000));
    const count = await redis.incr(`ratelimit:${key}`);
    if (count === 1) {
      await redis.expire(`ratelimit:${key}`, windowSeconds);
    }
    return count > limit;
  } catch (err) {
    console.error("[rateLimit] redis error, falling back to in-memory:", err);
    return isRateLimitedInMemory(key, limit, windowMs);
  }
}
