import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { DEENORA_CONTACT, LANDING_CONTENT, type Language } from '../data/landingContent';
import {
  BLOG_INDEX_META,
  BLOG_POSTS,
  BLOG_POST_ROUTES,
} from '../data/blogPosts';
import { SEO_LANDING_PAGES, SEO_LANDING_ROUTES } from '../data/seoPages';
import { DeenoraLogo } from '../components/landing/DeenoraLogo';
import { trackOutboundClick } from '../utils/analytics';

interface BlogIndexPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (path: string) => void;
}

export function BlogIndexPage({
  lang,
  onChangeLang,
  onNavigate,
}: BlogIndexPageProps) {
  const copy = LANDING_CONTENT[lang];
  const isBn = lang === 'bn';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const allPosts = BLOG_POST_ROUTES.map((route) => BLOG_POSTS[route]);
  const categories = Array.from(
    new Set(allPosts.map((p) => (isBn ? p.categoryBn : p.categoryEn)))
  );

  const visiblePosts =
    selectedCategory === 'all'
      ? allPosts
      : allPosts.filter(
          (p) => (isBn ? p.categoryBn : p.categoryEn) === selectedCategory
        );

  useEffect(() => {
    setSelectedCategory('all');
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = BLOG_INDEX_META.title;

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
    canonical.href = BLOG_INDEX_META.canonical;

    setMeta('meta[name="description"]', BLOG_INDEX_META.description);
    setMeta('meta[name="keywords"]', BLOG_INDEX_META.keywords);
    setMeta('meta[property="og:type"]', 'website');
    setMeta('meta[property="og:url"]', BLOG_INDEX_META.canonical);
    setMeta('meta[property="og:title"]', BLOG_INDEX_META.title);
    setMeta('meta[property="og:description"]', BLOG_INDEX_META.description);
    setMeta('meta[name="twitter:title"]', BLOG_INDEX_META.title);
    setMeta('meta[name="twitter:description"]', BLOG_INDEX_META.description);

    const ldScript = document.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]'
    );
    if (ldScript) {
      ldScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: BLOG_INDEX_META.title,
        description: BLOG_INDEX_META.description,
        url: BLOG_INDEX_META.canonical,
        inLanguage: 'bn',
        publisher: {
          '@type': 'Organization',
          name: 'Deenora (দিনোরা)',
          url: 'https://tech.deenora.app',
          logo: {
            '@type': 'ImageObject',
            url: 'https://tech.deenora.app/assets/aistudio/DEENORA_7fc97d6b.png',
          },
        },
        blogPost: allPosts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.h1Bn,
          description: post.metaDescription,
          url: post.canonical,
          datePublished: post.publishedDate,
          image: `https://tech.deenora.app${post.coverImage}`,
        })),
      });
    }
  }, [lang, allPosts]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      {/* 1. CONSISTENT STICKY GLASS NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xl"
          >
            <DeenoraLogo brandName={copy.brandName} tagline={copy.brandTagline} priority />
          </a>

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
              href="/madrasa-management-software"
              onClick={(e) => handleLinkClick(e, '/madrasa-management-software')}
              className="rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              {isBn ? 'মাদরাসা সফটওয়্যার' : 'Madrasa Software'}
            </a>
            <a
              href="/school-coaching-software"
              onClick={(e) => handleLinkClick(e, '/school-coaching-software')}
              className="rounded-full px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-white transition-colors whitespace-nowrap"
            >
              {isBn ? 'স্কুল ও কোচিং' : 'School & Coaching'}
            </a>
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="rounded-full bg-[#2563EB] px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-white shadow-sm shadow-blue-600/25 whitespace-nowrap"
            >
              {isBn ? 'ব্লগ ও গাইড' : 'Blog & Guides'}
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
                  label: 'header_demo_blog_index',
                  location: 'blog_index_header',
                  url: DEENORA_CONTACT.webAppUrl,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs xl:text-[13.5px] font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              <span>{isBn ? 'লাইভ ডেমো' : 'Live Demo'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. BLOG HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-[#F0F7FF] to-white pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-2 text-xs sm:text-sm text-slate-600"
            >
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="hover:text-[#2563EB] transition-colors font-medium"
              >
                {isBn ? 'হোম' : 'Home'}
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#1E3A8A]">
                {isBn ? 'ব্লগ ও গাইড' : 'Blog & Guides'}
              </span>
            </nav>

            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/95 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] shadow-xs">
                <BookOpen className="h-4 w-4 text-[#2563EB] shrink-0" />
                <span>
                  {isBn
                    ? 'মাদরাসা ও স্কুল ডিজিটাল করার বাস্তবসম্মত গাইড'
                    : 'Practical Guides for Digital Madrasahs & Schools'}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.18] tracking-tight text-[#0F172A] text-balance">
                {isBn ? 'দ্বীনোরা ব্লগ ও গাইড' : 'Deenora Blog & Guides'}
              </h1>

              <p className="text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-slate-700">
                {isBn
                  ? 'কওমি, হিফজ, আলিয়া মাদরাসা, স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার আধুনিক ও স্বচ্ছভাবে পরিচালনার কার্যকর নিয়ম, টিপস এবং সফটওয়্যার গাইড পড়ুন বাংলায়।'
                  : 'Explore actionable Bangla guides on digitizing Qawmi, Hifz, and Alia madrasahs, schools, kindergartens, and coaching centers across Bangladesh.'}
              </p>
            </div>

            {/* Category Filter Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/20'
                    : 'border border-blue-100 bg-white text-slate-700 hover:border-blue-300 hover:text-[#2563EB]'
                }`}
              >
                {isBn
                  ? `সব গাইড (${String(allPosts.length).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] ?? d)}টি)`
                  : `All Guides (${allPosts.length})`}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/20'
                      : 'border border-blue-100 bg-white text-slate-700 hover:border-blue-300 hover:text-[#2563EB]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ARTICLES GRID */}
        <section className="py-10 sm:py-14 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visiblePosts.map((post, idx) => (
                <article
                  key={post.route}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-blue-100/90 bg-white deenora-card-shadow hover:border-blue-300 transition-all"
                >
                  <a
                    href={post.route}
                    onClick={(e) => handleLinkClick(e, post.route)}
                    className="block overflow-hidden bg-[#EFF6FF] aspect-[16/10] border-b border-blue-100/70"
                  >
                    <img
                      src={post.coverImage}
                      alt={isBn ? post.coverAltBn : post.coverAltEn}
                      width={1440}
                      height={900}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 font-bold text-[#1E3A8A]">
                          {isBn ? post.categoryBn : post.categoryEn}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                          <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                          {isBn ? post.readingTimeBn : post.readingTimeEn}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-lg sm:text-[19px] font-bold leading-snug text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        <a
                          href={post.route}
                          onClick={(e) => handleLinkClick(e, post.route)}
                        >
                          {isBn ? post.h1Bn : post.h1En}
                        </a>
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {isBn ? post.excerptBn : post.excerptEn}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-blue-50 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {isBn ? post.publishedLabelBn : post.publishedLabelEn}
                      </span>

                      <a
                        href={post.route}
                        onClick={(e) => handleLinkClick(e, post.route)}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                      >
                        <span>{isBn ? 'সম্পূর্ণ পড়ুন' : 'Read guide'}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CONVERSION CTA BANNER */}
        <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-[#F0F7FF]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1E3A8A] px-6 py-9 sm:px-10 sm:py-12 text-white shadow-xl shadow-blue-900/20">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="text-center lg:text-left max-w-2xl space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-sky-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-300 shrink-0" aria-hidden="true" />
                    <span>
                      {isBn
                        ? '৪৯২টি শিক্ষাপ্রতিষ্ঠানের ভরসা · মাত্র ৫০৳/মাস থেকে শুরু'
                        : 'Trusted by 492 Institutions · Starts at ৳50/mo'}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                    {isBn
                      ? 'এখনই ফ্রি লাইভ ডেমো দেখে আপনার প্রতিষ্ঠানকে ডিজিটাল করুন'
                      : 'Try the Free Live Demo & Digitize Your Institution Today'}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-blue-100">
                    {isBn
                      ? 'ডেমো লগইন: admin@gmail.com · পাসওয়ার্ড: 2026 — অথবা যেকোনো প্রয়োজনে সরাসরি কল বা WhatsApp করুন।'
                      : 'Demo login: admin@gmail.com · Password: 2026 — or call/WhatsApp our support team directly.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
                  <a
                    href={DEENORA_CONTACT.webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackOutboundClick('demo_click', {
                        label: 'blog_index_cta_demo',
                        location: 'blog_index_cta',
                        url: DEENORA_CONTACT.webAppUrl,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#1E3A8A] shadow-lg hover:bg-blue-50 transition-colors whitespace-nowrap"
                  >
                    <span>{isBn ? 'লাইভ ডেমো দেখুন' : 'Open Live Demo'}</span>
                    <ExternalLink className="h-4 w-4 text-[#2563EB]" />
                  </a>

                  <a
                    href={DEENORA_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackOutboundClick('whatsapp_click', {
                        label: 'blog_index_cta_whatsapp',
                        location: 'blog_index_cta',
                        url: DEENORA_CONTACT.whatsappHref,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-emerald-600 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={DEENORA_CONTACT.phoneHref}
                    onClick={() =>
                      trackOutboundClick('call_click', {
                        label: 'blog_index_cta_call',
                        location: 'blog_index_cta',
                        url: DEENORA_CONTACT.phoneHref,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors whitespace-nowrap tabular-bengali"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{isBn ? '০১৬২৯-৭৮০২৯৭' : '01629-780297'}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. CONSISTENT DEEP NAVY FOOTER */}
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
                        className="text-slate-400 hover:text-white transition-colors"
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
                    label: 'footer_phone_blog_index',
                    location: 'blog_index_footer',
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
                    label: 'footer_whatsapp_blog_index',
                    location: 'blog_index_footer',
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

export default BlogIndexPage;
