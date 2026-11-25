import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileQuestion,
  Globe,
  KeyRound,
  LayoutDashboard,
  Mail,
  Maximize2,
  MessageCircle,
  MessageSquare,
  Monitor,
  ScanFace,
  Smartphone,
  UserCheck,
  Users,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import { DEENORA_CONTACT, type Language } from '../../data/landingContent';
import {
  SHOWCASE_SCREENS,
  type ShowcaseScreenItem,
  type ShowcaseTabId,
} from '../../data/showcaseScreens';
import { trackOutboundClick } from '../../utils/analytics';

interface SoftwareShowcaseProps {
  lang: Language;
  activeTab: ShowcaseTabId;
  onTabChange: (tab: ShowcaseTabId) => void;
}

function TabIcon({ id }: { id: ShowcaseTabId }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (id) {
    case 'dashboard':
      return <LayoutDashboard className={cls} />;
    case 'students':
      return <Users className={cls} />;
    case 'communication':
      return <MessageSquare className={cls} />;
    case 'attendance':
      return <ScanFace className={cls} />;
    case 'accounting':
      return <Wallet className={cls} />;
    case 'results':
      return <Award className={cls} />;
    case 'hifz':
      return <BookOpen className={cls} />;
    case 'hostel':
      return <Utensils className={cls} />;
    case 'live-chat':
      return <MessageCircle className={cls} />;
    case 'question-bank':
      return <FileQuestion className={cls} />;
    case 'parent-portal':
      return <UserCheck className={cls} />;
    case 'account':
      return <Building2 className={cls} />;
    case 'public-website':
      return <Globe className={cls} />;
  }
}

