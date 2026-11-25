import {
  Bell,
  BookOpen,
  Building2,
  Check,
  GraduationCap,
  Play,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import type { FeaturePreviewTab, Language } from '../../data/landingContent';

export function CampusSilhouetteBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Subtle architectural madrasah & academy domes + arches skyline */}
      <path
        d="M0 240V196H34V164C34 152 44 142 56 142C68 142 78 152 78 164V196H104V146L116 122L128 146V196H164V142C164 128 182 110 206 96C230 110 248 128 248 142V196H282V112L292 84L302 112V196H332V132C332 104 368 70 408 48C448 70 484 104 484 132V196H514V112L524 84L534 112V196H564V156C564 144 576 134 590 134C604 134 616 144 616 156V196H640V240H0Z"
        fill="url(#campusSkyGrad)"
      />
      {/* Central dome Islamic crescent moon finial */}
      <path
        d="M408 48V38"
        stroke="#93C5FD"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M412.2 28.4C408.8 28.6 406.5 31 406.7 33.9C406.9 36.7 409.4 38.7 412.4 38.4C410.1 37.3 409 35.4 409.1 33.3C409.3 31.2 410.4 29.4 412.2 28.4Z"
        fill="#93C5FD"
      />
      {/* Secondary dome Islamic crescent moon finial */}
      <path
        d="M206 96V88"
        stroke="#93C5FD"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M209.4 80.2C206.7 80.4 204.8 82.3 205 84.7C205.2 87 207.2 88.6 209.6 88.3C207.8 87.4 206.9 85.9 207 84.2C207.1 82.5 208 81 209.4 80.2Z"
        fill="#93C5FD"
      />
      {/* Soft architectural arch windows */}
      <rect x="372" y="148" width="20" height="32" rx="10" fill="#FFFFFF" fillOpacity="0.45" />
      <rect x="400" y="142" width="22" height="38" rx="11" fill="#FFFFFF" fillOpacity="0.55" />
      <rect x="430" y="148" width="20" height="32" rx="10" fill="#FFFFFF" fillOpacity="0.45" />
      <rect x="184" y="156" width="16" height="24" rx="8" fill="#FFFFFF" fillOpacity="0.4" />
      <rect x="212" y="156" width="16" height="24" rx="8" fill="#FFFFFF" fillOpacity="0.4" />
      <defs>
        <linearGradient id="campusSkyGrad" x1="320" y1="48" x2="320" y2="240" gradientUnits="userSpaceOnUse">
          <stop stopColor="#93C5FD" stopOpacity="0.34" />
          <stop offset="1" stopColor="#DBEAFE" stopOpacity="0.06" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface HeroProductVisualProps {
  lang: Language;
  mottoLine1: string;
  mottoLine2: string;
}

