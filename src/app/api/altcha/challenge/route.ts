// Issues a proof-of-work challenge for the ALTCHA widget to solve client-side.

import { NextResponse } from "next/server";
import { altcha } from "@/lib/altcha";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";

export async function GET(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(`altcha-challenge:${ip}`, 20)) {
    return NextResponse.json({ error: "Too many requests. Please slow down and try again shortly." }, { status: 429 });
  }
  return altcha.challengeHandler(request);
}
