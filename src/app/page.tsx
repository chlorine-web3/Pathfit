import ConnectFlow from "@/components/ConnectFlow";

const STEPS = [
  {
    number: "01",
    title: "Read the profile",
    desc: "Roles, tenure, scope and shipped outcomes — parsed once at connect time.",
  },
  {
    number: "02",
    title: "Score the gap",
    desc: "Each opening gets a fit number and the specific evidence behind it.",
  },
  {
    number: "03",
    title: "Rank, then explain",
    desc: "Ordered matches with what is missing, so you know what to close.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span className="badge">PATHFIT</span>
          <span className="badge-tag">Role Fit Engine</span>
        </div>
        <nav className="nav-links">
          <a href="#how-it-works" className="nav-link">How it works</a>
          <a href="#" className="nav-link">Privacy</a>
          <a href="#connect" className="nav-cta">Connect LinkedIn</a>
        </nav>
      </header>

      <div className="split-layout">
        <div className="split-col" id="connect">
          <div className="kicker">01 — Connect</div>
          <h1 className="headline" style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}>
            How well do you fit your next role?
          </h1>
          <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.6, maxWidth: 480 }}>
            An honest read on which roles actually match your background —
            grounded in what you have done, not keyword overlap. You stay in
            control and can disconnect at any time.
          </p>

          <hr className="divider-line" />

          <ConnectFlow />
        </div>

        <div className="split-divider" />

        <div className="split-col" id="how-it-works">
          {STEPS.map((step) => (
            <div key={step.number} className="step">
              <div className="step-number">{step.number}</div>
              <div className="step-title">{step.title}</div>
              <div className="step-desc">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
