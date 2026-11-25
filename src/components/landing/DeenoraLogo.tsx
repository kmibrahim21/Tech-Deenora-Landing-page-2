import { useState } from 'react';

interface DeenoraLogoProps {
  brandName: string;
  tagline?: string;
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  priority?: boolean;
}

const DEENORA_LOGO_URL = '/assets/aistudio/DEENORA_7fc97d6b.png';

export function DeenoraLogo({
  brandName,
  tagline,
  variant = 'light',
  showTagline = true,
  priority = false,
}: DeenoraLogoProps) {
  const isDark = variant === 'dark';
  const [imgFailed, setImgFailed] = useState(false);
  const showLatinSubLabel = brandName.trim().toLowerCase() !== 'deenora';

  return (
    <div className="flex items-center gap-2.5 shrink-0 select-none">
      {/* Official Deenora Brand Logo with Clean Fallback SVG */}
      <div
        className={`relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl shrink-0 overflow-hidden ${
          isDark
            ? 'bg-white ring-1 ring-white/25 shadow-sm'
            : 'bg-white border border-blue-100/90 shadow-xs shadow-blue-600/10'
        }`}
      >
        {!imgFailed ? (
          <img
            src={DEENORA_LOGO_URL}
            alt="Deenora (দিনোরা) Logo"
            width={44}
            height={44}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain p-1"
          />
        ) : (
          <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
            {/* Islamic Crescent Moon Finial */}
            <path
              d="M21.4 4.2C19.5 4.3 18.2 5.6 18.3 7.2C18.4 8.7 19.7 9.8 21.4 9.7C20.2 9.1 19.6 8 19.7 6.9C19.8 5.7 20.4 4.8 21.4 4.2Z"
              fill="#FFFFFF"
            />
            {/* Classic Mosque / Educational Dome Arch */}
            <path
              d="M20 10.2C14.8 13.1 11.2 17 11.2 22.1V31.5H28.8V22.1C28.8 17 25.2 13.1 20 10.2Z"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Inner Arch */}
            <path
              d="M20 15C17.2 16.9 15.5 19.2 15.5 22.3V27.4H24.5V22.3C24.5 19.2 22.8 16.9 20 15Z"
              fill="#FFFFFF"
              fillOpacity="0.18"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Open Book Base */}
            <path
              d="M8.5 31.8C12 30.6 16.4 30.8 20 32.8C23.6 30.8 28 30.6 31.5 31.8"
              stroke="#93C5FD"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display text-xl sm:text-[22px] font-bold tracking-tight whitespace-nowrap ${
              isDark ? 'text-white' : 'text-[#1E3A8A]'
            }`}
          >
            {brandName}
          </span>
          {showLatinSubLabel && (
            <span
              className={`text-[11px] font-semibold tracking-wide whitespace-nowrap ${
                isDark ? 'text-blue-300' : 'text-blue-600'
              }`}
            >
              Deenora
            </span>
          )}
        </div>
        {showTagline && tagline && (
          <span
            className={`mt-0.5 text-[11px] font-medium whitespace-nowrap ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {tagline}
          </span>
        )}
      </div>
    </div>
  );
}
