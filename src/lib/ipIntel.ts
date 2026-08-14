export interface IpIntel {
  isHosting: boolean;
  isp: string | null;
}

// Cloud/hosting/VPN providers whose network names don't always get flagged
// by ip-api's own hosting/proxy booleans (their database can lag behind new
// ranges) — matched against ISP, org, and AS name as a second, independent
// signal so one missed classification doesn't let an obvious case through.
const HOSTING_KEYWORDS = [
  "amazon",
  "aws",
  "google",
  "microsoft",
  "azure",
  "digitalocean",
  "linode",
  "akamai",
  "vultr",
  "ovh",
  "hetzner",
  "alibaba",
  "tencent",
  "oracle cloud",
  "ibm cloud",
  "cloudflare",
  "leaseweb",
  "scaleway",
  "contabo",
  "hostinger",
  "choopa",
  "m247",
  "datacamp",
  "hosting",
  "datacenter",
  "data center",
  " colo",
  "vpn",
  "proxy",
  "cloud",
  "server",
];

function looksLikeHosting(...names: (string | null | undefined)[]): boolean {
  const combined = names.filter(Boolean).join(" ").toLowerCase();
  return HOSTING_KEYWORDS.some((keyword) => combined.includes(keyword));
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
      `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,isp,org,as,hosting,proxy,mobile`,
      { signal: controller.signal },
    );
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      status?: string;
      isp?: string;
      org?: string;
      as?: string;
      hosting?: boolean;
      proxy?: boolean;
      mobile?: boolean;
    };
    if (data.status !== "success") return null;

    const isp = typeof data.isp === "string" ? data.isp : null;
    const org = typeof data.org === "string" ? data.org : null;
    const asname = typeof data.as === "string" ? data.as : null;

    // Mobile carrier connections are excluded from the keyword fallback —
    // essentially never bot infrastructure, and some carrier brand names
    // coincidentally contain words like "cloud" or "net" that would
    // otherwise false-positive.
    const flaggedByApi = Boolean(data.hosting) || Boolean(data.proxy);
    const flaggedByName = !data.mobile && looksLikeHosting(isp, org, asname);

    return {
      isHosting: flaggedByApi || flaggedByName,
      isp: org ?? isp,
    };
  } catch (err) {
    console.error("[ipIntel] lookup failed:", err);
    return null;
  }
}
