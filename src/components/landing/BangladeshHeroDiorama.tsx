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
 * - Seamless soft top/bottom pure-white gradient masks blending into `#FFFFFF` with zero Canvas JS or blob URLs.
 */
export function BangladeshHeroDiorama({
  altText = 'বাংলাদেশের ঐতিহ্যবাহী লালবাগ কেল্লা, জাতীয় সংসদ, মসজিদের গম্বুজ, শান্ত নদী ও নৌকার জলরঙ প্যানোরামা দৃশ্য',
}: BangladeshHeroDioramaProps) {
  return (
    <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden bg-white select-none">
      <div className="relative w-full aspect-[16/7] sm:aspect-[3/1] overflow-hidden">
        <img
          src={HERO_ARTWORK_SRC}
          alt={altText}
          width={1500}
          height={500}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="block h-full w-full object-cover object-center opacity-90 pointer-events-none"
        />

        {/* Soft top pure-white mist mask blending smoothly behind hero CTAs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 sm:h-24 bg-gradient-to-b from-white via-white/65 to-transparent"
        />

        {/* Soft bottom pure-white fade into page & floating bridge bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-20 bg-gradient-to-t from-white via-white/75 to-transparent"
        />

        {/* Gentle horizontal edge feathering on ultra-wide monitors */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent"
        />
      </div>
    </div>
  );
}

export default BangladeshHeroDiorama;
