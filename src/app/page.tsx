import ConnectFlow from "@/components/ConnectFlow";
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
      <nav className="site-nav">
        <span className="nav-brand">Pathfit</span>
        <a href="#how">How it works</a>
        <a href="#read">Example result</a>
        <a href="#data">Your data</a>
        <a href="#connect">Connect</a>
      </nav>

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

        <section className="steps-section" id="how">
          <span className="kicker">How the read is made</span>
          <div className="steps">
            {STEPS.map((step) => (
              <div key={step.n} className="step">
                <div className="n">{step.n}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="read" aria-label="Example result">
          <div className="readout">
            <div className="role-row">
              <div>
                <div className="kicker">Example result</div>
                <h3>Finance / Accounting</h3>
                <p className="personality">
                  Keeps the numbers honest down to the last cent.
                </p>
              </div>
              <RoleCharacter archetypeKey="finance-accounting" />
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
        </section>

        <section className="quote-section" id="data">
          <span className="kicker">Your data</span>
          <figure>
            <blockquote>
              &ldquo;Connected once, readable by you, revocable any time. Your
              profile is never stored by this app.&rdquo;
            </blockquote>
            <figcaption>— The whole of our data policy, in one sentence</figcaption>
          </figure>
          <ul className="terms-grid">
            <li>
              <strong>Read-only.</strong> We read your LinkedIn headline and
              about section. No messages, no connections, no posts.
            </li>
            <li>
              <strong>Saved on your own server.</strong> Your profile data
              lives on your Vana personal server, not on ours.
            </li>
            <li>
              <strong>Disconnect any time.</strong> One click revokes access —
              nothing about you stays behind on our side.
            </li>
          </ul>
        </section>

        <section className="close-section" id="connect">
          <h2>Connect once, and read the result.</h2>
          <p className="sub">
            One button, one profile, about a minute. If the read tells you
            your profile doesn&apos;t match the role you want, that&apos;s worth
            knowing now.
          </p>
          <div className="connect-box">
            <ConnectFlow />
          </div>
        </section>
      </div>

      <footer className="site-footer">Pathfit — role fit, read from your profile.</footer>
    </>
  );
}
