// Original line-art illustrations for the homepage hero, inspired by (not
// copied from) a reference composition: a still-life on the left, a
// profile/analysis card stack on the right. Same single-stroke style as
// JobBoardIcon/RoleCharacter — no photographic rendering, no fabricated
// numbers (the ring stays a plain decorative arc, not a claimed statistic).

export function DeskIllustration({ size = 220 }: { size?: number }) {
  const height = Math.round(size * (200 / 220));
  return (
    <svg width={size} height={height} viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* surface line */}
      <line x1="4" y1="178" x2="216" y2="178" stroke="var(--color-divider)" strokeWidth="2" />

      {/* books, leaning stack */}
      <rect x="18" y="120" width="86" height="16" rx="3" transform="rotate(-2 18 120)" stroke="currentColor" strokeWidth="3" />
      <rect x="20" y="104" width="80" height="16" rx="3" transform="rotate(1.5 20 104)" stroke="currentColor" strokeWidth="3" />
      <rect x="16" y="88" width="88" height="16" rx="3" transform="rotate(-1 16 88)" stroke="currentColor" strokeWidth="3" />
      <rect x="52" y="60" width="20" height="30" rx="2" stroke="currentColor" strokeWidth="3" />

      {/* vase */}
      <path
        d="M138 178 V150 C138 144 132 142 132 134 C132 126 148 126 148 134 C148 142 142 144 142 150 V178"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* plant stems + leaves */}
      <path d="M140 134 C136 116 142 100 132 84" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M140 134 C144 118 138 104 150 90" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M140 134 C140 120 140 108 140 96" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M132 84 C126 82 122 86 120 92 C128 92 132 90 132 84Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M150 90 C156 87 161 90 163 96 C155 97 150 96 150 90Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M140 96 C135 92 136 86 140 82 C144 86 145 92 140 96Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function ProfileCardIllustration({ size = 260 }: { size?: number }) {
  const height = Math.round(size * (220 / 260));
  return (
    <svg width={size} height={height} viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* small chart card */}
      <rect x="4" y="8" width="52" height="52" rx="10" stroke="var(--color-divider)" strokeWidth="2" fill="var(--color-bg)" />
      <path d="M18 44V32M30 44V24M42 44V36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

      {/* small profile-icon card */}
      <rect x="8" y="140" width="46" height="46" rx="10" stroke="var(--color-divider)" strokeWidth="2" fill="var(--color-bg)" />
      <circle cx="31" cy="155" r="7" stroke="currentColor" strokeWidth="2.5" />
      <path d="M18 176c0-7 6-11 13-11s13 4 13 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

      {/* main profile card */}
      <rect x="60" y="28" width="196" height="176" rx="14" stroke="currentColor" strokeWidth="3" fill="var(--color-bg)" />
      <circle cx="80" cy="48" r="3" fill="var(--color-divider)" />
      <circle cx="92" cy="48" r="3" fill="var(--color-divider)" />
      <circle cx="104" cy="48" r="3" fill="var(--color-divider)" />

      {/* profile row */}
      <circle cx="90" cy="80" r="12" stroke="currentColor" strokeWidth="2.5" />
      <line x1="112" y1="75" x2="164" y2="75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="112" y1="86" x2="148" y2="86" stroke="var(--color-divider)" strokeWidth="3" strokeLinecap="round" />

      {/* checklist */}
      <path d="M78 112l3 3 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="96" y1="113" x2="150" y2="113" stroke="var(--color-divider)" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 132l3 3 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="96" y1="133" x2="164" y2="133" stroke="var(--color-divider)" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 152l3 3 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="96" y1="153" x2="140" y2="153" stroke="var(--color-divider)" strokeWidth="3" strokeLinecap="round" />

      {/* decorative match ring — no number, purely illustrative */}
      <circle cx="216" cy="150" r="26" stroke="var(--color-divider)" strokeWidth="5" />
      <path d="M216 124a26 26 0 0 1 18 44" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function DotGrid({ size = 90 }: { size?: number }) {
  const dots = [];
  const cols = 5;
  const rows = 5;
  const gap = size / (cols - 1);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      dots.push(<circle key={`${row}-${col}`} cx={col * gap} cy={row * gap} r="1.6" fill="var(--color-divider)" />);
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      {dots}
    </svg>
  );
}
