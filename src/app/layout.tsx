import type { Metadata } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ConnectProvider } from "@/context/ConnectContext";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const bodyFont = Lora({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-body",
});

const siteUrl = (process.env.APP_URL ?? "https://path-fit-job.vercel.app").trim().replace(/\/+$/, "");
const title = "Pathfit";
const description =
  "Analyze your LinkedIn profile to find how well you fit different roles — job recommendations that actually match your background.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Pathfit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <ConnectProvider>{children}</ConnectProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
