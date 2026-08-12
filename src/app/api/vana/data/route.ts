// Reads the approved data from the user's Personal Server, settling any
// required escrow payment automatically.

import { NextResponse } from "next/server";
import { controller } from "@/config";
import { logConnectEvent } from "@/lib/connectLog";
import { extractLinkedInProfile } from "@/lib/pathFit";

export async function GET(request: Request) {
  const requestId = new URL(request.url).searchParams.get("requestId");
  if (!requestId) {
    return NextResponse.json({ error: "Missing requestId" }, { status: 400 });
  }

  try {
    const result = await controller.readApprovedData({ requestId });

    // Logged here rather than at request-creation time, since the name is
    // only known once the data actually comes back approved — a request
    // that's created but never approved has nothing worth logging anyway.
    const rawCity = request.headers.get("x-vercel-ip-city");
    const profile = extractLinkedInProfile(result.data);
    void logConnectEvent({
      country: request.headers.get("x-vercel-ip-country"),
      city: rawCity ? decodeURIComponent(rawCity) : null,
      name: profile?.fullName ?? null,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("[GET /api/vana/data] data read failed:", err);
    const message =
      err instanceof Error ? err.message : "Failed to read approved data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
