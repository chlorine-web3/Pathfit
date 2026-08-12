import { redis } from "@/lib/redis";

const PAUSE_KEY = "pathfit:connect-paused";

// Fails open (not paused) if Redis is unreachable — a storage outage
// shouldn't silently take the whole connect flow down with no way to
// un-pause it.
export async function isConnectPaused(): Promise<boolean> {
  if (!redis) return false;
  try {
    const value = await redis.get(PAUSE_KEY);
    return value === "1" || value === 1;
  } catch (err) {
    console.error("[sitePause] failed to read pause state:", err);
    return false;
  }
}

export async function setConnectPaused(paused: boolean): Promise<void> {
  if (!redis) return;
  try {
    if (paused) {
      await redis.set(PAUSE_KEY, "1");
    } else {
      await redis.del(PAUSE_KEY);
    }
  } catch (err) {
    console.error("[sitePause] failed to write pause state:", err);
  }
}
