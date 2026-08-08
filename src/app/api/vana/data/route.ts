// Reads the approved data from the user's Personal Server, settling any
// required escrow payment automatically.

import { NextResponse } from "next/server";
import { controller } from "@/config";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";

export async function GET(request: Request) {
  const ip = getClientIp(request);
  // Tight limit — this is the endpoint that can trigger real escrow payment.
  if (isRateLimited(`vana-data:${ip}`, 5)) {
    return NextResponse.json({ error: "Too many requests. Please slow down and try again shortly." }, { status: 429 });
  }

  const requestId = new URL(request.url).searchParams.get("requestId");
  if (!requestId) {
    return NextResponse.json({ error: "Missing requestId" }, { status: 400 });
  }

  try {
    const result = await controller.readApprovedData({ requestId });
    return NextResponse.json(result);
  } catch (err) {
    console.error("[GET /api/vana/data] data read failed:", err);
    const message =
      err instanceof Error ? err.message : "Failed to read approved data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