function ScreenshotFallback({
  device,
  label,
  isBn,
}: {
  device: 'desktop' | 'mobile';
  label: string;
  isBn: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-[#0B1220] px-6 text-center text-slate-300 ${
        device === 'desktop' ? 'aspect-[16/10]' : 'aspect-[9/19]'
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
        {device === 'desktop' ? <Monitor className="h-6 w-6" /> : <Smartphone className="h-6 w-6" />}
      </div>
      <p className="mt-3 font-display text-sm font-bold text-white">{label}</p>
      <p className="mt-1 text-xs text-slate-400">
        {isBn ? 'স্ক্রিনশট প্রিভিউ লোড হচ্ছে' : 'Screenshot preview unavailable'}
      </p>
    </div>
  );
}

export function SoftwareShowcase({
  lang,
  activeTab,
  onTabChange,
}: SoftwareShowcaseProps) {
  const isBn = lang === 'bn';
  const [desktopFailed, setDesktopFailed] = useState(false);
  const [mobileFailed, setMobileFailed] = useState(false);
  const [lightboxDevice, setLightboxDevice] = useState<'desktop' | 'mobile' | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);
  const [activeSubScreenId, setActiveSubScreenId] = useState<string>('');

  const activeIndex = Math.max(
    0,
    SHOWCASE_SCREENS.findIndex((s) => s.id === activeTab)
  );
  const currentScreen: ShowcaseScreenItem =
    SHOWCASE_SCREENS[activeIndex] ?? SHOWCASE_SCREENS[0];

  const subScreens = currentScreen.subScreens ?? [];
  const activeSubScreen =
    subScreens.find((sub) => sub.id === activeSubScreenId) ?? subScreens[0] ?? null;

  const displayedDesktopImage = activeSubScreen?.desktopImage ?? currentScreen.desktopImage;
  const displayedMobileImage = activeSubScreen?.mobileImage ?? currentScreen.mobileImage;
  const displayedUrlPath = activeSubScreen?.urlPath ?? currentScreen.urlPath;

  // Reset image error states & default sub-screen when switching feature tab
  useEffect(() => {
    setDesktopFailed(false);
    setMobileFailed(false);
    setActiveSubScreenId(currentScreen.subScreens?.[0]?.id ?? '');
  }, [activeTab, currentScreen.subScreens]);

  useEffect(() => {
    setDesktopFailed(false);
    setMobileFailed(false);
  }, [activeSubScreenId]);

  // Keyboard support for full-screen Lightbox modal
  useEffect(() => {
    if (!lightboxDevice) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxDevice(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % SHOWCASE_SCREENS.length;
        onTabChange(SHOWCASE_SCREENS[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeIndex - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length;
        onTabChange(SHOWCASE_SCREENS[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxDevice, activeIndex, onTabChange]);

  const handleCopy = async (field: 'email' | 'password', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1800);
  };

  const title = isBn
    ? (activeSubScreen?.titleBn ?? currentScreen.titleBn)
    : (activeSubScreen?.titleEn ?? currentScreen.titleEn);
  const description = isBn
    ? (activeSubScreen?.descriptionBn ?? currentScreen.descriptionBn)
    : (activeSubScreen?.descriptionEn ?? currentScreen.descriptionEn);
  const tabLabel = isBn ? currentScreen.labelBn : currentScreen.labelEn;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Interactive Feature Tab Strip */}
      <div
        role="tablist"
        aria-label={isBn ? 'সফটওয়্যার ফিচার প্রিভিউ ট্যাব' : 'Software preview tabs'}
        className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-blue-100/90 bg-white p-2.5 sm:p-3 deenora-card-shadow"
      >
        {SHOWCASE_SCREENS.map((screen) => {
          const isSelected = screen.id === currentScreen.id;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onTabChange(screen.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                  : 'bg-[#F8FBFF] text-slate-700 hover:bg-blue-50 hover:text-[#1E3A8A]'
              }`}
            >
              <TabIcon id={screen.id} />
              <span>{isBn ? screen.labelBn : screen.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Dual-Device Real App Screenshot Stage (Desktop Left + Mobile Right, Zero Overlap) */}
      <div className="rounded-3xl border border-blue-100/90 bg-gradient-to-b from-[#F8FBFF] via-white to-[#F0F7FF]/60 p-4 sm:p-6 lg:p-8 deenora-hero-shadow">
        {/* Active Screen Context Header */}
        <div className="mb-6 flex flex-col gap-4 border-b border-blue-100/80 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                <TabIcon id={currentScreen.id} />
                <span>{tabLabel}</span>
              </div>
              <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                {title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (activeIndex - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length;
                  onTabChange(SHOWCASE_SCREENS[prevIdx].id);
                }}
                aria-label={isBn ? 'আগের স্ক্রিন' : 'Previous screen'}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#1E3A8A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextIdx = (activeIndex + 1) % SHOWCASE_SCREENS.length;
                  onTabChange(SHOWCASE_SCREENS[nextIdx].id);
                }}
                aria-label={isBn ? 'পরের স্ক্রিন' : 'Next screen'}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#1E3A8A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {subScreens.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-500 mr-1">
                {isBn ? 'পোর্টাল মডিউল:' : 'Portal Views:'}
              </span>
              {subScreens.map((sub) => {
                const isSubActive = sub.id === activeSubScreen?.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setActiveSubScreenId(sub.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isSubActive
                        ? 'bg-[#1E3A8A] text-white shadow-xs'
                        : 'border border-blue-100 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/70'
                    }`}
                  >
                    {isBn ? sub.labelBn : sub.labelEn}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Side-by-Side Unobstructed Devices */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* LEFT (8 cols): Desktop Browser / Laptop Frame */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
                <Monitor className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>{isBn ? 'কম্পিউটার / ডেস্কটপ ভিউ' : 'Desktop / Web App View'}</span>
              </span>
              <button
                type="button"
                onClick={() => setLightboxDevice('desktop')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{isBn ? 'বড় করে দেখুন' : 'Zoom View'}</span>
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1220] shadow-xl shadow-blue-950/15">
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#0F172A] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <div className="mx-3 flex-1 max-w-sm truncate rounded-md bg-slate-800/90 px-3 py-1 text-center font-mono text-[11px] text-slate-300">
                  https://{displayedUrlPath}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxDevice('desktop')}
                  aria-label={isBn ? 'ডেস্কটপ স্ক্রিনশট জুম করুন' : 'Zoom desktop screenshot'}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Clickable Real Desktop Screenshot */}
              <button
                type="button"
                onClick={() => setLightboxDevice('desktop')}
                className="group relative aspect-[16/10] w-full bg-[#0B1220] flex items-center justify-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-zoom-in"
              >
                {!desktopFailed ? (
                  <img
                    key={displayedDesktopImage}
                    src={displayedDesktopImage}
                    alt={`${tabLabel} - Desktop`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setDesktopFailed(true)}
                    className="w-full h-full block object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                  />
                ) : (
                  <ScreenshotFallback device="desktop" label={tabLabel} isBn={isBn} />
                )}

                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  <span>{isBn ? 'ক্লিক করে বড় করুন' : 'Click to Zoom'}</span>
                </span>
              </button>
            </div>
          </div>

          {/* RIGHT (4 cols): Smartphone Mockup Frame (Side-by-Side, Never Overlapping) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="mb-2.5 flex w-full max-w-[270px] items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
                <Smartphone className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>{isBn ? 'মোবাইল অ্যাপ ভিউ' : 'Mobile App View'}</span>
              </span>
              <button
                type="button"
                onClick={() => setLightboxDevice('mobile')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{isBn ? 'জুম' : 'Zoom'}</span>
              </button>
            </div>

            <div className="w-full max-w-[260px] sm:max-w-[275px] rounded-[34px] border-[7px] border-[#0F172A] bg-[#0F172A] shadow-2xl shadow-blue-950/20 overflow-hidden ring-1 ring-slate-700/60">
              {/* Sleek Smartphone Notch Bar */}
              <div className="flex items-center justify-center bg-[#0F172A] py-2">
                <div className="h-1.5 w-16 rounded-full bg-slate-700" />
              </div>

              {/* Clickable Real Mobile Screenshot */}
              <button
                type="button"
                onClick={() => setLightboxDevice('mobile')}
                className={`group relative block w-full overflow-hidden rounded-b-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-zoom-in ${
                  currentScreen.surfaceTheme === 'light' ? 'bg-white' : 'bg-[#0B1220]'
                }`}
              >
                {!mobileFailed ? (
                  <img
                    key={displayedMobileImage}
                    src={displayedMobileImage}
                    alt={`${tabLabel} - Mobile`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setMobileFailed(true)}
                    className="w-full h-auto block object-contain max-h-[470px] mx-auto transition-transform duration-200 group-hover:scale-[1.015]"
                  />
                ) : (
                  <ScreenshotFallback device="mobile" label={tabLabel} isBn={isBn} />
                )}

                <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 whitespace-nowrap">
                  <Maximize2 className="h-3 w-3" />
                  <span>{isBn ? 'বড় করে দেখুন' : 'Inspect Full Screen'}</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. "নিজে লগইন করে লাইভ ডেমো দেখুন" Self-Test Live Demo Access Banner */}
      <div className="rounded-3xl border border-blue-200/90 bg-gradient-to-r from-[#EFF6FF] via-white to-[#F0F7FF] p-5 sm:p-6 lg:p-7 deenora-card-shadow">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Left Copy & Instant Credentials */}
          <div className="space-y-3">
            <div>
              <p className="text-xs font-bold text-[#2563EB]">
                {isBn ? 'সরাসরি ব্যবহার করে দেখুন' : 'Self-Test Live Demo'}
              </p>
              <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                {isBn
                  ? 'নিজে লগইন করে লাইভ ডেমো দেখুন'
                  : 'Log In Yourself & Explore the Live Demo'}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                {isBn
                  ? 'কোনো অপেক্ষা ছাড়াই নিচের ডেমো ইমেইল ও পাসওয়ার্ড দিয়ে সরাসরি দ্বীনোরা সফটওয়্যারে প্রবেশ করুন।'
                  : 'Test every module live right now using the demo email and password below.'}
              </p>
            </div>

            {/* Compact Copyable Credentials Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy('email', DEENORA_CONTACT.demoEmail)}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200/90 bg-white px-3 py-2 text-xs sm:text-[13px] font-semibold text-[#0F172A] hover:border-[#2563EB] transition-colors cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                <span className="text-slate-500">Email:</span>
                <span className="font-mono font-bold text-[#1E3A8A]">
                  {DEENORA_CONTACT.demoEmail}
                </span>
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('password', DEENORA_CONTACT.demoPassword)}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200/90 bg-white px-3 py-2 text-xs sm:text-[13px] font-semibold text-[#0F172A] hover:border-[#2563EB] transition-colors cursor-pointer"
              >
                <KeyRound className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                <span className="text-slate-500">Password:</span>
                <span className="font-mono font-bold text-[#1E3A8A]">
                  {DEENORA_CONTACT.demoPassword}
                </span>
                {copiedField === 'password' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                )}
              </button>
            </div>
          </div>

          {/* Right Direct Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <a
              href={DEENORA_CONTACT.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundClick('demo_click', {
                  label: 'showcase_live_demo',
                  location: 'software_showcase',
                  url: DEENORA_CONTACT.webAppUrl,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              <Globe className="h-4 w-4 shrink-0" />
              <span>{isBn ? 'লাইভ ডেমোতে লগইন করুন' : 'Login to Live Demo'}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>

            <a
              href={DEENORA_CONTACT.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-[#1E3A8A] hover:border-blue-400 hover:bg-[#F8FBFF] transition-colors whitespace-nowrap"
            >
              <Smartphone className="h-4 w-4 text-[#2563EB] shrink-0" />
              <span>{isBn ? 'Google Play অ্যাপ' : 'Google Play App'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 4. Full-Screen Zoom / Lightbox Modal */}
      {lightboxDevice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setLightboxDevice(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-3 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0F172A] shadow-2xl"
          >
            {/* Lightbox Top Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-xs font-bold text-blue-400">{tabLabel}</p>
                <h4 className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {title}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                {/* Switch between Desktop & Mobile right inside Lightbox */}
                <div className="inline-flex items-center rounded-xl bg-slate-800/90 p-1">
                  <button
                    type="button"
                    onClick={() => setLightboxDevice('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      lightboxDevice === 'desktop'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span>{isBn ? 'ডেস্কটপ' : 'Desktop'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxDevice('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      lightboxDevice === 'mobile'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>{isBn ? 'মোবাইল' : 'Mobile'}</span>
                  </button>
                </div>

                {/* Prev / Next Feature */}
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (activeIndex - 1 + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length;
                    onTabChange(SHOWCASE_SCREENS[prevIdx].id);
                  }}
                  aria-label={isBn ? 'আগের ফিচার' : 'Previous feature'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeIndex + 1) % SHOWCASE_SCREENS.length;
                    onTabChange(SHOWCASE_SCREENS[nextIdx].id);
                  }}
                  aria-label={isBn ? 'পরের ফিচার' : 'Next feature'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                {/* Close */}
                <button
                  type="button"
                  onClick={() => setLightboxDevice(null)}
                  aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Full-Resolution Screenshot Stage */}
            <div className="flex-1 overflow-auto bg-[#070C17] p-3 sm:p-6 flex flex-col items-center justify-center gap-4">
              {subScreens.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {subScreens.map((sub) => {
                    const isSubActive = sub.id === activeSubScreen?.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setActiveSubScreenId(sub.id)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          isSubActive
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                      >
                        {isBn ? sub.labelBn : sub.labelEn}
                      </button>
                    );
                  })}
                </div>
              )}
              <img
                src={
                  lightboxDevice === 'desktop'
                    ? displayedDesktopImage
                    : displayedMobileImage
                }
                alt={`${tabLabel} - ${lightboxDevice}`}
                loading="lazy"
                decoding="async"
                className={`rounded-2xl shadow-2xl border border-slate-800 object-contain ${
                  lightboxDevice === 'desktop'
                    ? 'max-h-[72vh] w-auto max-w-full'
                    : 'max-h-[75vh] w-auto max-w-[380px]'
                }`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
