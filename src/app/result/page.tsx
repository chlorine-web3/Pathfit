"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
      <h1 style={{ fontSize: "clamp(28px, 4.5vw, 44px)", fontWeight: 400, marginBottom: 20 }}>
        Your fit analysis
      </h1>

      <div className="card card-approved">
        <p style={{ margin: "0 0 16px", fontSize: 14, lineHeight: 1.6 }}>
          {analysis.summary}
        </p>

        {analysis.character ? (
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap", marginBottom: 16 }}>
            <RoleCharacter archetypeKey={analysis.character.key} />
            <div style={{ flex: 1, minWidth: 200 }}>
              <div className="label">Your best-fit role</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
                {analysis.character.role}
              </div>
              <p style={{ margin: "0 0 6px", fontSize: 14, fontStyle: "italic", color: "#55534d" }}>
                {analysis.character.tagline}
              </p>
              <p style={{ margin: 0, fontSize: 13, color: "#55534d" }}>
                {analysis.character.personality}
              </p>
            </div>
          </div>
        ) : (
          <p className="footnote" style={{ marginTop: 0 }}>
            Not enough profile detail to build a character yet.
          </p>
        )}

        {analysis.recommendations.length > 0 && (
          <>
            <div className="label">Also worth considering</div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {analysis.recommendations.map((rec) => (
                <li key={rec.role} style={{ marginBottom: 4, fontSize: 14 }}>
                  {rec.role}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <Link href="/" className="btn-ghost" style={{ display: "inline-block", textDecoration: "none", marginTop: 12 }}>
        Start over
      </Link>
    </main>
  );
}
