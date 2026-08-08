import Link from "next/link";

const NAV_LINKS = [
  { href: "/explanation", label: "Explanation", key: "explanation" },
  { href: "/example-result", label: "Example result", key: "example-result" },
  { href: "/how-it-works", label: "How it works", key: "how-it-works" },
  { href: "/connect", label: "Connect", key: "connect" },
];

export default function SiteNav({ active }: { active?: string }) {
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
    </nav>
  );
}
