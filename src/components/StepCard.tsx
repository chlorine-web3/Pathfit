function SkillIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M6.5 10.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CertificationIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5-1.5-7.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function PortfolioIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="7.5" width="19" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const STEP_ICONS = { skill: SkillIcon, certification: CertificationIcon, portfolio: PortfolioIcon };

export default function StepCard({
  number,
  icon,
  title,
  items,
  delayMs,
}: {
  number: number;
  icon: "skill" | "certification" | "portfolio";
  title: string;
  items: string[];
  delayMs?: number;
}) {
  const Icon = STEP_ICONS[icon];
  return (
    <div className="step-card fade-in-up" style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}>
      <div className="step-card-head">
        <span className="step-card-number">{number}</span>
        <span className="step-card-icon">
          <Icon />
        </span>
        <h4 className="step-card-title">{title}</h4>
      </div>
      <ul className="step-card-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
