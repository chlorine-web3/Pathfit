export default function SiteFooter({ scrollCue }: { scrollCue?: boolean }) {
  return (
    <footer className="site-footer">
      Pathfit — role fit, read from your profile.
      {scrollCue && (
        <span className="scroll-cue" aria-hidden="true">
          <span className="scroll-cue-line" />
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
            <path
              d="M1 1l6 5 6-5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </footer>
  );
}
