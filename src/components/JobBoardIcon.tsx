export default function JobBoardIcon({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* laptop screen */}
      <rect
        x="14"
        y="8"
        width="112"
        height="80"
        rx="9"
        stroke="currentColor"
        strokeWidth="4"
      />

      {/* laptop base */}
      <path
        d="M10 92 H130 L140 108 Q141 111 138 111 H2 Q-1 111 0 108 Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* JOB card */}
      <rect
        x="34"
        y="22"
        width="72"
        height="30"
        rx="6"
        stroke="currentColor"
        strokeWidth="4"
      />
      <text
        x="70"
        y="43"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="1"
        fill="currentColor"
      >
        JOB
      </text>

      {/* decorative dots, top right */}
      <circle cx="97" cy="21" r="2.4" fill="currentColor" />
      <circle cx="106" cy="21" r="2.4" fill="currentColor" />
      <circle cx="115" cy="21" r="2.4" fill="currentColor" />

      {/* listing lines */}
      <line x1="34" y1="64" x2="98" y2="64" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="34" y1="73" x2="106" y2="73" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="34" y1="82" x2="80" y2="82" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
