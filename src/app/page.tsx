import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import RoleCharacter from "@/components/RoleCharacter";

const STEPS = [
  {
    n: "01",
    title: "Connect once",
    desc: "One button below links your LinkedIn profile through Vana Connect. We read your headline and about section — nothing else, and nothing you haven't already published. About a minute.",
  },
  {
    n: "02",
    title: "We read the profile",
    desc: "Your headline and about text are matched against the language real job postings use for a set of common roles — not a guess, a keyword-grounded comparison.",
  },
  {
    n: "03",
    title: "You get the result",
    desc: "The best-matching role, why it matched, and a couple of others worth considering — on its own page, not mixed in with the marketing.",
  },
];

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
                marginTop: "calc(var(--leading) * 0.65)",
                textDecoration: "none",
                fontSize: 18,
                padding: "16px 36px",
              }}
            >
              Start Connect
            </Link>
          </div>
        </div>
      </section>

      <section id="explanation" className="home-section">
        <div className="wrap page-wrap">
          <span className="kicker">Explanation</span>
          <div className="side-photo-row">
            <p className="explanation-text">
              Pathfit connects to your LinkedIn profile through Vana Connect and
              reads two things: your headline, and your about section. That text
              is compared against the language real job postings use for a set
              of common roles, and you get back whichever role your profile
              currently matches best — along with a couple of others worth
              considering. That is the entire mechanism. There is no résumé
              parsing, no interview simulation, no AI writing a story about your
              career. It is a keyword-grounded comparison between what your
              profile says and what a role actually asks for, and it tells you
              the result plainly, whether that result is flattering or not.
            </p>
            <div className="side-photo">
              <Image
                src="/images/explanation-photo.jpg"
                alt=""
                fill
                sizes="(max-width: 720px) 100vw, 260px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="example-result" className="home-section">
        <div className="wrap page-wrap">
          <div className="side-photo-row">
            <div className="readout" style={{ margin: 0 }}>
              <div className="role-row">
                <div>
                  <div className="kicker">Example result</div>
                  <h3>Finance / Accounting</h3>
                  <p className="personality">
                    Keeps the numbers honest down to the last cent.
                  </p>
                </div>
                <RoleCharacter archetypeKey="finance-accounting" label="Finance / Accounting" />
              </div>
              <p className="verdict">
                Careful, rule-following, and calm even when the books don&apos;t
                balance yet — matched from the accounting and financial-reporting
                language already in your headline and about section.
              </p>
              <div className="label" style={{ marginTop: 14 }}>
                Also worth considering
              </div>
              <ul className="terms-list">
                <li>Business Analyst</li>
                <li>Customer Support</li>
              </ul>
            </div>
            <div className="side-photo">
              <Image
                src="/images/example-result-photo.webp"
                alt=""
                fill
                sizes="(max-width: 720px) 100vw, 260px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="home-section">
        <div className="wrap page-wrap">
          <span className="kicker">How it works</span>
          <div className="steps">
            {STEPS.map((step) => (
              <div key={step.n} className="step">
                <div className="n">{step.n}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
