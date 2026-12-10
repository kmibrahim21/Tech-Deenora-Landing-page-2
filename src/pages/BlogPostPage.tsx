import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import { DEENORA_CONTACT, LANDING_CONTENT, type Language } from '../data/landingContent';
import {
  BLOG_POSTS,
  BLOG_POST_ROUTES,
  type BlogRoute,
} from '../data/blogPosts';
import { SEO_LANDING_PAGES, SEO_LANDING_ROUTES } from '../data/seoPages';
import { DeenoraLogo } from '../components/landing/DeenoraLogo';
import { trackOutboundClick } from '../utils/analytics';

interface BlogPostPageProps {
  route: BlogRoute;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (path: string) => void;
}

export function BlogPostPage({
  route,
  lang,
  onChangeLang,
  onNavigate,
}: BlogPostPageProps) {
  const post = BLOG_POSTS[route];
  const copy = LANDING_CONTENT[lang];
  const isBn = lang === 'bn';

  const relatedPosts = BLOG_POST_ROUTES.filter((r) => r !== route)
    .slice(0, 3)
    .map((r) => BLOG_POSTS[r]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = post.metaTitle;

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
    canonical.href = post.canonical;

    setMeta('meta[name="description"]', post.metaDescription);
    setMeta('meta[name="keywords"]', post.keywords);
    setMeta('meta[property="og:type"]', 'article');
    setMeta('meta[property="og:url"]', post.canonical);
    setMeta('meta[property="og:title"]', post.metaTitle);
    setMeta('meta[property="og:description"]', post.metaDescription);
    setMeta('meta[name="twitter:title"]', post.metaTitle);
    setMeta('meta[name="twitter:description"]', post.metaDescription);

    const ldScript = document.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]'
    );
    if (ldScript) {
      ldScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: post.h1Bn,
            alternativeHeadline: post.metaTitle,
            description: post.metaDescription,
            image: `https://tech.deenora.app${post.coverImage}`,
            datePublished: post.publishedDate,
            dateModified: post.publishedDate,
            inLanguage: 'bn',
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': post.canonical,
            },
            author: {
              '@type': 'Organization',
              name: post.authorBn,
              url: 'https://tech.deenora.app',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Deenora (দিনোরা)',
              url: 'https://tech.deenora.app',
              logo: {
                '@type': 'ImageObject',
                url: 'https://tech.deenora.app/assets/aistudio/DEENORA_7fc97d6b.png',
              },
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'হোম',
                item: 'https://tech.deenora.app/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'ব্লগ ও গাইড',
                item: 'https://tech.deenora.app/blog',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: post.h1Bn,
                item: post.canonical,
              },
            ],
          },
        ],
      });
    }
  }, [lang, post]);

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
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="rounded-full bg-[#2563EB] px-3 py-1.5 text-xs xl:text-[13px] font-semibold text-white shadow-sm shadow-blue-600/25 whitespace-nowrap"
            >
              {isBn ? 'সব ব্লগ ও গাইড' : 'All Guides'}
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
                  label: `header_demo_${post.slug}`,
                  location: 'blog_post_header',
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
        {/* 2. ARTICLE HEADER HERO */}
        <article>
          <header className="bg-gradient-to-b from-[#EFF6FF] via-[#F0F7FF] to-white pt-8 pb-10 sm:pt-12 sm:pb-12">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600"
              >
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#2563EB] transition-colors font-medium"
                >
                  {isBn ? 'হোম' : 'Home'}
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href="/blog"
                  onClick={(e) => handleLinkClick(e, '/blog')}
                  className="hover:text-[#2563EB] transition-colors font-medium"
                >
                  {isBn ? 'ব্লগ ও গাইড' : 'Blog & Guides'}
                </a>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[#1E3A8A]">
                  {isBn ? post.categoryBn : post.categoryEn}
                </span>
              </nav>

              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1 font-bold text-[#1E3A8A]">
                  <BookOpen className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>{isBn ? post.categoryBn : post.categoryEn}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
                  <time dateTime={post.publishedDate}>
                    {isBn ? post.publishedLabelBn : post.publishedLabelEn}
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                  <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>{isBn ? post.readingTimeBn : post.readingTimeEn}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                  <User className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>{isBn ? post.authorBn : post.authorEn}</span>
                </span>
              </div>

              <h1 className="font-display text-[28px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.22] tracking-tight text-[#0F172A] text-balance">
                {isBn ? post.h1Bn : post.h1En}
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-slate-700">
                {isBn ? post.introBn : post.introEn}
              </p>

              {/* Featured Real Deenora Screenshot */}
              <div className="mt-7 overflow-hidden rounded-3xl border border-blue-100 bg-white p-2 sm:p-3 deenora-card-shadow">
                <img
                  src={post.coverImage}
                  alt={isBn ? post.coverAltBn : post.coverAltEn}
                  width={1440}
                  height={900}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto rounded-2xl border border-slate-100"
                />
              </div>
            </div>
          </header>

          {/* 3. ARTICLE CONTENT BODY */}
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
            {/* Quick Table of Contents */}
            <div className="mb-10 rounded-2xl border border-blue-100 bg-[#F8FBFF] p-5 sm:p-6">
              <p className="font-display text-sm sm:text-base font-bold text-[#1E3A8A] mb-3">
                {isBn ? 'এই গাইডে যা যা থাকছে:' : 'In this guide:'}
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex items-center gap-2 hover:text-[#2563EB] transition-colors font-medium"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                      <span>{isBn ? section.headingBn : section.headingEn}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Sections */}
            <div className="space-y-10">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold leading-snug text-[#0F172A]">
                    {isBn ? section.headingBn : section.headingEn}
                  </h2>

                  <div className="space-y-3.5 text-[15.5px] sm:text-base leading-[1.8] text-slate-700">
                    {(isBn ? section.paragraphsBn : section.paragraphsEn).map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  {section.subheadings && section.subheadings.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {section.subheadings.map((sub) => (
                        <div
                          key={sub.titleBn}
                          className="rounded-2xl border border-blue-100/90 bg-[#F8FBFF] p-5"
                        >
                          <h3 className="font-display text-base font-bold text-[#1E3A8A]">
                            {isBn ? sub.titleBn : sub.titleEn}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-700">
                            {isBn ? sub.textBn : sub.textEn}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.bulletsBn && section.bulletsBn.length > 0 && (
                    <ul className="space-y-2.5 pt-1">
                      {(isBn ? section.bulletsBn : section.bulletsEn ?? section.bulletsBn).map(
                        (bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[15px] leading-relaxed text-slate-700"
                          >
                            <CheckCircle2 className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        )
                      )}
                    </ul>
                  )}

                  {section.tipBn && (
                    <div className="mt-4 flex items-start gap-3 rounded-2xl border border-blue-200 bg-[#EFF6FF] p-4 sm:p-5 text-sm leading-relaxed text-[#1E3A8A]">
                      <Lightbulb className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                      <p className="font-medium">{isBn ? section.tipBn : section.tipEn}</p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* 4. INTERNAL LINKS TO RELEVANT SEO LANDING PAGES */}
            <div className="mt-12 rounded-3xl border border-blue-100 bg-[#F8FBFF] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                {isBn ? 'সম্পর্কিত দ্বীনোরা সলিউশন' : 'Related Deenora Solutions'}
              </p>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                {isBn
                  ? 'এই বিষয়ে দ্বীনোরার পূর্ণাঙ্গ মডিউলসমূহ দেখুন'
                  : 'Explore Dedicated Deenora Modules for This Topic'}
              </h2>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {post.internalLinks.map((link) => (
                  <a
                    key={link.route}
                    href={link.route}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    className="group flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 deenora-card-shadow hover:border-blue-300 transition-all"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                        {isBn ? link.labelBn : link.labelEn}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {isBn ? link.descBn : link.descEn}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                      <span>{isBn ? 'বিস্তারিত দেখুন' : 'Explore solution'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* 5. BOTTOM CONVERSION CTA BOX */}
            <div className="mt-10 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1E3A8A] p-6 sm:p-9 text-white shadow-xl shadow-blue-900/20">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-sky-100">
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isBn
                      ? 'মাত্র ৫০৳/মাস থেকে শুরু · ফ্রি লাইভ ডেমো'
                      : 'Starts at ৳50/month · Free Live Demo'}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                  {isBn
                    ? 'আপনার প্রতিষ্ঠানে দ্বীনোরা ব্যবহার করে দেখতে চান?'
                    : 'Ready to Try Deenora for Your Institution?'}
                </h2>

                <p className="text-sm sm:text-[15px] leading-relaxed text-blue-100 max-w-2xl">
                  {isBn
                    ? 'সরাসরি লাইভ ডেমো ওয়েব পোর্টালে প্রবেশ করুন (লগইন: admin@gmail.com · পাসওয়ার্ড: 2026) অথবা যেকোনো প্রশ্নে আমাদের বাংলা সাপোর্ট টিমের সাথে কল বা WhatsApp-এ কথা বলুন।'
                    : 'Try our live demo directly at deenora.app (admin@gmail.com / 2026) or reach our Bangla support team via WhatsApp or phone.'}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href={DEENORA_CONTACT.webAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackOutboundClick('demo_click', {
                        label: `blog_cta_demo_${post.slug}`,
                        location: 'blog_post_cta',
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
                        label: `blog_cta_whatsapp_${post.slug}`,
                        location: 'blog_post_cta',
                        url: DEENORA_CONTACT.whatsappHref,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-emerald-600 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{isBn ? 'WhatsApp মেসেজ দিন' : 'Chat on WhatsApp'}</span>
                  </a>

                  <a
                    href={DEENORA_CONTACT.phoneHref}
                    onClick={() =>
                      trackOutboundClick('call_click', {
                        label: `blog_cta_call_${post.slug}`,
                        location: 'blog_post_cta',
                        url: DEENORA_CONTACT.phoneHref,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors whitespace-nowrap tabular-bengali"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{isBn ? 'কল করুন: ০১৬২৯-৭৮০২৯৭' : 'Call 01629-780297'}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* 6. MORE BLOG ARTICLES */}
        <section className="py-12 sm:py-16 bg-[#F8FBFF] border-t border-blue-100/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  {isBn ? 'আরও পড়ুন — দ্বীনোরা ব্লগ ও গাইড' : 'More Guides from Deenora Blog'}
                </h2>
              </div>
              <a
                href="/blog"
                onClick={(e) => handleLinkClick(e, '/blog')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>{isBn ? 'সব আর্টিকেল দেখুন' : 'View all articles'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPosts.map((rel) => (
                <a
                  key={rel.route}
                  href={rel.route}
                  onClick={(e) => handleLinkClick(e, rel.route)}
                  className="group flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 deenora-card-shadow hover:border-blue-300 transition-all"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1E3A8A]">
                      {isBn ? rel.categoryBn : rel.categoryEn}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {isBn ? rel.h1Bn : rel.h1En}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {isBn ? rel.excerptBn : rel.excerptEn}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                    <span>{isBn ? 'সম্পূর্ণ পড়ুন' : 'Read guide'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 7. CONSISTENT DEEP NAVY FOOTER */}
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
                    label: `footer_phone_${post.slug}`,
                    location: 'blog_post_footer',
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
                    label: `footer_whatsapp_${post.slug}`,
                    location: 'blog_post_footer',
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

export default BlogPostPage;
