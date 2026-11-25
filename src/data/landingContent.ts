import type { ShowcaseTabId } from './showcaseScreens';

export type Language = 'bn' | 'en';
export type FeaturePreviewTab = ShowcaseTabId;

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroBridgeItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'phone' | 'sms' | 'fingerprint' | 'utensils' | 'book' | 'receipt';
  accent: string;
  targetTab: FeaturePreviewTab;
}

export interface StatItem {
  value: string;
  label: string;
  icon: 'building' | 'users' | 'shield' | 'headset';
  accent: string;
}

export interface TrustedInstitution {
  name: string;
  location?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'userPlus'
    | 'scanFace'
    | 'wallet'
    | 'award'
    | 'messageSquare'
    | 'bookOpen'
    | 'utensils'
    | 'fileQuestion'
    | 'globe'
    | 'cloudCheck';
  tag?: string;
}

export interface StepItem {
  stepNumber: string;
  title: string;
  subtitle: string;
  icon: 'building' | 'settings' | 'rocket';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  designation: string;
  institution: string;
  district: string;
  initials: string;
  avatarBg: string;
}

export interface PricingPackage {
  id: 'starter' | 'smart' | 'enterprise';
  name: string;
  tagline: string;
  price: string;
  period: string;
  billingNote: string;
  popular?: boolean;
  popularBadge?: string;
  highlightNote: string;
  features: string[];
  ctaText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VideoTutorialItem {
  id: string;
  youtubeId: string;
  embedUrl: string;
  watchUrl: string;
  tabLabel: string;
  title: string;
  summary: string;
}

export interface LandingCopy {
  brandName: string;
  brandTagline: string;
  nav: NavItem[];
  ctaDemo: string;
  ctaLogin: string;
  hero: {
    topBadge: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitle: string;
    checks: string[];
    primaryCta: string;
    secondaryCta: string;
    mottoLine1: string;
    mottoLine2: string;
    bridgeItems: HeroBridgeItem[];
  };
  about: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    paragraphs: string[];
    yearRoundNote: string;
    ctaLabel: string;
    videoBadge: string;
    videoDuration: string;
    videoTitle: string;
    stats: StatItem[];
  };
  trusted: {
    kicker: string;
    title: string;
    subtitle: string;
    activeBadge: string;
    institutions: TrustedInstitution[];
  };
  features: {
    kicker: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
    previewTabs: { id: FeaturePreviewTab; label: string }[];
  };
  howItWorks: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
    checklistHeader: string;
    checklistItems: string[];
  };
  testimonials: {
    kicker: string;
    title: string;
    subtitle: string;
    verifiedLabel: string;
    items: TestimonialItem[];
  };
  pricing: {
    kicker: string;
    title: string;
    subtitle: string;
    quoteLine1: string;
    quoteLine2: string;
    footnote: string;
    packages: PricingPackage[];
  };
  demoFaq: {
    kicker: string;
    title: string;
    subtitle: string;
    faqTitle: string;
    faqs: FaqItem[];
    formTitle: string;
    formSubtitle: string;
    selectedPackageLabel: string;
    fields: {
      institutionName: string;
      institutionNamePlaceholder: string;
      institutionType: string;
      institutionTypes: string[];
      phone: string;
      phonePlaceholder: string;
      district: string;
      districtPlaceholder: string;
      studentCount: string;
      studentRanges: string[];
    };
    submitLabel: string;
    submittingLabel: string;
    whatsappCta: string;
    successTitle: string;
    successBody: string;
    resetLabel: string;
    validation: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
  };
  preFooter: {
    title: string;
    subtitle: string;
    cta: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    resourcesTitle: string;
    contactTitle: string;
    resources: { label: string; href: string }[];
    helplineLabel: string;
    helplineDisplay: string;
    helplineHours: string;
    whatsappLabel: string;
    youtubeLabel: string;
    emailLabel: string;
    address: string;
    copyright: string;
    privacy: string;
    terms: string;
    madeWith: string;
  };
  videoModal: {
    title: string;
    subtitle: string;
    videosLabel: string;
    watchOnYoutube: string;
    bookDemoCta: string;
    videos: VideoTutorialItem[];
  };
}

export const DEENORA_CONTACT = {
  phoneHref: 'tel:+8801629780297',
  whatsappNumber: '8801629780297',
  whatsappHref: 'https://wa.me/8801629780297',
  email: 'deenoratech@gmail.com',
  emailHref: 'mailto:deenoratech@gmail.com',
  loginUrl: 'https://deenora.app/',
  webAppUrl: 'https://deenora.app/',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=app.deenora',
  demoEmail: 'admin@gmail.com',
  demoPassword: '2026',
  youtubeUrl: 'https://www.youtube.com/watch?v=VMZLBYHvuig',
};

export const BANGLADESH_DISTRICTS_BN = [
  'ঢাকা',
  'চট্টগ্রাম',
  'সিলেট',
  'রাজশাহী',
  'খুলনা',
  'বরিশাল',
  'রংপুর',
  'ময়মনসিংহ',
  'কুমিল্লা',
  'গাজীপুর',
  'নারায়ণগঞ্জ',
  'ফেনী',
  'নীলফামারী',
  'পঞ্চগড়',
  'লালমনিরহাট',
  'বগুড়া',
  'যশোর',
  'নোয়াখালী',
  'টাঙ্গাইল',
  'কক্সবাজার',
  'দিনাজপুর',
  'পাবনা',
  'ব্রাহ্মণবাড়িয়া',
  'নরসিংদী',
  'কিশোরগঞ্জ',
  'হবিগঞ্জ',
  'মৌলভীবাজার',
  'সুনামগঞ্জ',
  'সাতক্ষীরা',
  'অন্যান্য জেলা',
];

export const BANGLADESH_DISTRICTS_EN = [
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
  'Cumilla',
  'Gazipur',
  'Narayanganj',
  'Feni',
  'Nilphamari',
  'Panchagarh',
  'Lalmonirhat',
  'Bogura',
  'Jashore',
  'Noakhali',
  'Tangail',
  'Cox’s Bazar',
  'Dinajpur',
  'Pabna',
  'Brahmanbaria',
  'Narsingdi',
  'Kishoreganj',
  'Habiganj',
  'Moulvibazar',
  'Sunamganj',
  'Satkhira',
  'Other District',
];

