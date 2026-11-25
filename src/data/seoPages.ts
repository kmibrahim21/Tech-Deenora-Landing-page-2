export type SeoLandingRoute =
  | '/madrasa-management-software'
  | '/hifz-sabak-tracker'
  | '/hostel-baburchi-management'
  | '/voice-call-sms-whatsapp'
  | '/question-bank-maker'
  | '/school-coaching-software';

export type SeoFeatureIcon =
  | 'building'
  | 'scanFace'
  | 'wallet'
  | 'globe'
  | 'bookOpen'
  | 'users'
  | 'utensils'
  | 'receipt'
  | 'phoneCall'
  | 'messageSquare'
  | 'messageCircle'
  | 'bell'
  | 'fileQuestion'
  | 'award'
  | 'shield'
  | 'smartphone';

export interface SeoFeatureCard {
  icon: SeoFeatureIcon;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
}

export interface SeoBenefitItem {
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
}

export interface SeoFaqItem {
  id: string;
  questionBn: string;
  questionEn: string;
  answerBn: string;
  answerEn: string;
}

export interface SeoLandingPageData {
  route: SeoLandingRoute;
  canonical: string;
  shortLabelBn: string;
  shortLabelEn: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  badgeBn: string;
  badgeEn: string;
  h1Bn: string;
  h1En: string;
  subtitleBn: string;
  subtitleEn: string;
  highlightsBn: string[];
  highlightsEn: string[];
  desktopImage: string;
  mobileImage: string;
  imageAltBn: string;
  imageAltEn: string;
  previewUrlPath: string;
  featuresKickerBn: string;
  featuresKickerEn: string;
  featuresTitleBn: string;
  featuresTitleEn: string;
  featuresSubtitleBn: string;
  featuresSubtitleEn: string;
  features: SeoFeatureCard[];
  benefitsTitleBn: string;
  benefitsTitleEn: string;
  benefitsSubtitleBn: string;
  benefitsSubtitleEn: string;
  benefits: SeoBenefitItem[];
  faqs: SeoFaqItem[];
  relatedRoutes: SeoLandingRoute[];
}

export const SEO_LANDING_ROUTES: SeoLandingRoute[] = [
  '/madrasa-management-software',
  '/hifz-sabak-tracker',
  '/hostel-baburchi-management',
  '/voice-call-sms-whatsapp',
  '/question-bank-maker',
  '/school-coaching-software',
];

