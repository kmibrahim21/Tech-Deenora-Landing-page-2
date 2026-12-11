import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  FileQuestion,
  Fingerprint,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  PhoneCall,
  Play,
  ReceiptText,
  Settings2,
  Utensils,
  X,
  Youtube,
} from 'lucide-react';
import {
  DEENORA_CONTACT,
  LANDING_CONTENT,
  type FeaturePreviewTab,
  type HeroBridgeItem,
  type Language,
  type StepItem,
} from '../data/landingContent';
import { type DeenoraPackage } from '../data/packages';
import { DeenoraLogo } from '../components/landing/DeenoraLogo';
import {
  CampusVideoThumbnail,
  OnboardingLaptopMockup,
} from '../components/landing/DeviceMockups';
import { BangladeshHeroDiorama } from '../components/landing/BangladeshHeroDiorama';
import { BangladeshNetworkMap } from '../components/landing/BangladeshNetworkMap';
import { type BangladeshDivisionId } from '../data/bangladeshDivisions';
import { VideoDemoModal } from '../components/landing/VideoDemoModal';
import { LiveDemoCard } from '../components/landing/LiveDemoCard';
import { LegalModal, type LegalDocType } from '../components/landing/LegalModal';
import { PricingSection } from '../components/landing/PricingSection';
import { SamplePdfsSection } from '../components/landing/SamplePdfsSection';
import { SoftwareShowcase } from '../components/landing/SoftwareShowcase';
import {
  AlpanaCornerAccent,
  AlpanaHeroArch,
  JamdaniDivider,
  NakshiStitchLine,
  RiverWaveDivider,
} from '../components/landing/BanglaHeritageMotifs';
import {
  SEO_LANDING_PAGES,
  SEO_LANDING_ROUTES,
  type SeoLandingRoute,
} from '../data/seoPages';
import { trackOutboundClick } from '../utils/analytics';

function BridgeIcon({ icon }: { icon: HeroBridgeItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'phone':
      return <PhoneCall className={cls} />;
    case 'sms':
      return <MessageSquare className={cls} />;
    case 'fingerprint':
      return <Fingerprint className={cls} />;
    case 'utensils':
      return <Utensils className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'receipt':
      return <ReceiptText className={cls} />;
  }
}

function SolutionGuideIcon({ route }: { route: SeoLandingRoute }) {
  const cls = 'h-5 w-5';
  switch (route) {
    case '/madrasa-management-software':
      return <Building2 className={cls} />;
    case '/hifz-sabak-tracker':
      return <BookOpen className={cls} />;
    case '/hostel-baburchi-management':
      return <Utensils className={cls} />;
    case '/voice-call-sms-whatsapp':
      return <PhoneCall className={cls} />;
    case '/question-bank-maker':
      return <FileQuestion className={cls} />;
    case '/school-coaching-software':
      return <Award className={cls} />;
  }
}

function StepIcon({ icon }: { icon: StepItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />;
    case 'settings':
      return <Settings2 className={cls} />;
    case 'rocket':
      return <CheckCircle2 className={cls} />;
  }
}

export interface LandingPageProps {
  lang?: Language;
  onChangeLang?: (lang: Language) => void;
  onNavigate?: (path: string) => void;
  onNavigatePrivacy?: () => void;
}

