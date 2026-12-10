import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ExternalLink,
  FileQuestion,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Monitor,
  Phone,
  PhoneCall,
  ReceiptText,
  ScanFace,
  ShieldCheck,
  Smartphone,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react';
import { DEENORA_CONTACT, LANDING_CONTENT, type Language } from '../data/landingContent';
import {
  SEO_LANDING_PAGES,
  SEO_LANDING_ROUTES,
  type SeoFeatureIcon,
  type SeoLandingRoute,
} from '../data/seoPages';
import { DeenoraLogo } from '../components/landing/DeenoraLogo';
import { LiveDemoCard } from '../components/landing/LiveDemoCard';
import { trackOutboundClick } from '../utils/analytics';

function SeoIcon({ icon }: { icon: SeoFeatureIcon }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />;
    case 'scanFace':
      return <ScanFace className={cls} />;
    case 'wallet':
      return <Wallet className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'bookOpen':
      return <BookOpen className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'utensils':
      return <Utensils className={cls} />;
    case 'receipt':
      return <ReceiptText className={cls} />;
    case 'phoneCall':
      return <PhoneCall className={cls} />;
    case 'messageSquare':
      return <MessageSquare className={cls} />;
    case 'messageCircle':
      return <MessageCircle className={cls} />;
    case 'bell':
      return <Bell className={cls} />;
    case 'fileQuestion':
      return <FileQuestion className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'smartphone':
      return <Smartphone className={cls} />;
  }
}

interface SeoLandingPageProps {
  route: SeoLandingRoute;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (path: string) => void;
}

