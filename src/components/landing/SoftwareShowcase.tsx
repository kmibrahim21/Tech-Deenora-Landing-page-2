import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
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
  Grid2x2,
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
  Wifi,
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
  /** Incremented when user clicks an external feature highlight card so the 3D phone opens that screen directly */
  externalLaunchSignal?: number;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatIndex(num: number, lang: Language): string {
  const padded = String(num).padStart(2, '0');
  if (lang !== 'bn') return padded;
  return padded.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

/** Curated, harmonious squircle icon accents for the 13-app 3D Phone Launcher */
const APP_ICON_META: Record<
  ShowcaseTabId,
  { shortBn: string; shortEn: string; bg: string }
> = {
  dashboard: {
    shortBn: 'ড্যাশবোর্ড',
    shortEn: 'Dashboard',
    bg: 'from-[#2563EB] to-[#1D4ED8]',
  },
  students: {
    shortBn: 'শিক্ষার্থী',
    shortEn: 'Students',
    bg: 'from-[#0284C7] to-[#0369A1]',
  },
  communication: {
    shortBn: 'SMS ও কল',
    shortEn: 'SMS & Call',
    bg: 'from-[#4F46E5] to-[#3730A3]',
  },
  attendance: {
    shortBn: 'হাজিরা',
    shortEn: 'Attendance',
    bg: 'from-[#0D9488] to-[#0F766E]',
  },
  accounting: {
    shortBn: 'ফি ও হিসাব',
    shortEn: 'Accounts',
    bg: 'from-[#059669] to-[#047857]',
  },
  results: {
    shortBn: 'রেজাল্ট',
    shortEn: 'Results',
    bg: 'from-[#D97706] to-[#B45309]',
  },
  hifz: {
    shortBn: 'হিফজ সবক',
    shortEn: 'Hifz Log',
    bg: 'from-[#10B981] to-[#047857]',
  },
  hostel: {
    shortBn: 'হোস্টেল',
    shortEn: 'Hostel',
    bg: 'from-[#EA580C] to-[#C2410C]',
  },
  'live-chat': {
    shortBn: 'লাইভ চ্যাট',
    shortEn: 'Live Chat',
    bg: 'from-[#0EA5E9] to-[#0284C7]',
  },
  'question-bank': {
    shortBn: 'প্রশ্ন ব্যাংক',
    shortEn: 'Questions',
    bg: 'from-[#6366F1] to-[#4338CA]',
  },
  'parent-portal': {
    shortBn: 'অভিভাবক',
    shortEn: 'Parents',
    bg: 'from-[#1E40AF] to-[#1E3A8A]',
  },
  account: {
    shortBn: 'অ্যাকাউন্ট',
    shortEn: 'Settings',
    bg: 'from-[#475569] to-[#1E293B]',
  },
  'public-website': {
    shortBn: 'ওয়েবসাইট',
    shortEn: 'Website',
    bg: 'from-[#2563EB] to-[#0284C7]',
  },
};

function TabIcon({ id, className = 'h-4 w-4 shrink-0' }: { id: ShowcaseTabId; className?: string }) {
  switch (id) {
    case 'dashboard':
      return <LayoutDashboard className={className} />;
    case 'students':
      return <Users className={className} />;
    case 'communication':
      return <MessageSquare className={className} />;
    case 'attendance':
      return <ScanFace className={className} />;
    case 'accounting':
      return <Wallet className={className} />;
    case 'results':
      return <Award className={className} />;
    case 'hifz':
      return <BookOpen className={className} />;
    case 'hostel':
      return <Utensils className={className} />;
    case 'live-chat':
      return <MessageCircle className={className} />;
    case 'question-bank':
      return <FileQuestion className={className} />;
    case 'parent-portal':
      return <UserCheck className={className} />;
    case 'account':
      return <Building2 className={className} />;
    case 'public-website':
      return <Globe className={className} />;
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
        device === 'desktop' ? 'aspect-[16/10] w-full' : 'min-h-[410px] w-full'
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
  externalLaunchSignal = 0,
}: SoftwareShowcaseProps) {
  const isBn = lang === 'bn';
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'desktop'>('mobile');
  const [mobileScreenState, setMobileScreenState] = useState<'launcher' | 'screen'>('launcher');
  const [desktopFailed, setDesktopFailed] = useState(false);
  const [mobileFailed, setMobileFailed] = useState(false);
  const [lightboxDevice, setLightboxDevice] = useState<'desktop' | 'mobile' | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);
  const [activeSubScreenId, setActiveSubScreenId] = useState<string>('');

  const stageSectionRef = useRef<HTMLDivElement>(null);
  const chassisRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0, active: false });
  const isInViewRef = useRef(true);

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

  // When an external feature highlight card is clicked, open the live app screen inside the 3D device immediately
  useEffect(() => {
    if (externalLaunchSignal > 0) {
      setMobileScreenState('screen');
    }
  }, [externalLaunchSignal]);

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

  // Smooth 60fps lerped 3D mouse-tilt for the single 3D device chassis (desktop fine pointers only, paused off-screen)
  useEffect(() => {
    const stageEl = stageSectionRef.current;
    if (!stageEl || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    const restX = deviceMode === 'mobile' ? 4 : 2.5;
    const restY = deviceMode === 'mobile' ? -6 : 0;
    const cur = { rx: restX, ry: restY, gx: 50, gy: 30 };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.08 }
    );
    observer.observe(stageEl);

    let rafId = 0;
    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isInViewRef.current) return;

      const target = pointerTargetRef.current;
      const maxY = deviceMode === 'mobile' ? 9 : 4.5;
      const maxX = deviceMode === 'mobile' ? 6.5 : 3.5;

      const targetRy = target.active ? target.x * maxY : restY;
      const targetRx = target.active ? -target.y * maxX + 1.5 : restX;
      const targetGx = target.active ? 50 + target.x * 32 : 38;
      const targetGy = target.active ? 40 + target.y * 28 : 26;

      cur.rx += (targetRx - cur.rx) * 0.1;
      cur.ry += (targetRy - cur.ry) * 0.1;
      cur.gx += (targetGx - cur.gx) * 0.1;
      cur.gy += (targetGy - cur.gy) * 0.1;

      if (chassisRef.current) {
        chassisRef.current.style.transform = `rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
      }
      if (glareRef.current) {
        glareRef.current.style.opacity = target.active ? '0.9' : '0.45';
        glareRef.current.style.background = `radial-gradient(circle at ${cur.gx.toFixed(1)}% ${cur.gy.toFixed(1)}%, rgba(255,255,255,0.22), rgba(255,255,255,0) 58%)`;
      }
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [deviceMode]);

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

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerTargetRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
      active: true,
    };
  };

  const handleStagePointerLeave = () => {
    pointerTargetRef.current = { x: 0, y: 0, active: false };
  };

  const handleSelectModule = (id: ShowcaseTabId, openScreen = true) => {
    onTabChange(id);
    if (openScreen) {
      setMobileScreenState('screen');
    }
  };

  const handleStep = (delta: -1 | 1) => {
    const nextIdx =
      (activeIndex + delta + SHOWCASE_SCREENS.length) % SHOWCASE_SCREENS.length;
    onTabChange(SHOWCASE_SCREENS[nextIdx].id);
    setMobileScreenState('screen');
  };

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
    <div id="features-stage" ref={stageSectionRef} className="space-y-6 sm:space-y-8">
      {/* 1. UNIFIED 3D INTERACTIVE HARDWARE STAGE (Mobile 3D Phone ↔ Desktop 3D Monitor Toggle) */}
      <div className="relative overflow-hidden rounded-3xl border border-blue-100/90 bg-gradient-to-b from-[#F4F9FF] via-white to-[#EEF5FF]/85 p-4 sm:p-6 lg:p-8 deenora-hero-shadow">
        {/* Subtle studio radial ambient light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[540px] -translate-x-1/2 rounded-full bg-blue-400/12 blur-3xl"
        />

        {/* Top Bar: Device Mode Segmented Switcher + Clean Unboxed Metadata */}
        <div className="relative z-10 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-100/80 pb-4">
          <div
            role="tablist"
            aria-label={isBn ? 'ডিভাইস প্রিভিউ মোড' : 'Device preview mode'}
            className="inline-flex w-full sm:w-auto items-center rounded-xl border border-blue-100 bg-[#EFF6FF]/90 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={deviceMode === 'mobile'}
              onClick={() => setDeviceMode('mobile')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                deviceMode === 'mobile'
                  ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                  : 'text-[#1E3A8A] hover:bg-white/70'
              }`}
            >
              <Smartphone className="h-4 w-4 shrink-0" />
              <span>{isBn ? 'মোবাইল অ্যাপ (৩ডি)' : 'Mobile App (3D)'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={deviceMode === 'desktop'}
              onClick={() => setDeviceMode('desktop')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                deviceMode === 'desktop'
                  ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                  : 'text-[#1E3A8A] hover:bg-white/70'
              }`}
            >
              <Monitor className="h-4 w-4 shrink-0" />
              <span>{isBn ? 'ডেস্কটপ ওয়েব (৩ডি)' : 'Desktop Web (3D)'}</span>
            </button>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-slate-600">
            <span className="font-mono font-semibold text-slate-500 tabular-bengali">
              {formatIndex(activeIndex + 1, lang)} / {formatIndex(SHOWCASE_SCREENS.length, lang)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label={isBn ? 'আগের ফিচার' : 'Previous feature'}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#1E3A8A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label={isBn ? 'পরের ফিচার' : 'Next feature'}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-100 bg-white text-[#1E3A8A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* STAGE MODE A: OPTIMIZED 3D SMARTPHONE (IN-SCREEN 13-APP LAUNCHER) + DEDICATED MODULE DETAILS */}
        {deviceMode === 'mobile' ? (
          <div
            key="mobile-3d-view"
            className="animate-device-morph-in relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* LEFT / CENTER (5 cols): Flagship 3D Smartphone Hardware Pedestal */}
            <div
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="lg:col-span-5 flex flex-col items-center justify-center py-2 sm:py-3 device-3d-stage"
            >
              <div className="relative w-full max-w-[288px] sm:max-w-[304px]">
                {/* Soft grounded studio floor shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 left-1/2 h-8 w-[78%] -translate-x-1/2 rounded-full bg-slate-900/18 blur-xl"
                />

                {/* 3D Tilting Flagship Smartphone Chassis */}
                <div
                  ref={chassisRef}
                  className="device-3d-chassis phone-3d-shell relative rounded-[40px] border-[6px] border-[#0F172A] bg-[#0B1220] ring-1 ring-slate-500/60 overflow-hidden"
                >
                  {/* Slim physical side buttons */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[8px] top-24 h-9 w-[2.5px] rounded-l bg-slate-500/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[8px] top-36 h-9 w-[2.5px] rounded-l bg-slate-500/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[8px] top-28 h-12 w-[2.5px] rounded-r bg-slate-500/80"
                  />

                  {/* Dynamic Specular Glass Glare Overlay */}
                  <div
                    ref={glareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
                    style={{
                      opacity: 0.4,
                      background:
                        'radial-gradient(circle at 38% 26%, rgba(255,255,255,0.16), rgba(255,255,255,0) 56%)',
                    }}
                  />

                  {/* Authentic Status Bar + Slim Dynamic Island */}
                  <div className="relative z-20 flex items-center justify-between bg-[#090F1D] px-5 pt-2.5 pb-1.5 text-[10.5px] font-semibold text-slate-200 select-none">
                    <span className="tabular-bengali">{isBn ? '৯:৪১' : '9:41'}</span>
                    <div className="h-[17px] w-[76px] rounded-full bg-black ring-1 ring-slate-800/90 flex items-center justify-end pr-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-800 ring-1 ring-blue-900/70" />
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Wifi className="h-3 w-3" />
                      <span className="inline-block h-2.5 w-4 rounded-[3px] border border-slate-400 p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-emerald-400" />
                      </span>
                    </div>
                  </div>

                  {/* FIXED-HEIGHT PHONE VIEWPORT (Zero vertical jump between App Launcher & Live Screen) */}
                  <div className="relative h-[496px] sm:h-[516px] bg-[#0B1220] flex flex-col overflow-hidden">
                    {mobileScreenState === 'launcher' ? (
                      /* STATE 1: IN-PHONE 13-APP ICON GRID LAUNCHER (Dedicated Module Selector) */
                      <div
                        key="phone-launcher"
                        className="animate-launcher-zoom-back flex flex-1 flex-col justify-between bg-gradient-to-b from-[#0F182D] via-[#0C1427] to-[#080E1B] px-3 pt-2.5 pb-2.5"
                      >
                        <div className="flex-1 flex flex-col">
                          <div className="mb-2.5 flex items-center justify-between px-1">
                            <p className="font-display text-[12.5px] font-bold text-white leading-tight">
                              {isBn ? 'দ্বীনোরা অ্যাপ' : 'Deenora Apps'}
                            </p>
                            <span className="text-[10px] font-medium text-blue-300/90">
                              {isBn ? 'আইকনে ট্যাপ করুন' : 'Tap any icon'}
                            </span>
                          </div>

                          {/* Balanced 3-Column Tactile App Icon Grid (All 13 Modules) */}
                          <div
                            role="list"
                            aria-label={isBn ? 'ফোনের ভেতরে সব ফিচার আইকন' : 'In-phone feature icons'}
                            className="grid grid-cols-3 gap-x-1.5 gap-y-2 content-start"
                          >
                            {SHOWCASE_SCREENS.map((screen) => {
                              const meta = APP_ICON_META[screen.id];
                              const isSelected = screen.id === currentScreen.id;
                              return (
                                <button
                                  key={screen.id}
                                  type="button"
                                  onClick={() => handleSelectModule(screen.id, true)}
                                  className={`group flex flex-col items-center justify-center rounded-xl px-1 py-1.5 text-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                                    isSelected
                                      ? 'bg-blue-500/20 ring-1 ring-blue-400/60'
                                      : 'hover:bg-white/6 active:scale-95'
                                  }`}
                                >
                                  <span
                                    className={`flex h-10 w-10 items-center justify-center rounded-[13px] bg-gradient-to-br ${meta.bg} text-white shadow-md shadow-black/35 ring-1 ring-white/20 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:scale-105`}
                                  >
                                    <TabIcon id={screen.id} className="h-[18px] w-[18px]" />
                                  </span>
                                  <span className="mt-1 w-full truncate text-[10px] font-semibold leading-tight text-slate-200 group-hover:text-white">
                                    {isBn ? meta.shortBn : meta.shortEn}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Authentic Minimal OS Home Indicator */}
                        <div className="pt-2 flex justify-center">
                          <span className="h-1 w-24 rounded-full bg-slate-600/80" />
                        </div>
                      </div>
                    ) : (
                      /* STATE 2: FLOATING LIVE FEATURE SCREEN INSIDE THE 3D PHONE */
                      <div
                        key={`phone-screen-${currentScreen.id}-${activeSubScreen?.id ?? 'main'}`}
                        className="animate-app-float-in flex flex-1 min-h-0 flex-col bg-[#0B1220]"
                      >
                        {/* Slim In-Phone App Bar with Back-to-Launcher */}
                        <div className="flex shrink-0 items-center justify-between gap-1.5 border-b border-slate-800/90 bg-[#0F172A] px-2.5 py-1.5">
                          <button
                            type="button"
                            onClick={() => setMobileScreenState('launcher')}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 px-2 py-1 text-[10.5px] font-bold text-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <ArrowLeft className="h-3 w-3 shrink-0" />
                            <span>{isBn ? 'সব অ্যাপ' : 'Apps'}</span>
                          </button>

                          <span className="truncate text-[11px] font-bold text-white">
                            {isBn ? APP_ICON_META[currentScreen.id].shortBn : APP_ICON_META[currentScreen.id].shortEn}
                          </span>

                          <button
                            type="button"
                            onClick={() => setLightboxDevice('mobile')}
                            aria-label={isBn ? 'বড় করে দেখুন' : 'Inspect full screen'}
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Parent Portal Sub-Screen Switcher Inside Phone (Only for Parent Portal) */}
                        {subScreens.length > 0 && (
                          <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-slate-800/80 bg-[#0C1426] px-2 py-1.5">
                            {subScreens.map((sub) => {
                              const isSubActive = sub.id === activeSubScreen?.id;
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() => setActiveSubScreenId(sub.id)}
                                  className={`rounded-md px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                    isSubActive
                                      ? 'bg-[#2563EB] text-white'
                                      : 'bg-slate-800/80 text-slate-300 hover:text-white'
                                  }`}
                                >
                                  {isBn ? sub.labelBn : sub.labelEn}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Live Real Mobile Screenshot (Edge-to-edge inside fixed viewport) */}
                        <button
                          type="button"
                          onClick={() => setLightboxDevice('mobile')}
                          className={`group relative flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-zoom-in ${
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
                              referrerPolicy="no-referrer"
                              onError={() => setMobileFailed(true)}
                              className="h-full w-full block object-contain transition-transform duration-200 group-hover:scale-[1.015]"
                            />
                          ) : (
                            <ScreenshotFallback device="mobile" label={tabLabel} isBn={isBn} />
                          )}

                          <span className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1 text-[10.5px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 whitespace-nowrap">
                            <Maximize2 className="h-3 w-3" />
                            <span>{isBn ? 'বড় করে দেখুন' : 'Zoom Screen'}</span>
                          </span>
                        </button>

                        {/* Clean Single-Action OS Home Gesture Bar (Return to App Icon Grid) */}
                        <div className="flex shrink-0 items-center justify-center border-t border-slate-800/90 bg-[#090F1D] py-2">
                          <button
                            type="button"
                            onClick={() => setMobileScreenState('launcher')}
                            aria-label={isBn ? 'সব অ্যাপ আইকন গ্রিড দেখুন' : 'Return to app icon grid'}
                            className="group inline-flex flex-col items-center gap-1 px-6 py-0.5 cursor-pointer"
                          >
                            <span className="h-1 w-24 rounded-full bg-slate-500 group-hover:bg-blue-400 transition-colors" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT (7 cols): Clean Dedicated Active-Module Details Panel (Zero Duplicate Tabs) */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold text-[#2563EB]">
                  <TabIcon id={currentScreen.id} className="h-4 w-4" />
                  <span>{tabLabel}</span>
                </div>

                <h3 className="mt-2 font-display text-xl sm:text-2xl lg:text-[28px] font-bold text-[#0F172A] leading-snug text-balance">
                  {title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15.5px] text-slate-600 leading-relaxed max-w-xl">
                  {description}
                </p>
              </div>

              {/* Parent Portal Sub-Screens (Shown ONLY when Parent Portal is active) */}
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
                        onClick={() => {
                          setActiveSubScreenId(sub.id);
                          setMobileScreenState('screen');
                        }}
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

              {/* Focused Action Pair (No Duplicate Mode Switchers) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {mobileScreenState === 'launcher' ? (
                  <button
                    type="button"
                    onClick={() => setMobileScreenState('screen')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm shadow-blue-600/25 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Smartphone className="h-4 w-4 shrink-0" />
                    <span>{isBn ? 'ফোনে প্রিভিউ ওপেন করুন' : 'Open Live Preview'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setMobileScreenState('launcher')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Grid2x2 className="h-4 w-4 shrink-0" />
                    <span>{isBn ? 'ফোনের সব অ্যাপ মেনু' : 'Back to App Grid'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxDevice('mobile')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white hover:border-[#2563EB] hover:bg-[#EFF6FF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                  <span>{isBn ? 'বড় করে দেখুন' : 'Zoom Fullscreen'}</span>
                </button>
              </div>

              <p className="pt-3 border-t border-blue-100/80 text-xs sm:text-[13px] text-slate-500 leading-relaxed max-w-lg">
                {isBn
                  ? '৩ডি ফোনের স্ক্রিনের ভেতরের যেকোনো অ্যাপ আইকনে ট্যাপ করলে সেই মডিউলের আসল স্ক্রিন সরাসরি ভেসে উঠবে।'
                  : 'Tap any app icon directly inside the 3D smartphone screen to launch its live module preview.'}
              </p>
            </div>
          </div>
        ) : (
          /* STAGE MODE B: 3D FLOATING DESKTOP MONITOR / WEB APP VIEW WITH IN-FRAME SIDEBAR */
          <div key="desktop-3d-view" className="animate-device-morph-in relative z-10 space-y-5">
            {/* Active Module Context Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#2563EB]">
                  <TabIcon id={currentScreen.id} className="h-4 w-4" />
                  <span>{tabLabel}</span>
                </div>
                <h3 className="mt-1 font-display text-lg sm:text-2xl font-bold text-[#0F172A] leading-snug">
                  {title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxDevice('desktop')}
                className="self-start sm:self-end inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{isBn ? 'বড় করে দেখুন' : 'Zoom Fullscreen'}</span>
              </button>
            </div>

            {/* Mobile horizontal module strip when viewing Desktop mode on small screens */}
            <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1">
              {SHOWCASE_SCREENS.map((screen) => {
                const isSelected = screen.id === currentScreen.id;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => handleSelectModule(screen.id, true)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#2563EB] text-white'
                        : 'border border-blue-100 bg-white text-slate-700'
                    }`}
                  >
                    <TabIcon id={screen.id} className="h-3.5 w-3.5" />
                    <span>{isBn ? screen.labelBn : screen.labelEn}</span>
                  </button>
                );
              })}
            </div>

            {/* 3D Tilting Desktop Monitor Frame */}
            <div
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="device-3d-stage py-2"
            >
              <div
                ref={chassisRef}
                className="device-3d-chassis desktop-3d-shell relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0B1220]"
              >
                {/* Specular Glass Sheen */}
                <div
                  ref={glareRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
                  style={{
                    opacity: 0.35,
                    background:
                      'radial-gradient(circle at 42% 24%, rgba(255,255,255,0.14), rgba(255,255,255,0) 56%)',
                  }}
                />

                {/* Browser Top Bar */}
                <div className="flex items-center justify-between border-b border-slate-800 bg-[#0F172A] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <div className="mx-3 flex-1 max-w-md truncate rounded-md bg-slate-800/90 px-3 py-1 text-center font-mono text-[11px] text-slate-300">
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

                {/* Desktop Interior: In-Frame Left App Sidebar (lg+) + Live 16:10 Screenshot */}
                <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#0B1220]">
                  {/* In-Frame Clickable Module Sidebar */}
                  <div className="hidden lg:flex lg:col-span-3 flex-col border-r border-slate-800/90 bg-[#0D1526] p-2.5 space-y-1 max-h-[510px] overflow-y-auto">
                    <p className="px-2.5 py-1 text-[10.5px] font-bold text-slate-400">
                      {isBn ? 'মডিউল নেভিগেশন' : 'Module Navigation'}
                    </p>
                    {SHOWCASE_SCREENS.map((screen) => {
                      const isSelected = screen.id === currentScreen.id;
                      return (
                        <button
                          key={screen.id}
                          type="button"
                          onClick={() => handleSelectModule(screen.id, true)}
                          className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#2563EB] text-white shadow-sm'
                              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                          }`}
                        >
                          <TabIcon id={screen.id} className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{isBn ? screen.labelBn : screen.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Desktop Screenshot Viewport */}
                  <div className="lg:col-span-9 flex flex-col">
                    {subScreens.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800 bg-[#0D1526] px-3 py-2">
                        <span className="text-[11px] font-semibold text-slate-400 mr-1">
                          {isBn ? 'পোর্টাল ভিউ:' : 'Portal Views:'}
                        </span>
                        {subScreens.map((sub) => {
                          const isSubActive = sub.id === activeSubScreen?.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setActiveSubScreenId(sub.id)}
                              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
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
                          referrerPolicy="no-referrer"
                          onError={() => setDesktopFailed(true)}
                          className="animate-app-float-in w-full h-full block object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                        />
                      ) : (
                        <ScreenshotFallback device="desktop" label={tabLabel} isBn={isBn} />
                      )}

                      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3" />
                        <span>{isBn ? 'ক্লিক করে বড় করুন' : 'Click to Zoom'}</span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtle 3D Monitor Stand Shadow */}
              <div
                aria-hidden="true"
                className="mx-auto mt-3 h-3 w-40 rounded-full bg-slate-900/15 blur-md"
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. "নিজে লগইন করে লাইভ ডেমো দেখুন" Self-Test Live Demo Access Banner */}
      <div className="rounded-3xl border border-blue-200/90 bg-gradient-to-r from-[#EFF6FF] via-white to-[#F0F7FF] p-5 sm:p-6 lg:p-7 deenora-card-shadow">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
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

      {/* 3. Full-Screen Zoom / Lightbox Modal */}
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
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-xs font-bold text-blue-400">{tabLabel}</p>
                <h4 className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {title}
                </h4>
              </div>

              <div className="flex items-center gap-2">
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

                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label={isBn ? 'আগের ফিচার' : 'Previous feature'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label={isBn ? 'পরের ফিচার' : 'Next feature'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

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
                referrerPolicy="no-referrer"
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
