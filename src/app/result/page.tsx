"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FIT_RESULT_KEY, type FitAnalysis } from "@/lib/pathFit";
import RoleCharacter from "@/components/RoleCharacter";

export default function ResultPage() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<FitAnalysis | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(FIT_RESULT_KEY);
    if (!stored) {
      router.replace("/");
      return;
    }
    try {
      const parsed = JSON.parse(stored) as { analysis: FitAnalysis };
      setAnalysis(parsed.analysis);
    } catch {
      router.replace("/");
    }
  }, [router]);

  if (!analysis) return null;

  return (
    <main className="wrap" style={{ maxWidth: 640, padding: "64px 24px" }}>
      <span className="nav-brand" style={{ display: "block", marginBottom: 4 }}>
        Pathfit
      </span>
      <h1 style={{ fontSize: "clamp(28px, 4.5vw, 44px)", fontWeight: 400, marginBottom: 12 }}>
        Your fit analysis
      </h1>
      <p className="footnote" style={{ marginTop: 0, marginBottom: 24, fontSize: 14 }}>
        {analysis.summary}
      </p>

      {analysis.character ? (
        <div className="readout">
          <div className="role-row">
            <div>
              <div className="kicker">Your best-fit role</div>
              <h3>{analysis.character.role}</h3>
              <p className="personality">{analysis.character.tagline}</p>
            </div>
            <RoleCharacter archetypeKey={analysis.character.key} />
          </div>
          <p className="verdict">{analysis.character.personality}</p>

          {analysis.recommendations.length > 0 && (
            <>
              <div className="label" style={{ marginTop: 14 }}>
                Also worth considering
              </div>
              <ul className="terms-list">
                {analysis.recommendations.map((rec) => (
                  <li key={rec.role}>{rec.role}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : (
        <p className="footnote" style={{ marginTop: 0 }}>
          Not enough profile detail to build a character yet.
        </p>
      )}
    </main>
  );
}
