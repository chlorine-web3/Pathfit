// Issues a proof-of-work challenge for the ALTCHA widget to solve client-side.

import { NextResponse } from "next/server";
import { altcha } from "@/lib/altcha";
import { getClientIp, isRateLimited } from "@/lib/requestGuards";

const RATE_LIMIT = 12;
const RATE_WINDOW_MS = 5 * 60_000;

export async function GET(request: Request) {
  if (await isRateLimited(`altcha-challenge:${getClientIp(request)}`, RATE_LIMIT, RATE_WINDOW_MS)) {
    return NextResponse.json({ error: "Too many requests. Please slow down and try again shortly." }, { status: 429 });
  }
  return altcha.challengeHandler(request);
}
