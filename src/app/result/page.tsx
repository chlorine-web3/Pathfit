"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FIT_RESULT_KEY, type FitAnalysis } from "@/lib/pathFit";
import { getRoleExtra } from "@/lib/roleExtras";
import RoleCharacter from "@/components/RoleCharacter";
import MatchRing from "@/components/MatchRing";
import MatchBar from "@/components/MatchBar";
import RoleCard from "@/components/RoleCard";
import StepCard from "@/components/StepCard";

interface StoredResult {
  analysis: FitAnalysis;
  analyzedAt?: number;
}

export default function ResultPage() {
  const router = useRouter();
  const [stored, setStored] = useState<StoredResult | null>(null);
  const [shareState, setShareState] = useState<"idle" | "copied">("idle");

  useEffect(() => {
    const raw = sessionStorage.getItem(FIT_RESULT_KEY);
    if (!raw) {
      router.replace("/");
      return;
    }
    try {
      setStored(JSON.parse(raw) as StoredResult);
    } catch {
      router.replace("/");
    }
  }, [router]);

  if (!stored) return null;
  const { analysis, analyzedAt } = stored;
  const extra = getRoleExtra(analysis.character);

  const analyzedDate = analyzedAt
    ? new Date(analyzedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
    : null;

  const handleDownloadPdf = () => window.print();

  const handleShare = async () => {
    const shareText = analysis.character
      ? `My Pathfit result: ${analysis.character.role} — ${analysis.characterMatchPercent}% match. Read from my LinkedIn profile via Pathfit.`
      : "I just ran my LinkedIn profile through Pathfit.";

    if (navigator.share) {
      try {
        await navigator.share({ title: "Pathfit — my fit analysis", text: shareText });
      } catch {
        // user cancelled the share sheet — nothing to do
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setShareState("copied");
      setTimeout(() => setShareState("idle"), 2000);
    } catch {
      // clipboard blocked — nothing more we can do without a backend
    }
  };

  return (
    <>
      <nav className="site-nav no-print">
        <span className="nav-brand">Pathfit</span>
        <a href="/">Home</a>
      </nav>

      <main className="wrap result-wrap">
        <section className="result-hero fade-in-up">
          <div className="result-hero-text">
            <span className="kicker">Your fit analysis</span>
            <h1 className="result-title">{analysis.profileName}</h1>
            <div className="result-meta">
              <span className="status-badge">LinkedIn profile analyzed</span>
              {analyzedDate && <span className="result-date">{analyzedDate}</span>}
            </div>
            <p className="footnote" style={{ marginTop: 12, fontSize: 14 }}>
              {analysis.summary}
            </p>
          </div>
          {analysis.character && (
            <div className="result-hero-ring">
              <MatchRing percent={analysis.characterMatchPercent} size={128} />
            </div>
          )}
        </section>

        {analysis.character ? (
          <>
            <section className="best-fit-card fade-in-up" aria-label="Your best-fit role">
              <div className="best-fit-head">
                <RoleCharacter archetypeKey={analysis.character.key} size={88} />
                <div className="best-fit-head-text">
                  <div className="kicker">Best-fit role</div>
                  <h2>{analysis.character.role}</h2>
                  <p className="personality">{analysis.character.tagline}</p>
                </div>
              </div>

              <p className="verdict">{analysis.character.personality}</p>

              <div className="best-fit-match">
                <div className="field-row">
                  <span className="label" style={{ marginBottom: 0 }}>
                    Match score
                  </span>
                  <span className="role-card-percent">{analysis.characterMatchPercent}%</span>
                </div>
                <MatchBar
                  percent={analysis.characterMatchPercent}
                  label={`${analysis.character.role} match: ${analysis.characterMatchPercent}%`}
                />
              </div>

              {analysis.characterMatchedKeywords.length > 0 && (
                <div className="chip-row">
                  {analysis.characterMatchedKeywords.map((kw) => (
                    <span key={kw} className="chip">
                      {kw}
                    </span>
                  ))}
                </div>
              )}
            </section>

            {analysis.recommendations.length > 0 && (
              <section className="section-block" aria-label="Other roles worth considering">
                <span className="kicker">Other roles worth considering</span>
                <div className="role-grid">
                  {analysis.recommendations.map((rec, i) => (
                    <RoleCard key={rec.key} match={rec} delayMs={i * 60} />
                  ))}
                </div>
              </section>
            )}

            {extra && extra.entryLevelTitles.length > 0 && (
              <section className="section-block" aria-label="Entry-level roles you could apply for">
                <span className="kicker">Entry-level roles you could apply for</span>
                <div className="pill-row">
                  {extra.entryLevelTitles.map((title) => (
                    <span key={title} className="pill">
                      {title}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {extra && (
              <section className="section-block" aria-label="Next steps">
                <span className="kicker">Next steps</span>
                <div className="step-grid">
                  <StepCard number={1} icon="skill" title="Skills to build" items={extra.nextSteps.skills} delayMs={0} />
                  <StepCard
                    number={2}
                    icon="certification"
                    title="Certifications worth a look"
                    items={extra.nextSteps.certifications}
                    delayMs={60}
                  />
                  <StepCard
                    number={3}
                    icon="portfolio"
                    title="Portfolio to build"
                    items={extra.nextSteps.portfolio}
                    delayMs={120}
                  />
                </div>
              </section>
            )}
          </>
        ) : (
          <p className="footnote" style={{ marginTop: 0 }}>
            Not enough profile detail to build a character yet.
          </p>
        )}

        <section className="cta-row no-print">
          <button type="button" className="btn-primary" onClick={handleDownloadPdf}>
            Download result (PDF)
          </button>
          <a href="/" className="btn-ghost">
            Retake the read
          </a>
          <button type="button" className="btn-ghost" onClick={handleShare}>
            {shareState === "copied" ? "Copied to clipboard" : "Share result"}
          </button>
        </section>
      </main>

      <footer className="site-footer no-print">Pathfit — role fit, read from your profile.</footer>
    </>
  );
}
