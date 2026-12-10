interface MotifProps {
  className?: string;
}

/**
 * Lightweight traditional Bangladeshi Alpana & Jamdani horizontal section divider.
 * Pure inline SVG (< 2 KB), zero runtime JS, decorative only (aria-hidden).
 */
export function AlpanaDivider({ className = '' }: MotifProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex items-center justify-center px-4 ${className}`}
    >
      <svg
        viewBox="0 0 720 28"
        fill="none"
        className="w-full max-w-2xl h-6 text-[#2563EB]"
      >
        {/* Left & Right Jamdani geometric stitch rails */}
        <line
          x1="12"
          y1="14"
          x2="288"
          y2="14"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <line
          x1="432"
          y1="14"
          x2="708"
          y2="14"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Side Jamdani lozenge diamonds */}
        <path
          d="M300 14L308 8L316 14L308 20Z"
          stroke="#0EA5E9"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="#EFF6FF"
        />
        <path
          d="M404 14L412 8L420 14L412 20Z"
          stroke="#0EA5E9"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="#EFF6FF"
        />
        <circle cx="326" cy="14" r="2" fill="#10B981" fillOpacity="0.55" />
        <circle cx="394" cy="14" r="2" fill="#10B981" fillOpacity="0.55" />

        {/* Central Bengali Alpana lotus / shatadal medallion */}
        <g transform="translate(360, 14)">
          <circle
            r="10.5"
            stroke="currentColor"
            strokeOpacity="0.30"
            strokeWidth="1.1"
            fill="#F8FBFF"
          />
          <path
            d="M0 -8.5C2.3 -4.5 2.3 -1.5 0 0C-2.3 -1.5 -2.3 -4.5 0 -8.5Z"
            fill="currentColor"
            fillOpacity="0.32"
          />
          <path
            d="M0 8.5C2.3 4.5 2.3 1.5 0 0C-2.3 1.5 -2.3 4.5 0 8.5Z"
            fill="currentColor"
            fillOpacity="0.32"
          />
          <path
            d="M-8.5 0C-4.5 -2.3 -1.5 -2.3 0 0C-1.5 2.3 -4.5 2.3 -8.5 0Z"
            fill="#0EA5E9"
            fillOpacity="0.38"
          />
          <path
            d="M8.5 0C4.5 -2.3 1.5 -2.3 0 0C1.5 2.3 4.5 2.3 8.5 0Z"
            fill="#0EA5E9"
            fillOpacity="0.38"
          />
          <circle r="2.2" fill="#2563EB" fillOpacity="0.65" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Subtle Jamdani / Alpana corner flourish for featured cards & callout headers.
 */
export function AlpanaCornerAccent({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M118 2C78 6 44 26 24 62C14 80 8 98 6 118"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
      <path
        d="M118 24C88 28 62 46 46 74C38 88 33 102 31 118"
        stroke="currentColor"
        strokeOpacity="0.12"
        strokeWidth="1.2"
      />
      {/* Jamdani diamond cluster */}
      <path
        d="M84 36L94 26L104 36L94 46Z"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.3"
      />
      <path
        d="M58 62L66 54L74 62L66 70Z"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <circle cx="94" cy="36" r="2.5" fill="currentColor" fillOpacity="0.26" />
      <circle cx="66" cy="62" r="2" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

/**
 * Traditional Nakshi Kantha running-stitch accent bar for subtle card & header framing.
 */
export function NakshiStitchLine({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 220 10"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M2 5H218"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="6 5"
      />
      <path
        d="M100 5L105 1.5L110 5L105 8.5Z"
        fill="currentColor"
        fillOpacity="0.38"
      />
      <path
        d="M114 5L119 1.5L124 5L119 8.5Z"
        fill="#10B981"
        fillOpacity="0.45"
      />
    </svg>
  );
}
