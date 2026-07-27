function Briefcase({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="7.5" width="19" height="12" rx="2" stroke={color} strokeWidth="1.6" />
      <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 12.5h19" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}

function TrendUp({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 17l6-6 4 4 8-9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 6h6v6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Resume({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="2.5" width="16" height="19" rx="1.5" stroke={color} strokeWidth="1.6" />
      <circle cx="9" cy="8" r="1.8" stroke={color} strokeWidth="1.4" />
      <path d="M13 7.5h6M13 9h6" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.5 13.5h11M6.5 16.5h11M6.5 19h7" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Target({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" />
      <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.4" fill={color} />
    </svg>
  );
}

function SearchGlass({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="10.5" cy="10.5" r="7" stroke={color} strokeWidth="1.8" />
      <path d="M20 20l-4.3-4.3" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const PIECES = [
  { el: <Briefcase size={30} color="#3a8fc9" />, top: "6%", left: "5%" },
  { el: <TrendUp size={26} color="#1f9e7a" />, top: "16%", left: "90%" },
  { el: <Resume size={28} color="#6c7fd8" />, top: "38%", left: "94%" },
  { el: <Target size={22} color="#4aa8ff" />, top: "72%", left: "92%" },
  { el: <SearchGlass size={24} color="#2fae8f" />, top: "62%", left: "3%" },
  { el: <Briefcase size={20} color="#6c7fd8" />, top: "88%", left: "12%" },
  { el: <TrendUp size={20} color="#4aa8ff" />, top: "90%", left: "68%" },
  { el: <Target size={16} color="#1f9e7a" />, top: "4%", left: "42%" },
];

export default function Decor() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {PIECES.map((piece, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: piece.top,
            left: piece.left,
            opacity: 0.3,
          }}
        >
          {piece.el}
        </div>
      ))}
    </div>
  );
}
