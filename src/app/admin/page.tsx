import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, isAdminConfigured, isValidAdminSession } from "@/lib/adminAuth";
import { getRecentConnectEvents, isConnectLogConfigured } from "@/lib/connectLog";
import { isConnectPaused } from "@/lib/sitePause";
import { loginAction, logoutAction, setPausedAction } from "./actions";

export const metadata: Metadata = {
  title: "Admin — Pathfit",
  robots: { index: false, follow: false },
};

function countryName(code: string | null): string {
  if (!code) return "Unknown";
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

function countryFlag(code: string | null): string {
  if (!code || code.length !== 2) return "🌐";
  const points = [...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0));
  return String.fromCodePoint(...points);
}

// Shows just the host in the table (the full URL is still the link target
// and the hover title) — Personal Server URLs can otherwise run long.
function personalServerHost(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

// Fixed to WIB regardless of which region the serverless function runs in,
// since the server's local timezone otherwise depends on Vercel's routing.
function formatDateTime(timestamp: number): string {
  const formatted = new Date(timestamp).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
  return `${formatted} WIB`;
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const authed = isValidAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

  if (!authed) {
    return (
      <main className="admin-wrap">
        <div className="admin-login-box">
          <span className="kicker">Admin</span>
          <h1 className="admin-title">Sign in</h1>
          {!isAdminConfigured() && (
            <p className="admin-note">
              ADMIN_PASSWORD isn&apos;t set — add it to the environment to enable this page.
            </p>
          )}
          {params.error && <p className="text-error">Wrong password.</p>}
          <form action={loginAction} className="admin-login-form">
            <input type="password" name="password" placeholder="Password" required autoFocus />
            <button type="submit" className="btn-primary">
              Sign in
            </button>
          </form>
        </div>
      </main>
    );
  }

  const configured = isConnectLogConfigured();
  const events = configured ? await getRecentConnectEvents(200) : [];
  const paused = await isConnectPaused();

  const counts = new Map<string, number>();
  for (const event of events) {
    const key = event.country ?? "Unknown";
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const sortedCounts = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  return (
    <main className="admin-wrap">
      <div className="admin-head">
        <div>
          <span className="kicker">Admin</span>
          <h1 className="admin-title">Connect visitors</h1>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="btn-ghost">
            Sign out
          </button>
        </form>
      </div>

      <div className={`card admin-pause-card${paused ? " admin-pause-card-active" : ""}`}>
        <div className="admin-pause-row">
          <div>
            <span className={`admin-pause-badge${paused ? " admin-pause-badge-active" : ""}`}>
              {paused ? "Paused" : "Active"}
            </span>
            <p className="admin-note" style={{ marginTop: 8 }}>
              {paused
                ? "New connect requests are being rejected right now."
                : "The site is accepting new connect requests normally."}
            </p>
          </div>
          <form action={setPausedAction}>
            <input type="hidden" name="paused" value={paused ? "0" : "1"} />
            <button type="submit" className={paused ? "btn-primary" : "btn-ghost"}>
              {paused ? "Resume connects" : "Pause connects"}
            </button>
          </form>
        </div>
      </div>

      {!configured && (
        <div className="card card-error">
          <p className="text-error">
            No connect log configured yet — add KV_REST_API_URL / KV_REST_API_TOKEN (or
            UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) to the environment. New connects
            won&apos;t be recorded until then.
          </p>
        </div>
      )}

      {configured && events.length === 0 && <p className="admin-note">No connects recorded yet.</p>}

      {sortedCounts.length > 0 && (
        <section className="admin-section">
          <div className="label">By country</div>
          <div className="admin-country-list">
            {sortedCounts.map(([country, count]) => (
              <div key={country} className="admin-country-row">
                <span>
                  {countryFlag(country === "Unknown" ? null : country)} {countryName(country === "Unknown" ? null : country)}
                </span>
                <span className="admin-count">{count}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {events.length > 0 && (
        <section className="admin-section">
          <div className="label">Recent connects</div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Name</th>
                <th>Country</th>
                <th>City</th>
                <th>IP address</th>
                <th>Personal Server</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event, i) => (
                <tr key={i}>
                  <td>
                    {formatDateTime(event.timestamp)}
                    <div className="admin-time-ago">{timeAgo(event.timestamp)}</div>
                  </td>
                  <td>{event.name ?? "—"}</td>
                  <td>
                    {countryFlag(event.country)} {countryName(event.country)}
                  </td>
                  <td>{event.city ?? "—"}</td>
                  <td className="mono admin-ip">
                    {event.ip ?? "—"}
                    {event.ipIsp && <div className="admin-time-ago">{event.ipIsp}</div>}
                    {event.ipIsHosting && <span className="admin-hosting-badge">Hosting/VPN</span>}
                  </td>
                  <td className="mono">
                    {event.personalServerUrl ? (
                      <a href={event.personalServerUrl} target="_blank" rel="noopener noreferrer" title={event.personalServerUrl}>
                        {personalServerHost(event.personalServerUrl)}
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </main>
  );
}
