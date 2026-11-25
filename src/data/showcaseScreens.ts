export type ShowcaseTabId =
  | 'dashboard'
  | 'students'
  | 'communication'
  | 'attendance'
  | 'accounting'
  | 'results'
  | 'hifz'
  | 'hostel'
  | 'live-chat'
  | 'question-bank'
  | 'parent-portal'
  | 'account'
  | 'public-website';

export interface ShowcaseSubScreen {
  id: string;
  labelBn: string;
  labelEn: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  urlPath: string;
  desktopImage: string;
  mobileImage: string;
}

export interface ShowcaseScreenItem {
  id: ShowcaseTabId;
  labelBn: string;
  labelEn: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  urlPath: string;
  desktopImage: string;
  mobileImage: string;
  surfaceTheme: 'dark' | 'light';
  subScreens?: ShowcaseSubScreen[];
}

export const SHOWCASE_SCREENS: ShowcaseScreenItem[] = [
  {
    id: 'dashboard',
    labelBn: 'ড্যাশবোর্ড',
    labelEn: 'Dashboard',
    titleBn: 'এক নজরে সম্পূর্ণ অ্যাডমিন ড্যাশবোর্ড',
    titleEn: 'Complete Admin Dashboard at a Glance',
    descriptionBn:
      'ইংরেজি, বাংলা ও হিজরি তারিখসহ মোট শিক্ষার্থী, শিক্ষক, SMS/ভয়েস ব্যালেন্স, দৈনিক হাজিরা ও চলতি মাসের আয়-ব্যয় এক স্ক্রিনে।',
    descriptionEn:
      'View Gregorian, Bangla & Hijri dates alongside total students, teachers, SMS/voice credits, attendance, and monthly income-expense in one view.',
    urlPath: 'deenora.app/dashboard',
    desktopImage: '/assets/aistudio/dashboard-desktop_2c5df3e5.png',
    mobileImage: '/assets/aistudio/dashboard-mobile_7b1faa53.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'students',
    labelBn: 'শিক্ষার্থী ও ভর্তি',
    labelEn: 'Students & Admission',
    titleBn: 'শ্রেণিভিত্তিক শিক্ষার্থী তালিকা ও ১-ক্লিক যোগাযোগ',
    titleEn: 'Class-Wise Student Directory & One-Click Calling',
    descriptionBn:
      'রোল ও রেজিস্ট্রেশন নম্বরসহ শিক্ষার্থী সার্চ, বর্তমান/অগ্রিম সেশন ফিল্টার এবং প্রতিটি শিক্ষার্থীর পাশে সরাসরি কল, WhatsApp ও ভয়েস মেসেজ বাটন।',
    descriptionEn:
      'Search students by name or roll, switch sessions, and contact parents directly with one-tap Phone, WhatsApp, and Voice Call buttons.',
    urlPath: 'deenora.app/students',
    desktopImage: '/assets/aistudio/students-desktop_34d58eda.png',
    mobileImage: '/assets/aistudio/students-mobile_db59797d.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'communication',
    labelBn: 'যোগাযোগ',
    labelEn: 'Communication & SMS',
    titleBn: 'বাল্ক বাংলা SMS, মেসেজ টেমপ্লেট ও রিচার্জ সেন্টার',
    titleEn: 'Bulk Bangla SMS, Saved Templates & Recharge Center',
    descriptionBn:
      'উপস্থিতি, অনুপস্থিতি, বেতন ও পরীক্ষার রেজাল্টের রেডিমেড টেমপ্লেট, শ্রেণিভিত্তিক শিক্ষার্থী/শিক্ষককে বাল্ক SMS, পাঠানোর ইতিহাস ও অনলাইন রিচার্জ।',
    descriptionEn:
      'Ready-to-use SMS templates for attendance, fees & results, class-wise bulk SMS for students/teachers, delivery history, and instant balance recharge.',
    urlPath: 'deenora.app/communication',
    desktopImage: '/assets/aistudio/image_b1942ec8.png',
    mobileImage: '/assets/aistudio/image_b73c36ab.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'attendance',
    labelBn: 'ডিজিটাল হাজিরা',
    labelEn: 'Digital Attendance',
    titleBn: 'সকাল-বিকাল ডিজিটাল ও বায়োমেট্রিক হাজিরা',
    titleEn: 'Shift-Wise Digital & Biometric Attendance',
    descriptionBn:
      'শ্রেণি, তারিখ ও সকাল-বিকাল সেশন বেছে এক ট্যাপে উপস্থিতি, অনুপস্থিতি ও ছুটি এন্ট্রি—সাথে বায়োমেট্রিক ডিভাইস সিঙ্ক ও অটো হাজিরা রিপোর্ট।',
    descriptionEn:
      'Mark morning and afternoon attendance with one tap, sync directly with biometric devices, and generate instant daily attendance reports.',
    urlPath: 'deenora.app/attendance',
    desktopImage: '/assets/aistudio/attendance-desktop_a7b72da3.png',
    mobileImage: '/assets/aistudio/attendance-mobile_acdf5a78.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'accounting',
    labelBn: 'ফি ও হিসাব',
    labelEn: 'Fees & Accounting',
    titleBn: 'মাসিক বেতন, বকেয়া ও হোস্টেল ফি ম্যানেজমেন্ট',
    titleEn: 'Tuition Collection, Dues & Hostel Fee Ledger',
    descriptionBn:
      'আবাসিক-অনাবাসিক স্ট্যাটাস, বকেয়ার পরিমাণ, ১-ক্লিক ফি জমা, রশিদ ডাউনলোড, লেনদেন ইতিহাস এবং শ্রেণিভিত্তিক হিসাব রিপোর্ট।',
    descriptionEn:
      'Track residential/non-residential fees, unpaid dues, instant fee collection, downloadable receipts, and full transaction ledgers.',
    urlPath: 'deenora.app/accounting',
    desktopImage: '/assets/aistudio/accounting-desktop_a26c1d98.png',
    mobileImage: '/assets/aistudio/accounting-mobile_1b5fa843.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'results',
    labelBn: 'পরীক্ষা ও রেজাল্ট',
    labelEn: 'Exams & Results',
    titleBn: 'স্বয়ংক্রিয় মেধাক্রম, গ্রেড ও মার্কশিট প্রিন্ট',
    titleEn: 'Automated Merit Lists, GPA & Marksheet Print',
    descriptionBn:
      'আসন বিন্যাস, পরীক্ষার রুটিন, সেরা ফলাফল ব্যানার, স্বয়ংক্রিয় মেধাস্থান-জিপিএ হিসাব এবং এক ক্লিকে ফলাফল ও মার্কশিট প্রিন্ট।',
    descriptionEn:
      'Manage seat plans, exam routines, top performer highlights, automated merit positions & GPA calculation, and instant printable marksheets.',
    urlPath: 'deenora.app/exams',
    desktopImage: '/assets/aistudio/results-desktop_658fcba5.png',
    mobileImage: '/assets/aistudio/results-mobile_6ff21ed5.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'hifz',
    labelBn: '৩০ পারা হিফজ ট্র্যাকার',
    labelEn: '30-Para Hifz Tracker',
    titleBn: 'হিফজ, নাজেরা ও কায়দা দৈনিক সবক ট্র্যাকার',
    titleEn: 'Daily Hifz, Nazera & Qaida Sabak Tracker',
    descriptionBn:
      'জামাত ও তারিখ অনুযায়ী হিফজ, নাজেরা ও কায়দা শিক্ষার্থীদের দৈনিক সবক এন্ট্রি, সবিনা সম্পন্ন স্ট্যাটাস এবং পূর্ণাঙ্গ হিফজ রিপোর্ট।',
    descriptionEn:
      'Record daily sabak entries across Hifz, Nazera, and Qaida classes with live completion counters and guardian-ready progress reports.',
    urlPath: 'deenora.app/hifz',
    desktopImage: '/assets/aistudio/hifz-desktop_828a94a3.png',
    mobileImage: '/assets/aistudio/hifz-mobile_5a56fa30.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'hostel',
    labelBn: 'হোস্টেল ও বাবুর্চি',
    labelEn: 'Hostel & Mess',
    titleBn: 'হোস্টেল রুম-সিট, লিল্লাহ বোর্ডিং ও মিল-বাবুর্চি হিসাব',
    titleEn: 'Hostel Rooms, Lillah Boarding & Kitchen Mess',
    descriptionBn:
      'মোট রুম, খালি সিট, ছাত্র-ছাত্রী বরাদ্দ, লিল্লাহ/ফ্রি বোর্ডিং তালিকা, দৈনিক মিল ও বাবুর্চি হিসাব এবং গেট পাস ব্যবস্থাপনা।',
    descriptionEn:
      'Track rooms, available beds, resident rosters, Lillah/free boarding students, daily kitchen meals, and gate pass logs.',
    urlPath: 'deenora.app/hostel',
    desktopImage: '/assets/aistudio/hostel-desktop_fb1358ea.png',
    mobileImage: '/assets/aistudio/hostel-mobile_b5793230.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'live-chat',
    labelBn: 'লাইভ চ্যাট',
    labelEn: 'Live Chat',
    titleBn: 'অভিভাবক ও শিক্ষক গ্রুপ লাইভ চ্যাট ও ক্লাস স্টোরি',
    titleEn: 'Guardian & Teacher Group Live Chat & Class Story',
    descriptionBn:
      'শ্রেণিভিত্তিক অভিভাবক-শিক্ষক চ্যাট রুম, পিন করা নোটিশ, ক্লাস স্টোরি, সরাসরি PDF ফি রশিদ শেয়ারিং ও দ্রুত রিপ্লাই সুবিধা।',
    descriptionEn:
      'Class-wise guardian and teacher chat rooms, pinned notices, class stories, direct PDF fee receipt sharing, and quick replies.',
    urlPath: 'deenora.app/live-chat',
    desktopImage: '/assets/aistudio/image_c65755ec.png',
    mobileImage: '/assets/aistudio/image_14b7ba34.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'question-bank',
    labelBn: 'প্রশ্ন ব্যাংক',
    labelEn: 'Question Bank',
    titleBn: '৩৮৫+ বইয়ের প্রশ্ন ভাণ্ডার ও ওয়ার্ড-স্টাইল প্রশ্নপত্র মেকার',
    titleEn: '385+ Book Question Bank & Paper Maker',
    descriptionBn:
      'বোর্ড, শ্রেণি ও অধ্যায় অনুযায়ী রেডিমেড প্রশ্ন বাছাই, বাংলা সোলায়মান লিপি ও আরবি আমিরি ফন্টে ২-কলাম প্রশ্নপত্র তৈরি এবং Word (.doc) ও প্রিন্ট।',
    descriptionEn:
      'Pick questions by board, class, and chapter; format 2-column papers in SolaimanLipi Bangla & Amiri Arabic; export to Word (.doc) or print.',
    urlPath: 'deenora.app/question-maker',
    desktopImage: '/assets/aistudio/question-bank-desktop_cbdbecfb.png',
    mobileImage: '/assets/aistudio/question-bank-mobile_1dac9b65.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'parent-portal',
    labelBn: 'অভিভাবক পোর্টাল',
    labelEn: 'Parent Portal',
    titleBn: 'অভিভাবকদের জন্য ডেডিকেটেড লাইভ পোর্টাল ও অ্যাপ',
    titleEn: 'Dedicated Live Portal & App for Guardians',
    descriptionBn:
      'অভিভাবকেরা ঘরে বসেই সন্তানের দৈনিক উপস্থিতি, বকেয়া ফি, পরীক্ষার ফলাফল, হিফজ ও সবক ডায়েরি এবং হোস্টেলের তথ্য লাইভ দেখতে পারেন।',
    descriptionEn:
      'Guardians can track live daily attendance, fee status, exam results, Hifz & sabak diary, hostel details, and instant notices from their phone.',
    urlPath: 'deenora.app/parent-portal',
    desktopImage: '/assets/aistudio/parent-dashboard-desktop_b6ccf8b6.png',
    mobileImage: '/assets/aistudio/parent-dashboard-mobile_89c5eee1.png',
    surfaceTheme: 'light',
    subScreens: [
      {
        id: 'parent-dashboard',
        labelBn: 'ড্যাশবোর্ড',
        labelEn: 'Dashboard',
        titleBn: 'অভিভাবক ড্যাশবোর্ড — এক নজরে সন্তানের সব আপডেট',
        titleEn: 'Guardian Dashboard — Student Updates at a Glance',
        descriptionBn:
          'হিজরি, বাংলা ও ইংরেজি তারিখসহ সন্তানের মাসিক উপস্থিতি, ফলাফল, বকেয়া ফি, হিফজ ডায়েরি ও হোস্টেল তথ্য এক স্ক্রিনে।',
        descriptionEn:
          'View Hijri, Bangla & Gregorian dates along with monthly attendance, results, fee dues, Hifz diary, and hostel details in one view.',
        urlPath: 'deenora.app/parent-portal',
        desktopImage: '/assets/aistudio/parent-dashboard-desktop_b6ccf8b6.png',
        mobileImage: '/assets/aistudio/parent-dashboard-mobile_89c5eee1.png',
      },
      {
        id: 'parent-attendance',
        labelBn: 'উপস্থিতি',
        labelEn: 'Attendance',
        titleBn: 'অভিভাবক পোর্টাল — দৈনিক উপস্থিতি ও মাসিক ক্যালেন্ডার',
        titleEn: 'Parent Portal — Daily Attendance & Monthly Calendar',
        descriptionBn:
          'উপস্থিত, অনুপস্থিত ও দেরির সংখ্যা, শতকরা উপস্থিতির হার এবং পুরো মাসের তারিখভিত্তিক হাজিরা ক্যালেন্ডার লাইভ দেখুন।',
        descriptionEn:
          'Check present, absent, and late days, overall attendance percentage bar, and the interactive monthly attendance calendar.',
        urlPath: 'deenora.app/parent-portal/attendance',
        desktopImage: '/assets/aistudio/parent-attendance-desktop_0ffd3dcf.png',
        mobileImage: '/assets/aistudio/parent-attendance-mobile_3c607f5d.png',
      },
      {
        id: 'parent-exams',
        labelBn: 'ফলাফল',
        labelEn: 'Exam Results',
        titleBn: 'অভিভাবক পোর্টাল — প্রকাশিত পরীক্ষার ফলাফল ও মার্কশিট',
        titleEn: 'Parent Portal — Published Exam Results & Marksheets',
        descriptionBn:
          'প্রতিষ্ঠান থেকে ফলাফল প্রকাশিত হওয়া মাত্র অভিভাবকেরা সর্বমোট গ্রেড, জিপিএ, মেধাক্রম, বিষয়ভিত্তিক নম্বর ও রিপোর্ট কার্ড ডাউনলোড করতে পারেন।',
        descriptionEn:
          'As soon as results are published, guardians can view total grade, GPA, class merit rank, subject-wise marks, teacher remarks, and download marksheets.',
        urlPath: 'deenora.app/parent-portal/results',
        desktopImage: '/assets/aistudio/parent-exams-desktop_1ab9ad7b.png',
        mobileImage: '/assets/aistudio/parent-exams-mobile_4905d3b3.png',
      },
      {
        id: 'parent-notices',
        labelBn: 'নোটিশ ও তথ্য',
        labelEn: 'Notices & Info',
        titleBn: 'অভিভাবক পোর্টাল — নোটিশ, ডায়েরি, সিলেবাস ও রুটিন',
        titleEn: 'Parent Portal — Notices, Diary, Syllabus & Routine',
        descriptionBn:
          'প্রতিষ্ঠানের সব নোটিশ, ফি রশিদ বার্তা, দৈনিক ডায়েরি, সিলেবাস, সাজেশন ও ক্লাস রুটিন এক জায়গায় পান।',
        descriptionEn:
          'Access institution notices, fee receipt alerts, daily diary, syllabus, suggestions, and class routines from one organized feed.',
        urlPath: 'deenora.app/parent-portal/notices',
        desktopImage: '/assets/aistudio/parent-notices-desktop_d70b9a5d.png',
        mobileImage: '/assets/aistudio/parent-notices-mobile_6d6d3ccb.png',
      },
      {
        id: 'parent-hifz',
        labelBn: 'হিফজ ও সবক',
        labelEn: 'Hifz & Sabak',
        titleBn: 'অভিভাবক পোর্টাল — সন্তানের দৈনিক হিফজ ও সবক ডায়েরি',
        titleEn: 'Parent Portal — Live Hifz & Sabak Progress Log',
        descriptionBn:
          'উস্তাদ দৈনিক সবক এন্ট্রি করলে অভিভাবকেরা চলমান পারা, ৩০ পারা লক্ষ্য ও সম্পন্ন সবকের হিসাব সাথে সাথে দেখতে পারেন।',
        descriptionEn:
          'Track current Para, 30-Para completion goal, and daily sabak logs live as soon as the teacher records them.',
        urlPath: 'deenora.app/parent-portal/hifz',
        desktopImage: '/assets/aistudio/parent-portal-hifz-desktop_7023fcc6.png',
        mobileImage: '/assets/aistudio/parent-portal-mobile_2892a3da.png',
      },
    ],
  },
  {
    id: 'account',
    labelBn: 'অ্যাকাউন্ট ও সেটিংস',
    labelEn: 'Account & Settings',
    titleBn: 'প্রতিষ্ঠান প্রোফাইল, ইনস্টিটিউট কোড ও একাডেমিক ডকুমেন্টস',
    titleEn: 'Institution Profile, Code & Academic Documents',
    descriptionBn:
      'প্রতিষ্ঠানের ইউনিক ইনস্টিটিউট কোড, মাল্টি-ব্রাঞ্চ সুইচার, একাডেমিক ক্যালেন্ডার এবং ভর্তি ফরম, সনদ, রুটিন ও স্মার্ট আইডি কার্ড সেন্টার।',
    descriptionEn:
      'Manage institution branding, unique institute code, multi-branch switching, academic calendar, certificates, routines, and smart ID cards.',
    urlPath: 'deenora.app/account',
    desktopImage: '/assets/aistudio/account-desktop_0177b3f9.png',
    mobileImage: '/assets/aistudio/account-mobile_b29ecf7b.png',
    surfaceTheme: 'dark',
  },
  {
    id: 'public-website',
    labelBn: 'নিজস্ব ওয়েবসাইট',
    labelEn: 'Own Website',
    titleBn: 'প্রতিষ্ঠানের নিজস্ব ডায়নামিক ওয়েবসাইট ও অনলাইন রেজাল্ট',
    titleEn: 'Institution’s Dynamic Public Website & Result Checker',
    descriptionBn:
      'অনলাইন ভর্তি আবেদন, নোটিশ বোর্ড, ফটো গ্যালারি, শিক্ষকমণ্ডলী এবং রোল নম্বর দিয়ে অভিভাবকদের সরাসরি অনলাইন রেজাল্ট চেক করার সুবিধা।',
    descriptionEn:
      'Public campus website featuring online admission applications, live notice ticker, gallery, faculty list, and instant roll-based result lookup.',
    urlPath: 'deenora.app/site/your-institution',
    desktopImage: '/assets/aistudio/public-website-desktop_f2e50449.png',
    mobileImage: '/assets/aistudio/public-website-mobile_9190d524.png',
    surfaceTheme: 'light',
  },
];
