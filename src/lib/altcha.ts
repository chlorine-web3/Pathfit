import { create, deriveHmacKeySecret, randomInt, CappedMap } from "altcha-lib/frameworks/nextjs";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";

const hmacSecret = (process.env.ALTCHA_HMAC_SECRET ?? "").trim();

if (!hmacSecret) {
  throw new Error(
    "Missing ALTCHA_HMAC_SECRET. Set it in .env.local (any long random string, e.g. from `openssl rand -hex 32`).",
  );
}

// Self-hosted proof-of-work captcha — no third-party account/API key involved.
// The widget solves a challenge issued by /api/altcha/challenge; this instance
// verifies the solution server-side before /api/vana/request is allowed to run.
export const altcha = create({
  hmacSignatureSecret: hmacSecret,
  hmacKeySignatureSecret: await deriveHmacKeySecret(hmacSecret),
  createChallengeParameters: () => ({
    algorithm: "PBKDF2/SHA-256",
    // The client brute-forces counters from 0 up to this challenge's chosen
    // counter, running a full `cost`-iteration PBKDF2 for each guess — total
    // work is roughly counter x cost, so these need to stay small or solving
    // takes forever (learned by testing: 50_000 x ~75_000 never finished).
    // Lowered back to the original baseline: raised twice (1_000/1_000-2_000
    // -> 3_000/2_000-4_000 -> 4_500/3_000-6_000) while ALTCHA was the main
    // line of defense, but that made it noticeably heavier for real users
    // too. Now that IP logging, hosting/VPN detection, and the pause switch
    // exist as a reactive backstop, ALTCHA only needs to be a light speed
    // bump again, not the primary barrier.
    cost: 1_000,
    counter: randomInt(1_000, 2_000),
    expiresAt: new Date(Date.now() + 5 * 60_000),
  }),
  deriveKey,
  store: new CappedMap({ maxSize: 1_000 }),
});
