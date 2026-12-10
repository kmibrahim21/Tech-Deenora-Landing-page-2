import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  CloudCog,
  FileQuestion,
  Fingerprint,
  Globe,
  Headphones,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  PhoneCall,
  Play,
  ReceiptText,
  Rocket,
  ScanFace,
  Settings2,
  ShieldCheck,
  UserPlus,
  Users,
  Utensils,
  Wallet,
  X,
  Youtube,
} from 'lucide-react';
import {
  DEENORA_CONTACT,
  LANDING_CONTENT,
  type FeatureItem,
  type FeaturePreviewTab,
  type HeroBridgeItem,
  type Language,
  type StatItem,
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
  AlpanaDivider,
  NakshiStitchLine,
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

function StatIcon({ icon }: { icon: StatItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'headset':
      return <Headphones className={cls} />;
  }
}

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'userPlus':
      return <UserPlus className={cls} />;
    case 'scanFace':
      return <ScanFace className={cls} />;
    case 'wallet':
      return <Wallet className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'messageSquare':
      return <MessageSquare className={cls} />;
    case 'bookOpen':
      return <BookOpen className={cls} />;
    case 'utensils':
      return <Utensils className={cls} />;
    case 'fileQuestion':
      return <FileQuestion className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'cloudCheck':
      return <CloudCog className={cls} />;
  }
}

