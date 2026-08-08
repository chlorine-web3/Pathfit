import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteNav />
      <div className="wrap">
        <section className="hero">
          <h1 className="display">
            <span className="line">How well do you fit</span>
            <span className="line">your next role?</span>
          </h1>
          <p className="sub">
            Pathfit reads your LinkedIn profile and tells you, plainly, which
            roles it actually matches — not keyword stuffing, not flattery. A
            read grounded in what your profile already says about you.
          </p>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
