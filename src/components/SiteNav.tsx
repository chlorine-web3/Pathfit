"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useConnect } from "@/context/ConnectContext";

const NAV_LINKS = [
  { href: "/explanation", label: "Explanation", key: "explanation" },
  { href: "/example-result", label: "Example result", key: "example-result" },
  { href: "/how-it-works", label: "How it works", key: "how-it-works" },
];

function ConnectIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 15l6-6M10 6l1.5-1.5a4 4 0 0 1 5.7 5.7L15.7 11.7M14 18l-1.5 1.5a4 4 0 0 1-5.7-5.7L8.3 12.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SiteNav({ active }: { active?: string }) {
  const router = useRouter();
  const { startConnect } = useConnect();

  // Fires the captcha + Vana request in the same click as the nav button
  // (so the approval popup isn't blocked as an unrequested auto-open), then
  // takes the user to the homepage, where the connect box lives, to watch
  // the live status.
  function handleConnectClick() {
    startConnect();
    router.push("/");
  }

  return (
    <nav className="site-nav">
      <Link href="/" className="nav-brand">
        Pathfit
      </Link>
      {NAV_LINKS.map((link) => (
        <Link key={link.key} href={link.href} aria-current={active === link.key ? "page" : undefined}>
          {link.label}
        </Link>
      ))}
      <button
        type="button"
        onClick={handleConnectClick}
        className="nav-cta"
        aria-current={active === "connect" ? "page" : undefined}
      >
        <ConnectIcon />
        Connect
      </button>
    </nav>
  );
}
