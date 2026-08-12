import Link from "next/link";

const NAV_LINKS = [
  { href: "/#explanation", label: "Explanation" },
  { href: "/#example-result", label: "Example result" },
  { href: "/#how-it-works", label: "How it works" },
];

export default function SiteNav() {
  return (
    <nav className="site-nav">
      <div className="nav-brand">
        <Link href="/admin" className="nav-brand-mark" aria-label="Admin" title="Admin" />
        <Link href="/" className="nav-brand-label">
          Pathfit
        </Link>
      </div>
      {NAV_LINKS.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
