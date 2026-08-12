// Reads the approved data from the user's Personal Server, settling any
// required escrow payment automatically.

import { NextResponse } from "next/server";
import { controller } from "@/config";
import { logConnectEvent } from "@/lib/connectLog";
import { lookupIpIntel } from "@/lib/ipIntel";
import { extractLinkedInProfile } from "@/lib/pathFit";
import { getClientIp } from "@/lib/requestGuards";
import { isConnectPaused } from "@/lib/sitePause";

export async function GET(request: Request) {
  const requestId = new URL(request.url).searchParams.get("requestId");
  if (!requestId) {
    return NextResponse.json({ error: "Missing requestId" }, { status: 400 });
  }

  // Blocks completion of requests created before the pause too — otherwise
  // pausing only stops *new* requests while ones already in flight (created,
  // then approved later) still finish reading data and settling payment.
  if (await isConnectPaused()) {
    return NextResponse.json(
      { error: "Connections are temporarily paused. Please check back soon." },
      { status: 503 },
    );
  }

  try {
    const result = await controller.readApprovedData({ requestId });

    // Logged here rather than at request-creation time, since the name is
    // only known once the data actually comes back approved — a request
    // that's created but never approved has nothing worth logging anyway.
    // The IP-intel lookup happens inside this same fire-and-forget wrapper
    // so it can never add latency to the real user's response, but its
    // result still gets stored permanently (computed once, not re-queried
    // every time the admin dashboard loads).
    const rawCity = request.headers.get("x-vercel-ip-city");
    const profile = extractLinkedInProfile(result.data);
    const ip = getClientIp(request);
    void (async () => {
      const intel = await lookupIpIntel(ip);
      await logConnectEvent({
        country: request.headers.get("x-vercel-ip-country"),
        city: rawCity ? decodeURIComponent(rawCity) : null,
        name: profile?.fullName ?? null,
        ip,
        ipIsHosting: intel ? intel.isHosting : null,
        ipIsp: intel?.isp ?? null,
      });
    })();

    return NextResponse.json(result);
  } catch (err) {
    console.error("[GET /api/vana/data] data read failed:", err);
    const message =
      err instanceof Error ? err.message : "Failed to read approved data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
