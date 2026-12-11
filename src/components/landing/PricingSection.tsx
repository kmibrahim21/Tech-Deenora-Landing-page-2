import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Hash,
  RotateCcw,
  Search,
  Users,
  X,
} from 'lucide-react';
import { DEENORA_PACKAGES, type DeenoraPackage } from '../../data/packages';
import { type Language } from '../../data/landingContent';
import { AlpanaCornerAccent, NakshiStitchLine } from './BanglaHeritageMotifs';
import { CampusSilhouetteBackdrop } from './DeviceMockups';

const FEATURED_PACKAGE_NOS = new Set([1, 3, 5, 8]);

interface PricingSectionProps {
  lang: Language;
  onSelectPackage: (pkg: DeenoraPackage) => void;
}

type RangeFilterId = 'all' | '1-100' | '100-200' | '200-500' | '500+';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const BN_TO_EN_MAP: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function formatNumber(num: number, lang: Language): string {
  const str = String(num);
  if (lang !== 'bn') return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function parseNumericInput(raw: string): number | null {
  const normalized = raw
    .replace(/[০-৯]/g, (d) => BN_TO_EN_MAP[d] ?? d)
    .replace(/[^\d]/g, '');
  if (!normalized) return null;
  const parsed = Number.parseInt(normalized, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function matchesQuickRange(pkg: DeenoraPackage, range: RangeFilterId): boolean {
  switch (range) {
    case 'all':
      return true;
    case '1-100':
      return pkg.min_students < 100 && pkg.max_students >= 1;
    case '100-200':
      return pkg.min_students < 200 && pkg.max_students > 100;
    case '200-500':
      return pkg.min_students < 500 && pkg.max_students > 200;
    case '500+':
      return pkg.max_students > 500;
  }
}

export function PricingSection({ lang, onSelectPackage }: PricingSectionProps) {
  const isBn = lang === 'bn';
  const [activeRange, setActiveRange] = useState<RangeFilterId>('all');
  const [studentCountInput, setStudentCountInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllPackages, setShowAllPackages] = useState(false);

  const parsedStudentCount = useMemo(
    () => parseNumericInput(studentCountInput),
    [studentCountInput]
  );

  const rangePills: { id: RangeFilterId; label: string }[] = isBn
    ? [
        { id: 'all', label: 'সকল প্যাকেজ' },
        { id: '1-100', label: '১–১০০ শিক্ষার্থী' },
        { id: '100-200', label: '১০০–২০০ শিক্ষার্থী' },
        { id: '200-500', label: '২০০–৫০০ শিক্ষার্থী' },
        { id: '500+', label: '৫০০+ শিক্ষার্থী' },
      ]
    : [
        { id: 'all', label: 'All Packages' },
        { id: '1-100', label: '1–100 Students' },
        { id: '100-200', label: '100–200 Students' },
        { id: '200-500', label: '200–500 Students' },
        { id: '500+', label: '500+ Students' },
      ];

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return DEENORA_PACKAGES.filter((pkg) => {
      // 1. Numeric student count filter takes priority when typed
      if (parsedStudentCount !== null) {
        const withinRange =
          parsedStudentCount >= pkg.min_students &&
          (parsedStudentCount <= pkg.max_students || pkg.package_no === 10);
        if (!withinRange) return false;
      } else if (!matchesQuickRange(pkg, activeRange)) {
        return false;
      }

      // 2. Search filter across name, package number, rate, student range, and features
      if (!q) return true;
      const haystack = [
        String(pkg.package_no),
        formatNumber(pkg.package_no, 'bn'),
        String(pkg.monthly_rate_bdt),
        formatNumber(pkg.monthly_rate_bdt, 'bn'),
        pkg.name,
        pkg.name_en,
        pkg.student_range,
        pkg.student_range_en,
        ...pkg.features,
        ...pkg.features_en,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeRange, parsedStudentCount, searchQuery]);

  const hasActiveFilters =
    activeRange !== 'all' || parsedStudentCount !== null || searchQuery.trim().length > 0;

  const visiblePackages = useMemo(() => {
    if (!hasActiveFilters && !showAllPackages) {
      return filteredPackages.filter((pkg) => FEATURED_PACKAGE_NOS.has(pkg.package_no));
    }
    return filteredPackages;
  }, [filteredPackages, hasActiveFilters, showAllPackages]);

  const resetFilters = () => {
    setActiveRange('all');
    setStudentCountInput('');
    setSearchQuery('');
  };

  return (
    <section
      id="pricing"
      className="relative py-12 sm:py-16 bg-[#F7F3FA] overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Section Header + Subtle Campus Motto Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
              {isBn ? 'প্যাকেজ ও মূল্য তালিকা' : 'Transparent Pricing'}
            </p>
            <NakshiStitchLine className="mt-2 h-2 w-32 text-[#2563EB]" />
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
              {isBn
                ? 'সকল প্রতিষ্ঠানের জন্য সহজ ১০টি প্যাকেজ'
                : '10 Flexible Packages for Every Institution'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isBn
                ? 'আপনার প্রতিষ্ঠানের শিক্ষার্থী সংখ্যা বা প্রয়োজনীয় ফিচার লিখে মুহূর্তেই সঠিক প্যাকেজ বেছে নিন—মাত্র ৳৫০/মাস থেকে শুরু।'
                : 'Filter instantly by student count or required features to find the ideal plan—starting from just ৳50/month.'}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-purple-200/70 bg-white/95 px-5 py-3.5 lg:max-w-sm shrink-0 deenora-card-shadow">
            <p className="relative z-10 font-display text-sm sm:text-[15px] font-bold text-[#1E3A8A] leading-snug">
              {isBn
                ? 'বড় হোক বা ছোট, দ্বীনোরা আছে সব প্রতিষ্ঠানের পাশে।'
                : 'Big or small, Deenora stands beside every institution.'}
            </p>
            <p className="relative z-10 mt-1 text-xs text-slate-600">
              {isBn
                ? 'কোনো হিডেন চার্জ নেই · ২৪/৭ ফ্রি বাংলা সাপোর্ট'
                : 'Zero hidden charges · 24/7 free live support'}
            </p>
            <CampusSilhouetteBackdrop className="pointer-events-none absolute -bottom-3 right-0 w-44 opacity-25" />
          </div>
        </div>

        {/* Interactive Filter & Search Bar */}
        <div className="rounded-3xl border border-purple-200/70 bg-white/95 p-4 sm:p-5 deenora-card-shadow space-y-4">
          {/* Quick Student Range Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 mr-1">
              <Users className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{isBn ? 'শিক্ষার্থী সংখ্যা:' : 'Students:'}</span>
            </span>

            {rangePills.map((pill) => {
              const isSelected = parsedStudentCount === null && activeRange === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    setActiveRange(pill.id);
                    setStudentCountInput('');
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-bengali ${
                    isSelected
                      ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                      : 'border border-blue-100 bg-white text-slate-700 hover:border-blue-300 hover:text-[#1E3A8A]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Search Box + Exact Numeric Student Count Input */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search by package name or feature */}
            <div className="relative md:col-span-7">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isBn
                    ? 'প্যাকেজ বা ফিচার খুঁজুন...'
                    : 'Search plan or feature...'
                }
                aria-label={isBn ? 'প্যাকেজ বা ফিচার খুঁজুন' : 'Search packages or features'}
                className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isBn ? 'খোঁজা মুছুন' : 'Clear search'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Numeric Student Count Filter */}
            <div className="relative md:col-span-5">
              <Hash
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500"
                aria-hidden="true"
              />
              <input
                type="text"
                inputMode="numeric"
                value={studentCountInput}
                onChange={(e) => setStudentCountInput(e.target.value)}
                placeholder={
                  isBn
                    ? 'শিক্ষার্থী (যেমন: ১৫০)'
                    : 'Students (e.g., 150)'
                }
                aria-label={isBn ? 'শিক্ষার্থী সংখ্যা দিয়ে ফিল্টার' : 'Filter by exact student count'}
                className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 tabular-bengali placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
              />
              {studentCountInput && (
                <button
                  type="button"
                  onClick={() => setStudentCountInput('')}
                  aria-label={isBn ? 'সংখ্যা মুছুন' : 'Clear count'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Result Count + Quick Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs text-slate-600 tabular-bengali">
            <p className="font-medium">
              {parsedStudentCount !== null
                ? isBn
                  ? `${formatNumber(parsedStudentCount, lang)} জন শিক্ষার্থীর জন্য উপযুক্ত ${formatNumber(visiblePackages.length, lang)}টি প্যাকেজ পাওয়া গেছে`
                  : `${visiblePackages.length} matching packages for ${parsedStudentCount} students`
                : isBn
                  ? `মোট ${formatNumber(DEENORA_PACKAGES.length, lang)}টি প্যাকেজের মধ্যে ${formatNumber(visiblePackages.length, lang)}টি দেখানো হচ্ছে`
                  : `Showing ${visiblePackages.length} of ${DEENORA_PACKAGES.length} packages`}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isBn ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Matching Packages Responsive Grid (4-column row by default, 3-column grid when all 10 shown) */}
        {visiblePackages.length > 0 ? (
          <>
            <div
              className={`mt-7 grid grid-cols-1 md:grid-cols-2 items-stretch ${
                visiblePackages.length === 4 ? 'lg:grid-cols-4 gap-4' : 'lg:grid-cols-3 gap-5'
              }`}
            >
              {visiblePackages.map((pkg) => {
                const isPopular = Boolean(pkg.popular);
                const featureList = isBn ? pkg.features : pkg.features_en;
                const displayName = isBn ? pkg.name : pkg.name_en;
                const displayRange = isBn ? pkg.student_range : pkg.student_range_en;

                return (
                  <article
                    key={pkg.package_no}
                    className={`relative overflow-hidden flex flex-col justify-between rounded-2xl p-5 transition-colors duration-150 ${
                      isPopular
                        ? 'border border-blue-300/90 border-t-[3px] border-t-[#2563EB] bg-[#EFF6FF] deenora-card-shadow'
                        : 'border border-purple-200/60 bg-white deenora-card-shadow hover:border-blue-300'
                    }`}
                  >
                  {isPopular && (
                    <AlpanaCornerAccent className="pointer-events-none absolute right-0 top-0 h-20 w-20 text-[#2563EB]" />
                  )}

                  <div className="relative">
                    {/* Top Row: Clean Unboxed Package # · Student Range + Popular Label */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-500 tabular-bengali">
                        {isBn
                          ? `প্যাকেজ #${formatNumber(pkg.package_no, lang)} · ${displayRange}`
                          : `Package #${pkg.package_no} · ${displayRange}`}
                      </span>

                      {isPopular && (
                        <span className="font-bold text-[#2563EB]">
                          {isBn ? 'জনপ্রিয়' : 'Popular'}
                        </span>
                      )}
                    </div>

                    {/* Package Name */}
                    <h3 className="mt-2.5 font-display text-xl font-bold text-[#0F172A] leading-snug">
                      {displayName}
                    </h3>

                    {/* Monthly Rate */}
                    <div className="mt-3 border-b border-blue-100/80 pb-4">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-3xl font-bold text-[#1E3A8A] tabular-bengali tracking-tight">
                          ৳{formatNumber(pkg.monthly_rate_bdt, lang)}
                        </span>
                        <span className="text-sm font-medium text-slate-500">
                          {isBn ? '/মাস' : '/month'}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] font-medium text-slate-500">
                        {isBn
                          ? 'প্রতি মাস · কোনো হিডেন চার্জ নেই'
                          : 'Billed monthly · No hidden fees'}
                      </p>
                    </div>

                    {/* Features Checklist */}
                    <ul className="mt-4 space-y-2">
                      {featureList.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-[13.5px] text-slate-700 leading-snug"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Select Package CTA */}
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isPopular
                        ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/25 hover:bg-[#1D4ED8]'
                        : 'border border-blue-200 bg-[#F8FBFF] text-[#1E3A8A] hover:border-blue-400 hover:bg-blue-50'
                    }`}
                  >
                    <span>{isBn ? 'এই প্যাকেজটি বেছে নিন' : 'Choose This Package'}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                  </article>
                );
              })}
            </div>

            {!hasActiveFilters && filteredPackages.length > 4 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllPackages((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200/90 bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-[#1E3A8A] hover:border-blue-300 hover:bg-[#F8FBFF] transition-colors cursor-pointer tabular-bengali"
                >
                  <span>
                    {showAllPackages
                      ? isBn
                        ? 'প্রস্তাবিত ৪টি প্যাকেজ দেখুন'
                        : 'Show 4 Recommended Packages'
                      : isBn
                        ? `সকল ${formatNumber(filteredPackages.length, lang)}টি প্যাকেজ দেখুন`
                        : `View All ${filteredPackages.length} Packages`}
                  </span>
                </button>
              </div>
            )}
          </>
        ) : (
          /* Clean Empty Filter State */
          <div className="mt-8 rounded-3xl border border-blue-100 bg-[#F8FBFF] p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#2563EB] shadow-xs">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
              {isBn ? 'কোনো প্যাকেজ খুঁজে পাওয়া যায়নি' : 'No matching packages found'}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {isBn
                ? 'অন্য ফিচার বা শিক্ষার্থী সংখ্যা দিয়ে চেষ্টা করুন অথবা ফিল্টার রিসেট করুন।'
                : 'Try another feature keyword or student count, or reset all filters.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{isBn ? 'সব প্যাকেজ দেখুন' : 'Show All Packages'}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
