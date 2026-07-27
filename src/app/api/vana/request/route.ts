// Creates a Data Connection Request (DCR) the user can approve.

import { NextResponse } from "next/server";
import { controller, appUrlConfig } from "@/config";

export async function POST() {
  try {
    const request = await controller.createAccessRequest({
      returnUrl: appUrlConfig,
    });
    return NextResponse.json(request);
  } catch (err) {
    console.error("[POST /api/vana/request] request creation failed:", err);
    const message =
      err instanceof Error ? err.message : "Failed to create access request";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
