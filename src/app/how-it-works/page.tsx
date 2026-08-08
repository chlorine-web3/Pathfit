import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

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

export default function HowItWorksPage() {
  return (
    <>
      <SiteNav active="how-it-works" />
      <main className="wrap page-wrap">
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
      </main>
      <SiteFooter />
    </>
  );
}