export function SeoLandingPage({
  route,
  lang,
  onChangeLang,
  onNavigate,
}: SeoLandingPageProps) {
  const page = SEO_LANDING_PAGES[route];
  const copy = LANDING_CONTENT[lang];
  const isBn = lang === 'bn';
  const [openFaqId, setOpenFaqId] = useState<string>(page.faqs[0]?.id ?? '');

  useEffect(() => {
    setOpenFaqId(page.faqs[0]?.id ?? '');
  }, [page.route]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = page.metaTitle;

    const descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descMeta) {
      descMeta.content = page.metaDescription;
    }

    const keywordsMeta = document.querySelector<HTMLMetaElement>('meta[name="keywords"]');
    if (keywordsMeta) {
      keywordsMeta.content = page.keywords;
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = page.canonical;

    const ogType = document.querySelector<HTMLMetaElement>('meta[property="og:type"]');
    if (ogType) ogType.content = 'website';

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = page.canonical;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = page.metaTitle;

    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = page.metaDescription;

    const twTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = page.metaTitle;

    const twDesc = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twDesc) twDesc.content = page.metaDescription;
  }, [lang, page]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      {/* 1. CONSISTENT STICKY GLASS NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xl"
            >
              <DeenoraLogo brandName={copy.brandName} tagline={copy.brandTagline} priority />
            </a>
          </div>

          <nav
            aria-label={isBn ? 'প্রধান নেভিগেশন' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-1 rounded-full border border-blue-100/90 bg-[#F8FBFF] p-1"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isBn ? 'হোম' : 'Home'}</span>
            </a>
            <a
              href="#solution-features"
              className="rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              {isBn ? 'ফিচারসমূহ' : 'Features'}
            </a>
            <a
              href="#solution-benefits"
              className="rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              {isBn ? 'সুবিধাসমূহ' : 'Benefits'}
            </a>
            <a
              href="#solution-demo"
              className="rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              {isBn ? 'লাইভ ডেমো ও FAQ' : 'Live Demo & FAQ'}
            </a>
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              {isBn ? 'ব্লগ ও গাইড' : 'Blog'}
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              className="rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              {isBn ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-full border border-blue-100 bg-[#F0F7FF] p-0.5"
              role="group"
              aria-label={isBn ? 'ভাষা পরিবর্তন' : 'Language switcher'}
            >
              <button
                type="button"
                onClick={() => onChangeLang('bn')}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  isBn ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                বাং
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  !isBn ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={DEENORA_CONTACT.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundClick('demo_click', {
                  label: `header_demo_${page.route}`,
                  location: 'seo_page_header',
                  url: DEENORA_CONTACT.webAppUrl,
                })
              }
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs xl:text-[13.5px] font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.ctaDemo}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-[#F0F7FF] to-white pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-blue-300/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500"
            >
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="hover:text-[#2563EB] transition-colors"
              >
                {isBn ? 'হোম' : 'Home'}
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#1E3A8A] truncate">
                {isBn ? page.shortLabelBn : page.shortLabelEn}
              </span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/95 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] shadow-xs">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-bengali">{isBn ? page.badgeBn : page.badgeEn}</span>
              </div>

              <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.18] tracking-tight text-[#0F172A] text-balance">
                {isBn ? page.h1Bn : page.h1En}
              </h1>

              <p className="max-w-3xl text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-slate-700">
                {isBn ? page.subtitleBn : page.subtitleEn}
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl">
                {(isBn ? page.highlightsBn : page.highlightsEn).map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Conversion CTAs */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={DEENORA_CONTACT.webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackOutboundClick('demo_click', {
                      label: `hero_demo_${page.route}`,
                      location: 'seo_page_hero',
                      url: DEENORA_CONTACT.webAppUrl,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <Globe className="h-4 w-4 shrink-0" />
                  <span>{isBn ? 'লাইভ ডেমো দেখুন (deenora.app)' : 'Try Live Demo (deenora.app)'}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href={DEENORA_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackOutboundClick('whatsapp_click', {
                      label: `hero_whatsapp_${page.route}`,
                      location: 'seo_page_hero',
                      url: DEENORA_CONTACT.whatsappHref,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{isBn ? 'WhatsApp-এ কথা বলুন' : 'Chat on WhatsApp'}</span>
                </a>

                <a
                  href={DEENORA_CONTACT.phoneHref}
                  onClick={() =>
                    trackOutboundClick('call_click', {
                      label: `hero_phone_${page.route}`,
                      location: 'seo_page_hero',
                      url: DEENORA_CONTACT.phoneHref,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#1E3A8A] shadow-sm hover:border-blue-400 hover:bg-[#F8FBFF] transition-colors whitespace-nowrap tabular-bengali"
                >
                  <PhoneCall className="h-4 w-4 text-[#2563EB] shrink-0" />
                  <span>{isBn ? 'কল: ০১৬২৯-৭৮০২৯৭' : 'Call: 01629-780297'}</span>
                </a>
              </div>
            </div>

            {/* Real Dual-Device Screenshot Preview */}
            <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8">
                <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#0F172A] shadow-xl">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-[#0F172A] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-800/90 px-3 py-1 text-[11px] font-medium text-slate-300">
                      <Monitor className="h-3 w-3 text-sky-400" />
                      <span>{page.previewUrlPath}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-400">
                      {isBn ? 'লাইভ UI' : 'Live UI'}
                    </span>
                  </div>
                  <div className="aspect-[16/10] w-full bg-[#0B1220] flex items-center justify-center overflow-hidden">
                    <img
                      src={page.desktopImage}
                      alt={isBn ? page.imageAltBn : page.imageAltEn}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full block object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-[255px] rounded-[34px] border-[7px] border-[#0F172A] bg-[#0F172A] shadow-2xl overflow-hidden ring-1 ring-slate-700/60">
                  <div className="flex items-center justify-center bg-[#0F172A] py-2">
                    <div className="h-1.5 w-16 rounded-full bg-slate-700" />
                  </div>
                  <div className="bg-[#0B1220] overflow-hidden rounded-b-[24px]">
                    <img
                      src={page.mobileImage}
                      alt={`${isBn ? page.imageAltBn : page.imageAltEn} - Mobile`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block object-contain max-h-[450px] mx-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FEATURE BREAKDOWN */}
        <section id="solution-features" className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
                {isBn ? page.featuresKickerBn : page.featuresKickerEn}
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                {isBn ? page.featuresTitleBn : page.featuresTitleEn}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {isBn ? page.featuresSubtitleBn : page.featuresSubtitleEn}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {page.features.map((feat) => (
                <article
                  key={feat.titleEn}
                  className="rounded-3xl border border-blue-100/90 bg-white p-6 deenora-card-shadow hover:border-blue-300 transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                    <SeoIcon icon={feat.icon} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A] leading-snug">
                    {isBn ? feat.titleBn : feat.titleEn}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {isBn ? feat.descriptionBn : feat.descriptionEn}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BENEFITS SECTION */}
        <section
          id="solution-benefits"
          className="py-16 sm:py-20 bg-gradient-to-b from-[#F0F7FF]/80 via-[#F8FBFF] to-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] text-balance">
                {isBn ? page.benefitsTitleBn : page.benefitsTitleEn}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {isBn ? page.benefitsSubtitleBn : page.benefitsSubtitleEn}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {page.benefits.map((benefit, idx) => (
                <div
                  key={benefit.titleEn}
                  className="flex items-start gap-4 rounded-3xl border border-blue-100 bg-white p-6 deenora-card-shadow"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] font-display text-sm font-bold text-white shadow-sm">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {isBn ? benefit.titleBn : benefit.titleEn}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {isBn ? benefit.descriptionBn : benefit.descriptionEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. LIVE DEMO LOGIN + FAQ SECTION */}
        <section id="solution-demo" className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Live Demo Credentials Card */}
              <div className="lg:col-span-5">
                <LiveDemoCard lang={lang} />
              </div>

              {/* Right: Dedicated Solution FAQs */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#2563EB]">
                    {isBn ? 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)' : 'Frequently Asked Questions'}
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    {isBn
                      ? `${page.shortLabelBn} সম্পর্কে সাধারণ জিজ্ঞাসা`
                      : `Common Questions About ${page.shortLabelEn}`}
                  </h2>
                </div>

                <div className="space-y-3 pt-1">
                  {page.faqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className={`rounded-2xl border transition-colors ${
                          isOpen
                            ? 'border-blue-300 bg-[#F8FBFF]'
                            : 'border-blue-100 bg-white hover:border-blue-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                        >
                          <span className="font-display text-[15px] sm:text-base font-bold text-[#0F172A]">
                            {isBn ? faq.questionBn : faq.questionEn}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                            {isBn ? faq.answerBn : faq.answerEn}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. RELATED SOLUTIONS INTERNAL LINKING */}
        <section className="py-12 sm:py-16 bg-[#F8FBFF] border-t border-blue-100/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  {isBn ? 'আরও সলিউশন দেখুন' : 'Explore More Solutions'}
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {isBn ? 'দ্বীনোরার অন্যান্য বিশেষ মডিউলসমূহ' : 'Other Specialized Deenora Modules'}
                </h2>
              </div>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>{isBn ? 'সম্পূর্ণ হোমপেজ দেখুন' : 'View Full Homepage'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {page.relatedRoutes.map((relRoute) => {
                const rel = SEO_LANDING_PAGES[relRoute];
                return (
                  <a
                    key={rel.route}
                    href={rel.route}
                    onClick={(e) => handleLinkClick(e, rel.route)}
                    className="group flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {isBn ? rel.shortLabelBn : rel.shortLabelEn}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {isBn ? rel.subtitleBn : rel.subtitleEn}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                      <span>{isBn ? 'বিস্তারিত দেখুন' : 'Learn more'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 7. CONSISTENT DEEP NAVY FOOTER WITH ALL 6 SOLUTIONS */}
      <footer className="bg-[#0F172A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-7">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800/90">
            <div className="md:col-span-4 space-y-3">
              <DeenoraLogo
                brandName={copy.brandName}
                tagline={copy.brandTagline}
                variant="dark"
              />
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                {copy.footer.description}
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold text-white mb-3">
                {isBn ? 'সলিউশনসমূহ' : 'Solutions'}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {SEO_LANDING_ROUTES.map((solRoute) => {
                  const sol = SEO_LANDING_PAGES[solRoute];
                  return (
                    <li key={sol.route}>
                      <a
                        href={sol.route}
                        onClick={(e) => handleLinkClick(e, sol.route)}
                        className={`transition-colors ${
                          sol.route === route
                            ? 'text-sky-300 font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {isBn ? sol.shortLabelBn : sol.shortLabelEn}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
              <h3 className="font-display text-sm font-bold text-white mb-3">
                {copy.footer.contactTitle}
              </h3>
              <a
                href={DEENORA_CONTACT.phoneHref}
                onClick={() =>
                  trackOutboundClick('call_click', {
                    label: `footer_phone_${page.route}`,
                    location: 'seo_page_footer',
                    url: DEENORA_CONTACT.phoneHref,
                  })
                }
                className="flex items-center gap-2 font-bold text-white hover:text-sky-300 tabular-bengali"
              >
                <Phone className="h-4 w-4 text-sky-400 shrink-0" />
                <span>{copy.footer.helplineDisplay}</span>
              </a>
              <a
                href={DEENORA_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackOutboundClick('whatsapp_click', {
                    label: `footer_whatsapp_${page.route}`,
                    location: 'seo_page_footer',
                    url: DEENORA_CONTACT.whatsappHref,
                  })
                }
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp: {copy.footer.helplineDisplay}</span>
              </a>
              <a
                href={DEENORA_CONTACT.emailHref}
                className="flex items-center gap-2 text-slate-300 hover:text-white break-all"
              >
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <span>{DEENORA_CONTACT.email}</span>
              </a>
              <p className="flex items-start gap-2 text-slate-400">
                <MapPin className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{copy.footer.address}</span>
              </p>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <span>{copy.footer.copyright}</span>
            <div className="flex items-center gap-3">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="hover:text-white transition-colors"
              >
                {isBn ? 'হোম' : 'Home'}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/blog"
                onClick={(e) => handleLinkClick(e, '/blog')}
                className="hover:text-white transition-colors"
              >
                {isBn ? 'ব্লগ ও গাইড' : 'Blog & Guides'}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/privacy"
                onClick={(e) => handleLinkClick(e, '/privacy')}
                className="hover:text-white transition-colors"
              >
                {copy.footer.privacy}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default SeoLandingPage;
