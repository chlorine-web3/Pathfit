"use client";

import { useEffect, useState } from "react";

// Animated circular progress ring. `percent` is always the real, derived
// match score from pathFit.ts (matchedKeywords / totalKeywords) — never a
// fabricated number.
export default function MatchRing({
  percent,
  size = 96,
  label,
}: {
  percent: number;
  size?: number;
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, percent));
  const stroke = Math.max(4, Math.round(size * 0.07));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setFilled(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const offset = circumference - (filled ? clamped : 0) / 100 * circumference;

  return (
    <div
      style={{ position: "relative", width: size, height: size, flexShrink: 0 }}
      role="img"
      aria-label={label ?? `Match score: ${clamped}%`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-divider)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease-out" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <span style={{ fontFamily: "var(--font-heading), Georgia, serif", fontSize: size * 0.26, fontWeight: 600, lineHeight: 1 }}>
          {clamped}%
        </span>
        <span style={{ fontSize: size * 0.09, color: "var(--color-muted)", marginTop: 2, letterSpacing: "0.04em" }}>
          MATCH
        </span>
      </div>
    </div>
  );
}
