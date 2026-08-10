import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { DeskIllustration, ProfileCardIllustration, DotGrid } from "@/components/HeroIllustration";

export default function Home() {
  return (
    <>
      <SiteNav />
      <section className="hero hero-illustrated">
        <div className="hero-illustration hero-illustration-left" aria-hidden="true">
          <DeskIllustration />
        </div>
        <div className="hero-illustration hero-illustration-right" aria-hidden="true">
          <ProfileCardIllustration />
        </div>
        <div className="hero-dots" aria-hidden="true">
          <DotGrid />
        </div>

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
              className="btn-primary"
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
      <SiteFooter />
    </>
  );
}
