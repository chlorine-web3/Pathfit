// Creates a Data Connection Request (DCR) the user can approve. Gated behind
// an ALTCHA proof-of-work check so the endpoint can't be trivially scripted.

import { NextResponse } from "next/server";
import { controller, appUrlConfig } from "@/config";
import { altcha } from "@/lib/altcha";
import { logConnectEvent } from "@/lib/connectLog";
import { getClientIp, isBodyTooLarge, isRateLimited } from "@/lib/requestGuards";

const MAX_BODY_BYTES = 8 * 1024; // the body is just { altcha: "<base64 payload>" }
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 5 * 60_000;

export async function POST(request: Request) {
  if (isBodyTooLarge(request, MAX_BODY_BYTES)) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  if (isRateLimited(`vana-request:${getClientIp(request)}`, RATE_LIMIT, RATE_WINDOW_MS)) {
    return NextResponse.json({ error: "Too many requests. Please slow down and try again shortly." }, { status: 429 });
  }

  // altcha.middleware() (throwOnFailure defaults to true) returns a 403
  // Response on a missing/invalid captcha solution, or a 200 Response
  // wrapping the verification result once solved.
  const altchaResponse = await altcha.middleware(request);
  if (altchaResponse instanceof Response) {
    if (altchaResponse.status !== 200) {
      return altchaResponse;
    }
  } else if (!altchaResponse.verification?.verified) {
    return NextResponse.json({ error: "Captcha verification failed. Please retry." }, { status: 403 });
  }

  try {
    const accessRequest = await controller.createAccessRequest({
      returnUrl: appUrlConfig,
    });

    const rawCity = request.headers.get("x-vercel-ip-city");
    void logConnectEvent({
      country: request.headers.get("x-vercel-ip-country"),
      city: rawCity ? decodeURIComponent(rawCity) : null,
    });

    return NextResponse.json(accessRequest);
  } catch (err) {
    console.error("[POST /api/vana/request] request creation failed:", err);
    const message =
      err instanceof Error ? err.message : "Failed to create access request";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
