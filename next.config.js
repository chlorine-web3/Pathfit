// script-src/style-src need 'unsafe-inline' because Next.js's App Router
// hydration payload and React's inline `style={{...}}` props both render as
// inline script/style without a nonce here. Everything else is locked to
// same-origin: no third-party can be embedded, framed, or exfiltrated to.
//
// 'unsafe-eval' is only added outside production: `next dev`'s webpack
// wraps every module in eval() for fast-refresh/source-mapping, so without
// it the whole app fails to hydrate in dev (nothing to do with app code —
// `next build && next start` never needs it).
const isDev = process.env.NODE_ENV !== "production";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
