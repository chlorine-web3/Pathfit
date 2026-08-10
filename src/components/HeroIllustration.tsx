// Original illustrations for the homepage hero, inspired by (not copied
// from) a reference composition the user shared: a still-life on the left,
// a profile/analysis card stack on the right. Filled shapes + soft drop
// shadows this time (closer to that reference's look) instead of the
// site's usual thin-stroke line icons. Colors are local to this file, not
// the site's shared tokens, since this is decorative art rather than UI.
// The ring's "87%" is a plain illustrative dashboard mockup number, the
// same way every SaaS hero graphic shows one — not a claim about any real
// visitor's result (those stay real, computed on /result).

// Muted/grayed toward the photo's monochrome tones rather than a bright
// saturated cream — reads as "belongs on this background" instead of a
// separate colorful sticker on top of it.
const PALETTE = {
  stem: "#8a7a5c",
  book1: "#b3a48a",
  cardBg: "#f7f5f0",
  cardBorder: "#dcd5c8",
  blob: "#d9d3c5",
  iconTan: "#93816a",
  avatar: "#c7bcac",
  bar: "#d6cebd",
  barLight: "#e2dcd0",
  ringTrack: "#e2dcd0",
  ringProgress: "#9c6d28",
  checkFill: "#93816a",
};

let filterIdCounter = 0;
function useFilterId(prefix: string) {
  filterIdCounter += 1;
  return `${prefix}-${filterIdCounter}`;
}

export function ProfileCardIllustration({ size = 260 }: { size?: number }) {
  const height = Math.round(size * (260 / 320));
  const shadowId = useFilterId("card-shadow");
  const bigShadowId = useFilterId("card-shadow-lg");
  return (
    <svg width={size} height={height} viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id={shadowId} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={PALETTE.stem} floodOpacity="0.16" />
        </filter>
        <filter id={bigShadowId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor={PALETTE.stem} floodOpacity="0.16" />
        </filter>
      </defs>

      {/* soft background blobs */}
      <circle cx="230" cy="150" r="105" fill={PALETTE.blob} opacity="0.45" />
      <circle cx="120" cy="60" r="55" fill={PALETTE.blob} opacity="0.35" />
      <circle cx="60" cy="220" r="34" fill={PALETTE.book1} opacity="0.3" />

      {/* dot grid */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => (
          <circle key={`${row}-${col}`} cx={20 + col * 16} cy={8 + row * 16} r="1.6" fill={PALETTE.book1} opacity="0.4" />
        )),
      )}

      {/* thin decorative curve */}
      <path
        d="M10 235c60 10 90-30 150-20s70 40 150 10"
        stroke={PALETTE.book1}
        strokeOpacity="0.35"
        strokeWidth="1.5"
        fill="none"
      />

      {/* small chart card */}
      <g filter={`url(#${shadowId})`}>
        <rect x="4" y="18" width="56" height="56" rx="12" fill={PALETTE.cardBg} stroke={PALETTE.cardBorder} strokeWidth="1.5" />
      </g>
      <path d="M20 56V42M32 56V32M44 56V46" stroke={PALETTE.iconTan} strokeWidth="4" strokeLinecap="round" />

      {/* small profile-icon card */}
      <g filter={`url(#${shadowId})`}>
        <rect x="8" y="168" width="50" height="50" rx="12" fill={PALETTE.cardBg} stroke={PALETTE.cardBorder} strokeWidth="1.5" />
      </g>
      <circle cx="33" cy="184" r="8" fill={PALETTE.iconTan} />
      <path d="M19 208c0-8 6-12 14-12s14 4 14 12" fill={PALETTE.iconTan} />

      {/* main profile card */}
      <g filter={`url(#${bigShadowId})`}>
        <rect x="70" y="36" width="220" height="188" rx="16" fill={PALETTE.cardBg} stroke={PALETTE.cardBorder} strokeWidth="1.5" />
      </g>
      <circle cx="92" cy="58" r="3" fill={PALETTE.bar} />
      <circle cx="104" cy="58" r="3" fill={PALETTE.bar} />
      <circle cx="116" cy="58" r="3" fill={PALETTE.bar} />

      {/* profile row */}
      <circle cx="102" cy="92" r="14" fill={PALETTE.avatar} />
      <rect x="126" y="84" width="58" height="6" rx="3" fill={PALETTE.iconTan} />
      <rect x="126" y="97" width="40" height="5" rx="2.5" fill={PALETTE.barLight} />

      {/* checklist */}
      {[128, 150, 172].map((y, i) => (
        <g key={y}>
          <circle cx="94" cy={y} r="7" fill={PALETTE.checkFill} />
          <path
            d={`M91 ${y}l2 2 4-4`}
            stroke={PALETTE.cardBg}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="112" y={y - 2.5} width={i === 1 ? 68 : 54} height="5" rx="2.5" fill={PALETTE.barLight} />
        </g>
      ))}

      {/* match ring — an illustrative dashboard number, not a real result */}
      <circle cx="240" cy="170" r="30" fill="none" stroke={PALETTE.ringTrack} strokeWidth="7" />
      <path
        d="M240 140a30 30 0 0 1 21 51"
        fill="none"
        stroke={PALETTE.ringProgress}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <text x="240" y="175" textAnchor="middle" fontSize="15" fontWeight="700" fill={PALETTE.ringProgress}>
        87%
      </text>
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
