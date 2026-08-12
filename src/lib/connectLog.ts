import { Redis } from "@upstash/redis";

// Works with either naming convention Vercel's storage integrations use
// (Vercel-managed KV vs. connecting an Upstash database directly).
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

const LOG_KEY = "pathfit:connect-events";
const MAX_EVENTS = 1000;

export interface ConnectEvent {
  timestamp: number;
  country: string | null;
  city: string | null;
  name: string | null;
}

export function isConnectLogConfigured(): boolean {
  return redis !== null;
}

// Fire-and-forget from the request route — a logging failure should never
// break the actual connect flow, so every error is swallowed here.
export async function logConnectEvent(event: Omit<ConnectEvent, "timestamp">): Promise<void> {
  if (!redis) return;
  try {
    const entry: ConnectEvent = { ...event, timestamp: Date.now() };
    await redis.lpush(LOG_KEY, JSON.stringify(entry));
    await redis.ltrim(LOG_KEY, 0, MAX_EVENTS - 1);
  } catch (err) {
    console.error("[connectLog] failed to log event:", err);
  }
}

export async function getRecentConnectEvents(limit = 200): Promise<ConnectEvent[]> {
  if (!redis) return [];
  try {
    const raw = await redis.lrange<ConnectEvent | string>(LOG_KEY, 0, limit - 1);
    return raw.map((item) => (typeof item === "string" ? (JSON.parse(item) as ConnectEvent) : item));
  } catch (err) {
    console.error("[connectLog] failed to read events:", err);
    return [];
  }
}
