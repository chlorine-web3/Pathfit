import Link from "next/link";

const NAV_LINKS = [
  { href: "/#explanation", label: "Explanation" },
  { href: "/#example-result", label: "Example result" },
  { href: "/#how-it-works", label: "How it works" },
];

export default function SiteNav() {
  return (
    <nav className="site-nav">
      <Link href="/" className="nav-brand">
        <span className="nav-brand-mark" aria-hidden="true" />
        Pathfit
      </Link>
      {NAV_LINKS.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
