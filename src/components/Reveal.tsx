"use client";

import { useInView } from "@/hooks/useInView";

export default function Reveal({
  children,
  className,
  delayMs = 0,
  as: Tag = "div",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  as?: "div" | "span" | "li";
  style?: React.CSSProperties;
}) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref as never}
      className={`reveal${inView ? " reveal-visible" : ""}${className ? ` ${className}` : ""}`}
      style={{ ...style, transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </Tag>
  );
}
