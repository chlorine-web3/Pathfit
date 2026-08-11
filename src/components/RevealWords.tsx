"use client";

import { useInView } from "@/hooks/useInView";

// Splits text into words, each masked in an overflow-hidden box and
// slid/faded up into place with a small per-word stagger — the
// classic editorial "text reveal" treatment for headlines and kickers.
export default function RevealWords({
  text,
  className,
  delayMs = 0,
  staggerMs = 40,
}: {
  text: string;
  className?: string;
  delayMs?: number;
  staggerMs?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="reveal-word-mask">
            <span
              className={`reveal-word${inView ? " reveal-word-visible" : ""}`}
              style={{ transitionDelay: `${delayMs + i * staggerMs}ms` }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
