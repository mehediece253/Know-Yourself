/**
 * Typographic wordmark: the lettering alone is the logo.
 * - "O" in "Know" is drawn as a minimalist compass dial
 * - A small metallic gold spark accents the end of the mark
 * - Bold upright editorial serif: obsidian "Know", metallic silver "Yourself"
 */
export function Logo({ size = 'md' }: { size?: 'md' | 'xl' }) {
  const cls =
    size === 'xl'
      ? 'text-5xl sm:text-7xl'
      : 'text-[1.65rem] sm:text-3xl';
  return (
    <span
      className={`logo-wordmark inline-flex items-baseline ${cls} leading-none tracking-tight`}
      aria-label="Know Yourself"
    >
      <span>Kn</span>
      <CompassO />
      <span>w&nbsp;</span>
      <span>Yourself</span>
      <Spark />
    </span>
  );
}

function CompassO() {
  return (
    <svg
      viewBox="0 0 44 48"
      className="mx-[0.04em] inline-block h-[0.98em] w-[0.9em] translate-y-[0.08em]"
      aria-hidden="true"
    >
      {/* dial ring — rich dark metallic silver */}
      <circle cx="22" cy="26" r="19" fill="none" stroke="#475569" strokeWidth="4.5" />
      {/* tick marks — dark metallic silver */}
      <g stroke="#475569" strokeWidth="2" strokeLinecap="round">
        <line x1="22" y1="9.5" x2="22" y2="14.5" />
        <line x1="22" y1="37.5" x2="22" y2="42.5" />
        <line x1="5.5" y1="26" x2="10.5" y2="26" />
        <line x1="33.5" y1="26" x2="38.5" y2="26" />
      </g>
      {/* needle — bright metallic gold */}
      <polygon points="22,14.5 27,29 22,25.5 17,29" fill="#D97706" />
      <polygon points="22,36.5 19,29.5 22,26.5 25,29.5" fill="#475569" opacity="0.6" />
      <circle cx="22" cy="26" r="1.8" fill="#0F172A" />
    </svg>
  );
}

function Spark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="ml-[0.08em] inline-block h-[0.42em] w-[0.42em] -translate-y-[0.55em]"
      aria-hidden="true"
    >
      {/* four-point metallic gold spark */}
      <path
        d="M12 0 C 13.5 7, 17 10.5, 24 12 C 17 13.5, 13.5 17, 12 24 C 10.5 17, 7 13.5, 0 12 C 7 10.5, 10.5 7, 12 0 Z"
        fill="#F59E0B"
      />
      <path d="M12 3 C 12.9 7.5, 15 9.8, 20 11.4" fill="none" stroke="#D97706" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

/** Legacy icon mark, still used on the admin sign-in screen. */
export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M10 50a30 30 0 0 1 30-30" stroke="#E43D12" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M16 50a24 24 0 0 1 24-24" stroke="#E43D12" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M22 50a18 18 0 0 1 18-18" stroke="#E43D12" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M36 51h6.5v-7.5H49V36h6.5v-7.5H60" stroke="#EFB11D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="32" cy="50" r="2.6" fill="#E43D12" />
    </svg>
  );
}