function StepIcon({ icon }: { icon: StepItem['icon'] }) {
  const cls = 'h-6 w-6';
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />;
    case 'settings':
      return <Settings2 className={cls} />;
    case 'rocket':
      return <Rocket className={cls} />;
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
  const [featureLaunchSignal, setFeatureLaunchSignal] = useState(0);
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
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      {/* 1. STICKY GLASS NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/88 backdrop-blur-md">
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

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-blue-100 bg-white px-4 pt-3 pb-5 shadow-lg">
            <nav className="grid grid-cols-2 gap-2">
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
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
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

            <div className="mt-4 md:hidden">
              <button
                type="button"
                onClick={() => scrollToSection('demo-form')}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                <span>{copy.ctaDemo}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. FULL-BLEED SKY-BLENDED 3D DIORAMA HERO SECTION + FLOATING 6-CARD BRIDGE BAR */}
        <section
          id="home"
          ref={heroSectionRef}
          className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-[#DCEFFF] to-[#A4D8FD] pt-6 pb-0 sm:pt-9 lg:pt-10"
        >
          {/* Ambient soft radial sky glow blending smoothly into diorama sky */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-sky-200/40 blur-3xl"
            aria-hidden="true"
          />

          {/* Existing Hero Copy — preserved verbatim without redesigning text or buttons */}
          <div className="relative z-20 mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pb-1 sm:pb-2">
            <div className="mx-auto max-w-5xl text-center space-y-4 sm:space-y-5">
              {/* Top Trust Line */}
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] shadow-xs">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-bengali">{copy.hero.topBadge}</span>
              </div>

              {/* Bold 2-Tone Headline — larger commanding scale on desktop */}
              <h1 className="font-display text-[32px] sm:text-[46px] lg:text-[62px] xl:text-[68px] font-bold leading-[1.14] tracking-tight text-[#0F172A] text-balance">
                {copy.hero.headlinePrefix}{' '}
                <span className="text-[#2563EB]">{copy.hero.headlineHighlight}</span>
              </h1>

              {/* Subtitle */}
              <p className="mx-auto max-w-2xl text-[14.5px] sm:text-base lg:text-[17.5px] leading-relaxed text-slate-700">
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

              {/* Hero CTAs + Play Store Button — comfortable 44px wrap on narrow screens, inline row on sm+ */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2.5 rounded-full bg-[#2563EB] px-4 py-2.5 sm:px-6 sm:py-3.5 text-[12.5px] sm:text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-[#1D4ED8] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-white shrink-0" />
                  <span>{copy.hero.primaryCta}</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('demo-form')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-blue-200 bg-white px-4 py-2.5 sm:px-6 sm:py-3.5 text-[12.5px] sm:text-[15px] font-semibold text-[#1E3A8A] shadow-sm hover:border-blue-400 hover:bg-[#F8FBFF] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{copy.hero.secondaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#2563EB] shrink-0" />
                </button>

                <a
                  href={DEENORA_CONTACT.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={lang === 'bn' ? 'Google Play থেকে ডাউনলোড করুন' : 'Get it on Google Play'}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 sm:gap-2.5 rounded-full bg-[#0F172A] px-4 py-2 sm:px-5 sm:py-2.5 text-white shadow-lg shadow-slate-900/15 ring-1 ring-slate-800 hover:bg-[#1E293B] transition-all duration-150 whitespace-nowrap shrink-0"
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

          {/* Full-Screen Edge-to-Edge Living 3D Diorama raised higher into the hero sky */}
          <div className="relative z-10 w-full -mt-12 sm:-mt-20 lg:-mt-28 xl:-mt-32">
            <BangladeshHeroDiorama heroSectionRef={heroSectionRef} />
          </div>

          {/* Smooth Curved Wave Divider seamlessly merging diorama bottom into the white page */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 leading-none">
            <svg
              viewBox="0 0 1440 84"
              fill="none"
              preserveAspectRatio="none"
              className="h-8 sm:h-11 w-full"
              aria-hidden="true"
            >
              <path
                d="M0 48C320 84 640 84 960 56C1180 38 1340 44 1440 56V84H0V48Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </section>

        {/* FLOATING 6-ICON BRIDGE BAR OVERLAPPING BOTTOM OF HERO */}
        <section
          aria-label={lang === 'bn' ? 'প্রধান সুবিধাসমূহ' : 'Key highlights'}
          className="relative z-30 -mt-6 sm:-mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="rounded-3xl border border-blue-100/90 bg-white p-3 sm:p-4 deenora-bridge-shadow">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 lg:divide-x divide-blue-100/70">
              {copy.hero.bridgeItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleBridgeClick(item.targetTab)}
                  className="group flex flex-col items-center text-center px-3 py-3.5 sm:py-3 rounded-2xl hover:bg-[#F0F7FF]/75 transition-colors cursor-pointer"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.accent} mb-2.5 transition-transform duration-150 group-hover:-translate-y-0.5`}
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
        </section>

        {/* 3. ABOUT & VIDEO DEMO + 4 LIVE STAT CARDS */}
        <section id="video-demo" className="py-16 sm:py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
              {/* Left: Interactive Rounded Video Player Card */}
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

              {/* Center: About Deenora Year-Round Partner Explanation */}
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs sm:text-sm font-bold text-[#2563EB] tracking-wide">
                  {copy.about.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#0F172A] text-balance">
                  {copy.about.titlePrefix}{' '}
                  <span className="text-[#2563EB]">{copy.about.titleHighlight}</span>
                </h2>

                <div className="space-y-3 text-[15px] leading-relaxed text-slate-600">
                  {copy.about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="rounded-2xl border border-blue-100 bg-[#F0F7FF] p-3.5 text-xs sm:text-sm font-medium text-[#1E3A8A] leading-relaxed">
                  {copy.about.yearRoundNote}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('demo-form')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <span>{copy.about.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right: 4 Stacked Live Stat Cards */}
              <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3.5">
                {copy.about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3.5 rounded-2xl border border-blue-100/90 bg-white p-4 deenora-card-shadow"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.accent}`}
                    >
                      <StatIcon icon={stat.icon} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tabular-bengali leading-none">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs sm:text-[13px] font-medium text-slate-600 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Unified 3D Interactive Bangladesh Network Map + Expandable Institutions Showcase */}
            <BangladeshNetworkMap
              lang={lang}
              selectedDivision={selectedDivision}
              onSelectDivision={setSelectedDivision}
            />
          </div>
        </section>

        {/* Heritage Alpana Divider */}
        <AlpanaDivider className="py-1 bg-white" />

        {/* 5. DUAL-DEVICE REAL APP SCREENSHOT SHOWCASE + INTERACTIVE FEATURES */}
        <section
          id="features"
          className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-[#F0F7FF]/85 to-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB]">{copy.features.kicker}</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                {copy.features.title}
              </h2>
              <NakshiStitchLine className="mx-auto mt-3 h-2.5 w-36 text-[#2563EB]" />
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {copy.features.subtitle}
              </p>
            </div>

            {/* 3D Interactive Single-Device Showcase (3D Mobile Phone App Launcher ↔ 3D Desktop Monitor) + Self-Test Demo */}
            <SoftwareShowcase
              lang={lang}
              activeTab={activeFeatureTab}
              onTabChange={setActiveFeatureTab}
              externalLaunchSignal={featureLaunchSignal}
            />

            {/* Dedicated Compact 3D Capability Overview & Detail Guides */}
            <div className="mt-10 sm:mt-12">
              <div className="mb-4 flex items-end justify-between gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                  {lang === 'bn' ? 'একনজরে মূল সুবিধাসমূহ' : 'Core Capabilities at a Glance'}
                </h3>
              </div>

              <div className="feature-3d-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {copy.features.items.map((feat, idx) => {
                  const targetTabMap: Record<string, FeaturePreviewTab> = {
                    'student-admission': 'students',
                    attendance: 'attendance',
                    'fees-due': 'accounting',
                    'exam-result': 'results',
                    communication: 'communication',
                    'hifz-tracker': 'hifz',
                    'hostel-mess': 'hostel',
                    'question-bank': 'question-bank',
                    'own-website': 'public-website',
                    'cloud-backup': 'account',
                  };
                  const detailRouteMap: Partial<Record<string, SeoLandingRoute | '/privacy'>> = {
                    'student-admission': '/madrasa-management-software',
                    attendance: '/school-coaching-software',
                    'fees-due': '/madrasa-management-software',
                    'exam-result': '/school-coaching-software',
                    communication: '/voice-call-sms-whatsapp',
                    'hifz-tracker': '/hifz-sabak-tracker',
                    'hostel-mess': '/hostel-baburchi-management',
                    'question-bank': '/question-bank-maker',
                    'own-website': '/madrasa-management-software',
                    'cloud-backup': '/privacy',
                  };
                  const targetTab = targetTabMap[feat.id] ?? 'dashboard';
                  const detailRoute = detailRouteMap[feat.id] ?? '/madrasa-management-software';
                  const isPrivacyRoute = detailRoute === '/privacy';
                  const isActiveCard = activeFeatureTab === targetTab;
                  const cardIndex =
                    lang === 'bn'
                      ? toBnDigits(idx + 1).padStart(2, '০')
                      : String(idx + 1).padStart(2, '0');

                  return (
                    <div
                      key={feat.id}
                      className={`feature-3d-card group flex flex-col justify-between rounded-2xl border p-4 ${
                        isActiveCard
                          ? 'border-[#2563EB] bg-gradient-to-b from-[#EFF6FF]/90 to-white ring-1 ring-[#2563EB]/20 deenora-card-shadow'
                          : 'border-blue-100/90 bg-white deenora-card-shadow hover:border-blue-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveFeatureTab(targetTab);
                          setFeatureLaunchSignal((n) => n + 1);
                          scrollToSection('features-stage');
                        }}
                        className="flex flex-col items-start text-left w-full cursor-pointer"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                              isActiveCard
                                ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                                : 'bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                            }`}
                          >
                            <FeatureIcon icon={feat.icon} />
                          </div>
                          <span className="font-mono text-[11px] font-bold text-slate-400 tabular-bengali">
                            {cardIndex}
                          </span>
                        </div>
                        <h4 className="mt-3 font-display text-[14.5px] font-bold text-[#0F172A] leading-snug">
                          {feat.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {feat.description}
                        </p>
                      </button>

                      <div className="mt-3 pt-2.5 border-t border-blue-100/70 w-full">
                        <a
                          href={detailRoute}
                          onClick={(e) => {
                            if (isPrivacyRoute && onNavigatePrivacy) {
                              e.preventDefault();
                              onNavigatePrivacy();
                              return;
                            }
                            if (onNavigate) {
                              e.preventDefault();
                              onNavigate(detailRoute);
                            }
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                        >
                          <span>
                            {isPrivacyRoute
                              ? lang === 'bn'
                                ? 'সুরক্ষা নীতি দেখুন'
                                : 'Security policy'
                              : lang === 'bn'
                                ? 'বিস্তারিত দেখুন'
                                : 'Learn more'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Heritage Alpana Divider */}
        <AlpanaDivider className="py-1 bg-white" />

        {/* 5B. OFFICIAL DOCUMENT & PDF SAMPLES SHOWCASE */}
        <SamplePdfsSection lang={lang} />

        {/* Heritage Alpana Divider */}
        <AlpanaDivider className="py-1 bg-white" />

        {/* 6. HOW IT WORKS ("মাত্র ৩টি সহজ ধাপে শুরু করুন") */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              {/* Left: Clean Laptop Checklist Mockup */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <OnboardingLaptopMockup
                  header={copy.howItWorks.checklistHeader}
                  items={copy.howItWorks.checklistItems}
                  lang={lang}
                />
              </div>

              {/* Right: Heading + 3 Connected Steps with Dashed Curved Arrows */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="text-center lg:text-left mb-10">
                  <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
                    {copy.howItWorks.kicker}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                    {copy.howItWorks.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                    {copy.howItWorks.subtitle}
                  </p>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
                  {copy.howItWorks.steps.map((step, index) => (
                    <div key={step.stepNumber} className="relative flex flex-col items-center text-center px-2">
                      {/* Dashed Curved Connector Arrow between steps on sm+ */}
                      {index < 2 && (
                        <svg
                          viewBox="0 0 110 30"
                          fill="none"
                          aria-hidden="true"
                          className="hidden sm:block pointer-events-none absolute top-6 -right-11 w-20 text-blue-300 z-0"
                        >
                          <path
                            d="M4 18C32 4 74 4 102 17"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeDasharray="5 5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M96 11L104 17.5L95 22"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}

                      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-[#EFF6FF] text-[#2563EB] shadow-sm">
                        <StepIcon icon={step.icon} />
                        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[11px] font-bold text-white tabular-bengali">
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

        {/* 7. TESTIMONIALS ("প্রতিষ্ঠান প্রধানদের অভিজ্ঞতা") */}
        <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F0F7FF]/80 via-[#EFF6FF]/60 to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
                {copy.testimonials.kicker}
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A]">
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
                  className="flex flex-col justify-between rounded-3xl border border-blue-100/90 bg-white p-6 deenora-card-shadow"
                >
                  <div>
                    <span
                      className="block font-display text-5xl leading-none text-blue-200 select-none"
                      aria-hidden="true"
                    >
                      “
                    </span>
                    <p className="mt-1 text-[14.5px] sm:text-[15px] leading-relaxed text-slate-700 font-medium">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-start gap-3.5 border-t border-blue-50 pt-4">
                    <div className="relative shrink-0 mt-0.5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarBg} font-display text-base font-bold text-white shadow-sm`}
                      >
                        {item.initials}
                      </div>
                      <span
                        title={copy.testimonials.verifiedLabel}
                        className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-white ring-2 ring-white"
                      >
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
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

        {/* 8. TRANSPARENT 10-PACKAGE FILTERABLE & SEARCHABLE PRICING SECTION */}
        <PricingSection lang={lang} onSelectPackage={handleSelectPackage} />

        {/* Heritage Alpana Divider */}
        <AlpanaDivider className="py-1 bg-white" />

        {/* 9. NEW "ফ্রি ডেমো ও ওয়েবসাইট প্রিভিউ নিন" LEAD FORM + FAQ ACCORDION */}
        <section
          id="demo-form"
          className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#F0F7FF] via-[#EFF6FF]/70 to-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-12">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB]">{copy.demoFaq.kicker}</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                {copy.demoFaq.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {copy.demoFaq.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Clean FAQ Accordion */}
              <div className="lg:col-span-6 space-y-3.5">
                <h3 className="font-display text-xl font-bold text-[#0F172A] mb-4">
                  {copy.demoFaq.faqTitle}
                </h3>

                {copy.demoFaq.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`rounded-2xl border bg-white transition-colors ${
                        isOpen
                          ? 'border-blue-300 deenora-card-shadow'
                          : 'border-blue-100/90 hover:border-blue-200'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-4 pt-0 text-sm leading-relaxed text-slate-600 border-t border-blue-50">
                          <p className="pt-3">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right: Direct Live Demo Login Card (Play Store + Web App + Credentials) */}
              <div className="lg:col-span-6">
                <LiveDemoCard
                  lang={lang}
                  selectedPackage={selectedPackageLabel}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 10A. ROYAL BLUE PRE-FOOTER BANGLA HELPLINE & ONBOARDING BANNER */}
        <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 bg-white">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1E3A8A] px-6 py-9 sm:px-10 sm:py-11 text-white shadow-xl shadow-blue-900/20">
            <AlpanaCornerAccent className="pointer-events-none absolute -right-2 -top-2 h-28 w-28 text-white/30" />
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center md:text-left">
                <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                  <PhoneCall className="h-6 w-6 text-sky-100" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                    {lang === 'bn'
                      ? 'সারা বছর বাংলা লাইভ সাপোর্ট ও ফ্রি ট্রেনিং'
                      : 'Year-Round Bangla Live Support & Free Onboarding'}
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                    {copy.preFooter.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-blue-100">
                    {copy.preFooter.subtitle}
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
                  <span>{copy.footer.helplineDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection('demo-form')}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3 text-sm sm:text-[15px] font-bold text-[#1E3A8A] shadow-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{copy.preFooter.cta}</span>
                  <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                </button>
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
