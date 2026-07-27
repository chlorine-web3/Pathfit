import ConnectFlow from "@/components/ConnectFlow";
import RoleCharacter from "@/components/RoleCharacter";

export default function Home() {
  return (
    <>
      <nav className="site-nav">
        <span className="nav-brand">Pathfit</span>
        <a href="#explanation">Explanation</a>
        <a href="#read">Example result</a>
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

        <section className="explanation-section" id="explanation">
          <span className="kicker">Explanation</span>
          <p>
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
          <p>
            The reason this matters is simple: your profile is the thing
            recruiters, hiring managers, and tools like this one actually see.
            Not your potential, not what you privately know you can do — the
            words you have written down. If your headline says one thing and
            the role you want asks for another, that gap is real, and it will
            show up here before it shows up in a rejection. A weak or
            mismatched result is not a verdict on you as a person; it is
            information about your profile as currently written, and it is
            far cheaper to fix here than to find out after forty
            applications.
          </p>
          <p>
            So take the result for what it is: a plain, honest read of the
            distance between your profile and the role you are aiming for —
            nothing dressed up, nothing oversold.
          </p>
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
