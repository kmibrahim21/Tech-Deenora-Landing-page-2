import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  type DeenoraInstitution,
  type InstitutionCategory,
} from '../../data/institutions';
import {
  BANGLADESH_DIVISIONS,
  DIVISION_BY_ID,
  getInstitutionsForDivision,
  type BangladeshDivisionId,
} from '../../data/bangladeshDivisions';
import { type Language } from '../../data/landingContent';

interface InstitutionsDirectoryProps {
  lang: Language;
  selectedDivision?: 'all' | BangladeshDivisionId;
  onSelectDivision?: (division: 'all' | BangladeshDivisionId) => void;
  /** Controlled search query when embedded inside the unified 3D Map section */
  query?: string;
  onQueryChange?: (next: string) => void;
  /** Render as an embedded expandable panel inside the unified map section */
  embedded?: boolean;
  onCollapse?: () => void;
}

const ITEMS_PER_PAGE = 12;

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatNumber(num: number, lang: Language): string {
  const str = String(num);
  if (lang !== 'bn') return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function getMonogram(name: string): string {
  const cleaned = name.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'দ্বী';
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join('');
  const first = words[0];
  if (/^[A-Za-z]/.test(first)) {
    return (first[0] + (words[1]?.[0] ?? '')).toUpperCase();
  }
  const second = words[1] ?? '';
  const g1 = Array.from(first)[0] ?? '';
  const g2 = Array.from(second)[0] ?? '';
  return g1 + (g2 && g2 !== g1 ? '' : '') || g1 || 'দ্বী';
}

const CREST_PALETTES = [
  {
    bg: 'bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]',
    ring: 'border-blue-200/90',
    accent: '#2563EB',
    innerBg: 'bg-white',
    text: 'text-[#1E3A8A]',
  },
  {
    bg: 'bg-gradient-to-br from-emerald-50 to-teal-100/80',
    ring: 'border-emerald-200/90',
    accent: '#059669',
    innerBg: 'bg-white',
    text: 'text-emerald-900',
  },
  {
    bg: 'bg-gradient-to-br from-sky-50 to-blue-100/90',
    ring: 'border-sky-200/90',
    accent: '#0284C7',
    innerBg: 'bg-white',
    text: 'text-sky-900',
  },
  {
    bg: 'bg-gradient-to-br from-indigo-50 to-blue-100/80',
    ring: 'border-indigo-200/90',
    accent: '#4F46E5',
    innerBg: 'bg-white',
    text: 'text-indigo-950',
  },
];

function InstitutionCrest({
  institution,
  index,
}: {
  institution: DeenoraInstitution;
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(institution.logo_url) && !imgError;
  const palette = CREST_PALETTES[index % CREST_PALETTES.length];

  if (showImage) {
    return (
      <div className="mx-auto flex h-16 w-16 sm:h-24 sm:w-24 items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl border border-blue-100/90 bg-white p-1.5 sm:p-2 shadow-xs">
        <img
          key={institution.logo_url}
          src={institution.logo_url}
          alt={institution.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full rounded-lg sm:rounded-xl object-contain"
        />
      </div>
    );
  }

  // Refined institutional seal emblem fallback (clean circular crest with crescent & book motif)
  return (
    <div
      className={`relative mx-auto flex h-16 w-16 sm:h-24 sm:w-24 items-center justify-center rounded-xl sm:rounded-2xl border ${palette.ring} ${palette.bg} shadow-xs`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 96 96" className="h-[58px] w-[58px] sm:h-[84px] sm:w-[84px]" fill="none">
        {/* Outer double institutional seal rings */}
        <circle cx="48" cy="48" r="41" stroke={palette.accent} strokeWidth="1.6" strokeOpacity="0.35" />
        <circle
          cx="48"
          cy="48"
          r="36"
          fill="#FFFFFF"
          stroke={palette.accent}
          strokeWidth="1.4"
          strokeDasharray="3 2.5"
          strokeOpacity="0.55"
        />
        {/* Top subtle Islamic crescent moon */}
        <path
          d="M50.2 16.5C47.5 16.7 45.6 18.6 45.8 20.9C46 23.1 48 24.7 50.4 24.4C48.6 23.6 47.7 22.1 47.8 20.4C47.9 18.7 48.8 17.3 50.2 16.5Z"
          fill={palette.accent}
          fillOpacity="0.85"
        />
        {/* Bottom open book emblem */}
        <path
          d="M34 69.5C38.5 67.5 43.5 67.8 48 70.6C52.5 67.8 57.5 67.5 62 69.5"
          stroke={palette.accent}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.8"
        />
        <path
          d="M37 73.5C40.8 72 44.5 72.3 48 74.4C51.5 72.3 55.2 72 59 73.5"
          stroke={palette.accent}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Center Institution Monogram */}
      <span
        className={`absolute font-display text-lg sm:text-2xl font-bold tracking-tight ${palette.text} -mt-0.5 sm:-mt-1`}
      >
        {getMonogram(institution.name)}
      </span>
    </div>
  );
}

function buildPageList(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function InstitutionsDirectory({
  lang,
  selectedDivision,
  onSelectDivision,
  query: controlledQuery,
  onQueryChange,
  embedded = false,
  onCollapse,
}: InstitutionsDirectoryProps) {
  const isBn = lang === 'bn';
  const [internalQuery, setInternalQuery] = useState('');
  const [category, setCategory] = useState<'all' | InstitutionCategory>('all');
  const [internalDivision, setInternalDivision] = useState<'all' | BangladeshDivisionId>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const query = controlledQuery ?? internalQuery;
  const setQuery = (next: string) => {
    setInternalQuery(next);
    onQueryChange?.(next);
  };

  const activeDivision = selectedDivision ?? internalDivision;
  const updateDivision = (next: 'all' | BangladeshDivisionId) => {
    setInternalDivision(next);
    onSelectDivision?.(next);
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [activeDivision, query]);

  const activeDivisionMeta =
    activeDivision !== 'all' ? DIVISION_BY_ID[activeDivision] : null;

  const filteredInstitutions = useMemo(() => {
    const baseList = getInstitutionsForDivision(activeDivision);
    const q = query.trim().toLowerCase();
    return baseList.filter((inst) => {
      if (category !== 'all' && inst.type !== category) return false;
      if (!q) return true;
      return (
        inst.name.toLowerCase().includes(q) ||
        inst.address.toLowerCase().includes(q)
      );
    });
  }, [activeDivision, query, category]);

  const totalPages = Math.max(1, Math.ceil(filteredInstitutions.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredInstitutions.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredInstitutions, safePage]);

  const pageNumbers = useMemo(() => buildPageList(safePage, totalPages), [safePage, totalPages]);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setCurrentPage(clamped);
    const targetId = embedded ? 'institutions-results' : 'institutions';
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const categoryLabels: Record<'all' | InstitutionCategory, string> = isBn
    ? {
        all: 'সব প্রতিষ্ঠান',
        madrasah: 'মাদরাসা',
        school: 'স্কুল ও কোচিং',
        kindergarten: 'কিন্ডারগার্টেন',
      }
    : {
        all: 'All',
        madrasah: 'Madrasah',
        school: 'School & Coaching',
        kindergarten: 'Kindergarten',
      };

  const rangeStart = filteredInstitutions.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const rangeEnd = Math.min(safePage * ITEMS_PER_PAGE, filteredInstitutions.length);

  const bodyContent = (
    <>
      {embedded ? (
        /* Compact Embedded Header inside Unified 3D Map Section */
        <div
          id="institutions-results"
          className="scroll-mt-24 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6 border-t border-blue-100/90"
        >
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] shadow-2xs tabular-bengali">
              <Building2 className="h-4 w-4 text-[#2563EB] shrink-0" />
              <span>
                {activeDivisionMeta
                  ? isBn
                    ? `${activeDivisionMeta.nameBn}: ${formatNumber(rangeStart, lang)}–${formatNumber(rangeEnd, lang)} (মোট ${formatNumber(filteredInstitutions.length, lang)}টি)`
                    : `${activeDivisionMeta.nameEn}: ${rangeStart}–${rangeEnd} of ${filteredInstitutions.length}`
                  : isBn
                    ? `সম্মানিত প্রতিষ্ঠানসমূহ: ${formatNumber(rangeStart, lang)}–${formatNumber(rangeEnd, lang)} (মোট ${formatNumber(filteredInstitutions.length, lang)}টি তালিকাভুক্ত)`
                    : `Institutions: Showing ${rangeStart}–${rangeEnd} of ${filteredInstitutions.length}`}
              </span>
            </div>

            {activeDivisionMeta && (
              <button
                type="button"
                onClick={() => updateDivision('all')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white shadow-2xs hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {isBn
                    ? `বিভাগ: ${activeDivisionMeta.shortBn}`
                    : `Division: ${activeDivisionMeta.shortEn}`}
                </span>
                <X className="h-3.5 w-3.5 shrink-0" />
              </button>
            )}
          </div>

          {onCollapse && (
            <button
              type="button"
              onClick={onCollapse}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-blue-300 hover:text-[#0F172A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="h-3.5 w-3.5" />
              <span>{isBn ? 'তালিকা লুকান' : 'Hide List'}</span>
            </button>
          )}
        </div>
      ) : (
        /* Standalone Header + Total Count Summary */
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
            {isBn ? 'সক্রিয় শিক্ষাপ্রতিষ্ঠান ডিরেক্টরি' : 'Active Institution Directory'}
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
            {isBn ? 'সম্মানিত প্রতিষ্ঠানসমূহ' : 'Our Respected Institutions'}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {isBn
              ? 'সারাদেশের মাদরাসা, স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার প্রতিদিন আস্থা রাখছে দ্বীনোরায়'
              : 'Madrasahs, schools, kindergartens, and coaching centers across Bangladesh running on Deenora daily'}
          </p>

          {/* Total Count Badge + Active Division Filter Pill */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-blue-200/80 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] shadow-xs tabular-bengali">
              <Building2 className="h-4 w-4 text-[#2563EB] shrink-0" />
              <span>
                {activeDivisionMeta
                  ? isBn
                    ? `${activeDivisionMeta.nameBn}: ${formatNumber(rangeStart, lang)}–${formatNumber(rangeEnd, lang)} দেখানো হচ্ছে (মোট ${formatNumber(filteredInstitutions.length, lang)}টি)`
                    : `${activeDivisionMeta.nameEn}: Showing ${rangeStart}–${rangeEnd} of ${filteredInstitutions.length}`
                  : isBn
                    ? `মোট ৪৯২+ প্রতিষ্ঠানের মধ্যে ${formatNumber(rangeStart, lang)}–${formatNumber(rangeEnd, lang)} দেখানো হচ্ছে (${formatNumber(filteredInstitutions.length, lang)}টি তালিকাভুক্ত)`
                    : `Showing ${rangeStart}–${rangeEnd} of ${filteredInstitutions.length} listed from 492+ institutions`}
              </span>
            </div>

            {activeDivisionMeta && (
              <button
                type="button"
                onClick={() => updateDivision('all')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {isBn
                    ? `বিভাগ: ${activeDivisionMeta.shortBn}`
                    : `Division: ${activeDivisionMeta.shortEn}`}
                </span>
                <X className="h-3.5 w-3.5 shrink-0" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Live Search Bar & Category Filters */}
      <div className={`${embedded ? 'mt-4' : 'mt-8'} flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5 rounded-2xl border border-blue-100/90 bg-white p-3.5 deenora-card-shadow`}>
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={
                isBn
                  ? 'প্রতিষ্ঠানের নাম, জেলা বা ঠিকানা দিয়ে খুঁজুন (যেমন: ঢাকা, কুমিল্লা, ইকরা)...'
                  : 'Search by institution name, district, or address...'
              }
              aria-label={isBn ? 'প্রতিষ্ঠান খুঁজুন' : 'Search institutions'}
              className="w-full rounded-xl border border-blue-100 bg-[#F8FBFF] py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCurrentPage(1);
                }}
                aria-label={isBn ? 'খোঁজা মুছুন' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            className="flex items-center gap-1 overflow-x-auto rounded-xl bg-[#F0F7FF] p-1"
            role="tablist"
            aria-label={isBn ? 'প্রতিষ্ঠানের ধরন ফিল্টার' : 'Filter by institution type'}
          >
            {(['all', 'madrasah', 'school', 'kindergarten'] as const).map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#1E3A8A] hover:bg-white/70'
                  }`}
                >
                  {categoryLabels[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Division Quick Filter Bar synced with the Bangladesh Network Map */}
        <div
          className="mt-3.5 flex items-center gap-1.5 overflow-x-auto pb-1"
          aria-label={isBn ? 'বিভাগ অনুযায়ী ফিল্টার' : 'Filter by division'}
        >
          <button
            type="button"
            onClick={() => updateDivision('all')}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              activeDivision === 'all'
                ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-2xs'
                : 'border-blue-100 bg-white text-slate-600 hover:border-blue-300 hover:text-[#1E3A8A]'
            }`}
          >
            {isBn ? 'সকল বিভাগ' : 'All Divisions'}
          </button>
          {BANGLADESH_DIVISIONS.map((div) => {
            const isSelected = activeDivision === div.id;
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => updateDivision(div.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isSelected
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-2xs'
                    : 'border-blue-100 bg-white text-slate-600 hover:border-blue-300 hover:text-[#1E3A8A]'
                }`}
              >
                {isBn ? div.shortBn : div.shortEn}
              </button>
            );
          })}
        </div>

        {/* Centered Vertical Showcase Card Grid (2 cols on mobile, 3–4 cols on desktop · 12 per page) */}
        {paginatedItems.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {paginatedItems.map((inst, idx) => (
              <article
                key={inst.id}
                className="group flex flex-col items-center rounded-2xl border border-blue-100/90 bg-white px-3 py-4 sm:px-5 sm:py-6 text-center deenora-card-shadow hover:border-blue-300 hover:-translate-y-0.5 transition-all duration-200"
              >
                <InstitutionCrest
                  institution={inst}
                  index={(safePage - 1) * ITEMS_PER_PAGE + idx}
                />

                <h3 className="mt-3 sm:mt-4 font-display text-[13px] sm:text-[15px] font-bold text-[#0F172A] leading-snug break-words">
                  {inst.name}
                </h3>

                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs text-slate-500 leading-relaxed break-words">
                  {inst.address ||
                    (isBn ? 'বাংলাদেশ · সক্রিয় দ্বীনোরা প্রতিষ্ঠান' : 'Bangladesh · Active Deenora Institution')}
                </p>
              </article>
            ))}
          </div>
        ) : (
          /* Clean Empty Search State */
          <div className="mt-8 rounded-3xl border border-blue-100 bg-white p-10 text-center deenora-card-shadow">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
              {isBn ? 'কোনো প্রতিষ্ঠান খুঁজে পাওয়া যায়নি' : 'No matching institutions found'}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {isBn
                ? 'অন্য কোনো নাম বা জেলার নাম লিখে চেষ্টা করুন।'
                : 'Try searching with a different institution name or district.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
                updateDivision('all');
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              {isBn ? 'সব প্রতিষ্ঠান দেখুন' : 'Reset Filters'}
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {filteredInstitutions.length > ITEMS_PER_PAGE && (
          <nav
            aria-label={isBn ? 'প্রতিষ্ঠান তালিকার পেজিনেশন' : 'Institutions pagination'}
            className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-blue-100/90 bg-white px-4 py-3.5 shadow-xs"
          >
            <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-bengali">
              {isBn
                ? `পেজ ${formatNumber(safePage, lang)} / ${formatNumber(totalPages, lang)} · মোট ${formatNumber(filteredInstitutions.length, lang)}টি প্রতিষ্ঠান`
                : `Page ${safePage} of ${totalPages} · ${filteredInstitutions.length} institutions`}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => handlePageChange(safePage - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-blue-100 bg-[#F8FBFF] px-3 py-2 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:border-blue-300 hover:bg-blue-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{isBn ? 'আগের পেজ' : 'Previous'}</span>
              </button>

              <div className="flex items-center gap-1">
                {pageNumbers.map((item, idx) =>
                  item === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 text-sm text-slate-400 select-none"
                      aria-hidden="true"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      aria-current={item === safePage ? 'page' : undefined}
                      onClick={() => handlePageChange(item)}
                      className={`min-w-[36px] h-9 rounded-xl px-2.5 text-xs sm:text-sm font-semibold tabular-bengali transition-colors cursor-pointer ${
                        item === safePage
                          ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                          : 'border border-blue-100 bg-white text-slate-700 hover:border-blue-300 hover:bg-[#F0F7FF]'
                      }`}
                    >
                      {formatNumber(item, lang)}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => handlePageChange(safePage + 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-blue-100 bg-[#F8FBFF] px-3 py-2 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:border-blue-300 hover:bg-blue-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{isBn ? 'পরের পেজ' : 'Next'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </nav>
        )}
    </>
  );

  if (embedded) {
    return <div className="mt-6">{bodyContent}</div>;
  }

  return (
    <section
      id="institutions"
      className="border-y border-blue-100/80 bg-[#F8FBFF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{bodyContent}</div>
    </section>
  );
}