export const SEO_LANDING_PAGES: Record<SeoLandingRoute, SeoLandingPageData> = {
  '/madrasa-management-software': {
    route: '/madrasa-management-software',
    canonical: 'https://tech.deenora.app/madrasa-management-software',
    shortLabelBn: 'মাদরাসা ম্যানেজমেন্ট সফটওয়্যার',
    shortLabelEn: 'Madrasa Management Software',
    metaTitle: 'কওমি, হিফজ ও আলিয়া মাদরাসা ম্যানেজমেন্ট সফটওয়্যার | Deenora (দিনোরা)',
    metaDescription:
      'বাংলাদেশের কওমি, হিফজ ও আলিয়া মাদরাসার জন্য সেরা ম্যানেজমেন্ট সফটওয়্যার Deenora (দিনোরা / দ্বীনোরা)। অনলাইন ভর্তি, বায়োমেট্রিক হাজিরা, ফি ও আয়-ব্যয় হিসাব এবং নিজস্ব ওয়েবসাইট। মাত্র ৫০৳/মাস থেকে শুরু।',
    keywords:
      'কওমি মাদরাসা সফটওয়্যার, madrasa management software bangladesh, হিফজ মাদরাসা সফটওয়্যার, আলিয়া মাদরাসা ম্যানেজমেন্ট, মাদরাসা হিসাব ও হাজিরা সফটওয়্যার, Deenora, দিনোরা, দ্বীনোরা',
    badgeBn: '৪৯২টি শিক্ষাপ্রতিষ্ঠানের ভরসা · মাত্র ৫০৳/মাস থেকে শুরু',
    badgeEn: 'Trusted by 492 Institutions · Starts at ৳50/month',
    h1Bn: 'কওমি, হিফজ ও আলিয়া মাদরাসা ম্যানেজমেন্ট সফটওয়্যার',
    h1En: 'Complete Qawmi, Hifz & Alia Madrasa Management Software in Bangladesh',
    subtitleBn:
      'Deenora (দিনোরা / দ্বীনোরা) দিয়ে আপনার মাদরাসার অনলাইন ভর্তি, বায়োমেট্রিক ডিভাইস হাজিরা সিঙ্ক, বেতন ও লিল্লাহ বোর্ডিং হিসাব, ৩০ পারা হিফজ ট্র্যাকার এবং প্রতিষ্ঠানের নিজস্ব পাবলিক ওয়েবসাইট পরিচালনা করুন এক প্ল্যাটফর্মে—মাত্র ৫০৳/মাস থেকে।',
    subtitleEn:
      'Run your Qawmi, Hifz, or Alia madrasa seamlessly with Deenora—online admissions, biometric attendance sync, tuition & Lillah boarding accounts, 30-Para Hifz tracking, and your own public website starting at ৳50/month.',
    highlightsBn: [
      'অনলাইন ভর্তি ও স্মার্ট আইডি কার্ড',
      'বায়োমেট্রিক হাজিরা ও অটো SMS',
      'ফি, বকেয়া, দান ও আয়-ব্যয় হিসাব',
      'নিজস্ব পাবলিক ওয়েবসাইট',
    ],
    highlightsEn: [
      'Online Admission & Smart ID Cards',
      'Biometric Sync & Auto SMS Alerts',
      'Tuition, Dues & Donation Accounting',
      'Institution’s Own Public Website',
    ],
    desktopImage: '/assets/aistudio/dashboard-desktop_2c5df3e5.png',
    mobileImage: '/assets/aistudio/dashboard-mobile_7b1faa53.png',
    imageAltBn: 'Deenora মাদরাসা ম্যানেজমেন্ট সফটওয়্যার অ্যাডমিন ড্যাশবোর্ড প্রিভিউ',
    imageAltEn: 'Deenora Madrasa Management Software Admin Dashboard Preview',
    previewUrlPath: 'deenora.app/dashboard',
    featuresKickerBn: 'মাদরাসার সকল মডিউল এক জায়গায়',
    featuresKickerEn: 'All Madrasa Modules in One Place',
    featuresTitleBn: 'কওমি, নূরানী, হিফজ ও আলিয়া মাদরাসার জন্য বিশেষভাবে তৈরি',
    featuresTitleEn: 'Purpose-Built for Qawmi, Noorani, Hifz & Alia Madrasas',
    featuresSubtitleBn:
      'হিজরি, বাংলা ও ইংরেজি তারিখসহ জামাতভিত্তিক ছাত্র তালিকা, বেতন-বকেয়া, হোস্টেল, বাবুর্চি ও পরীক্ষার সম্পূর্ণ ডিজিটাল সমাধান।',
    featuresSubtitleEn:
      'Hijri, Bangla & Gregorian dates with jamat-wise student records, fee ledgers, hostel boarding, kitchen accounts, and exam management.',
    features: [
      {
        icon: 'users',
        titleBn: 'অনলাইন ভর্তি ও জামাতভিত্তিক তালিকা',
        titleEn: 'Online Admission & Jamat Directory',
        descriptionBn:
          'কওমি ও আলিয়া মাদরাসার কিতাব, হিফজ, নাজেরা ও নূরানী বিভাগের শিক্ষার্থী ভর্তি, ডিজিটাল ভর্তি ফর্ম, রোল নম্বর ও প্রিন্ট-রেডি আইডি কার্ড।',
        descriptionEn:
          'Manage Kitab, Hifz, Nazera & Noorani admissions with digital forms, roll numbers, guardian profiles, and batch-printable ID cards.',
      },
      {
        icon: 'scanFace',
        titleBn: 'বায়োমেট্রিক ডিভাইস হাজিরা সিঙ্ক',
        titleEn: 'Biometric Device Attendance Sync',
        descriptionBn:
          'ফিঙ্গারপ্রিন্ট ও ফেস আইডি মেশিনের সাথে সরাসরি সিঙ্ক অথবা মোবাইল অ্যাপে সকাল-বিকাল হাজিরা—অনুপস্থিত থাকলে অভিভাবকের ফোনে তাৎক্ষণিক অ্যালার্ট।',
        descriptionEn:
          'Sync directly with fingerprint/face devices or mark morning-afternoon attendance on mobile with instant parent alerts on absence.',
      },
      {
        icon: 'wallet',
        titleBn: 'ফি, বকেয়া, দান-অনুদান ও আয়-ব্যয় হিসাব',
        titleEn: 'Tuition, Dues, Donations & Accounts',
        descriptionBn:
          'মাসিক বেতন, আবাসিক/লিল্লাহ ফান্ড, ফিতরা-যাকাত ও দাতা রশিদ—প্রতিটি লেনদেনের অটো রশিদ, বকেয়া তালিকা ও মাসিক আয়-ব্যয় PDF রিপোর্ট।',
        descriptionEn:
          'Track monthly fees, residential & Lillah funds, donations, and expenses with automated receipts, due lists, and monthly PDF reports.',
      },
      {
        icon: 'bookOpen',
        titleBn: '৩০ পারা হিফজ ও সবক ট্র্যাকার',
        titleEn: '30-Para Hifz & Sabak Tracker',
        descriptionBn:
          'প্রতিদিনের সবক, সাতসবক ও আমুখতার রেকর্ড উস্তাদরা মোবাইল থেকে সহজে এন্ট্রি করবেন, আর অভিভাবকেরা লাইভ প্রগ্রেস দেখবেন।',
        descriptionEn:
          'Teachers log daily Sabak, Satsabak & Amukhta from their phone while parents view live progress and weekly PDF reports.',
      },
      {
        icon: 'utensils',
        titleBn: 'হোস্টেল ও বাবুর্চি লাইভ হিসাব',
        titleEn: 'Hostel & Baburchi Kitchen Accounts',
        descriptionBn:
          'আবাসিক রুম-সিট বরাদ্দ, বোর্ডিং ছাত্র তালিকা এবং বাবুর্চির দৈনিক বাজার ও রান্নার হিসাব সম্পূর্ণ স্বচ্ছভাবে পরিচালনা করুন।',
        descriptionEn:
          'Manage hostel rooms, seat allocation, boarding rosters, and daily kitchen bazar & meal expenses transparently.',
      },
      {
        icon: 'globe',
        titleBn: 'প্রতিষ্ঠানের নিজস্ব পাবলিক ওয়েবসাইট',
        titleEn: 'Dedicated Institution Website',
        descriptionBn:
          'প্রতিষ্ঠানের পরিচিতি, নোটিশ বোর্ড, অনলাইন ভর্তি আবেদন, শিক্ষক তালিকা ও পরীক্ষার রেজাল্টসহ আধুনিক ডায়নামিক ওয়েবসাইট।',
        descriptionEn:
          'Launch a dynamic public website for your madrasa with notice board, online admission form, faculty list, and result lookup.',
      },
    ],
    benefitsTitleBn: 'কেন বাংলাদেশের মাদরাসাগুলো Deenora (দিনোরা) বেছে নিচ্ছে?',
    benefitsTitleEn: 'Why Madrasas Across Bangladesh Choose Deenora',
    benefitsSubtitleBn:
      'মুহতামিম, নাজেমে তালিমাত, হিসাবরক্ষক ও উস্তাদদের দৈনন্দিন কাজ সহজ করতে আমাদের বিশেষ সুবিধা।',
    benefitsSubtitleEn:
      'Designed to save hours every week for Muhtamims, principals, accountants, and teachers.',
    benefits: [
      {
        titleBn: '১০০% বাংলা ও হিজরি-বান্ধব ইন্টারফেস',
        titleEn: '100% Bangla & Hijri-Friendly UI',
        descriptionBn:
          'কম্পিউটার বা স্মার্টফোন—যেকোনো ডিভাইসে বাংলা ও আরবি ফন্টে নিখুঁতভাবে কাজ করে, তাই অ-কারিগরি স্টাফরাও ১ দিনেই শিখে ফেলতে পারেন।',
        descriptionEn:
          'Works smoothly on mobile and desktop with native Bangla & Arabic support so non-technical staff learn it in a single day.',
      },
      {
        titleBn: 'মাত্র ৫০৳/মাস থেকে স্বচ্ছ প্যাকেজ',
        titleEn: 'Transparent Plans From ৳50/Month',
        descriptionBn:
          'ছোট নূরানী মক্তব থেকে বড় আবাসিক কওমি জামিয়া—সব প্রতিষ্ঠানের বাজেটের মধ্যে সাশ্রয়ী মাসিক প্যাকেজ, কোনো গোপন চার্জ নেই।',
        descriptionEn:
          'Affordable monthly tiers tailored for small Noorani maktabs up to large residential Jamias with zero hidden charges.',
      },
      {
        titleBn: 'অটো ক্লাউড ব্যাকআপ ও সম্পূর্ণ ডেটা সুরক্ষা',
        titleEn: 'Automated Cloud Backup & Isolation',
        descriptionBn:
          'প্রতিটি মাদরাসার ডেটা আলাদা ও এনক্রিপ্টেড ক্লাউডে সংরক্ষিত থাকে—মোবাইল নষ্ট বা খাতা হারিয়ে গেলেও হিসাব থাকবে শতভাগ সুরক্ষিত।',
        descriptionEn:
          'Each institution gets strict tenant-isolated encrypted cloud storage with daily automated backups.',
      },
      {
        titleBn: 'সারা বছর ফ্রি বাংলা ট্রেনিং ও লাইভ সাপোর্ট',
        titleEn: 'Free Onboarding & Year-Round Bangla Support',
        descriptionBn:
          'ডেটা সেটআপ থেকে শুরু করে যেকোনো সমস্যায় কল ও WhatsApp-এ তাৎক্ষণিক বাংলা সাপোর্ট পাবেন আমাদের ডেডিকেটেড টিমের কাছ থেকে।',
        descriptionEn:
          'Get guided onboarding and responsive year-round Bangla support over Phone and WhatsApp whenever you need help.',
      },
    ],
    faqs: [
      {
        id: 'madrasa-faq-1',
        questionBn: 'কওমি, হিফজ ও আলিয়া—সব ধরনের মাদরাসায় কি Deenora ব্যবহার করা যাবে?',
        questionEn: 'Does Deenora support Qawmi, Hifz, and Alia madrasas?',
        answerBn:
          'হ্যাঁ, Deenora (দিনোরা / দ্বীনোরা) কওমি মাদরাসা, হিফজুল কুরআন মাদরাসা, নূরানী মাদরাসা এবং আলিয়া মাদরাসার শ্রেণি/জামাত, হিজরি তারিখ, সবক ট্র্যাকার ও লিল্লাহ বোর্ডিং নিয়ম অনুযায়ী সম্পূর্ণ কাস্টমাইজযোগ্য।',
        answerEn:
          'Yes, Deenora is fully configurable for Qawmi, Hifz, Noorani, and Alia madrasas including Jamat structures, Hijri dates, Sabak tracking, and Lillah boarding.',
      },
      {
        id: 'madrasa-faq-2',
        questionBn: 'মাদরাসা ম্যানেজমেন্ট সফটওয়্যারের মাসিক খরচ কত?',
        questionEn: 'What is the monthly cost of the Madrasa Management Software?',
        answerBn:
          'ছোট প্রতিষ্ঠানের জন্য মাসিক ফি মাত্র ৫০ টাকা থেকে শুরু। শিক্ষার্থীর সংখ্যা ও প্রয়োজনীয় মডিউল অনুযায়ী ৫০৳ থেকে ৪০০৳/মাস পর্যন্ত সাশ্রয়ী প্যাকেজ রয়েছে।',
        answerEn:
          'Monthly plans start at just ৳50/month for small institutions and scale transparently up to ৳400/month based on student capacity and modules.',
      },
      {
        id: 'madrasa-faq-3',
        questionBn: 'কম্পিউটার ছাড়া কি শুধু অ্যান্ড্রয়েড মোবাইল দিয়ে মাদরাসা পরিচালনা করা যাবে?',
        questionEn: 'Can we manage the madrasa using only an Android phone?',
        answerBn:
          'হ্যাঁ, Google Play Store-এ আমাদের অফিসিয়াল Deenora অ্যান্ড্রয়েড অ্যাপ রয়েছে। কম্পিউটার ছাড়াই শুধুমাত্র স্মার্টফোন দিয়ে হাজিরা, ফি আদায়, রশিদ প্রিন্ট, হিফজ সবক ও হিসাব পরিচালনা করা যায়।',
        answerEn:
          'Yes, with our official Deenora Android app on Google Play, you can manage attendance, fee receipts, Hifz sabak, and reports straight from a smartphone.',
      },
      {
        id: 'madrasa-faq-4',
        questionBn: 'বায়োমেট্রিক হাজিরা মেশিন কি দ্বীনোরার সাথে কানেক্ট করা যায়?',
        questionEn: 'Can biometric attendance machines connect to Deenora?',
        answerBn:
          'হ্যাঁ, ZKTeco সহ জনপ্রিয় বায়োমেট্রিক ফিঙ্গারপ্রিন্ট ও ফেস রেকগনিশন ডিভাইস সরাসরি দ্বীনোরার সাথে সিঙ্ক হয় এবং স্বয়ংক্রিয়ভাবে অভিভাবকদের কাছে উপস্থিতি/অনুপস্থিতির SMS বা নোটিফিকেশন পৌঁছে যায়।',
        answerEn:
          'Yes, popular fingerprint and face-recognition biometric devices sync directly with Deenora and trigger instant parent notifications.',
      },
    ],
    relatedRoutes: [
      '/hifz-sabak-tracker',
      '/hostel-baburchi-management',
      '/voice-call-sms-whatsapp',
    ],
  },

  '/hifz-sabak-tracker': {
    route: '/hifz-sabak-tracker',
    canonical: 'https://tech.deenora.app/hifz-sabak-tracker',
    shortLabelBn: '৩০ পারা হিফজ ও সবক ট্র্যাকার',
    shortLabelEn: '30-Para Hifz & Sabak Tracker',
    metaTitle: '৩০ পারা হিফজ ও সবক ট্র্যাকার সফটওয়্যার | Deenora (দিনোরা)',
    metaDescription:
      'হিফজ, নাজেরা ও কায়দা শিক্ষার্থীদের ৩০ পারা হিফজ ট্র্যাকার, দৈনিক সবক, সাতসবক ও আমুখতা রেকর্ড এবং অভিভাবক পোর্টালে লাইভ প্রগ্রেস দেখার স্মার্ট সফটওয়্যার Deenora (দিনোরা)।',
    keywords:
      'হিফজ সবক ট্র্যাকার, ৩০ পারা হিফজ ট্র্যাকার, hifz student progress tracker app, সবক সাতসবক আমুখতা হিসাব, অভিভাবক পোর্টাল লাইভ প্রগ্রেস, Deenora, দিনোরা',
    badgeBn: 'হিফজ, নাজেরা ও কায়দা বিভাগের ডেডিকেটেড মডিউল',
    badgeEn: 'Dedicated Module for Hifz, Nazera & Qaida',
    h1Bn: '৩০ পারা হিফজ ও সবক ট্র্যাকার সফটওয়্যার',
    h1En: '30-Para Hifz, Sabak, Satsabak & Amukhta Progress Tracker',
    subtitleBn:
      'খাতা-কলমের ঝামেলা ছেড়ে প্রতিদিন প্রতিটি হিফজ শিক্ষার্থীর সবক, সাতসবক, আমুখতা ও ৩০ পারা অগ্রগতি ডিজিটালভাবে রেকর্ড করুন—আর অভিভাবকেরা ঘরে বসেই প্যারেন্ট পোর্টালে সন্তানের লাইভ হিফজ প্রগ্রেস দেখুন।',
    subtitleEn:
      'Replace paper registers with digital daily tracking for Sabak, Satsabak, Amukhta, and 30-Para milestones—while parents monitor their child’s live Hifz progress directly from the Parent Portal.',
    highlightsBn: [
      'দৈনিক সবক, সাতসবক ও আমুখতা এন্ট্রি',
      '৩০ পারা ভিজ্যুয়াল কমপ্লিশন ট্র্যাকার',
      'অভিভাবক পোর্টালে লাইভ হিফজ ডায়েরি',
      'সাপ্তাহিক ও মাসিক PDF হিফজ রিপোর্ট',
    ],
    highlightsEn: [
      'Daily Sabak, Satsabak & Amukhta Entry',
      'Visual 30-Para Completion Map',
      'Live Guardian Portal Hifz Diary',
      'Weekly & Monthly Printable PDF Reports',
    ],
    desktopImage: '/assets/aistudio/hifz-desktop_828a94a3.png',
    mobileImage: '/assets/aistudio/hifz-mobile_5a56fa30.png',
    imageAltBn: 'Deenora ৩০ পারা হিফজ ও দৈনিক সবক ট্র্যাকার ড্যাশবোর্ড',
    imageAltEn: 'Deenora 30-Para Hifz and Daily Sabak Tracker Dashboard',
    previewUrlPath: 'deenora.app/hifz',
    featuresKickerBn: 'হিফজ বিভাগের আধুনিক ডিজিটাল ডায়েরি',
    featuresKickerEn: 'Modern Digital Hifz Diary',
    featuresTitleBn: 'প্রতিটি ছাত্রের হিফজ অগ্রগতি ট্র্যাক করুন নিখুঁতভাবে',
    featuresTitleEn: 'Track Every Student’s Hifz Journey With Precision',
    featuresSubtitleBn:
      'হাফেজ উস্তাদদের দ্রুত কাজের জন্য মোবাইল-ফার্স্ট এন্ট্রি ও মুহতামিম এবং অভিভাবকদের জন্য স্বয়ংক্রিয় রিপোর্ট।',
    featuresSubtitleEn:
      'Mobile-first daily entry for Hifz teachers with automated progress summaries for Muhtamims and guardians.',
    features: [
      {
        icon: 'bookOpen',
        titleBn: 'সবক, সাতসবক ও আমুখতা রেকর্ড',
        titleEn: 'Sabak, Satsabak & Amukhta Logs',
        descriptionBn:
          'পারা, সূরা, পৃষ্ঠা ও লাইন নম্বরসহ দৈনিক সবক, সাতসবক ও আমুখতার মান (উত্তম, ভালো, দুর্বল) মাত্র কয়েক সেকেন্ডে এন্ট্রি করুন।',
        descriptionEn:
          'Log Para, Surah, page, and line counts along with quality ratings for Sabak, Satsabak, and Amukhta in seconds.',
      },
      {
        icon: 'award',
        titleBn: '৩০ পারা ভিজ্যুয়াল প্রগ্রেস ও খতম স্ট্যাটাস',
        titleEn: '30-Para Visual Progress & Khatam Status',
        descriptionBn:
          'কোন শিক্ষার্থীর কত পারা শেষ হয়েছে, কোন পারা চলমান এবং সবিনা সম্পন্ন হয়েছে কিনা তা ৩০ পারার ভিজ্যুয়াল চার্টে এক নজরে দেখুন।',
        descriptionEn:
          'See completed, active, and revised Paras at a glance on a visual 30-Para tracker with Sabina completion badges.',
      },
      {
        icon: 'smartphone',
        titleBn: 'অভিভাবক পোর্টালে লাইভ প্রগ্রেস',
        titleEn: 'Live Progress in Parent Portal',
        descriptionBn:
          'উস্তাদ সবক এন্ট্রি করার সাথে সাথেই অভিভাবক নিজের মোবাইল অ্যাপ বা ওয়েব পোর্টালে সন্তানের আজকের সবক ও মন্তব্য দেখতে পারেন।',
        descriptionEn:
          'The moment a teacher logs daily Sabak, parents see the update and teacher remarks live in their Parent Portal.',
      },
      {
        icon: 'users',
        titleBn: 'নাজেরা ও কায়দা বিভাগের পৃথক ট্র্যাকিং',
        titleEn: 'Separate Nazera & Qaida Tracking',
        descriptionBn:
          'শুধু হিফজ নয়—নূরানী কায়দা, আমপারা ও নাজেরা শ্রেণির শিক্ষার্থীদের দৈনিক পড়া ও অগ্রগতিও একই সিস্টেমে সংরক্ষণ করা যায়।',
        descriptionEn:
          'Track Noorani Qaida, Ampara, and Nazera student lessons alongside full Hifz batches in one unified workflow.',
      },
      {
        icon: 'receipt',
        titleBn: 'সাপ্তাহিক ও মাসিক PDF হিফজ রিপোর্ট',
        titleEn: 'Weekly & Monthly PDF Hifz Reports',
        descriptionBn:
          'যেকোনো তারিখ রেঞ্জ বেছে এক ক্লিকে শ্রেণিভিত্তিক বা ছাত্রভিত্তিক বাংলা PDF হিফজ রিপোর্ট ডাউনলোড ও প্রিন্ট করুন।',
        descriptionEn:
          'Generate and print class-wise or individual Bangla PDF Hifz progress reports for any custom date range in one click.',
      },
      {
        icon: 'bell',
        titleBn: 'দুর্বল পারফরম্যান্সে অভিভাবক নোটিফিকেশন',
        titleEn: 'Instant Guardian Alerts & Remarks',
        descriptionBn:
          'কোনো ছাত্র নিয়মিত সবক শোনাতে না পারলে বা অনুপস্থিত থাকলে উস্তাদ সরাসরি অ্যাপ থেকেই অভিভাবককে সতর্কবার্তা পাঠাতে পারেন।',
        descriptionEn:
          'Notify guardians immediately via app notification, SMS, or voice broadcast if a student misses Sabak or needs extra support.',
      },
    ],
    benefitsTitleBn: 'হিফজ ট্র্যাকার ব্যবহারে মাদরাসা ও অভিভাবকদের উপকারিতা',
    benefitsTitleEn: 'How the Hifz Tracker Benefits Madrasas & Parents',
    benefitsSubtitleBn:
      'পড়াশোনার মান উন্নয়ন ও অভিভাবকদের আস্থা অর্জনে ডিজিটাল হিফজ ডায়েরির ভূমিকা।',
    benefitsSubtitleEn:
      'Boost memorization accountability and build deep trust with every guardian.',
    benefits: [
      {
        titleBn: 'অভিভাবকদের সম্পূর্ণ মানসিক প্রশান্তি',
        titleEn: 'Total Peace of Mind for Guardians',
        descriptionBn:
          'প্রবাসী বা দূরবর্তী অভিভাবকেরা প্রতিদিন ফোনেই সন্তানের সবক ও আমুখতার আপডেট দেখতে পারেন, ফলে মাদরাসার প্রতি আস্থা বহুগুণ বাড়ে।',
        descriptionEn:
          'Parents at home or abroad follow their child’s daily Quran memorization effortlessly, strengthening confidence in your institution.',
      },
      {
        titleBn: 'মুহতামিমের জন্য কেন্দ্রীয় তদারকি',
        titleEn: 'Centralized Muhtamim Oversight',
        descriptionBn:
          'কোন গ্রুপের কতজন ছাত্র আজ সবক শুনিয়েছে আর কে পিছিয়ে আছে—মুহতামিম নিজের ড্যাশবোর্ড থেকেই তাৎক্ষণিক মনিটর করতে পারেন।',
        descriptionEn:
          'Muhtamims monitor every Hifz teacher’s group completion rate and spot students needing guidance without checking paper ledgers.',
      },
      {
        titleBn: 'খাতা হারানোর ভয় নেই—আজীবন ইতিহাস',
        titleEn: 'Permanent Digital Archive',
        descriptionBn:
          'শুরু থেকে খতমে কুরআন পর্যন্ত প্রতিটি দিনের সবকের ইতিহাস ক্লাউডে সুরক্ষিত থাকে, যা পুরস্কার বিতরণ ও মূল্যায়নে সহায়ক।',
        descriptionEn:
          'Every day of Sabak history from enrollment to Khatam stays safely archived in the cloud for annual evaluations and awards.',
      },
      {
        titleBn: 'অতি দ্রুত মোবাইল এন্ট্রি',
        titleEn: 'Ultra-Fast Mobile Entry',
        descriptionBn:
          'ক্লাস চলাকালীন বা সবক শোনার পরপরই উস্তাদরা মোবাইল স্ক্রিনে ১–২ ট্যাপেই পুরো গ্রুপের এন্ট্রি সম্পন্ন করতে পারেন।',
        descriptionEn:
          'Teachers complete an entire Hifz group’s daily log in minutes using a clean, tap-friendly mobile screen.',
      },
    ],
    faqs: [
      {
        id: 'hifz-faq-1',
        questionBn: 'অভিভাবকেরা কীভাবে সন্তানের দৈনিক সবক ও হিফজ প্রগ্রেস দেখবেন?',
        questionEn: 'How do parents view daily Sabak and Hifz progress?',
        answerBn:
          'প্রতিটি অভিভাবকের জন্য দ্বীনোরা প্যারেন্ট পোর্টাল ও অ্যান্ড্রয়েড অ্যাপ অ্যাক্সেস রয়েছে। লগইন করেই তারা সন্তানের আজকের সবক, সাতসবক, আমুখতা এবং ৩০ পারার অগ্রগতি লাইভ দেখতে পারেন।',
        answerEn:
          'Every parent receives Parent Portal access via web and mobile app where they see daily Sabak, Satsabak, Amukhta, and 30-Para progress live.',
      },
      {
        id: 'hifz-faq-2',
        questionBn: 'হিফজ ছাড়া নাজেরা ও কায়দা ছাত্রদের পড়া কি রেকর্ড করা যাবে?',
        questionEn: 'Can we also track Nazera and Noorani Qaida students?',
        answerBn:
          'হ্যাঁ, হিফজ, নাজেরা, আমপারা এবং নূরানী কায়দা—সব বিভাগের শিক্ষার্থীদের দৈনিক সবক ও পড়া আলাদাভাবে ট্র্যাক করা যায়।',
        answerEn:
          'Yes, you can separately track daily progress for Hifz, Nazera, Ampara, and Noorani Qaida students.',
      },
      {
        id: 'hifz-faq-3',
        questionBn: 'সাপ্তাহিক বা মাসিক হিফজ রিপোর্ট কি PDF আকারে প্রিন্ট করা যাবে?',
        questionEn: 'Can we export weekly or monthly Hifz reports as PDF?',
        answerBn:
          'অবশ্যই। যেকোনো সপ্তাহ বা মাসের তারিখ নির্বাচন করে এক ক্লিকেই বাংলা ফন্টসহ প্রিন্ট-রেডি PDF হিফজ রিপোর্ট ডাউনলোড করা যায়।',
        answerEn:
          'Yes, choose any weekly or monthly date range and export print-ready Bangla PDF Hifz reports in one click.',
      },
      {
        id: 'hifz-faq-4',
        questionBn: 'একজন উস্তাদ কি শুধু তার নিজের গ্রুপের ছাত্রদের সবক এন্ট্রি করতে পারবেন?',
        questionEn: 'Can each teacher manage only their assigned Hifz group?',
        answerBn:
          'হ্যাঁ, রোল ও পারমিশন সিস্টেমের মাধ্যমে প্রতিটি উস্তাদকে নিজ নিজ হিফজ গ্রুপ বরাদ্দ করে দেওয়া যায়, আর মুহতামিম সব গ্রুপের রিপোর্ট একসাথে দেখতে পারেন।',
        answerEn:
          'Yes, role-based permissions assign each teacher to their own group while the Muhtamim views consolidated reports across all groups.',
      },
    ],
    relatedRoutes: [
      '/madrasa-management-software',
      '/hostel-baburchi-management',
      '/voice-call-sms-whatsapp',
    ],
  },

  '/hostel-baburchi-management': {
    route: '/hostel-baburchi-management',
    canonical: 'https://tech.deenora.app/hostel-baburchi-management',
    shortLabelBn: 'হোস্টেল ও বাবুর্চি হিসাব',
    shortLabelEn: 'Hostel & Baburchi Management',
    metaTitle: 'মাদরাসা হোস্টেল ও বাবুর্চি রান্নার হিসাব সফটওয়্যার | Deenora (দিনোরা)',
    metaDescription:
      'আবাসিক মাদরাসা ও হোস্টেলের রুম-সিট বরাদ্দ, বোর্ডিং হিসাব এবং বাবুর্চির (Cook) জন্য আলাদা লাইভ রান্না ও বাজারের হিসাব ড্যাশবোর্ড—সব এক সফটওয়্যারে Deenora (দিনোরা)।',
    keywords:
      'মাদরাসা বোর্ডিং ও বাবুর্চি হিসাব সফটওয়্যার, আবাসিক হোস্টেল ম্যানেজমেন্ট, বাবুর্চির লাইভ রান্নার হিসাব ড্যাশবোর্ড, লিল্লাহ বোর্ডিং সফটওয়্যার, Deenora, দিনোরা',
    badgeBn: 'আবাসিক মাদরাসার জন্য এক্সক্লুসিভ মডিউল',
    badgeEn: 'Exclusive Module for Residential Institutions',
    h1Bn: 'মাদরাসা হোস্টেল ও বাবুর্চি রান্নার হিসাব সফটওয়্যার',
    h1En: 'Residential Hostel, Boarding & Live Baburchi (Cook) Kitchen Accounting',
    subtitleBn:
      'আবাসিক ছাত্রদের রুম-সিট বরাদ্দ, লিল্লাহ ও পেইড বোর্ডিং তালিকা, গেট পাস এবং বাবুর্চির (Cook) জন্য আলাদা লাইভ রান্না ও দৈনিক বাজারের হিসাব ড্যাশবোর্ড—খাবারের অপচয় ও হিসাবের গরমিল চিরতরে দূর করুন।',
    subtitleEn:
      'Manage hostel rooms, seat allocation, Lillah & paid boarding rosters, gate passes, and a dedicated live kitchen & bazar dashboard for your Baburchi (cook)—eliminating food waste and manual accounting errors.',
    highlightsBn: [
      'বাবুর্চির আলাদা লাইভ রান্নার ড্যাশবোর্ড',
      'রুম, বেড ও খালি সিট ম্যানেজমেন্ট',
      'লিল্লাহ ও ফ্রি বোর্ডিং তালিকা',
      'দৈনিক বাজার খরচ ও মাসিক মিল হিসাব',
    ],
    highlightsEn: [
      'Dedicated Live Baburchi Cook Dashboard',
      'Room, Bed & Seat Availability Tracker',
      'Lillah & Free Boarding Roster',
      'Daily Bazar Expense & Meal Accounting',
    ],
    desktopImage: '/assets/aistudio/hostel-desktop_fb1358ea.png',
    mobileImage: '/assets/aistudio/hostel-mobile_b5793230.png',
    imageAltBn: 'Deenora মাদরাসা হোস্টেল, বোর্ডিং ও বাবুর্চি রান্নার হিসাব ড্যাশবোর্ড',
    imageAltEn: 'Deenora Madrasa Hostel, Boarding and Baburchi Kitchen Accounting Dashboard',
    previewUrlPath: 'deenora.app/hostel',
    featuresKickerBn: 'হোস্টেল ও মেস পরিচালনার পূর্ণাঙ্গ সমাধান',
    featuresKickerEn: 'Complete Hostel & Mess Management',
    featuresTitleBn: 'আবাসিক বোর্ডিং ও রান্নাঘরের প্রতিটি টাকার স্বচ্ছ হিসাব',
    featuresTitleEn: 'Transparent Tracking for Every Room, Meal & Bazar Taka',
    featuresSubtitleBn:
      'বাংলাদেশের আবাসিক কওমি, হিফজ ও ক্যাডেট মাদরাসার বাস্তব চাহিদা অনুযায়ী তৈরি এক্সক্লুসিভ হোস্টেল ও বাবুর্চি মডিউল।',
    featuresSubtitleEn:
      'Engineered around the real daily workflows of residential Qawmi, Hifz, and cadet madrasas in Bangladesh.',
    features: [
      {
        icon: 'utensils',
        titleBn: 'বাবুর্চির (Cook) লাইভ রান্নার ড্যাশবোর্ড',
        titleEn: 'Dedicated Baburchi Live Cook Dashboard',
        descriptionBn:
          'আজ কতজন ছাত্র উপস্থিত, কতজন ছুটিতে এবং সকাল-দুপুর-রাতের বেলায় ঠিক কতজনের রান্না হবে—বাবুর্চি নিজেই লাইভ সংখ্যা দেখতে পারবেন।',
        descriptionEn:
          'Your cook sees the exact live count of present vs. on-leave boarders for breakfast, lunch, and dinner—preventing food waste.',
      },
      {
        icon: 'wallet',
        titleBn: 'দৈনিক বাজার খরচ ও স্টক হিসাব',
        titleEn: 'Daily Bazar Expenses & Pantry Stock',
        descriptionBn:
          'চাল, ডাল, মাছ-মাংস ও প্রতিদিনের বাজার খরচের রশিদসহ এন্ট্রি, মাসিক মোট ব্যয় এবং প্রতি শিক্ষার্থীর গড় মিল রেট অটো হিসাব।',
        descriptionEn:
          'Record daily grocery purchases with itemized amounts, track pantry usage, and compute monthly per-boarder meal costs automatically.',
      },
      {
        icon: 'building',
        titleBn: 'ভবন, রুম ও খালি সিট বরাদ্দ',
        titleEn: 'Building, Room & Seat Allocation',
        descriptionBn:
          'কোন ভবনের কোন রুমে কতটি সিট আছে, কোন ছাত্র কোন বেডে থাকে এবং কয়টি সিট খালি আছে তা এক ক্লিকেই দেখুন ও পরিবর্তন করুন।',
        descriptionEn:
          'View buildings, rooms, occupied beds, and open seats in one dashboard and assign or transfer students in a click.',
      },
      {
        icon: 'users',
        titleBn: 'পেইড, হাফ-ফ্রি ও লিল্লাহ বোর্ডিং তালিকা',
        titleEn: 'Paid, Half-Free & Lillah Boarding Lists',
        descriptionBn:
          'সম্পূর্ণ বেতনভুক্ত আবাসিক, হাফ-ফ্রি ও এতিম/লিল্লাহ বোর্ডিং শিক্ষার্থীদের আলাদা ক্যাটাগরি এবং মাসিক খোরাকি বিল ম্যানেজমেন্ট।',
        descriptionEn:
          'Categorize full-paid, half-free, and orphan/Lillah boarders cleanly with automated monthly boarding fee tracking.',
      },
      {
        icon: 'shield',
        titleBn: 'আবাসিক গেট পাস ও ছুটি অনুমোদন',
        titleEn: 'Gate Pass & Leave Approvals',
        descriptionBn:
          'কোনো ছাত্র অভিভাবকের সাথে বাসায় গেলে গেট পাস এন্ট্রি এবং ফেরার সময় রেকর্ড রাখুন—সাথে অভিভাবকের ফোনে অটো SMS।',
        descriptionEn:
          'Log student gate passes, guardian pickup details, and return timestamps with automated SMS confirmation to parents.',
      },
      {
        icon: 'receipt',
        titleBn: 'মাসিক বোর্ডিং ও মেস অডিট রিপোর্ট',
        titleEn: 'Monthly Boarding & Mess Audit PDFs',
        descriptionBn:
          'মাস শেষে বোর্ডিং আয়, বাজার ব্যয়, লিল্লাহ ভর্তুকি এবং উদ্বৃত্ত/ঘাটতির পূর্ণাঙ্গ অডিট-রেডি PDF রিপোর্ট তৈরি করুন।',
        descriptionEn:
          'Export audit-ready monthly PDF statements summarizing boarding income, kitchen expenses, Lillah subsidies, and net balance.',
      },
    ],
    benefitsTitleBn: 'আবাসিক ব্যবস্থাপনায় দ্বীনোরা কেন অনন্য?',
    benefitsTitleEn: 'Why Deenora Stands Out for Residential Campuses',
    benefitsSubtitleBn:
      'খাবার অপচয় রোধ, স্বচ্ছ বাজার হিসাব এবং আবাসিক শিক্ষার্থীদের নিরাপত্তায় বাস্তব সমাধান।',
    benefitsSubtitleEn:
      'Eliminate kitchen waste, bring full transparency to bazar expenses, and strengthen campus safety.',
    benefits: [
      {
        titleBn: 'প্রতিদিনের খাবারের অপচয় বন্ধ হবে',
        titleEn: 'Stop Daily Food Waste',
        descriptionBn:
          'ছুটিতে থাকা শিক্ষার্থীদের বাদ দিয়ে ঠিক উপস্থিত ছাত্রদের সংখ্যা লাইভ জানায় বাবুর্চি সঠিক পরিমাণে রান্না করতে পারেন।',
        descriptionEn:
          'Because leave and gate-pass counts update meal totals live, your kitchen cooks the exact right quantity every meal.',
      },
      {
        titleBn: 'বাজার ও বোর্ডিংয়ের শতভাগ স্বচ্ছতা',
        titleEn: '100% Transparent Bazar Accounting',
        descriptionBn:
          'প্রতিদিনের বাজার খরচ তারিখ ও ক্যাটাগরি অনুযায়ী সংরক্ষিত থাকায় কমিটি ও মুহতামিম যেকোনো সময় স্বচ্ছ হিসাব যাচাই করতে পারেন।',
        descriptionEn:
          'Date-stamped, categorized bazar logs let the Muhtamim and committee audit every taka at any moment.',
      },
      {
        titleBn: 'লিল্লাহ বোর্ডিংয়ের সঠিক পরিসংখ্যান',
        titleEn: 'Accurate Lillah Boarding Reporting',
        descriptionBn:
          'দাতাদের সামনে এতিম ও লিল্লাহ ছাত্রদের খাবারের প্রকৃত হিসাব পেশ করা সহজ হয়, যা প্রতিষ্ঠানের বিশ্বাসযোগ্যতা বাড়ায়।',
        descriptionEn:
          'Present verifiable Lillah boarding reports to donors and well-wishers, increasing institutional credibility.',
      },
      {
        titleBn: 'ছাত্রদের যাতায়াতে পূর্ণ নিরাপত্তা',
        titleEn: 'Safer Student Check-In / Check-Out',
        descriptionBn:
          'ডিজিটাল গেট পাস ও অভিভাবক ভেরিফিকেশনের মাধ্যমে আবাসিক শিক্ষার্থীদের ক্যাম্পাস ত্যাগ ও প্রবেশ সম্পূর্ণ নিয়ন্ত্রিত থাকে।',
        descriptionEn:
          'Digital gate passes and instant guardian alerts keep every resident student’s departure and return fully documented.',
      },
    ],
    faqs: [
      {
        id: 'hostel-faq-1',
        questionBn: 'বাবুর্চির (Cook) জন্য কি আলাদা লগইন বা ড্যাশবোর্ড দেওয়া যাবে?',
        questionEn: 'Does the Baburchi (cook) get a separate dashboard?',
        answerBn:
          'হ্যাঁ, বাবুর্চির জন্য সহজ বাংলা লাইভ ড্যাশবোর্ড রয়েছে যেখানে তিনি শুধু প্রতি বেলার উপস্থিত ছাত্রসংখ্যা, রান্নার তালিকা ও বাজারের হিসাব দেখতে ও এন্ট্রি করতে পারবেন।',
        answerEn:
          'Yes, cooks get a dedicated, simple Bangla dashboard showing live meal headcounts and daily kitchen/bazar entries without exposing admin finances.',
      },
      {
        id: 'hostel-faq-2',
        questionBn: 'লিল্লাহ বা ফ্রি বোর্ডিং শিক্ষার্থীদের হিসাব কি আলাদাভাবে রাখা যায়?',
        questionEn: 'Can Lillah or free boarding students be tracked separately?',
        answerBn:
          'হ্যাঁ, আবাসিক শিক্ষার্থীদের পেইড, হাফ-ফ্রি এবং লিল্লাহ/ফ্রি বোর্ডিং হিসেবে চিহ্নিত করে আলাদা তালিকা ও মাসিক ব্যয়ের হিসাব রাখা যায়।',
        answerEn:
          'Yes, boarders can be tagged as Paid, Half-Free, or Lillah/Free with separate rosters and cost summaries.',
      },
      {
        id: 'hostel-faq-3',
        questionBn: 'কোনো ছাত্র ছুটিতে গেলে কি মিল সংখ্যা অটোমেটিক কমে যাবে?',
        questionEn: 'Does meal headcount adjust automatically when a student goes on leave?',
        answerBn:
          'হ্যাঁ, হোস্টেল গেট পাস বা ছুটি অনুমোদন করলে সেই দিনগুলোতে ছাত্রের মিল স্ট্যাটাস স্বয়ংক্রিয়ভাবে অফ হয়ে যায় এবং বাবুর্চির ড্যাশবোর্ডে আপডেট সংখ্যা দেখায়।',
        answerEn:
          'Yes, approving a leave or gate pass automatically pauses that student’s meal count on the live kitchen dashboard.',
      },
      {
        id: 'hostel-faq-4',
        questionBn: 'অভিভাবকেরা কি প্যারেন্ট পোর্টালে সন্তানের হোস্টেল রুম ও সিট তথ্য দেখতে পারবেন?',
        questionEn: 'Can parents see hostel room and seat details in the Parent Portal?',
        answerBn:
          'হ্যাঁ, প্যারেন্ট পোর্টালে আবাসিক ছাত্রের ভবন, রুম নম্বর, সিট নম্বর এবং গেট পাস সংক্রান্ত তথ্য অভিভাবকেরা দেখতে পারেন।',
        answerEn:
          'Yes, the Parent Portal displays the student’s assigned room, seat number, and boarding updates.',
      },
    ],
    relatedRoutes: [
      '/madrasa-management-software',
      '/hifz-sabak-tracker',
      '/voice-call-sms-whatsapp',
    ],
  },

  '/voice-call-sms-whatsapp': {
    route: '/voice-call-sms-whatsapp',
    canonical: 'https://tech.deenora.app/voice-call-sms-whatsapp',
    shortLabelBn: 'ভয়েস কল, SMS ও WhatsApp',
    shortLabelEn: 'Voice Call, SMS & WhatsApp',
    metaTitle: 'অটো ভয়েস কল, ইন্টারনেট কল, SMS ও WhatsApp কমিউনিকেশন সিস্টেম | Deenora (দিনোরা)',
    metaDescription:
      'শিক্ষাপ্রতিষ্ঠানের অভিভাবকদের সাথে দ্রুত যোগাযোগের জন্য অটো ভয়েস কল (Voice Broadcast), ইন্টারনেট কল, নরমাল কল, বাল্ক SMS, WhatsApp ইন্টিগ্রেশন, লাইভ চ্যাট ও পুশ নোটিফিকেশন—Deenora (দিনোরা)।',
    keywords:
      'অটো ভয়েস কল সফটওয়্যার, মাদরাসা বাল্ক SMS, school voice broadcast bangladesh, WhatsApp অভিভাবক নোটিফিকেশন, লাইভ চ্যাট, পুশ নোটিফিকেশন, Deenora, দিনোরা',
    badgeBn: 'এক ক্লিকে শত শত অভিভাবকের সাথে যোগাযোগ',
    badgeEn: 'Reach Hundreds of Parents in One Click',
    h1Bn: 'অটো ভয়েস কল, ইন্টারনেট কল, SMS ও WhatsApp কমিউনিকেশন সিস্টেম',
    h1En: 'Auto Voice Call, Internet Call, Bulk SMS, WhatsApp & Live Chat System',
    subtitleBn:
      'যেকোনো জরুরি নোটিশ, অনুপস্থিতি, বেতন তাগাদা বা পরীক্ষার ফলাফল মুহূর্তেই পৌঁছে দিন সকল অভিভাবকের কাছে—অটো ভয়েস কল (Voice Broadcast), ইন্টারনেট ভয়েস কল, নরমাল কল, বাল্ক বাংলা SMS, WhatsApp মেসেজ ও কল, লাইভ চ্যাট এবং ফ্রি পুশ নোটিফিকেশনের মাধ্যমে।',
    subtitleEn:
      'Deliver attendance alerts, fee reminders, exam results, and urgent notices instantly via Auto Voice Broadcast, Internet Voice Call, Direct Phone Call, Bulk Bangla SMS, WhatsApp integration, Live Chat, and Push Notifications.',
    highlightsBn: [
      'অটো ভয়েস কল (Voice Broadcast)',
      'ইন্টারনেট কল ও ১-ট্যাপ নরমাল কল',
      'বাল্ক বাংলা SMS ও টেমপ্লেট',
      'WhatsApp, লাইভ চ্যাট ও পুশ নোটিফিকেশন',
    ],
    highlightsEn: [
      'Automated Voice Call Broadcast',
      'Internet Voice Call & 1-Tap Calling',
      'Bulk Bangla SMS & Saved Templates',
      'WhatsApp, Live Chat & Push Alerts',
    ],
    desktopImage: '/assets/aistudio/image_b1942ec8.png',
    mobileImage: '/assets/aistudio/image_b73c36ab.png',
    imageAltBn: 'Deenora অটো ভয়েস কল, বাল্ক SMS এবং WhatsApp কমিউনিকেশন ড্যাশবোর্ড',
    imageAltEn: 'Deenora Auto Voice Call, Bulk SMS and WhatsApp Communication Dashboard',
    previewUrlPath: 'deenora.app/communication',
    featuresKickerBn: 'সর্বোচ্চ সংযোগের ৭টি শক্তিশালী চ্যানেল',
    featuresKickerEn: '7 Powerful Parent Communication Channels',
    featuresTitleBn: 'অভিভাবকদের সাথে যোগাযোগের প্রতিটি মাধ্যম এক সফটওয়্যারে',
    featuresTitleEn: 'Every Way to Connect With Parents—Built Into One Platform',
    featuresSubtitleBn:
      'স্মার্টফোন থাকুক বা বাটন ফোন—প্রত্যেক অভিভাবকের কাছে বার্তা পৌঁছানো নিশ্চিত করে দ্বীনোরা।',
    featuresSubtitleEn:
      'Whether a guardian uses a smartphone or a basic feature phone, Deenora guarantees your message gets through.',
    features: [
      {
        icon: 'phoneCall',
        titleBn: 'অটো ভয়েস কল (Voice Broadcast)',
        titleEn: 'Auto Voice Call Broadcast',
        descriptionBn:
          'প্রতিষ্ঠান প্রধানের নিজের কণ্ঠে ৩০ সেকেন্ডের অডিও রেকর্ড করে এক ক্লিকেই পুরো মাদরাসা বা নির্দিষ্ট শ্রেণির সকল অভিভাবকের ফোনে অটো কল পাঠান।',
        descriptionEn:
          'Record a voice notice in the principal’s own voice and broadcast automated phone calls to an entire class or campus in one click.',
      },
      {
        icon: 'smartphone',
        titleBn: 'ইন্টারনেট ভয়েস কল ও ১-ট্যাপ নরমাল কল',
        titleEn: 'Internet Voice Call & 1-Tap Direct Call',
        descriptionBn:
          'নম্বর সেভ করার ঝামেলা ছাড়াই শিক্ষার্থী তালিকা থেকে সরাসরি ইন্টারনেট কল অথবা সিমের নরমাল কল করে অভিভাবকের সাথে কথা বলুন।',
        descriptionEn:
          'Call any parent directly via internet voice call or standard cellular call right from the student list without saving numbers.',
      },
      {
        icon: 'messageSquare',
        titleBn: 'বাল্ক বাংলা SMS ও অটো টেমপ্লেট',
        titleEn: 'Bulk Bangla SMS & Smart Templates',
        descriptionBn:
          'উপস্থিতি, অনুপস্থিতি, বেতন রশিদ, বকেয়া তাগাদা ও রেজাল্টের রেডিমেড টেমপ্লেট—শিক্ষার্থীর নাম ও টাকার অঙ্ক অটো বসে SMS চলে যাবে।',
        descriptionEn:
          'Use dynamic Bangla SMS templates that auto-fill student names, dues, and exam grades for instant class-wise or individual delivery.',
      },
      {
        icon: 'messageCircle',
        titleBn: 'WhatsApp মেসেজ ও কল ইন্টিগ্রেশন',
        titleEn: 'WhatsApp Message & Call Integration',
        descriptionBn:
          'অভিভাবকের নম্বরে এক ক্লিকেই WhatsApp-এ ফি রশিদ, নোটিশ বা পরীক্ষার ফলাফল পাঠান এবং প্রবাসী অভিভাবকদের সাথে WhatsApp কল করুন।',
        descriptionEn:
          'Send fee receipts, notices, or marksheets directly on WhatsApp and connect effortlessly with parents living abroad.',
      },
      {
        icon: 'users',
        titleBn: 'অভিভাবক-শিক্ষক গ্রুপ লাইভ চ্যাট',
        titleEn: 'Parent-Teacher Group Live Chat',
        descriptionBn:
          'শ্রেণিভিত্তিক চ্যাট রুম, পিন করা নোটিশ, ক্লাস স্টোরি এবং সরাসরি PDF ফি রশিদ শেয়ারিং—একদম নিরাপদ ও নিয়ন্ত্রিত পরিবেশে।',
        descriptionEn:
          'Run moderated class chat rooms with pinned announcements, class stories, quick replies, and instant PDF receipt attachments.',
      },
      {
        icon: 'bell',
        titleBn: 'ফ্রি অ্যাপ পুশ নোটিফিকেশন',
        titleEn: 'Free App Push Notifications',
        descriptionBn:
          'প্যারেন্ট পোর্টাল অ্যাপ ব্যবহারকারী অভিভাবকদের ফোনে কোনো SMS খরচ ছাড়াই হাজিরা, নোটিশ, হিফজ সবক ও পরীক্ষার রেজাল্টের তাৎক্ষণিক নোটিফিকেশন।',
        descriptionEn:
          'Send unlimited free push notifications for attendance, notices, Hifz logs, and exam results straight to the Parent Portal app.',
      },
    ],
    benefitsTitleBn: 'আধুনিক কমিউনিকেশন সিস্টেমে আপনার প্রতিষ্ঠানের লাভ',
    benefitsTitleEn: 'Why Automated Communication Transforms Your Campus',
    benefitsSubtitleBn:
      'সময় বাঁচান, বকেয়া আদায় দ্রুত করুন এবং জরুরি মুহূর্তে প্রতিটি অভিভাবকের কাছে পৌঁছান।',
    benefitsSubtitleEn:
      'Save staff hours, accelerate fee collection, and reach every family instantly during emergencies.',
    benefits: [
      {
        titleBn: 'বাটন ফোন ব্যবহারকারী অভিভাবকদের কাছেও পৌঁছায়',
        titleEn: 'Reaches Basic Feature Phone Users Too',
        descriptionBn:
          'অনেক অভিভাবক SMS পড়েন না বা স্মার্টফোন ব্যবহার করেন না—অটো ভয়েস কলের মাধ্যমে তারা সরাসরি বাংলায় শুনে সব তথ্য জেনে যান।',
        descriptionEn:
          'Even parents without smartphones or those who miss SMS hear your Bangla announcement clearly via Auto Voice Broadcast.',
      },
      {
        titleBn: 'বকেয়া বেতন আদায় ২ গুণ দ্রুত হয়',
        titleEn: 'Collect Monthly Dues Faster',
        descriptionBn:
          'মাসের নির্ধারিত তারিখে বকেয়া শিক্ষার্থীদের অভিভাবকের কাছে অটো SMS ও ভয়েস রিমাইন্ডার পাঠানোয় বকেয়া জমে থাকে না।',
        descriptionEn:
          'Automated monthly due reminders via SMS and voice calls drastically reduce overdue tuition balances.',
      },
      {
        titleBn: 'পূর্ণাঙ্গ ডেলিভারি হিস্ট্রি ও অডিট লগ',
        titleEn: 'Complete Delivery History & Logs',
        descriptionBn:
          'কখন কোন অভিভাবককে কোন SMS বা ভয়েস কল পাঠানো হয়েছে তার সম্পূর্ণ ইতিহাস ও ক্রেডিট ব্যালেন্স ড্যাশবোর্ডে সংরক্ষিত থাকে।',
        descriptionEn:
          'Review timestamped SMS and voice broadcast delivery reports alongside real-time credit balance tracking.',
      },
      {
        titleBn: 'অনলাইন রিচার্জ ও জিরো সেটআপ ঝামেলা',
        titleEn: 'Instant Credit Recharge & Ready Setup',
        descriptionBn:
          'আলাদা কোনো টেলিকম ঝামেলা ছাড়াই ড্যাশবোর্ড থেকে প্রয়োজন অনুযায়ী SMS ও ভয়েস ক্রেডিট রিচার্জ করে সাথে সাথেই ব্যবহার শুরু করুন।',
        descriptionEn:
          'No separate telecom paperwork—recharge SMS and voice credits as needed and start broadcasting immediately.',
      },
    ],
    faqs: [
      {
        id: 'comm-faq-1',
        questionBn: 'অটো ভয়েস কল (Voice Broadcast) কীভাবে কাজ করে?',
        questionEn: 'How does Auto Voice Call Broadcast work?',
        answerBn:
          'আপনি মোবাইল বা কম্পিউটার থেকে নিজের কণ্ঠে নোটিশ রেকর্ড করে বা অডিও আপলোড করে শ্রেণি নির্বাচন করে সেন্ড করলেই, সিস্টেম একসাথে সকল অভিভাবকের নম্বরে অটো কল দিয়ে বার্তাটি শুনিয়ে দেবে।',
        answerEn:
          'Record or upload an audio announcement, select target classes or parents, and Deenora automatically calls every recipient and plays your voice message.',
      },
      {
        id: 'comm-faq-2',
        questionBn: 'SMS ও ভয়েস কল ছাড়া কি বিনামূল্যে অভিভাবকদের নোটিশ পাঠানো যায়?',
        questionEn: 'Can we send parent notices for free without SMS cost?',
        answerBn:
          'হ্যাঁ, Deenora-র বিল্ট-ইন লাইভ চ্যাট, পুশ নোটিফিকেশন এবং WhatsApp ইন্টিগ্রেশন ব্যবহার করে কোনো অতিরিক্ত SMS চার্জ ছাড়াই আনলিমিটেড নোটিশ ও PDF রশিদ পাঠানো যায়।',
        answerEn:
          'Yes, you can send unlimited notices and PDF receipts at zero SMS cost using built-in Live Chat, Push Notifications, and WhatsApp integration.',
      },
      {
        id: 'comm-faq-3',
        questionBn: 'শিক্ষার্থী অনুপস্থিত থাকলে কি অটোমেটিক SMS বা কল যাবে?',
        questionEn: 'Are absence alerts sent automatically after attendance?',
        answerBn:
          'হ্যাঁ, ডিজিটাল বা বায়োমেট্রিক হাজিরা নেওয়ার পর এক ক্লিকেই শুধুমাত্র অনুপস্থিত শিক্ষার্থীদের অভিভাবকদের কাছে অটো SMS বা ভয়েস নোটিশ পাঠানো যায়।',
        answerEn:
          'Yes, right after digital or biometric attendance is recorded, you can notify only absent students’ parents via automated SMS, voice, or push alerts.',
      },
      {
        id: 'comm-faq-4',
        questionBn: 'প্রবাসী অভিভাবকদের সাথে যোগাযোগের জন্য কোন মাধ্যম সবচেয়ে ভালো?',
        questionEn: 'What works best for parents living abroad?',
        answerBn:
          'প্রবাসী অভিভাবকদের জন্য আমাদের ইন্টারনেট ভয়েস কল, WhatsApp মেসেজ/কল, লাইভ চ্যাট এবং প্যারেন্ট পোর্টাল পুশ নোটিফিকেশন বিশ্বের যেকোনো দেশ থেকে নিরবচ্ছিন্নভাবে কাজ করে।',
        answerEn:
          'Internet Voice Calls, WhatsApp integration, Live Chat, and Parent Portal push notifications work seamlessly from anywhere in the world.',
      },
    ],
    relatedRoutes: [
      '/madrasa-management-software',
      '/school-coaching-software',
      '/hifz-sabak-tracker',
    ],
  },

  '/question-bank-maker': {
    route: '/question-bank-maker',
    canonical: 'https://tech.deenora.app/question-bank-maker',
    shortLabelBn: 'প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার',
    shortLabelEn: 'Question Bank & Paper Maker',
    metaTitle: 'সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB) | Deenora (দিনোরা)',
    metaDescription:
      'নূরানী, বেফাক, আলিয়া ও NCTB সিলেবাসের সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার Deenora (দিনোরা)। বাংলা ও আরবি ফন্টে কয়েক মিনিটেই ২-কলাম প্রিন্ট-রেডি প্রশ্নপত্র PDF ও Word তৈরি করুন।',
    keywords:
      'সমৃদ্ধ প্রশ্ন ব্যাংক, অটো প্রশ্নপত্র মেকার, নূরানী বেফাক প্রশ্ন ব্যাংক, আলিয়া প্রশ্ন ব্যাংক, NCTB question maker bangladesh, পরীক্ষার প্রশ্ন তৈরি সফটওয়্যার, Deenora, দিনোরা',
    badgeBn: 'নূরানী · বেফাক · আলিয়া · NCTB সিলেবাস সাপোর্ট',
    badgeEn: 'Noorani · Befaq · Alia · NCTB Syllabi Supported',
    h1Bn: 'সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB)',
    h1En: 'Rich Question Bank & Auto Exam Paper Maker (Noorani, Befaq, Alia, NCTB)',
    subtitleBn:
      'কম্পিউটার দোকানে ঘণ্টার পর ঘণ্টা বসে বাংলা-আরবি প্রশ্ন টাইপ করার দিন শেষ। Deenora (দিনোরা)-র সমৃদ্ধ প্রশ্ন ব্যাংক থেকে বোর্ড, শ্রেণি ও অধ্যায় বেছে কয়েক মিনিটেই প্রতিষ্ঠানের লোগো ও হেডারসহ নিখুঁত প্রিন্ট-রেডি প্রশ্নপত্র PDF ও Word তৈরি করুন।',
    subtitleEn:
      'Stop spending hours typing Bangla and Arabic exam papers manually. Select board, class, and chapter from Deenora’s rich Question Bank to generate formatted, print-ready PDF and Word exam papers with your institution header in minutes.',
    highlightsBn: [
      'নূরানী, বেফাক, আলিয়া ও NCTB সিলেবাস',
      'বাংলা (সোলায়মান লিপি) ও আরবি (আমিরি) ফন্ট',
      '২-কলাম প্রফেশনাল প্রশ্নপত্র লেআউট',
      '১-ক্লিক প্রিন্ট-রেডি PDF ও Word এক্সপোর্ট',
    ],
    highlightsEn: [
      'Noorani, Befaq, Alia & NCTB Curricula',
      'Crisp Bangla & Amiri Arabic Typography',
      'Professional 2-Column Exam Paper Layout',
      '1-Click Print-Ready PDF & Word Export',
    ],
    desktopImage: '/assets/aistudio/question-bank-desktop_cbdbecfb.png',
    mobileImage: '/assets/aistudio/question-bank-mobile_1dac9b65.png',
    imageAltBn: 'Deenora সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার ইন্টারফেস',
    imageAltEn: 'Deenora Rich Question Bank and Auto Exam Paper Maker Interface',
    previewUrlPath: 'deenora.app/question-maker',
    featuresKickerBn: 'পরীক্ষার প্রশ্ন তৈরিতে সময় বাঁচান ৮০%',
    featuresKickerEn: 'Cut Exam Paper Preparation Time by 80%',
    featuresTitleBn: 'মাদরাসা ও স্কুলের প্রশ্নপত্র তৈরির সবচেয়ে স্মার্ট টুল',
    featuresTitleEn: 'The Smartest Exam Paper Builder for Madrasas & Schools',
    featuresSubtitleBn:
      'অধ্যায়ভিত্তিক সমৃদ্ধ প্রশ্ন ভাণ্ডার, কাস্টম প্রশ্ন যোগ করার সুবিধা এবং সরাসরি প্রিন্টিং-বান্ধব ডিজাইন।',
    featuresSubtitleEn:
      'Chapter-wise curated questions, custom question authoring, and instant print-ready formatting.',
    features: [
      {
        icon: 'fileQuestion',
        titleBn: 'নূরানী, বেফাক, আলিয়া ও NCTB প্রশ্ন ভাণ্ডার',
        titleEn: 'Noorani, Befaq, Alia & NCTB Question Bank',
        descriptionBn:
          'নূরানী, কওমি (বেফাক), আলিয়া এবং স্কুলের (NCTB) শ্রেণি, বিষয় ও অধ্যায় অনুযায়ী সাজানো সমৃদ্ধ প্রশ্ন ব্যাংক থেকে পছন্দমতো প্রশ্ন নির্বাচন করুন।',
        descriptionEn:
          'Browse structured questions organized by board, class, subject, and chapter across Noorani, Qawmi (Befaq), Alia, and NCTB curricula.',
      },
      {
        icon: 'bookOpen',
        titleBn: 'বাংলা, আরবি ও ইংরেজি নিখুঁত ফন্ট সাপোর্ট',
        titleEn: 'Flawless Bangla, Arabic & English Fonts',
        descriptionBn:
          'বাংলায় সোলায়মান লিপি, আরবিতে আমিরি/কুরআনিক ফন্ট এবং ইংরেজি প্রশ্ন একই প্রশ্নপত্রে কোনো ফন্ট ভাঙা ছাড়াই নিখুঁতভাবে প্রিন্ট হয়।',
        descriptionEn:
          'Mix Bangla (SolaimanLipi), Arabic (Amiri), and English questions seamlessly on the same sheet without broken characters.',
      },
      {
        icon: 'award',
        titleBn: 'প্রতিষ্ঠানের লোগো ও কাস্টম হেডার',
        titleEn: 'Institution Logo & Custom Exam Header',
        descriptionBn:
          'বিসমিল্লাহির রাহমানির রাহিম, প্রতিষ্ঠানের নাম, লোগো, পরীক্ষার নাম, শ্রেণি, সময় ও পূর্ণমান স্বয়ংক্রিয়ভাবে প্রশ্নপত্রের শীর্ষে যুক্ত হয়ে যায়।',
        descriptionEn:
          'Automatically stamp your logo, institution title, exam name, class, duration, and total marks at the top of every paper.',
      },
      {
        icon: 'receipt',
        titleBn: '২-কলাম প্রিন্ট-রেডি PDF ও Word (.doc)',
        titleEn: '2-Column Print-Ready PDF & Word Export',
        descriptionBn:
          'কাগজ সাশ্রয়ী ১-কলাম বা ২-কলাম লেআউট বেছে সরাসরি প্রিন্ট করুন অথবা Word (.doc) ও PDF ফাইল ডাউনলোড করে সংরক্ষণ করুন।',
        descriptionEn:
          'Switch between paper-saving 2-column and 1-column layouts, print directly, or download editable Word (.doc) and PDF files.',
      },
      {
        icon: 'users',
        titleBn: 'নিজস্ব প্রশ্ন যোগ ও এডিট করার স্বাধীনতা',
        titleEn: 'Add & Edit Your Own Questions',
        descriptionBn:
          'ব্যাংকের প্রশ্নের পাশাপাশি শিক্ষকরা নিজেদের তৈরি সৃজনশীল, সংক্ষিপ্ত বা বহুনির্বাচনি (MCQ) প্রশ্ন যুক্ত ও এডিট করে ব্যক্তিগত সংগ্রহে রাখতে পারবেন।',
        descriptionEn:
          'Combine bank items with your own teacher-authored creative, short-answer, or MCQ questions and edit wording inline.',
      },
      {
        icon: 'shield',
        titleBn: 'নিরাপদ প্রশ্ন সংরক্ষণ ও পুনর্ব্যবহার',
        titleEn: 'Secure Question Archive & Reuse',
        descriptionBn:
          'প্রতিটি পরীক্ষার তৈরি প্রশ্নপত্র আপনার প্রতিষ্ঠানের গোপন ক্লাউড অ্যাকাউন্টে সংরক্ষিত থাকে, যা ভবিষ্যতে মডেল টেস্টে পুনরায় ব্যবহার করা যায়।',
        descriptionEn:
          'All generated papers remain privately stored in your institution’s account for easy reuse in future model tests.',
      },
    ],
    benefitsTitleBn: 'অটো প্রশ্নপত্র মেকার ব্যবহারের প্রধান সুবিধা',
    benefitsTitleEn: 'Key Advantages of the Auto Question Paper Maker',
    benefitsSubtitleBn:
      'কম্পোজ খরচ শূন্যে নামান এবং প্রশ্ন ফাঁসের ঝুঁকি ছাড়াই প্রতিষ্ঠানের ভেতরেই প্রশ্ন তৈরি করুন।',
    benefitsSubtitleEn:
      'Eliminate outside typing costs and keep exam papers strictly confidential in-house.',
    benefits: [
      {
        titleBn: 'বাইরের কম্পিউটার দোকানে যাওয়ার ঝামেলা শেষ',
        titleEn: 'Zero External Typing Shop Dependency',
        descriptionBn:
          'বাইরে প্রশ্ন টাইপ করাতে যেমন টাকা ও সময় খরচ হয়, তেমনি প্রশ্ন ফাঁসের ঝুঁকি থাকে—দ্বীনোরায় প্রতিষ্ঠানের নিজস্ব কক্ষেই প্রশ্ন তৈরি হবে।',
        descriptionEn:
          'Save typing shop expenses and eliminate paper-leak risks by creating and printing exam sheets directly inside your office.',
      },
      {
        titleBn: 'মাত্র ৫ মিনিটেই সম্পূর্ণ পরীক্ষার প্রশ্ন',
        titleEn: 'Complete Exam Papers in 5 Minutes',
        descriptionBn:
          'অধ্যায় ও মানবণ্টন বেছে ক্লিক করলেই প্রশ্নপত্র সাজানো হয়ে যায়—শিক্ষকদের বাড়তি মানসিক চাপ ও রাত জেগে টাইপিং থেকে মুক্তি।',
        descriptionEn:
          'Pick chapters and mark weights to assemble a formatted exam paper in minutes instead of late-night manual formatting.',
      },
      {
        titleBn: 'আরবি জের-জবর ও বাংলা যুক্তবর্ণ নিখুঁত থাকে',
        titleEn: 'Accurate Arabic Diacritics & Bangla Conjuncts',
        descriptionBn:
          'আরবি হরকত এবং বাংলা যুক্তবর্ণের জন্য অপ্টিমাইজড ফন্ট ব্যবহৃত হওয়ায় প্রিন্ট কপি একদম ছাপাখানার মতো পরিষ্কার আসে।',
        descriptionEn:
          'Optimized Arabic and Bangla typesetting guarantees crisp, press-quality printed sheets every time.',
      },
      {
        titleBn: 'মোবাইল ও ল্যাপটপ—উভয় থেকেই ব্যবহারযোগ্য',
        titleEn: 'Works on Both Mobile & Laptop',
        descriptionBn:
          'ল্যাপটপ বা ডেস্কটপ ছাড়াও শিক্ষকরা নিজের স্মার্টফোন থেকে প্রশ্ন সিলেক্ট করে PDF তৈরি করে প্রিন্টারে পাঠাতে পারবেন।',
        descriptionEn:
          'Teachers can assemble and export exam paper PDFs from a laptop or right from their smartphone.',
      },
    ],
    faqs: [
      {
        id: 'qbank-faq-1',
        questionBn: 'কোন কোন সিলেবাসের প্রশ্ন দ্বীনোরার প্রশ্ন ব্যাংকে পাওয়া যায়?',
        questionEn: 'Which syllabi are covered in Deenora’s Question Bank?',
        answerBn:
          'নূরানী, কওমি (বেফাক), আলিয়া মাদরাসা এবং সাধারণ স্কুলের (NCTB) শ্রেণি ও বিষয়ভিত্তিক সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার এতে অন্তর্ভুক্ত রয়েছে।',
        answerEn:
          'Our rich Question Bank and Auto Paper Maker covers Noorani, Qawmi (Befaq), Alia madrasa, and NCTB school curricula across classes and subjects.',
      },
      {
        id: 'qbank-faq-2',
        questionBn: 'আরবি ও বাংলা প্রশ্ন কি একই সাথে প্রিন্ট-রেডি PDF করা যাবে?',
        questionEn: 'Can we generate print-ready PDFs with both Arabic and Bangla?',
        answerBn:
          'হ্যাঁ, আরবি (আমিরি) ও বাংলা (সোলায়মান লিপি) ফন্টে ২-কলাম বা ১-কলাম প্রিন্ট-রেডি PDF এবং Word (.doc) ফাইল এক ক্লিকেই তৈরি করা যায়।',
        answerEn:
          'Yes, you can generate 1-column or 2-column print-ready PDFs and Word (.doc) files supporting crisp Arabic and Bangla fonts together.',
      },
      {
        id: 'qbank-faq-3',
        questionBn: 'আমি কি নিজের তৈরি প্রশ্ন যোগ বা নম্বর পরিবর্তন করতে পারব?',
        questionEn: 'Can teachers add custom questions or adjust marks?',
        answerBn:
          'হ্যাঁ, ওয়ার্ড-স্টাইল এডিটরে আপনি যেকোনো প্রশ্ন এডিট করতে, নতুন প্রশ্ন টাইপ করে যোগ করতে এবং প্রতি প্রশ্নের নম্বর নিজের মতো সেট করতে পারবেন।',
        answerEn:
          'Yes, the built-in editor lets you customize question text, add your own questions, and set custom mark distributions.',
      },
      {
        id: 'qbank-faq-4',
        questionBn: 'প্রশ্নপত্রে কি আমাদের প্রতিষ্ঠানের নিজস্ব লোগো ও নাম বসবে?',
        questionEn: 'Will our institution’s logo and name appear on the exam paper?',
        answerBn:
          'অবশ্যই। প্রতিষ্ঠানের প্রোফাইলে সেট করা লোগো, নাম, ঠিকানা, পরীক্ষার নাম ও সময় প্রতিটি প্রশ্নপত্রের হেডারে স্বয়ংক্রিয়ভাবে বসে যাবে।',
        answerEn:
          'Yes, your institution’s logo, name, address, exam title, and time automatically appear in the paper header.',
      },
    ],
    relatedRoutes: [
      '/madrasa-management-software',
      '/school-coaching-software',
      '/hifz-sabak-tracker',
    ],
  },

  '/school-coaching-software': {
    route: '/school-coaching-software',
    canonical: 'https://tech.deenora.app/school-coaching-software',
    shortLabelBn: 'স্কুল, কিন্ডারগার্টেন ও কোচিং সফটওয়্যার',
    shortLabelEn: 'School, KG & Coaching Software',
    metaTitle: 'স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার ম্যানেজমেন্ট সফটওয়্যার | Deenora (দিনোরা)',
    metaDescription:
      'বাংলাদেশের স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টারের জন্য সেরা ম্যানেজমেন্ট সফটওয়্যার Deenora (দিনোরা)। বায়োমেট্রিক হাজিরা, ফি কালেকশন, পরীক্ষার রেজাল্ট ও পিডিএফ রিপোর্ট এবং নিজস্ব ওয়েবসাইট।',
    keywords:
      'school management software bangladesh, কিন্ডারগার্টেন সফটওয়্যার, কোচিং সেন্টার ম্যানেজমেন্ট সফটওয়্যার, বায়োমেট্রিক হাজিরা, অটো মার্কশিট PDF, Deenora, দিনোরা, দ্বীনোরা',
    badgeBn: 'স্কুল · কিন্ডারগার্টেন · কোচিং সেন্টার সলিউশন',
    badgeEn: 'Built for Schools, Kindergartens & Coaching Centers',
    h1Bn: 'স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার ম্যানেজমেন্ট সফটওয়্যার',
    h1En: 'Smart School, Kindergarten & Coaching Center Management Software Bangladesh',
    subtitleBn:
      'আধুনিক স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টারের বায়োমেট্রিক ও ডিজিটাল হাজিরা, মাসিক ফি ও বকেয়া কালেকশন, অটোমেটিক পরীক্ষার রেজাল্ট ও প্রিন্ট-রেডি PDF মার্কশিট, অভিভাবক পোর্টাল এবং প্রতিষ্ঠানের নিজস্ব ওয়েবসাইট—সব এক প্ল্যাটফর্মে মাত্র ৫০৳/মাস থেকে।',
    subtitleEn:
      'Power your school, kindergarten, or coaching center with biometric & digital attendance, automated fee collection, instant GPA & PDF marksheets, guardian portal, and your own website—starting at just ৳50/month.',
    highlightsBn: [
      'বায়োমেট্রিক ও শিফটভিত্তিক হাজিরা',
      'মাসিক ফি, বকেয়া ও রশিদ অটোমেশন',
      'অটো GPA, মেধাক্রম ও PDF মার্কশিট',
      'প্রতিষ্ঠানের নিজস্ব ডায়নামিক ওয়েবসাইট',
    ],
    highlightsEn: [
      'Biometric & Shift-Wise Attendance',
      'Automated Fee Collection & Receipts',
      'Auto GPA, Merit List & PDF Marksheets',
      'Dynamic Institution Website Included',
    ],
    desktopImage: '/assets/aistudio/results-desktop_658fcba5.png',
    mobileImage: '/assets/aistudio/results-mobile_6ff21ed5.png',
    imageAltBn: 'Deenora স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার রেজাল্ট ও ম্যানেজমেন্ট সফটওয়্যার',
    imageAltEn: 'Deenora School, Kindergarten and Coaching Center Software Preview',
    previewUrlPath: 'deenora.app/exams',
    featuresKickerBn: 'স্কুল ও কোচিং পরিচালনার সম্পূর্ণ অটোমেশন',
    featuresKickerEn: 'End-to-End School & Coaching Automation',
    featuresTitleBn: 'ভর্তি থেকে রেজাল্ট পাবলিশ—সব কাজ হবে নির্ভুল ও দ্রুত',
    featuresTitleEn: 'From Admission to Result Publication—Fast & Error-Free',
    featuresSubtitleBn:
      'প্লে, নার্সারি, প্রাইমারি, হাই স্কুল এবং ব্যাচভিত্তিক কোচিং সেন্টারের জন্য সহজ ও নির্ভরযোগ্য সিস্টেম।',
    featuresSubtitleEn:
      'Tailored for Play, Nursery, Primary, High Schools, and batch-based coaching centers across Bangladesh.',
    features: [
      {
        icon: 'scanFace',
        titleBn: 'বায়োমেট্রিক ও ব্যাচভিত্তিক ডিজিটাল হাজিরা',
        titleEn: 'Biometric & Batch-Wise Digital Attendance',
        descriptionBn:
          'ফিঙ্গারপ্রিন্ট/ফেস মেশিন সিঙ্ক অথবা শিক্ষকের মোবাইল থেকে ১ ট্যাপে উপস্থিতি—অনুপস্থিত হলেই অভিভাবকের কাছে অটো SMS বা ভয়েস কল।',
        descriptionEn:
          'Sync biometric machines or take one-tap class/batch attendance on mobile with instant automated absence alerts to parents.',
      },
      {
        icon: 'wallet',
        titleBn: 'ফি কালেকশন, বকেয়া তালিকা ও ডিজিটাল রশিদ',
        titleEn: 'Fee Collection, Due Lists & Receipts',
        descriptionBn:
          'মাসিক টিউশন ফি, ভর্তি ফি, পরীক্ষার ফি ও কোচিং ব্যাচ ফি আদায়, অটো মানি রশিদ প্রিন্ট, বকেয়া তাগাদা এবং আয়-ব্যয় হিসাব।',
        descriptionEn:
          'Collect monthly tuition, admission, exam, and batch fees with instant printable receipts, due alerts, and full accounting ledgers.',
      },
      {
        icon: 'award',
        titleBn: 'অটো পরীক্ষার রেজাল্ট, GPA ও PDF মার্কশিট',
        titleEn: 'Automated Exam Results, GPA & PDF Marksheets',
        descriptionBn:
          'শুধু বিষয়ভিত্তিক নম্বর বসালেই স্বয়ংক্রিয়ভাবে GPA, গ্রেড, মেধাক্রম, ট্যাবুলেশন শিট, সিট প্ল্যান এবং প্রিন্ট-রেডি PDF মার্কশিট তৈরি হয়।',
        descriptionEn:
          'Enter subject marks once to automatically compute GPA, grades, merit rank, seat plans, tabulation sheets, and printable PDF marksheets.',
      },
      {
        icon: 'fileQuestion',
        titleBn: 'সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার',
        titleEn: 'Rich Question Bank & Auto Paper Maker',
        descriptionBn:
          'NCTB সিলেবাস অনুযায়ী শ্রেণি ও অধ্যায় বেছে কয়েক মিনিটেই স্কুল ও কোচিংয়ের সাপ্তাহিক, মডেল টেস্ট ও বার্ষিক পরীক্ষার প্রশ্নপত্র তৈরি করুন।',
        descriptionEn:
          'Build weekly quizzes, model tests, and term exam papers aligned with NCTB curricula in minutes.',
      },
      {
        icon: 'smartphone',
        titleBn: 'অভিভাবক পোর্টাল ও লাইভ চ্যাট',
        titleEn: 'Parent Portal & Live Chat',
        descriptionBn:
          'অভিভাবকেরা মোবাইল অ্যাপেই সন্তানের মাসিক উপস্থিতি ক্যালেন্ডার, পরীক্ষার নম্বর, বকেয়া ফি, নোটিশ ও শিক্ষকের সাথে লাইভ চ্যাট করতে পারবেন।',
        descriptionEn:
          'Parents check attendance calendars, exam scorecards, fee dues, notices, and message teachers via built-in Live Chat.',
      },
      {
        icon: 'globe',
        titleBn: 'প্রতিষ্ঠানের নিজস্ব ওয়েবসাইট ও অনলাইন ভর্তি',
        titleEn: 'Own Website & Online Admission Portal',
        descriptionBn:
          'আপনার স্কুল বা কোচিংয়ের নিজস্ব ওয়েবসাইটে নোটিশ, অনলাইন ভর্তি ফর্ম, ফলাফল চেক ও স্মার্ট ক্যাম্পাস প্রোফাইল প্রদর্শন করুন।',
        descriptionEn:
          'Showcase your school or coaching center with a public website featuring notices, online admissions, and result lookup.',
      },
    ],
    benefitsTitleBn: 'স্কুল, কিন্ডারগার্টেন ও কোচিংয়ের জন্য দ্বীনোরা কেন সেরা?',
    benefitsTitleEn: 'Why Schools, Kindergartens & Coaching Centers Prefer Deenora',
    benefitsSubtitleBn:
      'কম খরচে প্রফেশনাল ব্র্যান্ডিং, নিখুঁত হিসাব এবং অভিভাবক সন্তুষ্টি বাড়ান।',
    benefitsSubtitleEn:
      'Deliver modern campus branding, zero accounting leakage, and delighted parents at an unbeatable price.',
    benefits: [
      {
        titleBn: '১-ক্লিকে সকল অফিসিয়াল PDF ডকুমেন্ট',
        titleEn: '1-Click Official Printable PDFs',
        descriptionBn:
          'আইডি কার্ড, ভর্তি ফর্ম, ক্লাস রুটিন, পরীক্ষার রুটিন, সিট প্ল্যান, মার্কশিট ও প্রশংসাপত্র—সবকিছু বাংলা ফন্টে নিখুঁত PDF তৈরি হয়।',
        descriptionEn:
          'Generate ID cards, admission forms, class & exam routines, seat plans, marksheets, and testimonials in crisp Bangla PDF.',
      },
      {
        titleBn: 'হিসাবের গরমিল ও বকেয়া ক্ষতির অবসান',
        titleEn: 'Zero Revenue Leakage',
        descriptionBn:
          'রশিদ নম্বর, তারিখ ও ইউজার অডিট লগসহ প্রতিটি ফি জমা সংরক্ষিত থাকায় কিন্ডারগার্টেন বা কোচিংয়ের আয়-ব্যয়ে থাকে শতভাগ স্বচ্ছতা।',
        descriptionEn:
          'Every payment carries an audit trail and receipt number, eliminating collection errors and missed follow-ups.',
      },
      {
        titleBn: 'ভর্তি বাড়াতে প্রফেশনাল ডিজিটাল ইমেজ',
        titleEn: 'Boost Admissions With Modern Branding',
        descriptionBn:
          'নিজস্ব ওয়েবসাইট, স্মার্ট আইডি কার্ড, অভিভাবক অ্যাপ ও অটো SMS অ্যালার্ট আপনার প্রতিষ্ঠানকে এলাকার সেরা হিসেবে তুলে ধরবে।',
        descriptionEn:
          'Your own website, smart ID cards, parent app, and automated alerts position your campus ahead of local competitors.',
      },
      {
        titleBn: 'কোচিং সেন্টারের জন্য ব্যাচ ও মডেল টেস্ট সুবিধা',
        titleEn: 'Batch & Model Test Ready for Coaching',
        descriptionBn:
          'একাধিক ব্যাচ, শিফট ও সাপ্তাহিক মডেল টেস্টের নম্বর এন্ট্রি করে তাৎক্ষণিক SMS-এ অভিভাবকদের কাছে রেজাল্ট পাঠিয়ে দিন।',
        descriptionEn:
          'Manage multiple batches and send weekly model test scores directly to parents via SMS, WhatsApp, or push alerts.',
      },
    ],
    faqs: [
      {
        id: 'school-faq-1',
        questionBn: 'ছোট কিন্ডারগার্টেন বা কোচিং সেন্টারের জন্য কি সাশ্রয়ী প্যাকেজ আছে?',
        questionEn: 'Are there affordable plans for small kindergartens or coaching centers?',
        answerBn:
          'হ্যাঁ, আমাদের স্টার্টার প্যাকেজ মাত্র ৫০ টাকা/মাস থেকে শুরু এবং স্মার্ট প্যাকেজ ১০০ টাকা/মাস। শিক্ষার্থী সংখ্যা অনুযায়ী আপনি যেকোনো সময় প্যাকেজ আপগ্রেড করতে পারবেন।',
        answerEn:
          'Yes, our Starter plan begins at just ৳50/month and Smart plan at ৳100/month, scaling smoothly as your student count grows.',
      },
      {
        id: 'school-faq-2',
        questionBn: 'পরীক্ষার রেজাল্ট, ট্যাবুলেশন শিট ও মার্কশিট কি স্বয়ংক্রিয়ভাবে তৈরি হয়?',
        questionEn: 'Are marksheets and tabulation sheets generated automatically?',
        answerBn:
          'হ্যাঁ, শিক্ষকরা শুধু নম্বর ইনপুট দিলেই GPA, গ্রেড, মোট নম্বর, শতকরা ও মেধাক্রম স্বয়ংক্রিয়ভাবে হিসাব হয়ে প্রিন্ট-রেডি PDF মার্কশিট ও ট্যাবুলেশন শিট তৈরি হয়ে যায়।',
        answerEn:
          'Yes, enter subject marks once and Deenora automatically calculates GPA, grades, percentage, merit rank, and print-ready PDF marksheets & tabulation sheets.',
      },
      {
        id: 'school-faq-3',
        questionBn: 'শিক্ষার্থী ও শিক্ষকদের আইডি কার্ড এবং প্রশংসাপত্র কি সফটওয়্যার থেকেই বানানো যাবে?',
        questionEn: 'Can we generate student ID cards and testimonials inside Deenora?',
        answerBn:
          'হ্যাঁ, এক ক্লিকেই পুরো শ্রেণির স্টুডেন্ট আইডি কার্ড ব্যাচ PDF, ভর্তি ফর্ম, সিট প্ল্যান এবং প্রশংসাপত্র (Testimonial) প্রিন্ট করা যায়।',
        answerEn:
          'Yes, generate batch student ID card PDFs, admission forms, exam seat plans, and official testimonials in one click.',
      },
      {
        id: 'school-faq-4',
        questionBn: 'কেনার আগে কি আমরা ফ্রি লাইভ ডেমো দেখে নিতে পারব?',
        questionEn: 'Can we try a free live demo before subscribing?',
        answerBn:
          'অবশ্যই। এই পেজের নিচে থাকা লাইভ ডেমো কার্ডের ইমেইল ও পাসওয়ার্ড দিয়ে এখনই ওয়েব বা অ্যান্ড্রয়েড অ্যাপে লগইন করে সম্পূর্ণ সিস্টেম নিজে চালিয়ে দেখতে পারবেন।',
        answerEn:
          'Absolutely—use the demo credentials in the Live Demo card below to log in on web or Android right now and explore every module yourself.',
      },
    ],
    relatedRoutes: [
      '/question-bank-maker',
      '/voice-call-sms-whatsapp',
      '/madrasa-management-software',
    ],
  },
};

export function isSeoLandingRoute(path: string): path is SeoLandingRoute {
  return (SEO_LANDING_ROUTES as string[]).includes(path);
}
