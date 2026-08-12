import { Redis } from "@upstash/redis";

// Works with either naming convention Vercel's storage integrations use
// (Vercel-managed KV vs. connecting an Upstash database directly).
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const redis = url && token ? new Redis({ url, token }) : null;

export function isRedisConfigured(): boolean {
  return redis !== null;
}
