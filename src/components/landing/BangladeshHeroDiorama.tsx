import type { RefObject } from 'react';

const HERO_ARTWORK_SRC = '/assets/hero-bangladesh-watercolor.webp';

interface BangladeshHeroDioramaProps {
  /** Retained for caller compatibility; static editorial panorama uses zero JS parallax */
  heroSectionRef?: RefObject<HTMLElement | null>;
  altText?: string;
}

/**
 * Lightweight Editorial Watercolor Hero Panorama (`/assets/hero-bangladesh-watercolor.webp`).
 *
 * - Single static WebP image (< 60 KB) with explicit 1500x500 (3:1) aspect ratio and `fetchPriority="high"`.
 * - Uses soft alpha mask + multiply blend so white paper highlights dissolve cleanly into the pastel sky hero canvas.
 */
export function BangladeshHeroDiorama({
  altText = 'বাংলাদেশের ঐতিহ্যবাহী লালবাগ কেল্লা, জাতীয় সংসদ, মসজিদের গম্বুজ, শান্ত নদী ও নৌকার জলরঙ প্যানোরামা দৃশ্য',
}: BangladeshHeroDioramaProps) {
  return (
    <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden select-none">
      <div
        className="relative w-full aspect-[16/7] sm:aspect-[3.1/1] overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,1) 80%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.88) 18%, rgba(0,0,0,1) 80%, transparent 100%)',
        }}
      >
        <img
          src={HERO_ARTWORK_SRC}
          alt={altText}
          width={1500}
          height={500}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="block h-full w-full object-cover object-[center_42%] opacity-95 mix-blend-multiply pointer-events-none"
        />

        {/* Gentle horizontal edge feathering matching hero pastel sky on ultra-wide monitors */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#EAF3FF] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#EAF3FF] to-transparent"
        />
      </div>
    </div>
  );
}

export default BangladeshHeroDiorama;
