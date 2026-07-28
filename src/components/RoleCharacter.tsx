function Person({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
      <circle cx="48" cy="36" r="18" fill="#ffe0bd" stroke={color} strokeWidth="2.5" />
      <path
        d="M16 88c0-19 14-30 32-30s32 11 32 30"
        fill="#f3f2ec"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Badge({ color, size, children }: { color: string; size: number; children: React.ReactNode }) {
  const badgeSize = Math.round(size * (34 / 96));
  const iconScale = badgeSize / 34;
  return (
    <div
      style={{
        position: "absolute",
        bottom: -4 * iconScale,
        right: -4 * iconScale,
        width: badgeSize,
        height: badgeSize,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: `${Math.max(1, 2 * iconScale)}px solid #fff`,
      }}
    >
      <div style={{ transform: `scale(${iconScale})`, display: "flex" }}>{children}</div>
    </div>
  );
}

function Laptop() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="5" width="16" height="10" rx="1.2" stroke="#fff" strokeWidth="1.8" />
      <path d="M2 19h20l-2-4H4l-2 4z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function BarChart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 20V11M12 20V4M19 20v-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function Flag() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 3v18" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 4h12l-3 4 3 4H6" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function Clipboard() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="4" width="14" height="17" rx="1.5" stroke="#fff" strokeWidth="1.8" />
      <path d="M9 3.5h6v2H9z" stroke="#fff" strokeWidth="1.6" />
      <path d="M8.5 12l2.5 2.5L16 9" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PenTool() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 20l1-5L16 4l4 4L9 19l-5 1z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14 6l4 4" stroke="#fff" strokeWidth="1.8" />
    </svg>
  );
}

function Megaphone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M3 10v4h3l6 4V6L6 10H3z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M15 9a4 4 0 0 1 0 6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Handshake() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M2 12l5-4 4 3 3-3 5 4-3 6-4-2-4 2-3-3-3-3z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function Flowchart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="6" height="4" rx="1" stroke="#fff" strokeWidth="1.6" />
      <rect x="15" y="4" width="6" height="4" rx="1" stroke="#fff" strokeWidth="1.6" />
      <rect x="9" y="16" width="6" height="4" rx="1" stroke="#fff" strokeWidth="1.6" />
      <path d="M6 8v4h12V8M12 12v4" stroke="#fff" strokeWidth="1.6" />
    </svg>
  );
}

function People() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="8" cy="8" r="3.2" stroke="#fff" strokeWidth="1.6" />
      <circle cx="16" cy="8" r="3.2" stroke="#fff" strokeWidth="1.6" />
      <path d="M2 20c0-4 3-6.5 6-6.5s6 2.5 6 6.5M10 20c0-4 3-6.5 6-6.5s6 2.5 6 6.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Pen() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M17 3l4 4-11 11-5 1 1-5L17 3z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function Calculator() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="3" width="14" height="18" rx="1.5" stroke="#fff" strokeWidth="1.8" />
      <path d="M8 7h8M8 11h1M12 11h1M16 11h1M8 15h1M12 15h1M16 15h1M8 18.5h1M12 18.5h1M16 18.5h1" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Headset() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="2.5" y="12" width="4" height="7" rx="1.5" stroke="#fff" strokeWidth="1.8" />
      <rect x="17.5" y="12" width="4" height="7" rx="1.5" stroke="#fff" strokeWidth="1.8" />
      <path d="M19.5 19v1a2 2 0 0 1-2 2h-2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const ARCHETYPE_VISUALS: Record<string, { color: string; Icon: () => React.ReactElement }> = {
  "software-engineer": { color: "#3a8fc9", Icon: Laptop },
  "data-analyst": { color: "#1f9e7a", Icon: BarChart },
  "product-manager": { color: "#4aa8ff", Icon: Flag },
  "project-manager": { color: "#6c7fd8", Icon: Clipboard },
  "ui-ux-designer": { color: "#c9679b", Icon: PenTool },
  "marketing-specialist": { color: "#e0a03a", Icon: Megaphone },
  "sales-executive": { color: "#d9704f", Icon: Handshake },
  "business-analyst": { color: "#2fae8f", Icon: Flowchart },
  "hr-specialist": { color: "#7a6ad8", Icon: People },
  "content-writer": { color: "#5a9bd8", Icon: Pen },
  "finance-accounting": { color: "#3a8fc9", Icon: Calculator },
  "customer-support": { color: "#1f9e7a", Icon: Headset },
};

export default function RoleCharacter({
  archetypeKey,
  size = 96,
}: {
  archetypeKey: string;
  size?: number;
}) {
  const visual = ARCHETYPE_VISUALS[archetypeKey] ?? { color: "#8a8a86", Icon: Briefcase };
  const { color, Icon } = visual;

  return (
    <div style={{ position: "relative", width: size, height: size, margin: "0 auto", flexShrink: 0 }}>
      <Person color={color} size={size} />
      <Badge color={color} size={size}>
        <Icon />
      </Badge>
    </div>
  );
}

function Briefcase() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="7.5" width="19" height="12" rx="2" stroke="#fff" strokeWidth="1.8" />
      <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
