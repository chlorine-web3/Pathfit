"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FIT_RESULT_KEY, type FitAnalysis } from "@/lib/pathFit";

export default function ResultPage() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<FitAnalysis | null>(null);
  const [raw, setRaw] = useState<unknown>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(FIT_RESULT_KEY);
    if (!stored) {
      router.replace("/");
      return;
    }
    try {
      const parsed = JSON.parse(stored) as { analysis: FitAnalysis; raw?: unknown };
      setAnalysis(parsed.analysis);
      setRaw(parsed.raw ?? null);
    } catch {
      router.replace("/");
    }
  }, [router]);

  if (!analysis) return null;

  return (
    <main style={{ maxWidth: 640, padding: "64px 24px", margin: "0 auto" }}>
      <div className="badge">PathFIt</div>
      <h1 className="headline" style={{ fontSize: "clamp(28px, 4.5vw, 44px)" }}>
        Your fit analysis
      </h1>

      <div className="card card-approved">
        <p style={{ margin: "0 0 16px", fontSize: 14, lineHeight: 1.6 }}>
          {analysis.summary}
        </p>

        {analysis.recommendations.length > 0 ? (
          <>
            <div className="label">Recommended roles</div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {analysis.recommendations.map((rec) => (
                <li key={rec.role} style={{ marginBottom: 8, fontSize: 14 }}>
                  <strong>{rec.role}</strong>
                  <br />
                  <span className="footnote" style={{ marginTop: 0 }}>
                    {rec.reason}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="footnote" style={{ marginTop: 0 }}>
            Not enough profile/experience detail to recommend specific roles yet.
          </p>
        )}
      </div>

      <Link href="/" className="btn-ghost" style={{ display: "inline-block", textDecoration: "none", marginTop: 12 }}>
        Start over
      </Link>

      {raw !== null && (
        <details style={{ marginTop: 24 }}>
          <summary className="footnote" style={{ cursor: "pointer" }}>
            Debug: raw data from Vana
          </summary>
          <pre className="pre-block" style={{ marginTop: 8 }}>
            {JSON.stringify(raw, null, 2)}
          </pre>
        </details>
      )}
    </main>
  );
}
