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

export const metadata: Metadata = {
  title: "Pathfit",
  description:
    "Analyze your LinkedIn profile to find how well you fit different roles — job recommendations that actually match your background.",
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
