import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Extra layer in front of the password check, not a replacement for it:
// blocks /admin (including its login/logout/pause form POSTs, which submit
// back to the same path) at the edge for anyone outside Indonesia, before
// any page or auth logic even runs. Responds 404 rather than 403 so it
// doesn't hint that anything exists at this path to non-Indonesia traffic.
//
// x-vercel-ip-country is only present when a request is routed through
// Vercel's edge network, so it's absent in local dev — the check fails
// open (doesn't block) when the header is missing, rather than locking out
// local development.
export function middleware(request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country");
  if (country && country !== "ID") {
    return new NextResponse("Not found", { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
