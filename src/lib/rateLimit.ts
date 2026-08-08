// Lightweight in-memory rate limiter, keyed per client IP. Good enough to
// blunt casual spam/bot bursts on a single warm serverless instance — it is
// NOT durable across cold starts or shared across concurrent instances. For
// stronger protection, use Vercel's own Firewall / Rate Limiting (dashboard,
// Pro plan) or a shared store like Upstash Redis.

const WINDOW_MS = 60_000;
const buckets = new Map<string, number[]>();

export function isRateLimited(key: string, maxRequests: number, windowMs = WINDOW_MS): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    buckets.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  buckets.set(key, timestamps);
  return false;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() ?? "unknown";
}

// Rejects obviously-oversized request bodies before they're parsed. Relies
// on the Content-Length header, so it's a speed bump against sloppy abuse
// rather than a hard guarantee (a request without that header skips it).
export function isBodyTooLarge(request: Request, maxBytes: number): boolean {
  const length = Number(request.headers.get("content-length") ?? 0);
  return length > maxBytes;
}
