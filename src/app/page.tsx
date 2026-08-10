import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ConnectFlow from "@/components/ConnectFlow";
import { DeskIllustration, ProfileCardIllustration, DotGrid } from "@/components/HeroIllustration";

export default function Home() {
  return (
    <>
      <SiteNav active="connect" />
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
            <div className="connect-box">
              <ConnectFlow />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
