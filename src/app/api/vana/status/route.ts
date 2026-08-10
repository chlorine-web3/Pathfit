// Polls the current status of a Data Connection Request (DCR).

import { NextResponse } from "next/server";
import { controller } from "@/config";

export async function GET(request: Request) {
  const requestId = new URL(request.url).searchParams.get("requestId");
  if (!requestId) {
    return NextResponse.json({ error: "Missing requestId" }, { status: 400 });
  }

  try {
    const status = await controller.getAccessRequestStatus(requestId);
    return NextResponse.json(status);
  } catch (err) {
    console.error("[GET /api/vana/status] status check failed:", err);
    const message =
      err instanceof Error ? err.message : "Failed to check request status";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