export const LANDING_CONTENT: Record<Language, LandingCopy> = {
  bn: {
    brandName: 'দ্বীনোরা',
    brandTagline: 'স্মার্ট শিক্ষা, উন্নত ভবিষ্যৎ',
    nav: [
      { id: 'home', label: 'হোম' },
      { id: 'features', label: 'ফিচারসমূহ' },
      { id: 'pricing', label: 'প্যাকেজ' },
      { id: 'video-demo', label: 'ভিডিও ডেমো' },
      { id: 'institutions', label: 'প্রতিষ্ঠানসমূহ' },
      { id: 'blog', label: 'ব্লগ' },
      { id: 'demo-form', label: 'যোগাযোগ' },
      { id: 'privacy', label: 'প্রাইভেসি পলিসি' },
    ],
    ctaDemo: 'লাইভ ডেমো দেখুন',
    ctaLogin: 'লগইন',
    hero: {
      topBadge: '৪৯২টি শিক্ষাপ্রতিষ্ঠানের ভরসা · মাত্র ৫০৳/মাস থেকে শুরু',
      headlinePrefix: 'দ্বীনোরা — আপনার প্রতিষ্ঠানের',
      headlineHighlight: 'ডিজিটাল পার্টনার',
      subtitle:
        'কওমি, হিফজ, আলিয়া, স্কুল, কিন্ডারগার্টেন ও কোচিং—সব প্রতিষ্ঠানের হাজিরা, হিসাব, হিফজ, হোস্টেল, প্রশ্ন ব্যাংক ও অভিভাবক যোগাযোগ এক প্ল্যাটফর্মে।',
      checks: ['সহজ ব্যবহার', 'শক্তিশালী', '১০০% সুরক্ষিত', 'সারা বছর সাপোর্ট'],
      primaryCta: 'ভিডিও ডেমো দেখুন',
      secondaryCta: 'লাইভ ডেমো লগইন',
      mottoLine1: 'আপনার প্রতিষ্ঠানের ম্যানেজমেন্ট,',
      mottoLine2: 'এখন আরও সহজ!',
      bridgeItems: [
        {
          id: 'voice-whatsapp',
          title: 'ভয়েস কল ও WhatsApp',
          subtitle: 'এক ক্লিকে অভিভাবক নোটিশ',
          icon: 'phone',
          accent: 'bg-blue-50 text-blue-600',
          targetTab: 'students',
        },
        {
          id: 'bulk-sms',
          title: 'বাল্ক SMS ও পুশ',
          subtitle: 'তাৎক্ষণিক অনুপস্থিতি ও ফি এলার্ট',
          icon: 'sms',
          accent: 'bg-emerald-50 text-emerald-600',
          targetTab: 'communication',
        },
        {
          id: 'smart-attendance',
          title: 'স্মার্ট হাজিরা',
          subtitle: 'বায়োমেট্রিক, RFID ও অ্যাপ হাজিরা',
          icon: 'fingerprint',
          accent: 'bg-indigo-50 text-indigo-600',
          targetTab: 'attendance',
        },
        {
          id: 'hostel-mess',
          title: 'হোস্টেল ও বাবুর্চি হিসাব',
          subtitle: 'দৈনিক বাজার, মিল ও খোরাকি',
          icon: 'utensils',
          accent: 'bg-amber-50 text-amber-600',
          targetTab: 'hostel',
        },
        {
          id: 'hifz-tracker',
          title: '৩০ পারা হিফজ ট্র্যাকার',
          subtitle: 'সবক, সাতসবক ও আমুখতা রিপোর্ট',
          icon: 'book',
          accent: 'bg-sky-50 text-sky-600',
          targetTab: 'hifz',
        },
        {
          id: 'accounts-result',
          title: 'হিসাব ও অটো রেজাল্ট',
          subtitle: 'বকেয়া রশিদ ও মার্কশিট অটোমেটিক',
          icon: 'receipt',
          accent: 'bg-violet-50 text-violet-600',
          targetTab: 'accounting',
        },
      ],
    },
    about: {
      kicker: 'দ্বীনোরা সম্পর্কে',
      titlePrefix: 'পূর্ণাঙ্গ শিক্ষা প্রতিষ্ঠান',
      titleHighlight: 'ম্যানেজমেন্ট সলিউশন',
      paragraphs: [
        'দ্বীনোরা কেবল ২ মাসের মৌসুমি কোনো অফার বা সফটওয়্যার নয়—এটি সারা বছরের জন্য আপনার প্রতিষ্ঠানের বিশ্বস্ত ডিজিটাল পার্টনার। ভর্তি মৌসুম থেকে শুরু করে দৈনিক হাজিরা, মাসিক ফি আদায়, হোস্টেল বাবুর্চি হিসাব ও বার্ষিক পরীক্ষার রেজাল্ট পর্যন্ত প্রতিটি কাজ হয় নির্ভুল ও স্বচ্ছভাবে।',
        'বাংলাদেশের কওমি, হিফজ ও আলিয়া মাদরাসা থেকে শুরু করে আধুনিক স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টারের বাস্তব চাহিদা অনুযায়ী তৈরি হওয়ায় যেকোনো শিক্ষক মোবাইল থেকেই সহজে পরিচালনা করতে পারেন।',
      ],
      yearRoundNote:
        'একবার সেটআপ করেই নিশ্চিন্ত থাকুন—নতুন আপডেট, ফ্রি অনবোর্ডিং ট্রেনিং ও ডেডিকেটেড বাংলা সাপোর্ট সারা বছর সাথে থাকে।',
      ctaLabel: 'ফ্রি লাইভ ডেমো দেখুন',
      videoBadge: '৪৯২টি মাদরাসা ও স্কুলের ভরসা',
      videoDuration: '৪টি আসল ভিডিও টিউটোরিয়াল',
      videoTitle: 'ক্লিক করে দ্বীনোরার আসল ভিডিও ডেমো দেখুন (YouTube)',
      stats: [
        {
          value: '৪৯২টি',
          label: 'সক্রিয় মাদরাসা ও স্কুল',
          icon: 'building',
          accent: 'bg-blue-50 text-blue-600',
        },
        {
          value: '১০০K+',
          label: 'নিয়মিত শিক্ষার্থী পরিচালিত',
          icon: 'users',
          accent: 'bg-emerald-50 text-emerald-600',
        },
        {
          value: '৯৯.৯%',
          label: 'আপটাইম ও ক্লাউড নিরাপত্তা',
          icon: 'shield',
          accent: 'bg-sky-50 text-sky-600',
        },
        {
          value: '২৪/৭',
          label: 'ডেডিকেটেড বাংলা লাইভ সাপোর্ট',
          icon: 'headset',
          accent: 'bg-indigo-50 text-indigo-600',
        },
      ],
    },
    trusted: {
      kicker: 'সক্রিয় শিক্ষাপ্রতিষ্ঠানসমূহ',
      title: 'যারা দ্বীনোরা ব্যবহার করছেন',
      subtitle: 'সারাদেশের ৪৯২টি মাদরাসা, স্কুল, হিফজখানা ও একাডেমি প্রতিদিন আস্থা রাখছে দ্বীনোরায়',
      activeBadge: 'সক্রিয় প্রতিষ্ঠান',
      institutions: [
        {
          name: 'মিরপুর দারুল হুদা মডেল মাদরাসা',
          location: 'মিরপুর-১, ঢাকা',
        },
        {
          name: 'ইকরা আল জামিয়া শিক্ষা পরিবার',
          location: 'আশুলিয়া, সাভার, ঢাকা',
        },
        {
          name: 'দারুল হেদায়াহ্ ইসলামিয়া মাদরাসা',
          location: 'দাগনভূঞা, ফেনী',
        },
        {
          name: 'মাহাতাব উদ্দিন মডেল মাদরাসা',
          location: 'নীলফামারী',
        },
        {
          name: 'সোনামণি ইসলামী একাডেমি',
          location: 'ফুলতলা, পঞ্চগড়',
        },
        {
          name: 'কাজি কড়িয়াল মারকাযুস সুন্নাহ মডেল মাদরাসা',
        },
        {
          name: 'শালমারা সরকারবাড়ী বাইতুন নুর নূরানী ও হাফিজিয়া মাদরাসা',
          location: 'আদিতমারী, লালমনিরহাট',
        },
        {
          name: 'চড়ানল ইসলামিয়া ইউনুছিয়া হাফেজিয়া মাদরাসা',
          location: 'বুড়িচং, কুমিল্লা',
        },
        {
          name: 'জয়নাল আবেদীন তালিমুল কুরআন মহিলা মাদ্রাসা',
        },
      ],
    },
    features: {
      kicker: 'আধুনিক ফিচারসমূহ',
      title: 'আধুনিক প্রতিষ্ঠানের জন্য শক্তিশালী ফিচারসমূহ',
      subtitle:
        'ভর্তি থেকে রেজাল্ট, হিফজ থেকে হোস্টেল—একটি প্রতিষ্ঠানের প্রতিদিনের সব প্রশাসনিক কাজ এক জায়গায়।',
      items: [
        {
          id: 'student-admission',
          title: 'শিক্ষার্থী ও অনলাইন ভর্তি',
          description: 'ডিজিটাল প্রোফাইল, ফর্ম, আইডি কার্ড ও শ্রেণি উন্নয়ন এক ক্লিকে।',
          icon: 'userPlus',
        },
        {
          id: 'attendance',
          title: 'ডিজিটাল ও বায়োমেট্রিক হাজিরা',
          description: 'ফিঙ্গারপ্রিন্ট, RFID বা মোবাইল অ্যাপে হাজিরা ও তাৎক্ষণিক SMS।',
          icon: 'scanFace',
        },
        {
          id: 'fees-due',
          title: 'হিসাব ও বকেয়া ম্যানেজমেন্ট',
          description: 'মাসিক বেতন, রশিদ প্রিন্ট, বকেয়া রিমাইন্ডার ও আয়-ব্যয় খতিয়ান।',
          icon: 'wallet',
        },
        {
          id: 'exam-result',
          title: 'পরীক্ষা ও অটো রেজাল্ট',
          description: 'সিট প্ল্যান, প্রবেশপত্র, ট্যাবুলেশন শিট ও মার্কশিট অটো তৈরি।',
          icon: 'award',
        },
        {
          id: 'communication',
          title: 'ভয়েস কল, SMS ও লাইভ চ্যাট',
          description: 'অভিভাবকদের কাছে রেকর্ড ভয়েস কল, বাংলা SMS ও WhatsApp নোটিশ।',
          icon: 'messageSquare',
        },
        {
          id: 'hifz-tracker',
          title: '৩০ পারা হিফজ ও সবক ট্র্যাকার',
          description: 'প্রতিদিনের সবক, সাতসবক, আমুখতা ও খতম প্রগ্রেস রিপোর্ট।',
          icon: 'bookOpen',
          tag: 'জনপ্রিয়',
        },
        {
          id: 'hostel-mess',
          title: 'হোস্টেল ও বাবুর্চি লাইভ হিসাব',
          description: 'রুম বণ্টন, দৈনিক বাজার খরচ, মিল রেট ও বোর্ডার বিল হিসাব।',
          icon: 'utensils',
          tag: 'এক্সক্লুসিভ',
        },
        {
          id: 'question-bank',
          title: 'সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার',
          description: 'নূরানী, বেফাক, আলিয়া ও NCTB সিলেবাস অনুযায়ী মিনিটেই প্রশ্নপত্র তৈরি করুন।',
          icon: 'fileQuestion',
        },
        {
          id: 'own-website',
          title: 'প্রতিষ্ঠানের নিজস্ব ওয়েবসাইট',
          description: 'নোটিশ বোর্ড, অনলাইন ভর্তি ও রেজাল্ট পোর্টালসহ ডায়নামিক সাইট।',
          icon: 'globe',
        },
        {
          id: 'cloud-backup',
          title: 'অটো ক্লাউড ব্যাকআপ',
          description: 'ব্যাংক-গ্রেড এনক্রিপশন ও দৈনিক স্বয়ংক্রিয় ব্যাকআপে শতভাগ সুরক্ষা।',
          icon: 'cloudCheck',
        },
      ],
      previewTabs: [
        { id: 'dashboard', label: 'ড্যাশবোর্ড' },
        { id: 'hifz', label: 'হিফজ ট্র্যাকার' },
        { id: 'accounting', label: 'ফি ও হিসাব' },
      ],
    },
    howItWorks: {
      kicker: 'শুরু করার প্রক্রিয়া',
      title: 'মাত্র ৩টি সহজ ধাপে শুরু করুন',
      subtitle: 'কোনো টেকনিক্যাল ঝামেলা ছাড়াই আজই আপনার প্রতিষ্ঠানকে সম্পূর্ণ ডিজিটাল করুন।',
      steps: [
        {
          stepNumber: '০১',
          title: 'প্রতিষ্ঠান নিবন্ধন করুন',
          subtitle: '২ মিনিটে অ্যাকাউন্ট সেটআপ ও প্রতিষ্ঠানের প্রোফাইল তৈরি করুন।',
          icon: 'building',
        },
        {
          stepNumber: '০২',
          title: 'ক্লাস ও ফি কাস্টমাইজ করুন',
          subtitle: 'আমাদের টিমের ফ্রি সহায়তায় শ্রেণি, বেতন কাঠামো ও শিক্ষার্থী যুক্ত করুন।',
          icon: 'settings',
        },
        {
          stepNumber: '০৩',
          title: 'স্মার্ট ম্যানেজমেন্ট শুরু করুন',
          subtitle: 'অভিভাবক, শিক্ষক ও পরিচালক সবাই একসাথে যুক্ত থাকুন এক প্ল্যাটফর্মে।',
          icon: 'rocket',
        },
      ],
      checklistHeader: 'দ্বীনোরা অনবোর্ডিং চেকলিস্ট',
      checklistItems: [
        'প্রতিষ্ঠানের নাম, লোগো ও শাখা সেটআপ সম্পন্ন',
        'ক্লাস, জামাত ও মাসিক ফি কাঠামো তৈরি',
        'শিক্ষক ও অভিভাবক পোর্টাল অ্যাক্সেস চালু',
        'অটো SMS ও WhatsApp নোটিফিকেশন সক্রিয়',
      ],
    },
    testimonials: {
      kicker: 'মতামত ও অভিজ্ঞতা',
      title: 'প্রতিষ্ঠান প্রধানদের অভিজ্ঞতা',
      subtitle: 'যাঁরা প্রতিদিন দ্বীনোরা ব্যবহার করে প্রতিষ্ঠানের সময় ও খরচ দুটোই সাশ্রয় করছেন',
      verifiedLabel: 'ভেরিফায়েড প্রতিষ্ঠান',
      items: [
        {
          id: 't1',
          quote:
            'দ্বীনোরা ব্যবহারের পর থেকে আমাদের মাদরাসার হিফজ সবক রিপোর্ট আর হোস্টেলের বাবুর্চি হিসাব রাখা অবিশ্বাস্য রকমের সহজ হয়ে গেছে। অভিভাবকেরাও প্রতিদিন মোবাইলে সন্তানের অগ্রগতি দেখতে পারেন।',
          name: 'মাওলানা আব্দুল কাদের',
          designation: 'মুহতামিম',
          institution: 'মিরপুর দারুল হুদা মডেল মাদরাসা',
          district: 'মিরপুর-১, ঢাকা',
          initials: 'আক',
          avatarBg: 'from-blue-600 to-indigo-700',
        },
        {
          id: 't2',
          quote:
            'মাত্র ১০০ টাকা মাসিক খরচে এত আধুনিক সফটওয়্যার ও সারা বছর বাংলা সাপোর্ট সত্যিই অসাধারণ। আগে বেতন আদায় ও বকেয়া মেলাতে ৪–৫ দিন লাগত, এখন মাত্র ১০ মিনিটেই সব রিপোর্ট হাতে পাই।',
          name: 'মো. রফিকুল ইসলাম',
          designation: 'অধ্যক্ষ',
          institution: 'ইকরা আল জামিয়া শিক্ষা পরিবার',
          district: 'আশুলিয়া, সাভার, ঢাকা',
          initials: 'রই',
          avatarBg: 'from-sky-600 to-blue-700',
        },
        {
          id: 't3',
          quote:
            'এক ক্লিকে ভয়েস কল, বাংলা SMS পাঠানো আর সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB) থেকে পরীক্ষার প্রশ্ন বানানো আমাদের শিক্ষকদের পরিশ্রম অর্ধেক কমিয়ে দিয়েছে। দ্বীনোরা টিমের সাপোর্ট সত্যিই প্রশংসনীয়।',
          name: 'মাওলানা আতিকুর রহমান',
          designation: 'প্রতিষ্ঠান পরিচালক',
          institution: 'দারুল হেদায়াহ্ ইসলামিয়া মাদরাসা',
          district: 'দাগনভূঞা, ফেনী',
          initials: 'আর',
          avatarBg: 'from-indigo-600 to-blue-800',
        },
      ],
    },
    pricing: {
      kicker: 'স্বচ্ছ মূল্য তালিকা',
      title: 'সকল প্রতিষ্ঠানের জন্য সহজ প্যাকেজ',
      subtitle: 'কোনো লুকানো চার্জ নেই—প্রতিষ্ঠানের আকার ও প্রয়োজন অনুযায়ী সাশ্রয়ী মাসিক প্যাকেজ বেছে নিন।',
      quoteLine1: '“বড় হোক বা ছোট,',
      quoteLine2: 'দ্বীনোরা আছে সব প্রতিষ্ঠানের পাশে।”',
      footnote: 'সকল প্যাকেজে ফ্রি অনবোর্ডিং ট্রেনিং, অটো ক্লাউড ব্যাকআপ ও বাংলা লাইভ সাপোর্ট অন্তর্ভুক্ত।',
      packages: [
        {
          id: 'starter',
          name: 'স্টার্টার',
          tagline: 'ছোট প্রতিষ্ঠান ও কোচিং সেন্টারের জন্য',
          price: '৳৫০',
          period: '/মাস',
          billingNote: 'প্রতি মাস · কোনো হিডেন চার্জ নেই',
          highlightNote: 'সহজ শুরু, ন্যূনতম খরচ',
          features: [
            'শিক্ষার্থী প্রোফাইল ও ভর্তি তালিকা',
            'বাল্ক বাংলা SMS নোটিফিকেশন',
            'শিক্ষক ও স্টাফ ম্যানেজমেন্ট',
            'একাডেমিক ক্যালেন্ডার ও নোটিশ বোর্ড',
            'নিরাপদ ক্লাউড ডেটা সংরক্ষণ',
          ],
          ctaText: 'স্টার্টার শুরু করুন',
        },
        {
          id: 'smart',
          name: 'স্মার্ট / একাডেমিক',
          tagline: 'মাদরাসা ও স্কুলের পূর্ণাঙ্গ দৈনন্দিন পরিচালনা',
          price: '৳১০০',
          period: '/মাস',
          billingNote: 'প্রতি মাস · কোনো হিডেন চার্জ নেই',
          popular: true,
          popularBadge: 'সবচেয়ে জনপ্রিয়',
          highlightNote: '৪৯২টি প্রতিষ্ঠানের প্রথম পছন্দ',
          features: [
            'স্টার্টারের সকল ফিচার অন্তর্ভুক্ত',
            'ডিজিটাল ও বায়োমেট্রিক হাজিরা সিস্টেম',
            'ভয়েস কল ও WhatsApp অটো নোটিশ',
            'পরীক্ষা, সিট প্ল্যান ও অটো মার্কশিট',
            'সম্পূর্ণ ফি, বকেয়া, রশিদ ও আয়-ব্যয় রিপোর্ট',
          ],
          ctaText: 'স্মার্ট প্যাকেজ নিন',
        },
        {
          id: 'enterprise',
          name: 'এন্টারপ্রাইজ / Ultimate',
          tagline: 'আবাসিক মাদরাসা, হিফজ ও বড় প্রতিষ্ঠানের জন্য',
          price: '৳২৫০ – ৳৪০০',
          period: '/মাস',
          billingNote: 'প্রতি মাস · কোনো হিডেন চার্জ নেই',
          highlightNote: 'সব প্রিমিয়াম মডিউল + নিজস্ব ওয়েবসাইট',
          features: [
            'স্মার্ট প্যাকেজের সকল ফিচার অন্তর্ভুক্ত',
            '৩০ পারা হিফজ ও সবক ট্র্যাকার + অভিভাবক পোর্টাল',
            'হোস্টেল ও বাবুর্চি লাইভ বাজার-মিল হিসাব',
            'সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB)',
            'প্রতিষ্ঠানের নিজস্ব ডায়নামিক ওয়েবসাইট',
          ],
          ctaText: 'ডেমো ও পরামর্শ নিন',
        },
      ],
    },
    demoFaq: {
      kicker: 'লাইভ ডেমো ও জিজ্ঞাসা',
      title: 'ডেমো দেখতে এখানে লগইন করুন',
      subtitle:
        'কোনো ফর্ম পূরণ ছাড়াই সরাসরি Google Play অ্যাপ অথবা ওয়েব অ্যাপে লগইন করে দ্বীনোরার সম্পূর্ণ সিস্টেম দেখে নিন। যেকোনো প্রশ্ন থাকলে জানাবেন।',
      faqTitle: 'সাধারণ জিজ্ঞাসাসমূহ (FAQ)',
      faqs: [
        {
          id: 'faq-support',
          question: 'সফটওয়্যার শিখতে ও ব্যবহার করতে কি আলাদা সাপোর্ট পাওয়া যাবে?',
          answer:
            'হ্যাঁ, আমাদের ডেডিকেটেড বাংলা সাপোর্ট টিম ফোনে, WhatsApp-এ এবং অনলাইন স্ক্রিন-শেয়ারের মাধ্যমে আপনার শিক্ষক ও অফিস স্টাফদের ফ্রি ট্রেনিং দেয়। সারা বছর ২৪/৭ সাপোর্ট সম্পূর্ণ ফ্রি।',
        },
        {
          id: 'faq-backup',
          question: 'আমাদের প্রতিষ্ঠানের হিসাব ও শিক্ষার্থীর তথ্য কতটা নিরাপদ?',
          answer:
            'প্রতিটি প্রতিষ্ঠানের ডেটা সম্পূর্ণ আলাদা (আইসোলেটেড) ও ব্যাংক-গ্রেড এনক্রিপ্টেড ক্লাউড সার্ভারে সংরক্ষিত থাকে। প্রতিদিন স্বয়ংক্রিয় ব্যাকআপ হয়, তাই ফোন বা কম্পিউটার নষ্ট হলেও কোনো তথ্য হারানোর ভয় নেই।',
        },
        {
          id: 'faq-biometric',
          question: 'বায়োমেট্রিক ফিঙ্গারপ্রিন্ট বা RFID মেশিন কি দ্বীনোরার সাথে যুক্ত করা যাবে?',
          answer:
            'অবশ্যই। ZKTeco-সহ প্রচলিত প্রায় সব বায়োমেট্রিক ফিঙ্গারপ্রিন্ট ও RFID পাঞ্চ মেশিন দ্বীনোরার সাথে সরাসরি সিঙ্ক হয়। শিক্ষার্থী পাঞ্চ করা মাত্র অভিভাবকের ফোনে স্বয়ংক্রিয় হাজিরা SMS চলে যায়।',
        },
        {
          id: 'faq-cost',
          question: 'মাসিক খরচ কীভাবে হিসাব হয়? কোনো হিডেন চার্জ আছে কি?',
          answer:
            'কোনো হিডেন চার্জ নেই। স্টার্টার মাত্র ৳৫০/মাস, স্মার্ট/একাডেমিক ৳১০০/মাস এবং সকল প্রিমিয়াম ফিচারসহ এন্টারপ্রাইজ ৳২৫০–৳৪০০/মাস। শুধুমাত্র বাল্ক SMS ও ভয়েস কল ব্যবহার অনুযায়ী রিচার্জ করতে হয়।',
        },
        {
          id: 'faq-website',
          question: 'প্রতিষ্ঠানের নিজস্ব ওয়েবসাইট কি প্যাকেজের সাথেই পাওয়া যাবে?',
          answer:
            'এন্টারপ্রাইজ / Ultimate প্যাকেজে আপনার প্রতিষ্ঠানের নিজস্ব ডায়নামিক ওয়েবসাইট যুক্ত থাকে, যেখানে নোটিশ বোর্ড, ফটো গ্যালারি, অনলাইন ভর্তি ফর্ম ও রেজাল্ট চেক করার সুবিধা থাকে।',
        },
      ],
      formTitle: 'ফ্রি ডেমো রিকোয়েস্ট ফর্ম',
      formSubtitle: 'কোনো পেমেন্ট লাগবে না · সম্পূর্ণ ফ্রি লাইভ ডেমো',
      selectedPackageLabel: 'নির্বাচিত প্যাকেজ',
      fields: {
        institutionName: 'প্রতিষ্ঠানের নাম',
        institutionNamePlaceholder: 'যেমন: মিরপুর দারুল হুদা মডেল মাদরাসা',
        institutionType: 'প্রতিষ্ঠানের ধরন',
        institutionTypes: [
          'কওমি মাদরাসা',
          'হিফজ মাদরাসা',
          'আলিয়া মাদরাসা',
          'স্কুল',
          'কিন্ডারগার্টেন',
          'কোচিং সেন্টার',
        ],
        phone: 'মোবাইল নম্বর',
        phonePlaceholder: '016XXXXXXXX',
        district: 'জেলা',
        districtPlaceholder: 'জেলা নির্বাচন করুন',
        studentCount: 'শিক্ষার্থী সংখ্যা',
        studentRanges: ['১ – ১০০ জন', '১০১ – ৩০০ জন', '৩০১ – ৬০০ জন', '৬০১ – ১,০০০ জন', '১,০০০+ জন'],
      },
      submitLabel: 'ফ্রি ডেমো রিকোয়েস্ট পাঠান',
      submittingLabel: 'রিকোয়েস্ট পাঠানো হচ্ছে...',
      whatsappCta: 'WhatsApp-এ ডেমো কনফার্ম করুন (০১৬২৯-৭৮০২৯৭)',
      successTitle: 'আপনার ডেমো রিকোয়েস্ট সফলভাবে গৃহীত হয়েছে!',
      successBody:
        'ধন্যবাদ! নিচের বাটনে ক্লিক করে সরাসরি দ্বীনোরা WhatsApp (০১৬২৯-৭৮০২৯৭)-এ আপনার প্রতিষ্ঠানের তথ্য পাঠিয়ে তাৎক্ষণিক লাইভ ডেমো ও ওয়েবসাইট প্রিভিউ কনফার্ম করুন।',
      resetLabel: 'আরেকটি রিকোয়েস্ট পাঠান',
      validation: {
        nameRequired: 'অনুগ্রহ করে প্রতিষ্ঠানের নাম লিখুন।',
        phoneRequired: 'অনুগ্রহ করে সচল মোবাইল নম্বর দিন।',
        phoneInvalid: 'সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 016XXXXXXXX)।',
      },
    },
    preFooter: {
      title: 'আপনার প্রতিষ্ঠানকে ডিজিটাল করতে প্রস্তুত?',
      subtitle: 'আজই ৪৯২টি আধুনিক মাদরাসা ও স্কুলের সাথে যুক্ত হোন এবং সরাসরি লাইভ ডেমো দেখুন।',
      cta: 'লাইভ ডেমো দেখুন',
    },
    footer: {
      description:
        'বাংলাদেশের মাদরাসা, স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টারের জন্য আধুনিক, নিরাপদ ও সাশ্রয়ী পূর্ণাঙ্গ ডিজিটাল ম্যানেজমেন্ট প্ল্যাটফর্ম।',
      quickLinksTitle: 'দ্রুত লিংক',
      resourcesTitle: 'রিসোর্স ও সহায়তা',
      contactTitle: 'যোগাযোগ ও হেল্পলাইন',
      resources: [
        { label: 'ব্লগ ও গাইড', href: '/blog' },
        { label: 'ভিডিও টিউটোরিয়াল', href: '#video-demo' },
        { label: '৩০ পারা হিফজ মডিউল', href: '#features' },
        { label: 'হোস্টেল ও বাবুর্চি হিসাব', href: '#features' },
        { label: 'প্যাকেজ ও মূল্য তালিকা', href: '#pricing' },
        { label: 'সাধারণ জিজ্ঞাসা (FAQ)', href: '#demo-form' },
      ],
      helplineLabel: 'হেল্পলাইন ও WhatsApp',
      helplineDisplay: '০১৬২৯-৭৮০২৯৭',
      helplineHours: 'সপ্তাহে ৭ দিন সরাসরি বাংলা সাপোর্ট',
      whatsappLabel: 'WhatsApp সাপোর্ট',
      youtubeLabel: 'YouTube টিউটোরিয়াল',
      emailLabel: 'ইমেইল',
      address: 'কুরগাও, নবীনগর, সাভার, ঢাকা, বাংলাদেশ',
      copyright: '© ২০২৬ দ্বীনোরা (Deenora)। সর্বস্বত্ব সংরক্ষিত।',
      privacy: 'গোপনীয়তা নীতি',
      terms: 'ব্যবহারের শর্তাবলি',
      madeWith: 'শিক্ষার উন্নয়নে নিবেদিত',
    },
    videoModal: {
      title: 'দ্বীনোরা আসল ভিডিও টিউটোরিয়াল',
      subtitle: 'হিসাব, পরীক্ষা, বাল্ক SMS এবং ডেস্কটপ অ্যাপের সরাসরি ভিডিও ডেমো দেখুন',
      videosLabel: 'টিউটোরিয়াল নির্বাচন করুন',
      watchOnYoutube: 'YouTube-এ দেখুন',
      bookDemoCta: 'সরাসরি লাইভ ডেমোতে লগইন করুন',
      videos: [
        {
          id: 'vid-accounting',
          youtubeId: 'VMZLBYHvuig',
          embedUrl: 'https://www.youtube.com/embed/VMZLBYHvuig?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=VMZLBYHvuig',
          tabLabel: 'হিসাব টিউটোরিয়াল',
          title: 'হিসাব, মাসিক ফি ও আয়-ব্যয় ম্যানেজমেন্ট',
          summary:
            'দেখুন কীভাবে দ্বীনোরায় মাসিক বেতন আদায়, রশিদ প্রিন্ট, বকেয়া তালিকা ও আয়-ব্যয় খতিয়ান সহজে পরিচালনা করা হয়।',
        },
        {
          id: 'vid-exam',
          youtubeId: 'NqzNOX-pvII',
          embedUrl: 'https://www.youtube.com/embed/NqzNOX-pvII?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=NqzNOX-pvII',
          tabLabel: 'পরীক্ষার ফিচার',
          title: 'পরীক্ষা পরিচালনা ও অটো রেজাল্ট তৈরি',
          summary:
            'সিট প্ল্যান, প্রবেশপত্র, নম্বর এন্ট্রি এবং অটোমেটিক মার্কশিট ও ট্যাবুলেশন শিট তৈরির সম্পূর্ণ প্রক্রিয়া।',
        },
        {
          id: 'vid-sms',
          youtubeId: '6w6FoFeTgKQ',
          embedUrl: 'https://www.youtube.com/embed/6w6FoFeTgKQ?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=6w6FoFeTgKQ',
          tabLabel: 'বাল্ক SMS',
          title: 'এক ক্লিকে অভিভাবকদের কাছে বাল্ক বাংলা SMS',
          summary:
            'হাজিরা এলার্ট, বকেয়া রিমাইন্ডার ও জরুরি নোটিশ মুহূর্তেই শত শত অভিভাবকের মোবাইলে পাঠানোর নিয়ম।',
        },
        {
          id: 'vid-desktop',
          youtubeId: 'o5EETm5G8W8',
          embedUrl: 'https://www.youtube.com/embed/o5EETm5G8W8?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=o5EETm5G8W8',
          tabLabel: 'ডেস্কটপ অ্যাপ',
          title: 'দ্বীনোরা ডেস্কটপ অ্যাপ ইনস্টলেশন ও ব্যবহার',
          summary:
            'অফিস কম্পিউটারে দ্রুত ও নিরবচ্ছিন্নভাবে দ্বীনোরা ডেস্কটপ অ্যাপ ব্যবহার করার সহজ গাইড।',
        },
      ],
    },
  },
  en: {
    brandName: 'Deenora',
    brandTagline: 'Smart Education, Better Future',
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'features', label: 'Features' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'video-demo', label: 'Video Demo' },
      { id: 'institutions', label: 'Institutions' },
      { id: 'blog', label: 'Blog' },
      { id: 'demo-form', label: 'Contact' },
      { id: 'privacy', label: 'Privacy Policy' },
    ],
    ctaDemo: 'Try Live Demo',
    ctaLogin: 'Login',
    hero: {
      topBadge: 'Trusted by 492 Institutions · Starts at ৳50/month',
      headlinePrefix: 'Deenora — Your Institution’s',
      headlineHighlight: 'Digital Partner',
      subtitle:
        'Qawmi, Hifz, Alia, Schools, Kindergartens & Coaching—manage attendance, accounting, 30-Para Hifz tracking, hostel kitchen accounts, question bank & parent communication in one platform.',
      checks: ['Easy to Use', 'Powerful', '100% Secure', 'Year-Round Support'],
      primaryCta: 'Watch Video Demo',
      secondaryCta: 'Live Demo Login',
      mottoLine1: 'Your Institution Management,',
      mottoLine2: 'Now Simpler Than Ever!',
      bridgeItems: [
        {
          id: 'voice-whatsapp',
          title: 'Voice Call & WhatsApp',
          subtitle: 'One-click parent broadcasts',
          icon: 'phone',
          accent: 'bg-blue-50 text-blue-600',
          targetTab: 'students',
        },
        {
          id: 'bulk-sms',
          title: 'Bulk SMS & Push',
          subtitle: 'Instant absence & due alerts',
          icon: 'sms',
          accent: 'bg-emerald-50 text-emerald-600',
          targetTab: 'communication',
        },
        {
          id: 'smart-attendance',
          title: 'Smart Attendance',
          subtitle: 'Biometric, RFID & Mobile App',
          icon: 'fingerprint',
          accent: 'bg-indigo-50 text-indigo-600',
          targetTab: 'attendance',
        },
        {
          id: 'hostel-mess',
          title: 'Hostel & Mess Accounts',
          subtitle: 'Daily bazar, meal rate & billing',
          icon: 'utensils',
          accent: 'bg-amber-50 text-amber-600',
          targetTab: 'hostel',
        },
        {
          id: 'hifz-tracker',
          title: '30-Para Hifz Tracker',
          subtitle: 'Sabak, Satsabak & Amukhta logs',
          icon: 'book',
          accent: 'bg-sky-50 text-sky-600',
          targetTab: 'hifz',
        },
        {
          id: 'accounts-result',
          title: 'Accounts & Auto Result',
          subtitle: 'Fee receipts & instant marksheets',
          icon: 'receipt',
          accent: 'bg-violet-50 text-violet-600',
          targetTab: 'accounting',
        },
      ],
    },
    about: {
      kicker: 'About Deenora',
      titlePrefix: 'Complete Education',
      titleHighlight: 'Management Solution',
      paragraphs: [
        'Deenora is not a short-term 2-month seasonal promotion—it is a dedicated year-round digital partner for your institution. From admission season to daily attendance, monthly fee collection, hostel mess accounting, and annual exam results, every operation stays accurate and transparent.',
        'Purpose-built for Bangladesh’s Qawmi, Hifz, and Alia madrasahs alongside modern schools, kindergartens, and coaching centers so any teacher or administrator can run daily tasks effortlessly from mobile or desktop.',
      ],
      yearRoundNote:
        'Set up once with full peace of mind—continuous updates, free onboarding training, and dedicated Bangla live support stay with you all year.',
      ctaLabel: 'Book a Live Demo',
      videoBadge: 'Trusted by 492 Madrasahs & Schools',
      videoDuration: '4 Real YouTube Tutorials',
      videoTitle: 'Click to watch real Deenora video tutorials on YouTube',
      stats: [
        {
          value: '492',
          label: 'Active Madrasahs & Schools',
          icon: 'building',
          accent: 'bg-blue-50 text-blue-600',
        },
        {
          value: '100K+',
          label: 'Students Managed Daily',
          icon: 'users',
          accent: 'bg-emerald-50 text-emerald-600',
        },
        {
          value: '99.9%',
          label: 'Uptime & Cloud Security',
          icon: 'shield',
          accent: 'bg-sky-50 text-sky-600',
        },
        {
          value: '24/7',
          label: 'Dedicated Live Support',
          icon: 'headset',
          accent: 'bg-indigo-50 text-indigo-600',
        },
      ],
    },
    trusted: {
      kicker: 'Active Institutions',
      title: 'Institutions Running on Deenora',
      subtitle: '492 madrasahs, schools, hifz academies, and coaching centers across Bangladesh trust Deenora daily',
      activeBadge: 'Active Partner',
      institutions: [
        {
          name: 'Mirpur Darul Huda Model Madrasah',
          location: 'Mirpur-1, Dhaka',
        },
        {
          name: 'Iqra Al Jamia Shikkha Poribar',
          location: 'Ashulia, Savar, Dhaka',
        },
        {
          name: 'Darul Hedayah Islamia Madrasah',
          location: 'Daganbhuiyan, Feni',
        },
        {
          name: 'Mahatab Uddin Model Madrasah',
          location: 'Nilphamari',
        },
        {
          name: 'Sonamoni Islami Academy',
          location: 'Phultala, Panchagarh',
        },
        {
          name: 'Kazi Korial Markazus Sunnah Model Madrasah',
        },
        {
          name: 'Shalmara Sarkerbari Baitun Nur Nurani & Hafizia Madrasah',
          location: 'Aditmari, Lalmonirhat',
        },
        {
          name: 'Choranol Islamia Yunusia Hafezia Madrasah',
          location: 'Burichang, Cumilla',
        },
        {
          name: 'Joynal Abedin Talimul Quran Mohila Madrasah',
        },
      ],
    },
    features: {
      kicker: 'Powerful Capabilities',
      title: 'Powerful Features for a Smarter Institution',
      subtitle:
        'From online admission to automated results, 30-Para Hifz tracking to hostel mess accounts—everything built into one unified workspace.',
      items: [
        {
          id: 'student-admission',
          title: 'Students & Online Admission',
          description: 'Digital student profiles, admission forms, ID cards, and one-click promotion.',
          icon: 'userPlus',
        },
        {
          id: 'attendance',
          title: 'Digital & Biometric Attendance',
          description: 'Fingerprint, RFID, or mobile app attendance with instant guardian SMS.',
          icon: 'scanFace',
        },
        {
          id: 'fees-due',
          title: 'Fees & Due Management',
          description: 'Monthly tuition, printed receipts, due reminders, and income-expense ledger.',
          icon: 'wallet',
        },
        {
          id: 'exam-result',
          title: 'Exams & Auto Result',
          description: 'Seat plans, admit cards, tabulation sheets, and automated marksheets.',
          icon: 'award',
        },
        {
          id: 'communication',
          title: 'Voice Call, SMS & Live Chat',
          description: 'Recorded voice announcements, Bangla SMS, and WhatsApp guardian alerts.',
          icon: 'messageSquare',
        },
        {
          id: 'hifz-tracker',
          title: '30-Para Hifz & Sabak Tracker',
          description: 'Daily Sabak, Satsabak, Amukhta logs and live Khatam progress reports.',
          icon: 'bookOpen',
          tag: 'Popular',
        },
        {
          id: 'hostel-mess',
          title: 'Hostel & Kitchen Live Accounts',
          description: 'Room allocation, daily bazar expenses, meal rate calculation & boarder bills.',
          icon: 'utensils',
          tag: 'Exclusive',
        },
        {
          id: 'question-bank',
          title: 'Rich Question Bank & Auto Paper Maker',
          description: 'Generate Noorani, Befaq, Alia & NCTB curriculum exam papers in minutes.',
          icon: 'fileQuestion',
        },
        {
          id: 'own-website',
          title: 'Institution’s Own Website',
          description: 'Dynamic public site with notice board, online admission & result portal.',
          icon: 'globe',
        },
        {
          id: 'cloud-backup',
          title: 'Auto Cloud Backup',
          description: 'Bank-grade encryption and automated daily cloud backups for total peace of mind.',
          icon: 'cloudCheck',
        },
      ],
      previewTabs: [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'hifz', label: 'Hifz Tracker' },
        { id: 'accounting', label: 'Fees & Accounts' },
      ],
    },
    howItWorks: {
      kicker: 'How It Works',
      title: 'Get Started in 3 Simple Steps',
      subtitle: 'Go fully digital today without technical complexity or lengthy setup.',
      steps: [
        {
          stepNumber: '01',
          title: 'Register Your Institution',
          subtitle: 'Set up your institution account and profile in just 2 minutes.',
          icon: 'building',
        },
        {
          stepNumber: '02',
          title: 'Customize Classes & Fees',
          subtitle: 'Configure classes, fee structures, and student records with free team help.',
          icon: 'settings',
        },
        {
          stepNumber: '03',
          title: 'Start Smart Management',
          subtitle: 'Bring administrators, teachers, and parents together on one platform.',
          icon: 'rocket',
        },
      ],
      checklistHeader: 'Deenora Onboarding Checklist',
      checklistItems: [
        'Institution profile, logo & branch configured',
        'Classes, departments & monthly fee rules ready',
        'Teacher & guardian portal access activated',
        'Automated SMS & WhatsApp alerts enabled',
      ],
    },
    testimonials: {
      kicker: 'Testimonials',
      title: 'What Institution Heads Say',
      subtitle: 'Trusted daily by principals and directors saving hours of administrative work',
      verifiedLabel: 'Verified Institution',
      items: [
        {
          id: 't1',
          quote:
            'Since switching to Deenora, tracking daily Hifz Sabak and managing our residential hostel kitchen accounts has become effortless. Parents love checking live progress on their phones.',
          name: 'Maulana Abdul Kader',
          designation: 'Muhtamim',
          institution: 'Mirpur Darul Huda Model Madrasah',
          district: 'Mirpur-1, Dhaka',
          initials: 'AK',
          avatarBg: 'from-blue-600 to-indigo-700',
        },
        {
          id: 't2',
          quote:
            'Getting such a comprehensive platform with year-round Bangla support for just ৳100/month is unmatched. Reconciling dues used to take 5 days—now it takes 10 minutes.',
          name: 'Md. Rafiqul Islam',
          designation: 'Principal',
          institution: 'Iqra Al Jamia Shikkha Poribar',
          district: 'Ashulia, Savar, Dhaka',
          initials: 'RI',
          avatarBg: 'from-sky-600 to-blue-700',
        },
        {
          id: 't3',
          quote:
            'One-click voice calls, Bangla SMS, and creating exam sheets with the rich Question Bank & Auto Paper Maker (Noorani, Befaq, Alia, NCTB) cut our teachers’ workload in half. The Deenora support team is truly reliable.',
          name: 'Maulana Atiqur Rahman',
          designation: 'Institution Director',
          institution: 'Darul Hedayah Islamia Madrasah',
          district: 'Daganbhuiyan, Feni',
          initials: 'AR',
          avatarBg: 'from-indigo-600 to-blue-800',
        },
      ],
    },
    pricing: {
      kicker: 'Transparent Pricing',
      title: 'Simple Packages for Every Institution',
      subtitle: 'Zero hidden fees—choose an affordable monthly plan tailored to your institution size.',
      quoteLine1: '“Big or small,',
      quoteLine2: 'Deenora stands beside every institution.”',
      footnote: 'Every plan includes free onboarding training, daily cloud backups, and Bangla live support.',
      packages: [
        {
          id: 'starter',
          name: 'Starter',
          tagline: 'For small institutions & coaching centers',
          price: '৳50',
          period: '/month',
          billingNote: 'Per month · No hidden charges',
          highlightNote: 'Affordable start, essential tools',
          features: [
            'Student profiles & admission list',
            'Bulk Bangla SMS notifications',
            'Teacher & staff management',
            'Academic calendar & notice board',
            'Secure cloud data storage',
          ],
          ctaText: 'Start with Starter',
        },
        {
          id: 'smart',
          name: 'Smart / Academic',
          tagline: 'Complete daily operations for madrasahs & schools',
          price: '৳100',
          period: '/month',
          billingNote: 'Per month · No hidden charges',
          popular: true,
          popularBadge: 'Most Popular',
          highlightNote: 'First choice of 492 institutions',
          features: [
            'Everything in Starter included',
            'Digital & biometric attendance system',
            'Voice call & WhatsApp auto alerts',
            'Exams, seat plan & auto marksheets',
            'Full fee collection, dues & accounting reports',
          ],
          ctaText: 'Choose Smart Plan',
        },
        {
          id: 'enterprise',
          name: 'Enterprise / Ultimate',
          tagline: 'For residential madrasahs, hifz & large campuses',
          price: '৳250 – ৳400',
          period: '/month',
          billingNote: 'Per month · No hidden charges',
          highlightNote: 'All premium modules + own website',
          features: [
            'Everything in Smart plan included',
            '30-Para Hifz tracker & guardian portal',
            'Hostel & kitchen live bazar-meal accounting',
            'Rich Question Bank & Auto Paper Maker (Noorani, Befaq, Alia, NCTB)',
            'Institution’s own dynamic website',
          ],
          ctaText: 'Request Custom Demo',
        },
      ],
    },
    demoFaq: {
      kicker: 'Live Demo & FAQ',
      title: 'Log In Here to Try the Live Demo',
      subtitle:
        'No form needed—sign in directly via the Google Play app or web portal to explore all Deenora features. Let us know if you have any questions.',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          id: 'faq-support',
          question: 'Do we get dedicated training and year-round support?',
          answer:
            'Yes. Our Bangla support team provides free phone, WhatsApp, and screen-share onboarding training for your teachers and office staff, plus year-round 24/7 live assistance.',
        },
        {
          id: 'faq-backup',
          question: 'How secure is our institution’s student and financial data?',
          answer:
            'Each institution’s records are strictly tenant-isolated and stored with bank-grade cloud encryption and automated daily backups—even if a device is lost, your data stays safe.',
        },
        {
          id: 'faq-biometric',
          question: 'Can we connect biometric fingerprint or RFID attendance machines?',
          answer:
            'Absolutely. Standard ZKTeco biometric fingerprint and RFID devices sync directly with Deenora, automatically sending attendance SMS to parents the moment a student punches in.',
        },
        {
          id: 'faq-cost',
          question: 'How does monthly pricing work? Are there any hidden charges?',
          answer:
            'Zero hidden charges. Starter is ৳50/month, Smart/Academic is ৳100/month, and Enterprise/Ultimate is ৳250–৳400/month. Only bulk SMS and voice call credits are pay-as-you-go.',
        },
        {
          id: 'faq-website',
          question: 'Is our institution’s own website included in the package?',
          answer:
            'Yes, the Enterprise / Ultimate plan includes your institution’s own dynamic website with notice board, photo gallery, online admission form, and public result lookup.',
        },
      ],
      formTitle: 'Request a Free Demo',
      formSubtitle: 'No payment required · Live walkthrough & website preview',
      selectedPackageLabel: 'Selected Package',
      fields: {
        institutionName: 'Institution Name',
        institutionNamePlaceholder: 'e.g., Mirpur Darul Huda Model Madrasah',
        institutionType: 'Institution Type',
        institutionTypes: [
          'Qawmi Madrasah',
          'Hifz Madrasah',
          'Alia Madrasah',
          'School',
          'Kindergarten',
          'Coaching Center',
        ],
        phone: 'Mobile Number',
        phonePlaceholder: '016XXXXXXXX',
        district: 'District',
        districtPlaceholder: 'Select district',
        studentCount: 'Number of Students',
        studentRanges: ['1 – 100', '101 – 300', '301 – 600', '601 – 1,000', '1,000+'],
      },
      submitLabel: 'Submit Free Demo Request',
      submittingLabel: 'Submitting request...',
      whatsappCta: 'Confirm Demo on WhatsApp (+880 1629-780297)',
      successTitle: 'Your Demo Request Has Been Received!',
      successBody:
        'Thank you! Click the button below to confirm directly on Deenora WhatsApp (+880 1629-780297) with your institution details for an instant live walkthrough & website preview.',
      resetLabel: 'Submit another request',
      validation: {
        nameRequired: 'Please enter your institution name.',
        phoneRequired: 'Please provide an active mobile number.',
        phoneInvalid: 'Enter a valid 11-digit Bangladeshi mobile number (e.g., 016XXXXXXXX).',
      },
    },
    preFooter: {
      title: 'Ready to Digitize Your Institution?',
      subtitle: 'Join 492 forward-thinking madrasahs and schools across Bangladesh and explore the live demo today.',
      cta: 'Try Live Demo',
    },
    footer: {
      description:
        'Bangladesh’s modern, secure, and affordable all-in-one digital management platform for madrasahs, schools, kindergartens, and coaching centers.',
      quickLinksTitle: 'Quick Links',
      resourcesTitle: 'Resources',
      contactTitle: 'Contact & Helpline',
      resources: [
        { label: 'Blog & Guides', href: '/blog' },
        { label: 'Video Tutorials', href: '#video-demo' },
        { label: '30-Para Hifz Module', href: '#features' },
        { label: 'Hostel & Mess Accounts', href: '#features' },
        { label: 'Pricing Packages', href: '#pricing' },
        { label: 'Help & FAQ', href: '#demo-form' },
      ],
      helplineLabel: 'Helpline & WhatsApp',
      helplineDisplay: '+880 1629-780297',
      helplineHours: '7 days a week live Bangla & English support',
      whatsappLabel: 'WhatsApp Support',
      youtubeLabel: 'YouTube Tutorials',
      emailLabel: 'Email',
      address: 'Kurgaon, Nabinagar, Savar, Dhaka, Bangladesh',
      copyright: '© 2026 Deenora. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      madeWith: 'Dedicated to Better Education',
    },
    videoModal: {
      title: 'Real Deenora Video Tutorials',
      subtitle: 'Watch actual walkthroughs of accounting, exams, bulk SMS, and the desktop app',
      videosLabel: 'Select Tutorial',
      watchOnYoutube: 'Watch on YouTube',
      bookDemoCta: 'Open Live Demo Credentials',
      videos: [
        {
          id: 'vid-accounting',
          youtubeId: 'VMZLBYHvuig',
          embedUrl: 'https://www.youtube.com/embed/VMZLBYHvuig?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=VMZLBYHvuig',
          tabLabel: 'Accounting Tutorial',
          title: 'Accounting, Monthly Fees & Income-Expense Ledger',
          summary:
            'See how Deenora simplifies monthly tuition collection, printed receipts, due tracking, and complete institutional accounting.',
        },
        {
          id: 'vid-exam',
          youtubeId: 'NqzNOX-pvII',
          embedUrl: 'https://www.youtube.com/embed/NqzNOX-pvII?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=NqzNOX-pvII',
          tabLabel: 'Exam Features',
          title: 'Exam Management & Automated Marksheets',
          summary:
            'Walkthrough of seat plans, admit cards, mark entry, and automated result & tabulation sheet generation.',
        },
        {
          id: 'vid-sms',
          youtubeId: '6w6FoFeTgKQ',
          embedUrl: 'https://www.youtube.com/embed/6w6FoFeTgKQ?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=6w6FoFeTgKQ',
          tabLabel: 'Bulk SMS',
          title: 'One-Click Bulk Bangla SMS to Guardians',
          summary:
            'Learn how to broadcast attendance alerts, due reminders, and urgent institution notices to parents in seconds.',
        },
        {
          id: 'vid-desktop',
          youtubeId: 'o5EETm5G8W8',
          embedUrl: 'https://www.youtube.com/embed/o5EETm5G8W8?rel=0',
          watchUrl: 'https://www.youtube.com/watch?v=o5EETm5G8W8',
          tabLabel: 'Desktop App',
          title: 'Deenora Desktop App Installation & Usage',
          summary:
            'Step-by-step guide to running Deenora’s fast desktop application on your institution office computer.',
        },
      ],
    },
  },
};
