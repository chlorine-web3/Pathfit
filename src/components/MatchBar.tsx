"use client";

import { useEffect, useState } from "react";

// Animated linear progress bar. `percent` is always the real, derived match
// score from pathFit.ts — never a fabricated number.
export default function MatchBar({ percent, label }: { percent: number; label?: string }) {
  const clamped = Math.min(100, Math.max(0, percent));
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setFilled(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className="match-bar-track"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `Match score: ${clamped}%`}
    >
      <div className="match-bar-fill" style={{ width: filled ? `${clamped}%` : 0 }} />
    </div>
  );
}
