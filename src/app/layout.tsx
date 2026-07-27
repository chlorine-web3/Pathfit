import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Decor from "@/components/Decor";
import "./globals.css";

const headingFont = Inter({
  weight: ["700", "800"],
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "PathFIt",
  description:
    "Analyze your LinkedIn profile to find how well you fit different roles — job recommendations that actually match your background.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={headingFont.variable}>
      <body>
        <Decor />
        {children}
      </body>
    </html>
  );
}
