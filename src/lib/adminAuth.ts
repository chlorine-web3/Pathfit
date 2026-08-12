import { createHmac, timingSafeEqual } from "node:crypto";

const ADMIN_PASSWORD = (process.env.ADMIN_PASSWORD ?? "").trim();
export const ADMIN_SESSION_COOKIE = "pathfit_admin_session";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function isAdminConfigured(): boolean {
  return ADMIN_PASSWORD.length > 0;
}

export function checkAdminPassword(candidate: string): boolean {
  if (!ADMIN_PASSWORD) return false;
  return safeEqual(candidate, ADMIN_PASSWORD);
}

// A deterministic token derived from the password, not the password itself —
// so the cookie value alone doesn't leak the plaintext password if it ever
// gets logged or inspected. Verified by recomputing rather than a session
// store, which is enough for a single-admin panel.
export function computeAdminSessionToken(): string {
  return createHmac("sha256", ADMIN_PASSWORD || "unset").update("pathfit-admin-session").digest("hex");
}

export function isValidAdminSession(token: string | undefined | null): boolean {
  if (!token || !ADMIN_PASSWORD) return false;
  return safeEqual(token, computeAdminSessionToken());
}