export function LandingPage({
  lang: controlledLang,
  onChangeLang,
  onNavigate,
  onNavigatePrivacy,
}: LandingPageProps) {
  const [internalLang, setInternalLang] = useState<Language>(controlledLang ?? 'bn');
  const lang = controlledLang ?? internalLang;
  const setLang = (next: Language) => {
    setInternalLang(next);
    onChangeLang?.(next);
  };
  const [activeNav, setActiveNav] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [legalModalDoc, setLegalModalDoc] = useState<LegalDocType>(null);
  const [openFaqId, setOpenFaqId] = useState<string>('faq-support');
  const [selectedPackage, setSelectedPackage] = useState<DeenoraPackage | null>(null);
  const [activeFeatureTab, setActiveFeatureTab] = useState<FeaturePreviewTab>('dashboard');
  const [selectedDivision, setSelectedDivision] = useState<'all' | BangladeshDivisionId>('all');
  const heroSectionRef = useRef<HTMLElement | null>(null);

  const copy = LANDING_CONTENT[lang];

  const toBnDigits = (val: number) =>
    String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] ?? d);

  const selectedPackageLabel = selectedPackage
    ? lang === 'bn'
      ? `প্যাকেজ #${toBnDigits(selectedPackage.package_no)} — ${selectedPackage.name} (৳${toBnDigits(selectedPackage.monthly_rate_bdt)}/মাস · ${selectedPackage.student_range})`
      : `Package #${selectedPackage.package_no} — ${selectedPackage.name_en} (৳${selectedPackage.monthly_rate_bdt}/mo · ${selectedPackage.student_range_en})`
    : null;

  useEffect(() => {
    const homeTitle =
      'Deenora (দিনোরা / দ্বীনোরা) — Madrasa & School Management Software Bangladesh';
    const homeDescription =
      'Deenora (দিনোরা / দ্বীনোরা) — কওমি, হিফজ, আলিয়া, স্কুল, কিন্ডারগার্টেন ও কোচিং ম্যানেজমেন্ট সফটওয়্যার। হাজিরা, হিসাব, ৩০ পারা হিফজ ট্র্যাকার, হোস্টেল ও বাবুর্চি হিসাব, সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB) এবং নিজস্ব ওয়েবসাইট। মাত্র ৫০৳/মাস থেকে শুরু।';
    const homeKeywords =
      'Deenora, দিনোরা, দ্বীনোরা, madrasa management software bangladesh, school management software bd, hifz tracker, বাবুর্চি হিসাব সফটওয়্যার, প্রশ্ন ব্যাংক';

    document.documentElement.lang = lang;
    document.title = homeTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://tech.deenora.app/';

    setMeta('meta[name="description"]', homeDescription);
    setMeta('meta[name="keywords"]', homeKeywords);
    setMeta('meta[property="og:type"]', 'website');
    setMeta('meta[property="og:url"]', 'https://tech.deenora.app/');
    setMeta('meta[property="og:title"]', homeTitle);
    setMeta('meta[property="og:description"]', homeDescription);
    setMeta('meta[name="twitter:title"]', homeTitle);
    setMeta('meta[name="twitter:description"]', homeDescription);
  }, [lang]);

  // Track active section smoothly while scrolling (handles nested #institutions and tall sections)
  useEffect(() => {
    const orderedCheckIds = [
      'demo-form',
      'pricing',
      'features',
      'institutions',
      'video-demo',
      'home',
    ];
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 120) {
        setActiveNav('demo-form');
        return;
      }

      const headerOffset = 150;
      for (const id of orderedCheckIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerOffset && rect.bottom > headerOffset) {
          setActiveNav(id);
          return;
        }
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Automatically collapse compact mobile drawer on scroll or viewport resize
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleDismiss = () => setMobileMenuOpen(false);
    window.addEventListener('scroll', handleDismiss, { passive: true, once: true });
    window.addEventListener('resize', handleDismiss, { passive: true, once: true });
    return () => {
      window.removeEventListener('scroll', handleDismiss);
      window.removeEventListener('resize', handleDismiss);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    setActiveNav(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBridgeClick = (targetTab: FeaturePreviewTab) => {
    setActiveFeatureTab(targetTab);
    scrollToSection('features');
  };

  const handleSelectPackage = (pkg: DeenoraPackage) => {
    setSelectedPackage(pkg);
    scrollToSection('demo-form');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#0F172A] flex flex-col">
      {/* 1. STICKY FROSTED SKY NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-blue-200/60 bg-[#F4F8FF]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Deenora Logo + Tagline */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xl"
          >
            <DeenoraLogo brandName={copy.brandName} tagline={copy.brandTagline} priority />
          </a>

          {/* Center: Pill-style active nav links (lg:flex for 1024px+ desktops) */}
          <nav
            aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full border border-blue-100/90 bg-[#F8FBFF] p-1"
          >
            {copy.nav.map((item) => {
              const isPrivacy = item.id === 'privacy';
              const isBlog = item.id === 'blog';
              const isRouteLink = isPrivacy || isBlog;
              const routePath = isPrivacy ? '/privacy' : '/blog';
              const isActive = !isRouteLink && activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={isRouteLink ? routePath : `#${item.id}`}
                  onClick={(e) => {
                    if (isBlog) {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('/blog');
                      }
                      return;
                    }
                    if (isPrivacy) {
                      if (onNavigatePrivacy) {
                        e.preventDefault();
                        onNavigatePrivacy();
                      }
                      return;
                    }
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                      : 'text-slate-700 hover:text-[#2563EB] hover:bg-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Language Switcher + Free Demo */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-full border border-blue-100 bg-[#F0F7FF] p-0.5"
              role="group"
              aria-label={lang === 'bn' ? 'ভাষা পরিবর্তন' : 'Language switcher'}
            >
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-white text-[#1E3A8A] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                বাং
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#1E3A8A] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('demo-form')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs xl:text-[13.5px] font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.ctaDemo}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="md:hidden rounded-full border border-blue-100 bg-[#F0F7FF] px-3 py-1.5 text-xs font-bold text-[#1E3A8A] cursor-pointer"
              aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
            >
              {lang === 'bn' ? 'EN' : 'বাং'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'bn' ? 'মেনু খুলুন' : 'Toggle menu'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-[#F8FBFF] text-[#1E3A8A] hover:bg-blue-50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200/80 bg-white/98 backdrop-blur-md px-4 pt-2.5 pb-3.5 shadow-md">
            <nav className="grid grid-cols-2 gap-1.5">
              {copy.nav.map((item) => {
                const isPrivacy = item.id === 'privacy';
                const isBlog = item.id === 'blog';
                const isRouteLink = isPrivacy || isBlog;
                const routePath = isPrivacy ? '/privacy' : '/blog';
                const isActive = !isRouteLink && activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={isRouteLink ? routePath : `#${item.id}`}
                    onClick={(e) => {
                      if (isBlog) {
                        setMobileMenuOpen(false);
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate('/blog');
                        }
                        return;
                      }
                      if (isPrivacy) {
                        setMobileMenuOpen(false);
                        if (onNavigatePrivacy) {
                          e.preventDefault();
                          onNavigatePrivacy();
                        }
                        return;
                      }
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F8FBFF] text-slate-700 hover:bg-blue-50'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-2.5 md:hidden">
              <button
                type="button"
                onClick={() => scrollToSection('demo-form')}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-[13px] font-semibold text-white cursor-pointer"
              >
                <span>{copy.ctaDemo}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. SOFT SKY EDITORIAL WATERCOLOR HERO SECTION + ELEVATED ALPANA HORIZON */}
        <section
          id="home"
          ref={heroSectionRef}
          className="relative overflow-hidden bg-gradient-to-b from-[#E7F1FF] via-[#EFF6FF] to-[#E5EFFD] pt-4 pb-8 sm:pt-6 sm:pb-12 lg:pt-7"
        >
          <AlpanaCornerAccent className="pointer-events-none absolute right-2 top-2 h-32 w-32 text-[#2563EB] opacity-[0.09]" />
          <AlpanaCornerAccent className="pointer-events-none absolute left-2 top-2 h-32 w-32 -scale-x-100 text-[#2563EB] opacity-[0.09]" />

          {/* Clean Editorial Hero Copy */}
          <div className="relative z-20 mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pb-0">
            <div className="mx-auto max-w-5xl text-center space-y-3.5 sm:space-y-4">
              {/* Top Trust Line */}
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] shadow-2xs">
                <span className="tabular-bengali">{copy.hero.topBadge}</span>
              </div>

              {/* Bold 2-Tone Headline — larger commanding scale on desktop */}
              <h1 className="font-display text-[32px] sm:text-[46px] lg:text-[62px] xl:text-[68px] font-bold leading-[1.14] tracking-tight text-[#0F172A] text-balance">
                {copy.hero.headlinePrefix}{' '}
                <span className="text-[#2563EB]">{copy.hero.headlineHighlight}</span>
              </h1>

              {/* Subtitle */}
              <p className="mx-auto max-w-2xl text-[14.5px] sm:text-base lg:text-[17.5px] leading-relaxed text-slate-600">
                {copy.hero.subtitle}
              </p>

              {/* 4 Crisp Checkmarks */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-x-5 gap-y-2">
                {copy.hero.checks.map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#1E3A8A]"
                  >
                    <span className="flex h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                      <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Hero CTAs + Play Store Button (Row 1: 2 Primary Buttons on mobile, Row 2: Centered Play Store) */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2.5 rounded-full bg-[#2563EB] px-4 py-2.5 sm:px-6 sm:py-3.5 text-[12.5px] sm:text-[15px] font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-[#1D4ED8] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-white shrink-0" />
                    <span>{copy.hero.primaryCta}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('demo-form')}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2.5 sm:px-6 sm:py-3.5 text-[12.5px] sm:text-[15px] font-semibold text-[#1E3A8A] shadow-2xs hover:border-blue-300 hover:bg-[#F8FBFF] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{copy.hero.secondaryCta}</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#2563EB] shrink-0" />
                  </button>
                </div>

                <a
                  href={DEENORA_CONTACT.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={lang === 'bn' ? 'Google Play থেকে ডাউনলোড করুন' : 'Get it on Google Play'}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 sm:gap-2.5 rounded-full bg-[#0F172A] px-5 py-2 sm:px-5 sm:py-2.5 text-white shadow-sm hover:bg-[#1E293B] transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 sm:h-6 sm:w-6 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      fill="#4285F4"
                      d="M3.61 1.814L13.793 12 3.61 22.186a1.77 1.77 0 0 1-.46-1.2V3.014c0-.463.175-.886.46-1.2z"
                    />
                    <path
                      fill="#34A853"
                      d="M17.278 8.515L13.793 12 3.61 1.814c.385-.343.954-.455 1.503-.143l12.165 6.844z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M21.028 10.625c.93.523.93 1.827 0 2.35l-3.75 2.11L13.793 12l3.485-3.485 3.75 2.11z"
                    />
                    <path
                      fill="#EA4335"
                      d="M13.793 12l3.485 3.485-12.165 6.844c-.549.312-1.118.2-1.503-.143L13.793 12z"
                    />
                  </svg>
                  <span className="flex flex-col text-left leading-none">
                    <span className="text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-wider text-slate-300">
                      {lang === 'bn' ? 'অ্যান্ড্রয়েড অ্যাপ' : 'GET IT ON'}
                    </span>
                    <span className="mt-0.5 font-display text-[12px] sm:text-[14.5px] font-bold tracking-tight text-white">
                      Google Play
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Elevated Alpana Horizon Arch + Lightweight Editorial Watercolor Bangladesh Panorama */}
          <div className="relative z-10 w-full -mt-5 sm:-mt-10 lg:-mt-14">
            <AlpanaHeroArch className="mx-auto -mb-10 sm:-mb-16 lg:-mb-20 h-20 sm:h-28 lg:h-32 w-[92%] max-w-3xl text-[#2563EB]/25" />
            <BangladeshHeroDiorama heroSectionRef={heroSectionRef} />
          </div>

          {/* Seamless bottom atmospheric transition into Section 2 (#FAF7F0) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#FAF7F0]"
          />
        </section>

        {/* FLOATING 6-ICON BRIDGE BAR OVERLAPPING HERO TRANSITION INTO SECTION 2 (#FAF7F0) */}
        <section
          aria-label={lang === 'bn' ? 'প্রধান সুবিধাসমূহ' : 'Key highlights'}
          className="relative z-30 bg-[#FAF7F0]"
        >
          <div className="relative -mt-10 sm:-mt-14 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-blue-200/70 bg-white/95 backdrop-blur-sm p-3 sm:p-4 deenora-bridge-shadow">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/70">
                {copy.hero.bridgeItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleBridgeClick(item.targetTab)}
                    className="group flex flex-col items-center text-center px-3 py-3 sm:py-2.5 rounded-2xl hover:bg-[#F3F8FF] transition-colors cursor-pointer"
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${item.accent} mb-2 transition-transform duration-150 group-hover:-translate-y-0.5`}
                    >
                      <BridgeIcon icon={item.icon} />
                    </span>
                    <span className="font-display text-sm font-bold text-[#0F172A] leading-snug">
                      {item.title}
                    </span>
                    <span className="mt-0.5 text-xs text-slate-500 leading-snug">
                      {item.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <JamdaniDivider className="mt-7 sm:mt-9" />
          </div>
        </section>

        {/* SECTION 2: ABOUT & VIDEO DEMO — SOFT WARM IVORY / PARCHMENT CREAM (#FAF7F0) */}
        <section id="video-demo" className="relative overflow-hidden py-12 sm:py-16 bg-[#FAF7F0]">
          <AlpanaCornerAccent className="pointer-events-none absolute right-2 bottom-2 h-36 w-36 text-[#2563EB]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
              {/* Left (5 cols): Dashboard Screenshot Thumbnail + Clean Caption Below */}
              <div className="lg:col-span-5">
                <CampusVideoThumbnail
                  badgeText={copy.about.videoBadge}
                  durationText={copy.about.videoDuration}
                  videoTitle={copy.about.videoTitle}
                  onPlay={() => setVideoModalOpen(true)}
                />
                <p className="mt-3 text-center lg:text-left text-xs sm:text-sm font-medium text-slate-500">
                  {copy.about.videoTitle}
                </p>
              </div>

              {/* Right (7 cols): About Narrative + Hairline-Divided Metric Strip */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#2563EB] tracking-wide">
                    {copy.about.kicker}
                  </p>
                  <NakshiStitchLine className="mt-2 h-2 w-28 text-[#2563EB]" />
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight text-[#0F172A] text-balance">
                    {copy.about.titlePrefix}{' '}
                    <span className="text-[#2563EB]">{copy.about.titleHighlight}</span>
                  </h2>
                </div>

                <div className="space-y-3 text-[15px] leading-relaxed text-slate-600 max-w-2xl">
                  {copy.about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="rounded-2xl border border-amber-200/70 bg-white/90 px-4 py-3 text-xs sm:text-sm font-medium text-[#1E3A8A] leading-relaxed max-w-2xl deenora-card-shadow">
                  {copy.about.yearRoundNote}
                </div>

                {/* Minimalist Hairline-Divided Metric Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-stone-300/70 divide-y sm:divide-y-0 sm:divide-x divide-stone-300/70 py-3.5">
                  {copy.about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="px-3 py-2 sm:py-1 first:pl-0 last:pr-0 text-center sm:text-left"
                    >
                      <p className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tabular-bengali leading-tight">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-600 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('demo-form')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <span>{copy.about.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: BANGLADESH NETWORK MAP — SOFT RIVER-DELTA MINT (#EDF7F3) BAND */}
        <section
          id="institutions"
          className="scroll-mt-20 relative bg-[#EDF7F3]"
        >
          <RiverWaveDivider className="bg-gradient-to-b from-[#FAF7F0] to-[#EDF7F3] py-1" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <BangladeshNetworkMap
              lang={lang}
              selectedDivision={selectedDivision}
              onSelectDivision={setSelectedDivision}
            />
          </div>
          <RiverWaveDivider flip className="bg-gradient-to-b from-[#F2F4FC] to-[#EDF7F3] py-1" />
        </section>

        {/* SECTION 4: SOFTWARE SHOWCASE — SOFT LAVENDER-INDIGO STUDIO (#F2F4FC) */}
        <section
          id="features"
          className="relative py-12 sm:py-16 bg-[#F2F4FC] overflow-hidden"
        >
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-9 sm:mb-10">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB]">{copy.features.kicker}</p>
              <NakshiStitchLine className="mx-auto mt-2.5 h-2 w-32 text-[#2563EB]" />
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                {copy.features.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {copy.features.subtitle}
              </p>
            </div>

            {/* 3D Interactive Single-Device Showcase (3D Mobile Phone App Launcher ↔ 3D Desktop Monitor) */}
            <SoftwareShowcase
              lang={lang}
              activeTab={activeFeatureTab}
              onTabChange={setActiveFeatureTab}
            />

            {/* Lightweight 2x3 Editorial Solution Strip (All 6 Dedicated SEO Routes) */}
            <div className="mt-10">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                  {lang === 'bn' ? 'বিশেষায়িত সলিউশন গাইড' : 'Specialized Solution Guides'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  {lang === 'bn'
                    ? 'প্রতিষ্ঠানের ধরন অনুযায়ী বিস্তারিত মডিউল গাইড দেখুন'
                    : 'Explore in-depth solution guides tailored to your campus'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {SEO_LANDING_ROUTES.map((seoRoute) => {
                  const seoItem = SEO_LANDING_PAGES[seoRoute];
                  const label = lang === 'bn' ? seoItem.shortLabelBn : seoItem.shortLabelEn;
                  const highlightsSummary = (
                    lang === 'bn' ? seoItem.highlightsBn : seoItem.highlightsEn
                  )
                    .slice(0, 2)
                    .join(' · ');

                  return (
                    <a
                      key={seoRoute}
                      href={seoRoute}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(seoRoute);
                        }
                      }}
                      className="group flex items-center justify-between gap-3.5 rounded-2xl border border-indigo-200/70 bg-white/95 p-4 hover:border-blue-300 hover:bg-white transition-colors deenora-card-shadow"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors">
                          <SolutionGuideIcon route={seoRoute} />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display text-[14.5px] font-bold text-[#0F172A] leading-snug group-hover:text-[#1D4ED8] transition-colors">
                            {label}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-500 truncate">
                            {highlightsSummary}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#2563EB] transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Jamdani Divider transitioning from #F2F4FC into Soft Sage Gallery (#EFF6EE) */}
        <JamdaniDivider className="py-2 bg-gradient-to-b from-[#F2F4FC] to-[#EFF6EE]" />

        {/* SECTION 5: SAMPLE PDFS — SOFT SAGE PAPER GALLERY (#EFF6EE) */}
        <SamplePdfsSection lang={lang} />

        {/* Jamdani Divider transitioning from #EFF6EE into Soft Warm Cream-Peach (#FCF5EE) */}
        <JamdaniDivider className="py-2 bg-gradient-to-b from-[#EFF6EE] to-[#FCF5EE]" />

        {/* SECTION 6: HOW IT WORKS — SOFT WARM APRICOT-CREAM (#FCF5EE) */}
        <section className="py-12 sm:py-16 bg-[#FCF5EE]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              {/* Left: Clean Laptop Checklist Mockup (3 Matching Steps) */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <OnboardingLaptopMockup
                  header={copy.howItWorks.checklistHeader}
                  items={copy.howItWorks.checklistItems}
                  lang={lang}
                />
              </div>

              {/* Right: Heading + Clean Horizontal Timeline Rail */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="text-center lg:text-left mb-10">
                  <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
                    {copy.howItWorks.kicker}
                  </p>
                  <NakshiStitchLine className="mx-auto lg:mx-0 mt-2 h-2 w-28 text-[#2563EB]" />
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                    {copy.howItWorks.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                    {copy.howItWorks.subtitle}
                  </p>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
                  {/* Continuous Horizontal Dashed Timeline Rail on sm+ */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute top-7 left-[16%] right-[16%] border-t border-dashed border-orange-300/80 z-0"
                  />

                  {copy.howItWorks.steps.map((step) => (
                    <div key={step.stepNumber} className="relative z-10 flex flex-col items-center sm:items-start text-center sm:text-left">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-200/80 bg-white text-[#2563EB] deenora-card-shadow">
                          <StepIcon icon={step.icon} />
                        </div>
                        <span className="font-display text-sm font-bold text-[#2563EB] tabular-bengali bg-[#FCF5EE] px-1.5">
                          {step.stepNumber}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-base sm:text-[17px] font-bold text-[#0F172A]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {step.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Jamdani Divider transitioning from #FCF5EE into Soft Glacial Sky (#EDF5FB) */}
        <JamdaniDivider className="py-2 bg-gradient-to-b from-[#FCF5EE] to-[#EDF5FB]" />

        {/* SECTION 7: TESTIMONIALS — SOFT GLACIAL SKY-BLUE (#EDF5FB) */}
        <section className="relative overflow-hidden py-12 sm:py-16 bg-[#EDF5FB]">
          <AlpanaCornerAccent className="pointer-events-none absolute right-0 top-0 h-32 w-32 text-[#2563EB]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-10">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
                {copy.testimonials.kicker}
              </p>
              <NakshiStitchLine className="mx-auto mt-2.5 h-2 w-32 text-[#2563EB]" />
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A]">
                {copy.testimonials.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                {copy.testimonials.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {copy.testimonials.items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-sky-200/80 bg-white/95 p-6 deenora-card-shadow"
                >
                  <div>
                    {/* Subtle Royal-Blue Jamdani Editorial Quote Mark */}
                    <svg
                      viewBox="0 0 36 28"
                      fill="none"
                      aria-hidden="true"
                      className="h-6 w-8 text-[#2563EB]/30"
                    >
                      <path
                        d="M14.4 4.5C9.4 6.2 6.2 10.1 5.9 15.2H13.5V26H2.2V16.8C2.2 8.7 6.8 3.2 14.4 1.5V4.5ZM33.2 4.5C28.2 6.2 25 10.1 24.7 15.2H32.3V26H21V16.8C21 8.7 25.6 3.2 33.2 1.5V4.5Z"
                        fill="currentColor"
                      />
                    </svg>
                    <p className="mt-3 text-[14.5px] sm:text-[15px] leading-relaxed text-slate-700">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-4">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200/70 bg-[#EFF6FF] font-display text-sm font-bold text-[#1E3A8A]"
                    >
                      {item.initials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-[15px] font-bold text-[#0F172A] leading-snug">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600 leading-snug">
                        {`${item.designation}, ${item.institution}`}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#2563EB]">
                        {item.district}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Jamdani Divider transitioning from #EDF5FB into Soft Pearl Lilac (#F7F3FA) */}
        <JamdaniDivider className="py-2 bg-gradient-to-b from-[#EDF5FB] to-[#F7F3FA]" />

        {/* SECTION 8: PRICING — SOFT PEARL LILAC (#F7F3FA) */}
        <PricingSection lang={lang} onSelectPackage={handleSelectPackage} />

        {/* Jamdani Divider transitioning from #F7F3FA into Soft Seafoam Aqua (#EEF7F6) */}
        <JamdaniDivider className="py-2 bg-gradient-to-b from-[#F7F3FA] to-[#EEF7F6]" />

        {/* SECTION 9: FAQ & LIVE DEMO — SOFT SEAFOAM AQUA (#EEF7F6) */}
        <section
          id="demo-form"
          className="relative py-12 sm:py-16 bg-[#EEF7F6]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-10">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB]">{copy.demoFaq.kicker}</p>
              <NakshiStitchLine className="mx-auto mt-2.5 h-2 w-32 text-[#2563EB]" />
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                {copy.demoFaq.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {copy.demoFaq.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Clean Hairline-Separated Minimal Accordion Rows */}
              <div className="lg:col-span-6">
                <h3 className="font-display text-xl font-bold text-[#0F172A] mb-4">
                  {copy.demoFaq.faqTitle}
                </h3>

                <div className="border-y border-teal-200/80 divide-y divide-teal-200/80">
                  {copy.demoFaq.faqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div key={faq.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer group"
                        >
                          <span className="font-display text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug group-hover:text-[#2563EB] transition-colors">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="pb-4 text-sm leading-relaxed text-slate-600">
                            <p>{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Single Canonical LiveDemoCard */}
              <div className="lg:col-span-6">
                <LiveDemoCard
                  lang={lang}
                  selectedPackage={selectedPackageLabel}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10A: WARM BANGLADESHI HUMAN SUPPORT PRE-FOOTER BANNER */}
        <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 bg-[#EEF7F6]">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] px-6 py-9 sm:px-10 sm:py-11 text-white deenora-hero-shadow">
            <AlpanaCornerAccent className="pointer-events-none absolute -right-2 -top-2 h-32 w-32 text-white" />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center md:text-left">
                <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/12 border border-white/20">
                  <PhoneCall className="h-6 w-6 text-sky-100" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-sky-200 tabular-bengali">
                    {lang === 'bn'
                      ? 'সরাসরি বাংলা অনবোর্ডিং ও হেল্পলাইন · সকাল ৯টা – রাত ১০টা'
                      : 'Direct Bangla Onboarding & Helpline · 9 AM – 10 PM'}
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                    {copy.preFooter.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-blue-100 tabular-bengali">
                    {lang === 'bn'
                      ? 'আমাদের টিম ফোনে ও স্ক্রিন-শেয়ারে আপনার প্রতিষ্ঠান সেটআপ করে দেবে — হেল্পলাইন: +৮৮০ ১৬২৯-৭৮০২৯৭'
                      : 'Our human team guides your full institution setup via phone & screen-share — Helpline: +880 1629-780297'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <a
                  href={DEENORA_CONTACT.phoneHref}
                  onClick={() =>
                    trackOutboundClick('call_click', {
                      label: 'prefooter_helpline',
                      location: 'prefooter',
                      url: DEENORA_CONTACT.phoneHref,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-3 text-sm font-bold text-white hover:bg-white/25 transition-colors whitespace-nowrap tabular-bengali"
                >
                  <Phone className="h-4 w-4 text-sky-200 shrink-0" />
                  <span>{lang === 'bn' ? '+৮৮০ ১৬২৯-৭৮০২৯৭' : '+880 1629-780297'}</span>
                </a>
                <a
                  href={DEENORA_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackOutboundClick('whatsapp_click', {
                      label: 'prefooter_whatsapp',
                      location: 'prefooter',
                      url: DEENORA_CONTACT.whatsappHref,
                    })
                  }
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm sm:text-[15px] font-bold text-[#1E3A8A] shadow-sm hover:bg-blue-50 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{lang === 'bn' ? 'WhatsApp সাপোর্ট' : 'WhatsApp Support'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10B. COMPACT & CENTERED DEEP NAVY FOOTER (#0F172A) */}
      <footer className="bg-[#0F172A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-7 sm:pt-12 sm:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 pb-8 border-b border-slate-800/90 items-start">
            {/* Brand Column */}
            <div className="lg:col-span-3 flex flex-col items-center text-center lg:items-start lg:text-left space-y-3.5">
              <DeenoraLogo
                brandName={copy.brandName}
                tagline={copy.brandTagline}
                variant="dark"
              />
              <p className="text-xs sm:text-sm leading-relaxed text-slate-400 max-w-xs">
                {copy.footer.description}
              </p>

              {/* Direct Social, WhatsApp, Call & YouTube Links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5">
                <a
                  href={DEENORA_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.footer.whatsappLabel}
                  title={copy.footer.whatsappLabel}
                  onClick={() =>
                    trackOutboundClick('whatsapp_click', {
                      label: 'footer_social_whatsapp',
                      location: 'footer',
                      url: DEENORA_CONTACT.whatsappHref,
                    })
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800/90 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={DEENORA_CONTACT.phoneHref}
                  aria-label={copy.footer.helplineLabel}
                  title={copy.footer.helplineDisplay}
                  onClick={() =>
                    trackOutboundClick('call_click', {
                      label: 'footer_social_phone',
                      location: 'footer',
                      url: DEENORA_CONTACT.phoneHref,
                    })
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800/90 text-sky-400 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={DEENORA_CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.footer.youtubeLabel}
                  title={copy.footer.youtubeLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800/90 text-rose-400 hover:bg-rose-600 hover:text-white transition-colors"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href={DEENORA_CONTACT.emailHref}
                  aria-label={copy.footer.emailLabel}
                  title={DEENORA_CONTACT.email}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800/90 text-blue-300 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links, Solutions & Resources */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6 mx-auto w-full max-w-xl lg:max-w-none text-center sm:text-left">
              <div>
                <h3 className="font-display text-sm font-bold text-white mb-3">
                  {copy.footer.quickLinksTitle}
                </h3>
                <ul className="space-y-2 text-[13px] sm:text-sm">
                  {copy.nav.map((item) => {
                    const isPrivacy = item.id === 'privacy';
                    const isBlog = item.id === 'blog';
                    const isRouteLink = isPrivacy || isBlog;
                    const routePath = isPrivacy ? '/privacy' : '/blog';
                    return (
                      <li key={item.id}>
                        <a
                          href={isRouteLink ? routePath : `#${item.id}`}
                          onClick={(e) => {
                            if (isBlog) {
                              if (onNavigate) {
                                e.preventDefault();
                                onNavigate('/blog');
                              }
                              return;
                            }
                            if (isPrivacy) {
                              if (onNavigatePrivacy) {
                                e.preventDefault();
                                onNavigatePrivacy();
                              }
                              return;
                            }
                            e.preventDefault();
                            scrollToSection(item.id);
                          }}
                          className="text-slate-400 hover:text-white transition-colors"
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-white mb-3">
                  {lang === 'bn' ? 'সলিউশনসমূহ' : 'Solutions'}
                </h3>
                <ul className="space-y-2 text-[13px] sm:text-sm">
                  {SEO_LANDING_ROUTES.map((seoRoute) => {
                    const seoItem = SEO_LANDING_PAGES[seoRoute];
                    return (
                      <li key={seoRoute}>
                        <a
                          href={seoRoute}
                          onClick={(e) => {
                            if (onNavigate) {
                              e.preventDefault();
                              onNavigate(seoRoute);
                            }
                          }}
                          className="text-slate-400 hover:text-white transition-colors"
                        >
                          {lang === 'bn' ? seoItem.shortLabelBn : seoItem.shortLabelEn}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-display text-sm font-bold text-white mb-3">
                  {copy.footer.resourcesTitle}
                </h3>
                <ul className="space-y-2 text-[13px] sm:text-sm">
                  {copy.footer.resources.map((res) => {
                    const isRoute = res.href.startsWith('/');
                    return (
                      <li key={res.label}>
                        <a
                          href={res.href}
                          onClick={(e) => {
                            if (isRoute) {
                              if (onNavigate) {
                                e.preventDefault();
                                onNavigate(res.href);
                              }
                              return;
                            }
                            e.preventDefault();
                            scrollToSection(res.href.replace('#', ''));
                          }}
                          className="text-slate-400 hover:text-white transition-colors"
                        >
                          {res.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Upgraded Contact & Helpline Card */}
            <div className="lg:col-span-3 mx-auto w-full max-w-md lg:max-w-none">
              <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-900/50 p-4 sm:p-5 space-y-3.5 text-center lg:text-left">
                <div className="flex flex-col items-center lg:items-start">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    {copy.footer.contactTitle}
                  </p>
                  <a
                    href={DEENORA_CONTACT.phoneHref}
                    onClick={() =>
                      trackOutboundClick('call_click', {
                        label: 'footer_helpline_number',
                        location: 'footer',
                        url: DEENORA_CONTACT.phoneHref,
                      })
                    }
                    className="mt-1 inline-flex items-center gap-2 font-display text-xl font-bold text-white hover:text-sky-300 transition-colors tabular-bengali"
                  >
                    <PhoneCall className="h-4 w-4 text-sky-400 shrink-0" />
                    <span>{copy.footer.helplineDisplay}</span>
                  </a>
                  <p className="mt-0.5 text-[11.5px] text-slate-400">{copy.footer.helplineHours}</p>
                </div>

                {/* Quick Action Call + WhatsApp Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={DEENORA_CONTACT.phoneHref}
                    onClick={() =>
                      trackOutboundClick('call_click', {
                        label: 'footer_call_button',
                        location: 'footer',
                        url: DEENORA_CONTACT.phoneHref,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{lang === 'bn' ? 'কল করুন' : 'Call Now'}</span>
                  </a>
                  <a
                    href={DEENORA_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackOutboundClick('whatsapp_click', {
                        label: 'footer_whatsapp_button',
                        location: 'footer',
                        url: DEENORA_CONTACT.whatsappHref,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600/95 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Email & Address */}
                <div className="border-t border-slate-800/90 pt-3 space-y-2 text-xs text-slate-400">
                  <a
                    href={DEENORA_CONTACT.emailHref}
                    className="flex items-center justify-center lg:justify-start gap-2 text-slate-300 hover:text-white transition-colors break-all"
                  >
                    <Mail className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                    <span>{DEENORA_CONTACT.email}</span>
                  </a>
                  <p className="flex items-start justify-center lg:justify-start gap-2 leading-relaxed">
                    <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>{copy.footer.address}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Centered Bottom Legal & Copyright Row */}
          <div className="pt-5 flex flex-col items-center justify-center text-center gap-2 text-xs text-slate-400">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>{copy.footer.copyright}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <a
                href="/privacy"
                onClick={(e) => {
                  if (onNavigatePrivacy) {
                    e.preventDefault();
                    onNavigatePrivacy();
                  }
                }}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {copy.footer.privacy}
              </a>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <button
                type="button"
                onClick={() => setLegalModalDoc('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {copy.footer.terms}
              </button>
            </div>
            <p className="text-[11.5px] text-slate-500 font-medium">{copy.footer.madeWith}</p>
          </div>
        </div>
      </footer>

      {/* Real Deenora YouTube Video Tutorials Modal */}
      <VideoDemoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        onBookDemo={() => scrollToSection('demo-form')}
        copy={copy.videoModal}
        lang={lang}
      />

      {/* Privacy Policy & Terms of Service Modal */}
      <LegalModal
        docType={legalModalDoc}
        onClose={() => setLegalModalDoc(null)}
        lang={lang}
      />
    </div>
  );
}

export default LandingPage;
