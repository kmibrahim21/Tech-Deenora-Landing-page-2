interface MotifProps {
  className?: string;
  flip?: boolean;
}

/**
 * 1. JamdaniDivider: Delicate horizontal 1px line with a minimal geometric
 * Jamdani diamond/lotus center motif (subtle opacity, zero JS animation loops).
 */
export function JamdaniDivider({ className = '' }: MotifProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex items-center justify-center px-4 ${className}`}
    >
      <svg
        viewBox="0 0 720 24"
        fill="none"
        className="w-full max-w-2xl h-5 opacity-25 text-[#2563EB]"
      >
        <line
          x1="12"
          y1="12"
          x2="314"
          y2="12"
          stroke="#60A5FA"
          strokeWidth="1"
        />
        <line
          x1="406"
          y1="12"
          x2="708"
          y2="12"
          stroke="#60A5FA"
          strokeWidth="1"
        />
        <path
          d="M324 12L331 7.5L338 12L331 16.5Z"
          stroke="#60A5FA"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <path
          d="M382 12L389 7.5L396 12L389 16.5Z"
          stroke="#60A5FA"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.08"
        />
        {/* Central Jamdani diamond / lotus motif */}
        <g transform="translate(360, 12)">
          <path
            d="M0 -8L8 0L0 8L-8 0Z"
            stroke="currentColor"
            strokeWidth="1.25"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <circle cx="0" cy="0" r="2.2" fill="currentColor" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Elevated Bengali Alpana floral arch positioned gently behind the hero horizon.
 */
export function AlpanaHeroArch({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 640 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M40 132C140 52 240 18 320 18C400 18 500 52 600 132"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeDasharray="5 5"
      />
      <path
        d="M96 132C176 70 250 42 320 42C390 42 464 70 544 132"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      <path
        d="M320 6L330 18L320 30L310 18Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="220" cy="52" r="3" fill="currentColor" fillOpacity="0.4" />
      <circle cx="420" cy="52" r="3" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
}

/** Backwards-compatible alias */
export const AlpanaDivider = JamdaniDivider;

/**
 * 2. RiverWaveDivider: Ultra-thin Bangladeshi river-wave SVG hairline
 * framing the Bangladesh Network Map architectural band.
 */
export function RiverWaveDivider({ className = '', flip = false }: MotifProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 20"
        fill="none"
        preserveAspectRatio="none"
        className="block w-full h-4 sm:h-5 text-[#60A5FA]/35"
      >
        <path
          d="M0 10C120 3 240 3 360 10C480 17 600 17 720 10C840 3 960 3 1080 10C1200 17 1320 17 1440 10"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M0 14C140 8 260 8 380 14C500 19 620 19 740 14C860 8 980 8 1100 14C1220 19 1340 19 1440 14"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="0.75"
          strokeDasharray="4 6"
        />
      </svg>
    </div>
  );
}

/**
 * 3. AlpanaCornerAccent: Subtle 4%–6% opacity floral Bengali Alpana corner watermark
 * (automatically hidden on narrow mobile viewports near copy).
 */
export function AlpanaCornerAccent({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none hidden sm:block opacity-[0.06] ${className}`}
    >
      <path
        d="M118 2C78 6 44 26 24 62C14 80 8 98 6 118"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        d="M118 24C88 28 62 46 46 74C38 88 33 102 31 118"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M84 36L94 26L104 36L94 46Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M58 62L66 54L74 62L66 70Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="94" cy="36" r="2.6" fill="currentColor" />
      <circle cx="66" cy="62" r="2" fill="currentColor" />
    </svg>
  );
}

/**
 * 4. NakshiStitchLine: Minimalist dashed-diamond Nakshi Kantha stitch accent
 * positioned neatly beneath section kickers.
 */
export function NakshiStitchLine({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 180 10"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M2 5H74"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M81 5L86 1.8L91 5L86 8.2Z"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M95 5L98.5 2.5L102 5L98.5 7.5Z"
        fill="#60A5FA"
        fillOpacity="0.55"
      />
      <path
        d="M108 5H178"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
    </svg>
  );
}
