// Original illustrations for the homepage hero, inspired by (not copied
// from) a reference composition the user shared: a still-life on the left,
// a profile/analysis card stack on the right. Filled shapes + soft drop
// shadows this time (closer to that reference's look) instead of the
// site's usual thin-stroke line icons. Colors are local to this file, not
// the site's shared tokens, since this is decorative art rather than UI.
// The ring's "87%" is a plain illustrative dashboard mockup number, the
// same way every SaaS hero graphic shows one — not a claim about any real
// visitor's result (those stay real, computed on /result).

const PALETTE = {
  arch: "#efe6d2",
  vaseFill: "#f6f2e8",
  vaseStroke: "#d9cdb4",
  leaf: "#9aa47c",
  leafStroke: "#7c8862",
  stem: "#8a7a5c",
  book1: "#d9a15c",
  book2: "#f5efe3",
  book3: "#b7a48d",
  book4: "#c98f6b",
  band: "#faf6ec",
  marble: "#f8f6f2",
  marbleVein: "#cfc7ba",
  surface: "#e3d8c2",
  cardBg: "#fbf8f0",
  cardBorder: "#e9ddc3",
  blob: "#eee3cb",
  iconTan: "#c7a877",
  avatar: "#ddceb0",
  bar: "#e3d5b6",
  barLight: "#ecdfc4",
  ringTrack: "#ecdfc4",
  ringProgress: "#b6813a",
  checkFill: "#c7a877",
};

let filterIdCounter = 0;
function useFilterId(prefix: string) {
  filterIdCounter += 1;
  return `${prefix}-${filterIdCounter}`;
}

export function DeskIllustration({ size = 260 }: { size?: number }) {
  const height = Math.round(size * (210 / 280));
  const shadowId = useFilterId("desk-shadow");
  return (
    <svg width={size} height={height} viewBox="0 0 280 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id={shadowId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor={PALETTE.stem} floodOpacity="0.18" />
        </filter>
      </defs>

      {/* soft arch backdrop */}
      <path d="M10 210V80a130 130 0 0 1 260 0v130Z" fill={PALETTE.arch} opacity="0.55" />
      <circle cx="240" cy="46" r="2.5" fill={PALETTE.book1} opacity="0.5" />
      <circle cx="258" cy="64" r="1.8" fill={PALETTE.book4} opacity="0.5" />

      {/* surface */}
      <rect x="0" y="196" width="280" height="14" fill={PALETTE.surface} opacity="0.5" />

      <g filter={`url(#${shadowId})`}>
        {/* books, leaning stack */}
        <rect x="14" y="150" width="92" height="18" rx="3" transform="rotate(-2 14 150)" fill={PALETTE.book1} />
        <rect x="16" y="132" width="86" height="18" rx="3" transform="rotate(1.5 16 132)" fill={PALETTE.book2} stroke={PALETTE.cardBorder} strokeWidth="1" />
        <rect x="42" y="132" width="6" height="18" transform="rotate(1.5 16 132)" fill={PALETTE.band} />
        <rect x="12" y="114" width="94" height="18" rx="3" transform="rotate(-1 12 114)" fill={PALETTE.book3} />
        <rect x="66" y="114" width="6" height="18" transform="rotate(-1 12 114)" fill={PALETTE.band} />
        <rect x="20" y="96" width="78" height="18" rx="3" transform="rotate(0.5 20 96)" fill={PALETTE.book4} />
        <rect x="52" y="66" width="22" height="32" rx="2" fill={PALETTE.book2} stroke={PALETTE.cardBorder} strokeWidth="1" />

        {/* marble bookend, right after the books */}
        <path d="M112 168v-32a17 17 0 0 1 34 0v32Z" fill={PALETTE.marble} />
        <path d="M117 148c4-3 8 2 12-1s7-4 11-2" stroke={PALETTE.marbleVein} strokeWidth="1" fill="none" opacity="0.7" />
        <path d="M119 159c5-2 10 1 13-2" stroke={PALETTE.marbleVein} strokeWidth="1" fill="none" opacity="0.6" />

        {/* vase, clear of the books/bookend */}
        <path
          d="M198 130v10c-12 8-18 20-18 34 0 15 10 26 22 26s22-11 22-26c0-14-6-26-18-34v-10Z"
          fill={PALETTE.vaseFill}
          stroke={PALETTE.vaseStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M198 130h8" stroke={PALETTE.vaseStroke} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="204" cy="196" rx="24" ry="4.5" fill={PALETTE.vaseFill} stroke={PALETTE.vaseStroke} strokeWidth="1.2" opacity="0.9" />

        {/* plant, growing out of the vase */}
        <path d="M202 132c-5-24 4-44-8-66" stroke={PALETTE.stem} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M202 132c4-26-5-48 12-68" stroke={PALETTE.stem} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M202 132c0-28 0-50 0-72" stroke={PALETTE.stem} strokeWidth="2" strokeLinecap="round" fill="none" />
        {[
          [193, 70, -18],
          [185, 84, -30],
          [178, 100, -12],
          [214, 68, 18],
          [222, 82, 30],
          [230, 98, 14],
          [202, 62, 0],
          [202, 80, -6],
        ].map(([cx, cy, rot], i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="7.5"
            ry="3.4"
            fill={PALETTE.leaf}
            stroke={PALETTE.leafStroke}
            strokeWidth="1"
            transform={`rotate(${rot} ${cx} ${cy})`}
          />
        ))}
      </g>
    </svg>
  );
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
