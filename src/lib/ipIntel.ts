export interface IpIntel {
  isHosting: boolean;
  isp: string | null;
}

// ip-api.com's free endpoint (no key, ~45 req/min, non-commercial use only —
// fine for a personal project's internal admin tooling). HTTP only on the
// free tier; that's fine here since this call is server-side, not browser.
export async function lookupIpIntel(ip: string): Promise<IpIntel | null> {
  if (!ip || ip === "unknown" || ip === "::1" || ip.startsWith("127.")) return null;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(
      `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,isp,hosting,proxy`,
      { signal: controller.signal },
    );
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = (await res.json()) as { status?: string; isp?: string; hosting?: boolean; proxy?: boolean };
    if (data.status !== "success") return null;
    return {
      isHosting: Boolean(data.hosting) || Boolean(data.proxy),
      isp: typeof data.isp === "string" ? data.isp : null,
    };
  } catch (err) {
    console.error("[ipIntel] lookup failed:", err);
    return null;
  }
}