export function HeroProductVisual({ lang, mottoLine1, mottoLine2 }: HeroProductVisualProps) {
  const isBn = lang === 'bn';

  return (
    <div className="relative mx-auto w-full max-w-[560px] pt-2">
      {/* Soft radial sky halo behind device stack */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-br from-blue-200/45 via-sky-100/35 to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Architectural campus silhouette blending behind top edge */}
      <CampusSilhouetteBackdrop className="absolute -top-12 right-0 w-[92%] opacity-90" />

      {/* Main Deenora Network Analytics Dashboard Frame */}
      <div className="relative z-10 overflow-hidden rounded-3xl border border-blue-100 bg-white deenora-hero-shadow">
        {/* Browser chrome header */}
        <div className="flex items-center justify-between border-b border-blue-100/80 bg-[#F8FBFF] px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-200" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-300" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
            <span className="ml-2 text-xs sm:text-[13px] font-bold text-[#1E3A8A] truncate">
              {isBn ? 'দ্বীনোরা ম্যানেজমেন্ট নেটওয়ার্ক' : 'Deenora Platform Analytics'}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-blue-600 whitespace-nowrap shrink-0 ml-2">
            {isBn ? 'প্ল্যাটফর্ম ওভারভিউ' : 'Live Network'}
          </span>
        </div>

        {/* Dashboard body */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Top KPI Row: Real Platform-Wide Deenora Network Analytics */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-2xl bg-[#F0F7FF] p-3 border border-blue-100/70">
              <div className="flex items-center justify-between text-blue-600 mb-1.5">
                <Building2 className="h-4 w-4 shrink-0" />
                <span className="text-[10px] font-semibold text-blue-600 whitespace-nowrap">
                  {isBn ? 'সক্রিয়' : 'Active'}
                </span>
              </div>
              <p className="font-display text-lg sm:text-xl font-bold text-[#2563EB] tabular-bengali leading-tight">
                {isBn ? '৪৯২+ টি' : '492+'}
              </p>
              <p className="text-[11px] font-semibold text-[#0F172A] mt-0.5 truncate">
                {isBn ? 'মোট প্রতিষ্ঠান' : 'Total Institutions'}
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                {isBn ? 'মাদ্রাসা, স্কুল ও কোচিং' : 'Madrasah, School & Coaching'}
              </p>
            </div>

            <div className="rounded-2xl bg-[#EFF6FF] p-3 border border-blue-100/70">
              <div className="flex items-center justify-between text-indigo-600 mb-1.5">
                <Users className="h-4 w-4 shrink-0" />
                <span className="text-[10px] font-semibold text-emerald-600 whitespace-nowrap">
                  {isBn ? 'সারা দেশ' : 'Nationwide'}
                </span>
              </div>
              <p className="font-display text-lg sm:text-xl font-bold text-[#0F172A] tabular-bengali leading-tight">
                {isBn ? '৪৮,৬৪০+' : '48,640+'}
              </p>
              <p className="text-[11px] font-semibold text-[#0F172A] mt-0.5 truncate">
                {isBn ? 'মোট শিক্ষার্থী' : 'Total Students'}
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                {isBn ? 'নিয়মিত ডিজিটাল রেকর্ড' : 'Active student profiles'}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F0F7FF] p-3 border border-blue-100/70">
              <div className="flex items-center justify-between text-sky-600 mb-1.5">
                <GraduationCap className="h-4 w-4 shrink-0" />
                <span className="text-[10px] font-semibold text-blue-600 whitespace-nowrap">
                  {isBn ? 'যুক্ত' : 'Connected'}
                </span>
              </div>
              <p className="font-display text-lg sm:text-xl font-bold text-[#0F172A] tabular-bengali leading-tight">
                {isBn ? '২,২৫২+' : '2,252+'}
              </p>
              <p className="text-[11px] font-semibold text-[#0F172A] mt-0.5 truncate">
                {isBn ? 'মোট শিক্ষক' : 'Total Teachers'}
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                {isBn ? 'দৈনিক অ্যাপ ব্যবহারকারী' : 'Daily portal educators'}
              </p>
            </div>
          </div>

          {/* Middle Split: Platform-Wide Activity Chart + Daily Network Sync */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Daily Active Institutions & Attendance Rate */}
            <div className="sm:col-span-7 rounded-2xl border border-blue-100/80 bg-white p-3.5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#0F172A] truncate">
                  {isBn ? 'দৈনিক সক্রিয় প্রতিষ্ঠান ও উপস্থিতি' : 'Daily Active Institutions'}
                </span>
                <span className="text-[11px] font-semibold text-blue-600 tabular-bengali whitespace-nowrap">
                  {isBn ? 'গড় ৯৬.২%' : 'Avg 96.2%'}
                </span>
              </div>
              <div className="grid grid-cols-6 items-end gap-2 h-24 pt-2">
                {[
                  { day: isBn ? 'শনি' : 'Sat', pct: 89 },
                  { day: isBn ? 'রবি' : 'Sun', pct: 94 },
                  { day: isBn ? 'সোম' : 'Mon', pct: 96 },
                  { day: isBn ? 'মঙ্গল' : 'Tue', pct: 93 },
                  { day: isBn ? 'বুধ' : 'Wed', pct: 97 },
                  { day: isBn ? 'বৃহঃ' : 'Thu', pct: 98, active: true },
                ].map((bar) => (
                  <div key={bar.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className={`w-full max-w-[26px] rounded-t-lg transition-all ${
                        bar.active
                          ? 'bg-gradient-to-t from-blue-600 to-blue-400'
                          : 'bg-blue-100 hover:bg-blue-200'
                      }`}
                      style={{ height: `${bar.pct}%` }}
                    />
                    <span className="text-[10px] font-medium text-slate-500">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform-Wide Guardian Notification & Hifz Sync Progress */}
            <div className="sm:col-span-5 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] p-3.5 text-white flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-100">
                  {isBn ? 'দৈনিক প্ল্যাটফর্ম কার্যক্রম' : 'Daily Platform Sync'}
                </span>
                <BookOpen className="h-4 w-4 text-blue-200 shrink-0" />
              </div>

              <div className="my-2.5 space-y-2.5">
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1 gap-1">
                    <span className="text-blue-100 truncate">
                      {isBn ? 'অভিভাবক নোটিফিকেশন' : 'Guardian Alerts'}
                    </span>
                    <span className="font-semibold tabular-bengali shrink-0">
                      {isBn ? '৯৮.৪%' : '98.4%'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                    <div className="h-full w-[94%] rounded-full bg-emerald-300" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1 gap-1">
                    <span className="text-blue-100 truncate">
                      {isBn ? 'হিফজ ও সবক আপডেট' : 'Hifz Sabak Sync'}
                    </span>
                    <span className="font-semibold tabular-bengali shrink-0">
                      {isBn ? '৯২.৮%' : '92.8%'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                    <div className="h-full w-[88%] rounded-full bg-sky-300" />
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-blue-100/90 tabular-bengali">
                {isBn ? 'সারা দেশে ৪৯২+ প্রতিষ্ঠানে সক্রিয়' : 'Live across 492+ campuses'}
              </p>
            </div>
          </div>

          {/* Platform-Wide Daily Sync Feed Strip */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-[#F8FBFF] px-3.5 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Bell className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0F172A] truncate">
                  {isBn
                    ? 'অভিভাবক নোটিফিকেশন, হাজিরা ও হিফজ আপডেট'
                    : 'Guardian Alerts, Attendance & Hifz Updates'}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {isBn
                    ? '৪৯২+ মাদ্রাসা, স্কুল ও কোচিংয়ে প্রতিদিন স্বয়ংক্রিয় SMS ও রিপোর্ট সিঙ্ক হচ্ছে।'
                    : 'Automated SMS, attendance & Sabak logs synced across 492+ institutions.'}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-[11px] font-semibold text-emerald-600 whitespace-nowrap">
              {isBn ? 'লাইভ সিস্টেম' : 'Live System'}
            </span>
          </div>
        </div>
      </div>

      {/* Clean Non-Overlapping Motto Callout Docked Beneath Dashboard */}
      <div className="relative z-20 mt-3.5 flex justify-end">
        <div className="rounded-2xl border border-blue-100 bg-white/95 backdrop-blur-md px-4 py-3 deenora-card-shadow w-full sm:w-auto sm:max-w-[300px]">
          <p className="font-display text-sm sm:text-[15px] font-bold leading-snug text-[#1E3A8A]">
            {mottoLine1} <span className="text-[#2563EB]">{mottoLine2}</span>
          </p>
          <svg viewBox="0 0 180 12" className="mt-1 h-2.5 w-32 text-blue-500" fill="none" aria-hidden="true">
            <path
              d="M2 9.5C44 2.5 112 1.5 178 6.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

interface CampusVideoThumbnailProps {
  badgeText: string;
  durationText: string;
  videoTitle: string;
  onPlay: () => void;
}

export function CampusVideoThumbnail({
  badgeText,
  durationText,
  videoTitle,
  onPlay,
}: CampusVideoThumbnailProps) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={videoTitle}
      className="group relative block w-full overflow-hidden rounded-3xl border border-blue-100 bg-[#0F172A] text-left deenora-hero-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
    >
      {/* Crisp Illustrated Bangladeshi Madrasah / Campus Architecture Scene */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <svg
          viewBox="0 0 640 400"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyBackdrop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="52%" stopColor="#BFDBFE" />
              <stop offset="100%" stopColor="#EFF6FF" />
            </linearGradient>
            <linearGradient id="lawnGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id="buildingGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
            <linearGradient id="domeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>

          {/* Sky & soft clouds */}
          <rect width="640" height="400" fill="url(#skyBackdrop)" />
          <ellipse cx="120" cy="76" rx="68" ry="20" fill="#FFFFFF" fillOpacity="0.65" />
          <ellipse cx="520" cy="64" rx="76" ry="22" fill="#FFFFFF" fillOpacity="0.58" />

          {/* Background greenery trees */}
          <circle cx="62" cy="242" r="56" fill="#15803D" />
          <circle cx="108" cy="252" r="44" fill="#16A34A" />
          <circle cx="578" cy="242" r="58" fill="#15803D" />
          <circle cx="534" cy="254" r="46" fill="#16A34A" />

          {/* Main 2-story Campus Building */}
          <rect x="96" y="160" width="448" height="148" rx="6" fill="url(#buildingGrad)" />
          {/* Cornice band */}
          <rect x="88" y="152" width="464" height="14" rx="4" fill="#CBD5E1" />
          <rect x="96" y="228" width="448" height="7" fill="#DBEAFE" />

          {/* Central Dome with Clean Islamic Crescent Moon Finial */}
          <path d="M250 152C250 106 282 76 320 62C358 76 390 106 390 152H250Z" fill="url(#domeGrad)" />
          <path d="M320 62V50" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M325 36.8C320.2 37.1 316.9 40.4 317.2 44.5C317.5 48.4 321 51.2 325.2 50.8C322 49.3 320.4 46.6 320.6 43.7C320.8 40.7 322.4 38.2 325 36.8Z"
            fill="#1E3A8A"
          />

          {/* Left & right small domes with clean spire finials */}
          <path d="M148 152C148 128 164 114 182 108C200 114 216 128 216 152H148Z" fill="#3B82F6" />
          <path d="M182 108V99" stroke="#1E40AF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="182" cy="97" r="2.6" fill="#1E40AF" />

          <path d="M424 152C424 128 440 114 458 108C476 114 492 128 492 152H424Z" fill="#3B82F6" />
          <path d="M458 108V99" stroke="#1E40AF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="458" cy="97" r="2.6" fill="#1E40AF" />

          {/* Arched Windows - Upper Floor */}
          {[122, 168, 214, 294, 346, 426, 472, 518].map((x) => (
            <path
              key={`u-${x}`}
              d={`M${x - 12} 214V186C${x - 12} 178 ${x - 6} 172 ${x} 172C${x + 6} 172 ${x + 12} 178 ${x + 12} 186V214H${x - 12}Z`}
              fill="#1E3A8A"
              fillOpacity="0.82"
            />
          ))}

          {/* Arched Colonnade - Ground Floor */}
          {[126, 178, 230, 410, 462, 514].map((x) => (
            <path
              key={`g-${x}`}
              d={`M${x - 16} 308V260C${x - 16} 248 ${x - 8} 242 ${x} 242C${x + 8} 242 ${x + 16} 248 ${x + 16} 260V308H${x - 16}Z`}
              fill="#1E40AF"
              fillOpacity="0.72"
            />
          ))}

          {/* Grand Entrance Arch */}
          <path d="M284 308V254C284 234 300 222 320 222C340 222 356 234 356 254V308H284Z" fill="#0F172A" fillOpacity="0.82" />

          {/* Courtyard Lawn & Walkway */}
          <rect x="0" y="306" width="640" height="94" fill="url(#lawnGrad)" />
          <polygon points="284,306 356,306 410,400 230,400" fill="#E2E8F0" />
          <line x1="320" y1="306" x2="320" y2="400" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
        </svg>

        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/25 to-[#0F172A]/15" />

        {/* Duration label top right */}
        <div className="absolute top-3.5 right-3.5 rounded-lg bg-[#0F172A]/75 backdrop-blur-md px-3 py-1 text-xs font-medium text-white tabular-bengali">
          {durationText}
        </div>

        {/* Center Tactile Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-full bg-white text-[#2563EB] shadow-xl shadow-blue-900/35 ring-8 ring-white/25 transition-transform duration-200 group-hover:scale-110">
            <Play className="h-7 w-7 fill-[#2563EB] ml-1" />
          </span>
        </div>

        {/* Bottom-left Verified Institution Badge */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A]/80 backdrop-blur-md px-3.5 py-2 text-xs sm:text-sm font-semibold text-white ring-1 ring-white/15">
            <ShieldCheck className="h-4 w-4 text-sky-400 shrink-0" />
            <span>{badgeText}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

interface FeaturesDevicePreviewProps {
  lang: Language;
  tabs: { id: FeaturePreviewTab; label: string }[];
  activeTab: FeaturePreviewTab;
  onTabChange: (tab: FeaturePreviewTab) => void;
}

export function FeaturesDevicePreview({
  lang,
  tabs,
  activeTab,
  onTabChange,
}: FeaturesDevicePreviewProps) {
  const isBn = lang === 'bn';

  return (
    <div className="relative flex flex-col items-center">
      {/* Interactive Screen Switcher */}
      <div
        className="mb-4 inline-flex items-center gap-1 rounded-xl bg-white p-1 border border-blue-100 shadow-sm"
        role="tablist"
        aria-label={isBn ? 'সফটওয়্যার প্রিভিউ' : 'Product preview screens'}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#1E3A8A] hover:bg-blue-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Unobstructed Laptop + Clean Docked Parent App Preview */}
      <div className="w-full max-w-[440px] space-y-4">
        {/* Laptop Screen */}
        <div>
          <div className="rounded-t-2xl border-[6px] border-[#0F172A] bg-white shadow-2xl shadow-blue-900/15 overflow-hidden">
            {/* Laptop Top Bar */}
            <div className="flex items-center justify-between bg-[#1E3A8A] px-3.5 py-2 text-white">
              <span className="text-[11px] font-semibold tracking-tight">
                {isBn ? 'দ্বীনোরা অ্যাডমিন প্যানেল' : 'Deenora Admin Console'}
              </span>
              <span className="text-[10px] text-blue-200">
                {activeTab === 'dashboard'
                  ? isBn
                    ? 'লাইভ ওভারভিউ'
                    : 'Live Overview'
                  : activeTab === 'hifz'
                    ? isBn
                      ? '৩০ পারা মডিউল'
                      : '30-Para Module'
                    : isBn
                      ? 'হিসাব ও রশিদ'
                      : 'Fee Ledger'}
              </span>
            </div>

            {/* Screen Content based on active tab — 100% unobstructed */}
            <div className="p-3.5 bg-[#F8FBFF] min-h-[224px]">
              {activeTab === 'dashboard' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-white p-2.5 border border-blue-100">
                      <p className="text-[10px] text-slate-500">
                        {isBn ? 'আজকের হাজিরা' : 'Today Attendance'}
                      </p>
                      <p className="font-display text-lg font-bold text-[#2563EB] tabular-bengali">
                        {isBn ? '৬২৫ / ৬৪৮' : '625 / 648'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 border border-blue-100">
                      <p className="text-[10px] text-slate-500">
                        {isBn ? 'হোস্টেল মিল (আজ)' : 'Hostel Meals'}
                      </p>
                      <p className="font-display text-lg font-bold text-[#0F172A] tabular-bengali">
                        {isBn ? '২৮৬ বোর্ডার' : '286 Boarders'}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-3 border border-blue-100 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#0F172A]">
                      <span>{isBn ? 'সাম্প্রতিক কার্যক্রম' : 'Recent Activity'}</span>
                      <span className="text-blue-600">{isBn ? 'স্বয়ংক্রিয়' : 'Automated'}</span>
                    </div>
                    {[
                      isBn ? 'হিফজ বিভাগ · ৪৫ জন ছাত্রের সবক আপডেট' : 'Hifz Dept · 45 Sabak entries updated',
                      isBn ? 'বাবুর্চি বাজার হিসাব · ৳১২,৪৫০ এন্ট্রি' : 'Kitchen Bazar · ৳12,450 recorded',
                      isBn
                        ? 'বার্ষিক পরীক্ষা · সমৃদ্ধ প্রশ্ন ব্যাংক থেকে অটো প্রশ্নপত্র'
                        : 'Annual Exam · Auto Paper Generated',
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-[11px] text-slate-600">
                        <Check className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'hifz' && (
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-white p-3 border border-blue-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#1E3A8A]">
                        {isBn ? 'দৈনিক সবক ও আমুখতা রিপোর্ট' : 'Daily Sabak & Amukhta'}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-600">
                        {isBn ? '৩০ পারা ট্র্যাকার' : '30-Para'}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {[
                        {
                          student: isBn ? 'তাওহীদুল ইসলাম' : 'Tawhidul Islam',
                          para: isBn ? 'পারা ২৪ · ২ পৃষ্ঠা সবক' : 'Para 24 · 2 Pages',
                          pct: 80,
                        },
                        {
                          student: isBn ? 'মুহাম্মদ আনাস' : 'Muhammad Anas',
                          para: isBn ? 'পারা ১৬ · আমুখতা ১ পারা' : 'Para 16 · Revision 1 Para',
                          pct: 54,
                        },
                        {
                          student: isBn ? 'সাঈদ বিন জাবের' : 'Saeed Bin Jaber',
                          para: isBn ? 'পারা ২৯ · খতম আসন্ন' : 'Para 29 · Near Khatam',
                          pct: 96,
                        },
                      ].map((row) => (
                        <div key={row.student} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-slate-800">{row.student}</span>
                            <span className="text-slate-500">{row.para}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-blue-100 overflow-hidden">
                            <div className="h-full rounded-full bg-[#2563EB]" style={{ width: `${row.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'accounting' && (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-blue-600 p-2.5 text-white">
                      <p className="text-[10px] text-blue-100">{isBn ? 'মাসিক আদায়' : 'Collected'}</p>
                      <p className="font-display text-base font-bold tabular-bengali">
                        {isBn ? '৳৪,৮৫,২০০' : '৳4,85,200'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 border border-blue-100">
                      <p className="text-[10px] text-slate-500">{isBn ? 'হোস্টেল খরচ' : 'Hostel Bazar'}</p>
                      <p className="font-display text-base font-bold text-[#0F172A] tabular-bengali">
                        {isBn ? '৳১,১২,৪০০' : '৳1,12,400'}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-2.5 border border-blue-100 space-y-1.5">
                    <p className="text-[11px] font-semibold text-slate-800">
                      {isBn ? 'অটো রশিদ ও বকেয়া রিমাইন্ডার' : 'Auto Receipts & Due Alerts'}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-slate-600 py-1 border-b border-slate-100">
                      <span>{isBn ? 'রশিদ #২৪৯১ · মাসিক ফি' : 'Receipt #2491 · Tuition'}</span>
                      <span className="font-semibold text-emerald-600 tabular-bengali">
                        {isBn ? '৳১,৫০০' : '৳1,500'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600 py-1">
                      <span>{isBn ? 'বকেয়া ভয়েস কল পাঠানো' : 'Due Voice Reminder'}</span>
                      <span className="font-semibold text-blue-600 tabular-bengali">
                        {isBn ? '২৮ অভিভাবক' : '28 Parents'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Laptop Base Bar */}
          <div className="mx-auto h-3 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 shadow-md" />
        </div>

        {/* Clean Non-Overlapping Guardian Mobile App Card Below Laptop */}
        <div className="rounded-2xl border border-blue-200 bg-white shadow-lg shadow-blue-900/10 overflow-hidden">
          <div className="bg-[#2563EB] px-3.5 py-2 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Smartphone className="h-3.5 w-3.5 text-blue-100 shrink-0" />
              <span className="text-xs font-bold">{isBn ? 'অভিভাবক মোবাইল অ্যাপ' : 'Guardian Mobile App'}</span>
            </div>
            <span className="text-[10px] font-medium text-blue-100">
              {isBn ? 'লাইভ আপডেট' : 'Live Sync'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 p-3 bg-white">
            <div className="rounded-xl bg-[#EFF6FF] p-2.5 border border-blue-100/80">
              <p className="text-[11px] font-semibold text-[#1E3A8A]">
                {isBn ? 'হাজিরা: উপস্থিত ✓' : 'Attendance: Present ✓'}
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5 tabular-bengali">
                {isBn ? 'সকাল ০৮:০২ · বায়োমেট্রিক' : '08:02 AM · Biometric'}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-2.5 border border-emerald-100">
              <p className="text-[11px] font-semibold text-emerald-800">
                {isBn ? 'সবক: উত্তম (২ পৃ.)' : 'Sabak: Excellent'}
              </p>
              <p className="text-[10px] text-emerald-700/80 mt-0.5">
                {isBn ? 'মাসিক বেতন পরিশোধিত' : 'Monthly Tuition Paid'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface OnboardingLaptopMockupProps {
  header: string;
  items: string[];
  lang: Language;
}

const BN_STEPS = ['০১', '০২', '০৩', '০৪'];

export function OnboardingLaptopMockup({ header, items, lang }: OnboardingLaptopMockupProps) {
  const isBn = lang === 'bn';

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-blue-200/35 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative">
        {/* Laptop Bezel */}
        <div className="rounded-t-2xl border-[7px] border-[#0F172A] bg-white shadow-2xl shadow-blue-900/15 overflow-hidden">
          <div className="flex items-center justify-between border-b border-blue-100 bg-[#F0F7FF] px-4 py-2.5">
            <span className="text-xs font-bold text-[#1E3A8A]">{header}</span>
            <span className="text-[11px] font-semibold text-emerald-600 tabular-bengali">
              {isBn ? '১০০% প্রস্তুত' : '100% Ready'}
            </span>
          </div>

          <div className="p-4 space-y-2.5 bg-white">
            {/* Progress Bar */}
            <div className="h-2 w-full rounded-full bg-blue-100 overflow-hidden mb-3">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#2563EB] to-emerald-500" />
            </div>

            {items.map((text, idx) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded-xl border border-blue-100/80 bg-[#F8FBFF] px-3 py-2.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-slate-700 leading-snug">
                  {text}
                </span>
                <span className="ml-auto text-[10px] font-semibold text-emerald-600 shrink-0 tabular-bengali whitespace-nowrap">
                  {isBn ? `ধাপ ${BN_STEPS[idx] ?? `০${idx + 1}`}` : `Step 0${idx + 1}`}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Laptop Metallic Base */}
        <div className="mx-auto h-3.5 w-[106%] -ml-[3%] rounded-b-2xl bg-gradient-to-b from-slate-200 to-slate-300 shadow-md" />
      </div>
    </div>
  );
}
