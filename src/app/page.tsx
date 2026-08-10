import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteNav />
      <section className="hero">
        <div className="wrap">
          <div className="hero-content">
            <h1 className="display">
              <span className="line">How well do you fit</span>
              <span className="line">your next role?</span>
            </h1>
            <p className="sub">
              Pathfit reads your LinkedIn profile and tells you, plainly, which
              roles it actually matches — not keyword stuffing, not flattery. A
              read grounded in what your profile already says about you.
            </p>
            <Link
              href="/connect"
              className="btn-primary btn-hero"
              style={{
                display: "inline-block",
                marginTop: "var(--leading)",
                textDecoration: "none",
                fontSize: 18,
                padding: "16px 36px",
              }}
            >
              Start Connect →
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter scrollCue />
    </>
  );
}
