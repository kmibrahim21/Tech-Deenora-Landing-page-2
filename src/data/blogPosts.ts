import type { SeoLandingRoute } from './seoPages';

export type BlogRoute =
  | '/blog/qawmi-hifz-madrasa-hisab-o-sabak-digital-korar-niyom'
  | '/blog/madrasa-hostel-o-baburchi-bazar-hisab-software'
  | '/blog/auto-voice-call-sms-whatsapp-ovibabok-jogajog'
  | '/blog/noorani-befaq-alia-nctb-proshno-toiri-korar-niyom'
  | '/blog/matro-50-takay-school-madrasa-software-o-website';

export const BLOG_INDEX_ROUTE = '/blog' as const;

export const BLOG_INDEX_META = {
  title: 'ব্লগ ও গাইড — মাদরাসা ও স্কুল ম্যানেজমেন্ট টিপস | Deenora (দিনোরা)',
  description:
    'বাংলাদেশের কওমি, হিফজ, আলিয়া মাদরাসা, স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার ডিজিটাল করার বাস্তবভিত্তিক বাংলা গাইড। হিসাব, ৩০ পারা হিফজ ট্র্যাকার, বাবুর্চি বাজার হিসাব, অটো ভয়েস কল ও সমৃদ্ধ প্রশ্ন ব্যাংক ব্যবহারের নিয়ম।',
  keywords:
    'Deenora blog, দিনোরা ব্লগ, মাদরাসা ম্যানেজমেন্ট গাইড, হিফজ সবক ট্র্যাকার নিয়ম, বাবুর্চি বাজার হিসাব, অটো ভয়েস কল সফটওয়্যার, প্রশ্নপত্র তৈরির নিয়ম',
  canonical: 'https://tech.deenora.app/blog',
};

export interface BlogSubheading {
  titleBn: string;
  titleEn: string;
  textBn: string;
  textEn: string;
}

export interface BlogSection {
  id: string;
  headingBn: string;
  headingEn: string;
  paragraphsBn: string[];
  paragraphsEn: string[];
  subheadings?: BlogSubheading[];
  bulletsBn?: string[];
  bulletsEn?: string[];
  tipBn?: string;
  tipEn?: string;
}

export interface BlogInternalLink {
  route: SeoLandingRoute;
  labelBn: string;
  labelEn: string;
  descBn: string;
  descEn: string;
}

export interface BlogPostData {
  route: BlogRoute;
  slug: string;
  canonical: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  categoryBn: string;
  categoryEn: string;
  publishedDate: string;
  publishedLabelBn: string;
  publishedLabelEn: string;
  readingTimeBn: string;
  readingTimeEn: string;
  authorBn: string;
  authorEn: string;
  coverImage: string;
  coverAltBn: string;
  coverAltEn: string;
  h1Bn: string;
  h1En: string;
  excerptBn: string;
  excerptEn: string;
  introBn: string;
  introEn: string;
  sections: BlogSection[];
  internalLinks: BlogInternalLink[];
}

export const BLOG_POST_ROUTES: BlogRoute[] = [
  '/blog/qawmi-hifz-madrasa-hisab-o-sabak-digital-korar-niyom',
  '/blog/madrasa-hostel-o-baburchi-bazar-hisab-software',
  '/blog/auto-voice-call-sms-whatsapp-ovibabok-jogajog',
  '/blog/noorani-befaq-alia-nctb-proshno-toiri-korar-niyom',
  '/blog/matro-50-takay-school-madrasa-software-o-website',
];

export const BLOG_POSTS: Record<BlogRoute, BlogPostData> = {
  '/blog/qawmi-hifz-madrasa-hisab-o-sabak-digital-korar-niyom': {
    route: '/blog/qawmi-hifz-madrasa-hisab-o-sabak-digital-korar-niyom',
    slug: 'qawmi-hifz-madrasa-hisab-o-sabak-digital-korar-niyom',
    canonical:
      'https://tech.deenora.app/blog/qawmi-hifz-madrasa-hisab-o-sabak-digital-korar-niyom',
    metaTitle:
      'কওমি ও হিফজ মাদরাসার হিসাব ও ৩০ পারা সবক ডিজিটাল করার সহজ উপায় | Deenora (দিনোরা)',
    metaDescription:
      'কওমি ও হিফজ মাদরাসার মাসিক বেতন, খোরাকি, বোর্ডিং ফান্ড, যাকাত-দান হিসাব এবং ৩০ পারা সবক, সাতসবক ও আমুখতা ডিজিটাল করার বাস্তবসম্মত বাংলা গাইড।',
    keywords:
      'কওমি মাদরাসা হিসাব সফটওয়্যার, হিফজ সবক ডিজিটাল, ৩০ পারা হিফজ ট্র্যাকার, মাদরাসা ম্যানেজমেন্ট গাইড, Deenora, দিনোরা',
    categoryBn: 'মাদরাসা ও হিফজ গাইড',
    categoryEn: 'Madrasa & Hifz Guide',
    publishedDate: '2026-03-10',
    publishedLabelBn: '১০ মার্চ ২০২৬',
    publishedLabelEn: 'March 10, 2026',
    readingTimeBn: '৬ মিনিট পড়া',
    readingTimeEn: '6 min read',
    authorBn: 'দ্বীনোরা এডিটোরিয়াল টিম',
    authorEn: 'Deenora Editorial Team',
    coverImage: '/assets/aistudio/hifz-desktop_828a94a3.png',
    coverAltBn: 'দ্বীনোরা ৩০ পারা হিফজ ও সবক ট্র্যাকার এবং মাদরাসা হিসাব ড্যাশবোর্ড',
    coverAltEn: 'Deenora 30-Para Hifz Sabak Tracker and Madrasa Accounting Dashboard',
    h1Bn: 'কওমি ও হিফজ মাদরাসার হিসাব ও ৩০ পারা সবক ডিজিটাল করার সহজ উপায়',
    h1En: 'How to Digitize Qawmi & Hifz Madrasa Accounting and 30-Para Sabak Records',
    excerptBn:
      'কাগজের রেজিস্টার খাতার ঝামেলা ছেড়ে কীভাবে কওমি ও হিফজ মাদরাসার বেতন, খোরাকি, দান-সদকা হিসাব এবং ৩০ পারা সবক-সাতসবক-আমুখতা সহজেই ডিজিটাল করবেন—জানুন ধাপে ধাপে।',
    excerptEn:
      'A step-by-step practical guide to moving your Qawmi and Hifz madrasa tuition, boarding fees, donations, and 30-Para Sabak tracking from paper registers to a clean digital system.',
    introBn:
      'বাংলাদেশের অধিকাংশ কওমি, নূরানী ও হিফজ মাদরাসায় এখনো আলাদা আলাদা বড় রেজিস্টার খাতায় ভর্তি, মাসিক বেতন, খোরাকি ফি, লিল্লাহ ফান্ড এবং হিফজ বিভাগের দৈনিক সবক লেখা হয়। বছর শেষে খাতা হারিয়ে যাওয়া, অঙ্কের গরমিল কিংবা অভিভাবকের প্রশ্নের তাৎক্ষণিক উত্তর দিতে না পারা—এসব সমস্যার সহজ ও স্থায়ী সমাধান হলো একটি বাংলা-বান্ধব ডিজিটাল মাদরাসা ম্যানেজমেন্ট সফটওয়্যার।',
    introEn:
      'Most Qawmi, Noorani, and Hifz madrasahs in Bangladesh still manage admissions, monthly fees, boarding funds, donations, and daily Hifz Sabak in separate paper registers. Here is a practical roadmap to digitizing both accounts and 30-Para progress without disrupting daily madrasa routines.',
    sections: [
      {
        id: 'paper-challenges',
        headingBn: '১. কাগজের খাতায় মাদরাসা পরিচালনায় যেসব বাস্তব সমস্যা হয়',
        headingEn: '1. Real Challenges of Managing a Madrasa on Paper Registers',
        paragraphsBn: [
          'একটি মাদরাসায় সাধারণত একাধিক বিভাগ একসাথে চলে—যেমন নূরানী, নাযেরা, হিফজ ও কিতাবখানা। প্রতিটি বিভাগে আলাদা ফি কাঠামো, আবার অনেক ছাত্র ফ্রি বা আংশিক লিল্লাহ বৃত্তিতে পড়ে। কাগজের খাতায় এই জটিল হিসাব মেলাতে গিয়ে মুহতামিম ও হিসাবরক্ষকের প্রচুর সময় নষ্ট হয়।',
          'অন্যদিকে হিফজ বিভাগে প্রতিদিনের সবক, সাতসবক ও আমুখতার খাতা ছিঁড়ে গেলে বা উস্তাদ বদলি হলে শিক্ষার্থীর গত ৬ মাসের অগ্রগতি আর খুঁজে পাওয়া যায় না।',
        ],
        paragraphsEn: [
          'A typical madrasa runs Noorani, Nazera, Hifz, and Kitab departments simultaneously with varying fee tiers and full or partial Lillah scholarships. Reconciling these manually costs administrators hours every month.',
          'In the Hifz department, if a register gets damaged or a teacher changes, months of daily Sabak, Satsabak, and Amukhta history can be lost.',
        ],
        bulletsBn: [
          'মাস শেষে কোন ছাত্রের কত টাকা বকেয়া আছে তা খুঁজতে ২–৩ দিন সময় লেগে যাওয়া',
          'ভর্তি ফি, বেতন, খোরাকি ও পরীক্ষার ফি আলাদা খাতায় লেখার ফলে ক্যাশবুক না মেলা',
          'যাকাত, সদকা, ফিতরা ও সাধারণ ফান্ডের আয়-ব্যয়ের স্বচ্ছ অডিট রিপোর্ট তৈরিতে ভোগান্তি',
          'প্রবাসী বা দূরের অভিভাবকদের ছেলের হিফজের নিয়মিত আপডেট জানাতে না পারা',
        ],
        bulletsEn: [
          'Spending days at month-end finding exact student fee dues',
          'Cashbook mismatches across separate tuition, boarding, and exam fee books',
          'Difficulty preparing transparent fund-wise audit reports for Zakat and general funds',
          'No easy way to share weekly Hifz progress with parents living far away or abroad',
        ],
      },
      {
        id: 'step-by-step-accounting',
        headingBn: '২. মাদরাসার হিসাব ডিজিটাল করার ৪টি সহজ ধাপ',
        headingEn: '2. 4 Practical Steps to Digitize Madrasa Accounts',
        paragraphsBn: [
          'একদিনেই সব পুরনো খাতা কম্পিউটারে তুলতে হবে না। সঠিক নিয়ম অনুসরণ করলে মাত্র ৩ থেকে ৫ দিনের মধ্যেই যেকোনো কওমি বা হিফজ মাদরাসা পুরোপুরি ডিজিটাল হয়ে যেতে পারে।',
        ],
        paragraphsEn: [
          'You do not need to transcribe years of old registers on day one. Following a clean 4-step sequence lets any madrasa go digital smoothly within a few days.',
        ],
        subheadings: [
          {
            titleBn: 'ধাপ ১: বিভাগ ও ফান্ড আলাদা করুন',
            titleEn: 'Step 1: Separate Departments and Funds',
            textBn:
              'প্রথমেই নূরানী, হিফজ, কিতাবখানা বিভাগ এবং সাধারণ ফান্ড, লিল্লাহ ফান্ড, বোর্ডিং ফান্ড ও নির্মাণ ফান্ডের খাতগুলো সফটওয়্যারে সেট করে নিন। এতে এক ফান্ডের টাকা আরেক ফান্ডের সাথে মিশে যাবে না।',
            textEn:
              'Set up Noorani, Hifz, and Kitab departments alongside separate General, Lillah, Boarding, and Development funds so balances never mix.',
          },
          {
            titleBn: 'ধাপ ২: শিক্ষার্থীর প্রোফাইল ও ছাড় (লিল্লাহ/এতিম) যুক্ত করুন',
            titleEn: 'Step 2: Add Student Profiles & Fee Concessions',
            textBn:
              'একবার শিক্ষার্থীর নাম, অভিভাবকের মোবাইল নম্বর এবং মাসিক বেতন-খোরাকির হার (কিংবা ফ্রি/আংশিক ছাড়) সেট করে দিলে প্রতি মাসে সফটওয়্যার নিজেই সবার বিল তৈরি করে দেবে।',
            textEn:
              'Enter student profiles, parent numbers, and monthly tuition/boarding rates or Lillah concessions once—monthly bills are generated automatically afterward.',
          },
          {
            titleBn: 'ধাপ ৩: প্রিন্টেড রশিদ ও অটো SMS চালু করুন',
            titleEn: 'Step 3: Enable Printed Receipts & Instant SMS',
            textBn:
              'টাকা জমা নিলেই থার্মাল বা A4 রশিদ প্রিন্ট হয়ে বের হবে এবং অভিভাবকের মোবাইলে তাৎক্ষণিক SMS চলে যাবে। এতে হিসাবের স্বচ্ছতা ও অভিভাবকের আস্থা দ্বিগুণ বাড়ে।',
            textEn:
              'Every fee collection prints a receipt and sends an instant confirmation SMS to parents, dramatically boosting trust and transparency.',
          },
          {
            titleBn: 'ধাপ ৪: প্রতিদিন শেষে ১ ক্লিকে ডেইলি ক্যাশবুক মিলিয়ে নিন',
            titleEn: 'Step 4: Reconcile the Daily Cashbook in One Click',
            textBn:
              'সন্ধ্যায় মুহতামিম নিজের মোবাইল থেকেই দেখতে পারবেন আজ মোট কত টাকা আয় হলো, কোন খাতে কত খরচ হলো এবং হাতে নগদ কত টাকা রয়েছে।',
            textEn:
              'Every evening, the Principal can view total daily collections, expenses by head, and closing cash balance directly from their phone.',
          },
        ],
      },
      {
        id: 'digital-hifz-tracker',
        headingBn: '৩. ৩০ পারা হিফজ ও সবক ট্র্যাকার কীভাবে ব্যবহার করবেন?',
        headingEn: '3. How to Run a Digital 30-Para Hifz & Sabak Tracker',
        paragraphsBn: [
          'হিফজ বিভাগের উস্তাদদের সুবিধার কথা ভেবেই দ্বীনোরার ৩০ পারা হিফজ ট্র্যাকার তৈরি করা হয়েছে। কোনো জটিল টাইপিং ছাড়াই মোবাইল অ্যাপ থেকে মাত্র ৩০ সেকেন্ডে একজন ছাত্রের দৈনিক পড়া রেকর্ড করা যায়।',
        ],
        paragraphsEn: [
          'Deenora’s 30-Para Hifz tracker is built specifically for Hifz teachers. Recording a student’s daily lesson takes less than 30 seconds on a smartphone with zero complex typing.',
        ],
        bulletsBn: [
          'সবক (নতুন পড়া): পারা নম্বর, সূরা ও পৃষ্ঠা/লাইন সংখ্যা নির্বাচন করুন',
          'সাতসবক (গত ৭ দিনের পড়া): নির্ভুলতার মান (উত্তম / ভালো / দুর্বল) টিক দিন',
          'আমুখতা (পুরনো পারা দোহরানো): কোন পারা থেকে কত পৃষ্ঠা শোনানো হলো তা লিখে রাখুন',
          'সাপ্তাহিক ও মাসিক PDF রিপোর্ট: ৩০ পারার কালার-কোডেড অগ্রগতি চার্ট অভিভাবককে WhatsApp-এ পাঠান',
        ],
        bulletsEn: [
          'Sabak (New Lesson): Select Para, Surah, and page/line count in seconds',
          'Satsabak (7-Day Review): Mark fluency quality (Excellent / Good / Needs Revision)',
          'Amukhta (Revision): Record old Para revision pages and mistake counts',
          'Weekly & Monthly PDF Reports: Share color-coded 30-Para charts with parents via WhatsApp',
        ],
        tipBn:
          'বাস্তব টিপস: প্রতি বৃহস্পতিবার আসরের পর হিফজ বিভাগের সাপ্তাহিক PDF রিপোর্ট প্রিন্ট করে নোটিশ বোর্ডে দিন অথবা অভিভাবকদের WhatsApp-এ পাঠিয়ে দিন। এতে ছাত্রদের পড়াশোনার আগ্রহ চোখে পড়ার মতো বেড়ে যায়।',
        tipEn:
          'Practical Tip: Share weekly Hifz PDF summaries with parents every Thursday afternoon via WhatsApp to dramatically improve student consistency.',
      },
      {
        id: 'why-deenora-for-madrasa',
        headingBn: '৪. কেন বাংলাদেশের ৪৯২টি প্রতিষ্ঠান দ্বীনোরা (Deenora) বেছে নিয়েছে?',
        headingEn: '4. Why 492 Institutions in Bangladesh Choose Deenora',
        paragraphsBn: [
          'অন্যান্য সাধারণ স্কুল সফটওয়্যার মাদরাসার বোর্ডিং, লিল্লাহ ফান্ড কিংবা ৩০ পারা হিফজ ট্র্যাকিংয়ের চাহিদা বোঝে না। দ্বীনোরা সম্পূর্ণ বাংলাদেশের মাদরাসা ও স্কুলের বাস্তব কাঠামো অনুযায়ী তৈরি, সম্পূর্ণ বাংলা ভাষায় পরিচালিত এবং মাত্র ৫০৳/মাস থেকে শুরু। পাশাপাশি আমাদের রয়েছে সপ্তাহে ৭ দিন সরাসরি বাংলা সাপোর্ট।',
        ],
        paragraphsEn: [
          'Generic school software rarely supports Lillah funds, boarding meals, or 30-Para Hifz tracking. Deenora is purpose-built for Bangladesh in clean Bangla, starts at just ৳50/month, and includes 7-day Bangla support.',
        ],
      },
    ],
    internalLinks: [
      {
        route: '/madrasa-management-software',
        labelBn: 'কওমি, হিফজ ও আলিয়া মাদরাসা ম্যানেজমেন্ট সফটওয়্যার',
        labelEn: 'Qawmi, Hifz & Alia Madrasa Management Software',
        descBn: 'ভর্তি, হাজিরা, বেতন-বকেয়া, ফান্ড হিসাব ও নিজস্ব ওয়েবসাইটের বিস্তারিত দেখুন।',
        descEn: 'Explore admissions, attendance, fee accounting, fund reports, and institution websites.',
      },
      {
        route: '/hifz-sabak-tracker',
        labelBn: '৩০ পারা হিফজ ও সবক ট্র্যাকার সফটওয়্যার',
        labelEn: '30-Para Hifz & Sabak Progress Tracker',
        descBn: 'সবক, সাতসবক, আমুখতা এন্ট্রি এবং অভিভাবকের সাপ্তাহিক PDF রিপোর্ট দেখুন।',
        descEn: 'See daily Sabak, Satsabak, Amukhta tracking and automated parent PDF reports.',
      },
    ],
  },

  '/blog/madrasa-hostel-o-baburchi-bazar-hisab-software': {
    route: '/blog/madrasa-hostel-o-baburchi-bazar-hisab-software',
    slug: 'madrasa-hostel-o-baburchi-bazar-hisab-software',
    canonical:
      'https://tech.deenora.app/blog/madrasa-hostel-o-baburchi-bazar-hisab-software',
    metaTitle:
      'আবাসিক মাদরাসা ও হোস্টেলের বাবুর্চি ও বাজার হিসাব সহজে রাখার নিয়ম | Deenora (দিনোরা)',
    metaDescription:
      'আবাসিক মাদরাসা ও ছাত্রাবাসের দৈনিক বাজার খরচ, বাবুর্চি রান্নার মিল হিসাব, চাল-ডাল স্টক, রুম-সিট বরাদ্দ ও ছুটি/গেট পাস স্বচ্ছভাবে পরিচালনা করার পূর্ণাঙ্গ বাংলা গাইড।',
    keywords:
      'বাবুর্চি হিসাব সফটওয়্যার, মাদরাসা হোস্টেল ম্যানেজমেন্ট, মেস বাজার হিসাব, আবাসিক মাদরাসা সফটওয়্যার, Deenora, দিনোরা',
    categoryBn: 'হোস্টেল ও বাবুর্চি হিসাব',
    categoryEn: 'Hostel & Kitchen Accounts',
    publishedDate: '2026-03-13',
    publishedLabelBn: '১৩ মার্চ ২০২৬',
    publishedLabelEn: 'March 13, 2026',
    readingTimeBn: '৫ মিনিট পড়া',
    readingTimeEn: '5 min read',
    authorBn: 'দ্বীনোরা এডিটোরিয়াল টিম',
    authorEn: 'Deenora Editorial Team',
    coverImage: '/assets/aistudio/hostel-desktop_fb1358ea.png',
    coverAltBn: 'দ্বীনোরা হোস্টেল, রুম সিট বরাদ্দ এবং বাবুর্চি বাজার হিসাব ড্যাশবোর্ড',
    coverAltEn: 'Deenora Hostel Room Allocation and Kitchen Market Expense Dashboard',
    h1Bn: 'আবাসিক মাদরাসা ও হোস্টেলের বাবুর্চি ও বাজার হিসাব সহজে রাখার নিয়ম',
    h1En: 'How to Manage Residential Madrasa Hostel, Kitchen & Daily Market Accounts Easily',
    excerptBn:
      'প্রতিদিনের কাঁচাবাজার, চাল-ডালের মজুদ, উপস্থিত ছাত্র অনুযায়ী বাবুর্চির রান্নার পরিমাণ এবং রুম-সিট বরাদ্দের স্বচ্ছ হিসাব রাখার আধুনিক ও ঝামেলামুক্ত পদ্ধতি।',
    excerptEn:
      'Learn how residential madrasahs and hostels can track daily market purchases, rice/grocery stock, exact meal counts for cooks, and student gate passes with 100% transparency.',
    introBn:
      'একটি আবাসিক মাদরাসা বা ছাত্রাবাসের মোট বাজেটের বড় একটি অংশ খরচ হয় বোর্ডিং ও রান্নাঘর পরিচালনায়। অথচ প্রতিদিন কতজন ছাত্র উপস্থিত আছে, বাবুর্চি কত কেজি চাল রান্না করবেন, আজকের কাঁচাবাজারে কত টাকা গেল আর গোডাউনে কত বস্তা চাল-ডাল বাকি আছে—এই হিসাবগুলো সঠিকভাবে না রাখলে প্রতি মাসে বড় অঙ্কের অপচয় ও ভুল বোঝাবুঝি তৈরি হয়।',
    introEn:
      'A major share of any residential madrasa’s budget goes into boarding and kitchen operations. Without accurate daily meal counts, grocery stock tracking, and market ledgers, waste and accounting gaps quickly pile up.',
    sections: [
      {
        id: 'daily-meal-count',
        headingBn: '১. উপস্থিত ছাত্র অনুযায়ী বাবুর্চির রান্নার হিসাব নির্ধারণ',
        headingEn: '1. Matching Daily Kitchen Cooking Quantity to Present Students',
        paragraphsBn: [
          'অনেক আবাসিক মাদরাসায় ২০–৩০ জন ছাত্র বাড়িতে ছুটিতে থাকলেও বাবুর্চি আগের দিনের মতোই পুরো সংখ্যার রান্না করেন, ফলে প্রচুর খাবার নষ্ট হয়। আবার কখনো ছাত্র বেশি থাকলে খাবার কম পড়ে যায়।',
          'ডিজিটাল হোস্টেল ও বাবুর্চি মডিউল ব্যবহার করলে সকাল, দুপুর ও রাতের খাবারের আগে এক ক্লিকেই দেখা যায় আজ হোস্টেলে ঠিক কতজন শিক্ষার্থী ও শিক্ষক উপস্থিত আছেন এবং কতজন ছুটিতে আছেন।',
        ],
        paragraphsEn: [
          'When dozens of students go home on leave, cooking the same quantity wastes significant food; miscounting the other way causes shortages.',
          'With a digital hostel & cook dashboard, kitchen managers instantly see the exact headcount present for breakfast, lunch, and dinner after deducting students on leave.',
        ],
        bulletsBn: [
          'হাজিরা ও গেট পাস থেকে স্বয়ংক্রিয়ভাবে আজকের উপস্থিত বোর্ডার সংখ্যা নির্ণয়',
          'প্রতি বেলার মেনু (ভাত, ডাল, মাছ, মাংস, সবজি) ও নির্ধারিত জনপ্রতি পরিমাণ সংরক্ষণ',
          'সকাল, দুপুর ও রাতের আলাদা মিল চার্ট ও বাবুর্চির জন্য প্রিন্ট-রেডি রান্নার স্লিপ',
        ],
        bulletsEn: [
          'Automatic daily boarder count synced directly with hostel attendance and gate passes',
          'Preset breakfast, lunch, and dinner menus with per-head ingredient norms',
          'Printable daily kitchen slips for cooks to prevent overcooking or shortages',
        ],
      },
      {
        id: 'bazar-and-stock',
        headingBn: '২. দৈনিক কাঁচাবাজার ও স্টোর (চাল-ডাল-তেল) হিসাব রাখার সঠিক নিয়ম',
        headingEn: '2. Keeping Clean Daily Market Expense & Grocery Stock Records',
        paragraphsBn: [
          'বাজারকারীর হাতে অগ্রিম টাকা দেওয়া থেকে শুরু করে প্রতিটি পণ্যের কেজি, দর ও মোট দাম লিখে রাখা—পুরো প্রক্রিয়াটি মোবাইল অ্যাপে মাত্র ২ মিনিটেই সম্পন্ন করা সম্ভব।',
        ],
        paragraphsEn: [
          'From issuing daily market cash advances to logging item weights, unit prices, and totals, the entire market sheet takes under two minutes on a smartphone.',
        ],
        subheadings: [
          {
            titleBn: 'কাঁচাবাজারের দৈনিক ভাউচার',
            titleEn: 'Daily Fresh Market Vouchers',
            textBn:
              'মাছ, মাংস, সবজি, মশলার দৈনিক ক্রয়ের তালিকা তারিখ অনুযায়ী এন্ট্রি করুন। সফটওয়্যার নিজেই মাস শেষে জনপ্রতি গড় মিল রেট হিসাব করে দেখাবে।',
            textEn:
              'Record fresh market purchases by date and item—the software automatically calculates the exact per-student daily and monthly meal rate.',
          },
          {
            titleBn: 'গোডাউন ও শুকনো বাজারের স্টক',
            titleEn: 'Dry Grocery & Store Inventory',
            textBn:
              'চাল, ডাল, সয়াবিন তেল, আটা ও চিনির মজুদ ইন-আউট এন্ট্রি রাখুন। স্টক কমে গেলে আগেই সতর্কতা দেখে পাইকারি দরে কিনে রাখা যায়।',
            textEn:
              'Track incoming bulk rice, lentils, oil, and flour against daily kitchen issues so you can restock at wholesale rates before running out.',
          },
        ],
      },
      {
        id: 'room-seat-and-gatepass',
        headingBn: '৩. রুম-সিট বরাদ্দ ও ডিজিটাল ছুটি/গেট পাস নিরাপত্তা',
        headingEn: '3. Room/Bed Allocation & Secure Student Gate Passes',
        paragraphsBn: [
          'আবাসিক ছাত্রের নিরাপত্তা মাদরাসার সবচেয়ে বড় আমানত। কোনো শিক্ষার্থী বাড়িতে যাওয়ার সময় ডিজিটাল গেট পাস ইস্যু করলে অভিভাবকের মোবাইলে সাথে সাথে মেসেজ চলে যায় এবং গেট থেকে বের হওয়া ও ফিরে আসার সময় রেকর্ড থাকে।',
        ],
        paragraphsEn: [
          'Boarder safety is a top priority. Issuing a digital gate pass notifies parents immediately and records exact departure and return timestamps.',
        ],
        bulletsBn: [
          'ভবন, তলা, রুম নম্বর ও সিট অনুযায়ী খালি ও বরাদ্দকৃত সিটের তালিকা',
          'অভিভাবকের যাচাইকৃত অনুমোদনে ডিজিটাল ছুটি ও গেট পাস প্রিন্ট',
          'মাস শেষে বোর্ডিং ফান্ডের মোট আয় বনাম বাজার খরচের লাভ-ক্ষতি ও উদ্বৃত্ত রিপোর্ট',
        ],
        bulletsEn: [
          'Building, floor, room, and bed occupancy map showing vacant seats instantly',
          'Parent-verified leave approval and printable digital gate passes',
          'Month-end boarding income vs. kitchen expenditure surplus/deficit reports',
        ],
        tipBn:
          'বাস্তব টিপস: প্রতি সপ্তাহে একবার গোডাউনের বাস্তব চাল-ডাল মজুদের সাথে সফটওয়্যারের স্টক রিপোর্ট মিলিয়ে নিন। এতে শতভাগ স্বচ্ছতা বজায় থাকবে এবং বাৎসরিক অপচয় অনেক কমে যাবে।',
        tipEn:
          'Practical Tip: Cross-check physical rice and grocery stock against your software stock report once a week to maintain 100% transparency.',
      },
    ],
    internalLinks: [
      {
        route: '/hostel-baburchi-management',
        labelBn: 'মাদরাসা হোস্টেল ও বাবুর্চি রান্নার হিসাব সফটওয়্যার',
        labelEn: 'Madrasa Hostel & Kitchen Management Software',
        descBn: 'রুম-সিট, দৈনিক বাজার খরচ, বাবুর্চি মিল শিট ও গেট পাসের বিস্তারিত ফিচার দেখুন।',
        descEn: 'Explore room allocation, daily market tracking, meal sheets, and gate passes.',
      },
      {
        route: '/madrasa-management-software',
        labelBn: 'কওমি, হিফজ ও আলিয়া মাদরাসা ম্যানেজমেন্ট সফটওয়্যার',
        labelEn: 'Complete Madrasa Management Software',
        descBn: 'বোর্ডিং ফান্ড, মাসিক খোরাকি ফি এবং সার্বিক হিসাব-নিকাশ ব্যবস্থাপনা জানুন।',
        descEn: 'See how boarding fees, funds, and overall madrasa accounting work together.',
      },
    ],
  },

  '/blog/auto-voice-call-sms-whatsapp-ovibabok-jogajog': {
    route: '/blog/auto-voice-call-sms-whatsapp-ovibabok-jogajog',
    slug: 'auto-voice-call-sms-whatsapp-ovibabok-jogajog',
    canonical:
      'https://tech.deenora.app/blog/auto-voice-call-sms-whatsapp-ovibabok-jogajog',
    metaTitle:
      'অভিভাবকদের সাথে অটো ভয়েস কল, ইন্টারনেট কল, SMS ও WhatsApp-এ যোগাযোগের আধুনিক উপায় | Deenora',
    metaDescription:
      'অনুপস্থিতির সতর্কতা, বকেয়া ফি রিমাইন্ডার, জরুরি ছুটির ঘোষণা এবং রেজাল্ট জানানোর জন্য অটো ভয়েস কল, ফ্রি ইন্টারনেট কল, বাল্ক SMS ও WhatsApp ব্যবহারের কার্যকর কৌশল।',
    keywords:
      'অটো ভয়েস কল সফটওয়্যার, বাল্ক SMS মাদরাসা, WhatsApp নোটিশ, অভিভাবক যোগাযোগ, ইন্টারনেট কল, Deenora, দিনোরা',
    categoryBn: 'অভিভাবক যোগাযোগ',
    categoryEn: 'Parent Communication',
    publishedDate: '2026-03-16',
    publishedLabelBn: '১৬ মার্চ ২০২৬',
    publishedLabelEn: 'March 16, 2026',
    readingTimeBn: '৫ মিনিট পড়া',
    readingTimeEn: '5 min read',
    authorBn: 'দ্বীনোরা এডিটোরিয়াল টিম',
    authorEn: 'Deenora Editorial Team',
    coverImage: '/assets/aistudio/image_b1942ec8.png',
    coverAltBn: 'দ্বীনোরা অটো ভয়েস কল, ইন্টারনেট কল, SMS ও WhatsApp কমিউনিকেশন প্যানেল',
    coverAltEn: 'Deenora Auto Voice Call, Internet Call, SMS & WhatsApp Communication Panel',
    h1Bn: 'অভিভাবকদের সাথে অটো ভয়েস কল, ইন্টারনেট কল, SMS ও WhatsApp-এ যোগাযোগের আধুনিক উপায়',
    h1En: 'Modern Parent Communication with Auto Voice Call, Internet Call, SMS & WhatsApp',
    excerptBn:
      'কেন শুধু SMS সব অভিভাবকের কাছে যথেষ্ট নয়? জানুন কীভাবে অটো বাংলা ভয়েস কল, ফ্রি ইন্টারনেট কল, SMS এবং WhatsApp একসাথে ব্যবহার করে হাজিরা ও ফি আদায় দুটোই বাড়ানো যায়।',
    excerptEn:
      'Discover how combining automated Bangla voice calls, free in-app internet calls, SMS, and WhatsApp transforms parent engagement, attendance, and on-time fee collection.',
    introBn:
      'বাংলাদেশের গ্রাম ও মফস্বল এলাকার অনেক অভিভাবক নিয়মিত মোবাইলের SMS ইনবক্স খুলে দেখেন না কিংবা ইংরেজি মেসেজ পড়তে স্বাচ্ছন্দ্যবোধ করেন না। ফলে জরুরি ছুটির নোটিশ, পরীক্ষার রুটিন বা বকেয়া বেতনের কথা জানাতে শিক্ষকদের একে একে শত শত নম্বরে ফোন করতে হয়। আধুনিক ৪-চ্যানেল কমিউনিকেশন সিস্টেম এই পুরো কাজটিকে কয়েক সেকেন্ডে নামিয়ে আনে।',
    introEn:
      'Many parents across Bangladesh rarely check SMS inboxes or struggle with English text alerts, forcing teachers to manually dial hundreds of numbers. A modern 4-channel communication system solves this in seconds.',
    sections: [
      {
        id: 'why-voice-call-works',
        headingBn: '১. অটো ভয়েস কল (Auto Voice Call) কেন বাংলাদেশের জন্য সবচেয়ে কার্যকর?',
        headingEn: '1. Why Automated Bangla Voice Calls Work Best in Bangladesh',
        paragraphsBn: [
          'SMS পড়তে না পারলেও ফোন রিসিভ করে কথা শুনতে সবাই পারেন। অটো ভয়েস কল সিস্টেমে আপনি আপনার নিজের কণ্ঠে বাংলায় একটি ভয়েস মেসেজ রেকর্ড করে (যেমন: "আসসালামু আলাইকুম, আগামীকাল সরকারি ছুটির কারণে মাদরাসা বন্ধ থাকবে") এক ক্লিকে ৫০০ বা ১০০০ অভিভাবকের মোবাইলে একসাথে কল পাঠাতে পারবেন।',
        ],
        paragraphsEn: [
          'Even parents who never read text messages always answer a phone call. Record a single voice message in Bangla—such as a holiday notice or exam reminder—and broadcast it to hundreds of parents simultaneously in one click.',
        ],
        bulletsBn: [
          'সাধারণ বাটন ফোন ও স্মার্টফোন—সব ফোনেই স্পষ্ট বাংলা কণ্ঠে বার্তা পৌঁছায়',
          'জরুরি আবহাওয়া সতর্কতা, ভর্তি ঘোষণা বা অভিভাবক সমাবেশে শতভাগ রিচ নিশ্চিত হয়',
          'কে কল রিসিভ করেছেন আর কে মিস করেছেন—তার সম্পূর্ণ ডেলিভারি রিপোর্ট পাওয়া যায়',
        ],
        bulletsEn: [
          'Works on both basic feature phones and smartphones with crystal-clear Bangla audio',
          'Reaches nearly 100% of guardians for urgent notices and parent-teacher meetings',
          'Provides clear delivery logs showing answered and missed calls',
        ],
      },
      {
        id: 'internet-call-and-whatsapp',
        headingBn: '২. ফ্রি ইন্টারনেট কল ও WhatsApp-এ খরচ বাঁচান',
        headingEn: '2. Save Telecom Costs with In-App Internet Calls & WhatsApp',
        paragraphsBn: [
          'প্রতিদিন আলাদা আলাদা অভিভাবকের সাথে কথা বলতে শিক্ষকদের ব্যক্তিগত মোবাইল ব্যালেন্স খরচ হয়। দ্বীনোরা অ্যাপের ভেতরেই রয়েছে ফ্রি ইন্টারনেট কল সুবিধা, যা দিয়ে প্রবাসী বা দেশের যেকোনো অভিভাবকের সাথে কোনো সিম ব্যালেন্স ছাড়াই কথা বলা যায়।',
          'পাশাপাশি হোমওয়ার্ক, পরীক্ষার রুটিন, PDF মার্কশিট এবং হিফজ সাপ্তাহিক রিপোর্ট সরাসরি WhatsApp-এ শেয়ার করলে প্রিন্টিং ও SMS দুটো খরচই কমে।',
        ],
        paragraphsEn: [
          'Teachers often spend personal mobile balance calling parents. Deenora’s built-in internet calling lets staff speak with local and overseas guardians without cellular call charges.',
          'Sharing homework, exam routines, PDF marksheets, and Hifz reports directly via WhatsApp cuts both printing and SMS expenses.',
        ],
      },
      {
        id: 'smart-sms-triggers',
        headingBn: '৩. কোন কোন মুহূর্তে অটোমেটিক SMS চালু রাখা সবচেয়ে উপকারী?',
        headingEn: '3. The Most Effective Automated SMS Triggers',
        paragraphsBn: [
          'সব কাজের জন্য ম্যানুয়ালি মেসেজ পাঠানোর দরকার নেই। নিচের ৪টি গুরুত্বপূর্ণ ইভেন্টে অটোমেটিক বাংলা SMS সেট করে রাখলেই প্রতিষ্ঠানের শৃঙ্খলা ও পেশাদারিত্ব অনেক বেড়ে যায়:',
        ],
        paragraphsEn: [
          'Automating just four key events saves hours of manual staff work while building immense parent confidence:',
        ],
        bulletsBn: [
          'অনুপস্থিতির সতর্কতা: ক্লাস শুরু হওয়ার পর হাজিরা নিলেই অনুপস্থিত ছাত্রের অভিভাবকের কাছে অটো SMS',
          'ফি জমার রশিদ: বেতন জমা দেওয়ার সাথে সাথেই পরিমাণ ও বকেয়ার তথ্যসহ নিশ্চিতকরণ মেসেজ',
          'বকেয়া রিমাইন্ডার: মাসের নির্দিষ্ট তারিখে বকেয়া শিক্ষার্থীদের অভিভাবকদের সৌজন্যমূলক রিমাইন্ডার',
          'পরীক্ষার রেজাল্ট: ফলাফল প্রকাশের সাথে সাথেই প্রাপ্ত নম্বর, জিপিএ ও মেধাক্রম মেসেজে পাঠানো',
        ],
        bulletsEn: [
          'Absence Alerts: Automatic SMS to guardians immediately after morning roll call',
          'Fee Payment Confirmation: Instant amount and remaining balance confirmation on receipt',
          'Polite Due Reminders: Scheduled reminders sent only to unpaid accounts on a set date',
          'Instant Exam Results: Total marks, GPA, and merit rank delivered on publication day',
        ],
        tipBn:
          'বাস্তব টিপস: জরুরি নোটিশের জন্য অটো ভয়েস কল, নিয়মিত রশিদ ও হাজিরার জন্য অটো SMS এবং PDF মার্কশিট ও রুটিনের জন্য WhatsApp ব্যবহার করলে সর্বনিম্ন খরচে সর্বোচ্চ অভিভাবক সন্তুষ্টি পাওয়া যায়।',
        tipEn:
          'Practical Tip: Combine Auto Voice Call for urgent announcements, automated SMS for attendance/receipts, and WhatsApp for PDF report cards to get the highest engagement at the lowest cost.',
      },
    ],
    internalLinks: [
      {
        route: '/voice-call-sms-whatsapp',
        labelBn: 'অটো ভয়েস কল, ইন্টারনেট কল, SMS ও WhatsApp সিস্টেম',
        labelEn: 'Auto Voice Call, Internet Call, SMS & WhatsApp System',
        descBn: 'দ্বীনোরার ৪-চ্যানেল অভিভাবক যোগাযোগ সিস্টেমের সম্পূর্ণ ফিচার ও সুবিধা জানুন।',
        descEn: 'Explore Deenora’s complete 4-channel parent communication suite.',
      },
      {
        route: '/school-coaching-software',
        labelBn: 'স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার ম্যানেজমেন্ট সফটওয়্যার',
        labelEn: 'School, Kindergarten & Coaching Management Software',
        descBn: 'বায়োমেট্রিক হাজিরা, অটো রেজাল্ট ও ব্যাচ ম্যানেজমেন্টের বিস্তারিত দেখুন।',
        descEn: 'Discover biometric attendance, automated results, and batch management.',
      },
    ],
  },

  '/blog/noorani-befaq-alia-nctb-proshno-toiri-korar-niyom': {
    route: '/blog/noorani-befaq-alia-nctb-proshno-toiri-korar-niyom',
    slug: 'noorani-befaq-alia-nctb-proshno-toiri-korar-niyom',
    canonical:
      'https://tech.deenora.app/blog/noorani-befaq-alia-nctb-proshno-toiri-korar-niyom',
    metaTitle:
      'নূরানী, বেফাক, আলিয়া ও NCTB পরীক্ষার প্রশ্নপত্র দ্রুত তৈরি করার নিয়ম | Deenora (দিনোরা)',
    metaDescription:
      'কম্পোজের দোকানে ঘণ্টার পর ঘণ্টা বসে না থেকে সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB) দিয়ে ৫ মিনিটে বাংলা, ইংরেজি ও আরবি প্রশ্নপত্র তৈরির নিয়ম।',
    keywords:
      'প্রশ্নপত্র তৈরি করার সফটওয়্যার, সমৃদ্ধ প্রশ্ন ব্যাংক, নূরানী প্রশ্নপত্র, বেফাক প্রশ্ন, আলিয়া প্রশ্ন, NCTB question maker bangladesh, Deenora',
    categoryBn: 'প্রশ্ন ব্যাংক ও পরীক্ষা',
    categoryEn: 'Question Bank & Exams',
    publishedDate: '2026-03-19',
    publishedLabelBn: '১৯ মার্চ ২০২৬',
    publishedLabelEn: 'March 19, 2026',
    readingTimeBn: '৫ মিনিট পড়া',
    readingTimeEn: '5 min read',
    authorBn: 'দ্বীনোরা এডিটোরিয়াল টিম',
    authorEn: 'Deenora Editorial Team',
    coverImage: '/assets/aistudio/question-bank-desktop_cbdbecfb.png',
    coverAltBn:
      'দ্বীনোরা সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB)',
    coverAltEn: 'Deenora Rich Question Bank & Auto Question Paper Maker',
    h1Bn: 'নূরানী, বেফাক, আলিয়া ও NCTB পরীক্ষার প্রশ্নপত্র দ্রুত তৈরি করার নিয়ম',
    h1En: 'How to Create Noorani, Befaq, Alia & NCTB Exam Question Papers in Minutes',
    excerptBn:
      'পরীক্ষার আগে টাইপিং ও কম্পোজের খরচ বাঁচান! জেনে নিন কীভাবে সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB) দিয়ে কয়েক মিনিটেই প্রিন্ট-রেডি প্রশ্নপত্র তৈরি করবেন।',
    excerptEn:
      'Stop spending hours and thousands of taka at typing shops before every exam. Learn how to generate print-ready Bangla, English, and Arabic exam papers in minutes.',
    introBn:
      'প্রতিটি সাময়িক বা মডেল টেস্ট পরীক্ষার আগে বাংলাদেশের মাদরাসা ও স্কুলগুলোর সবচেয়ে বড় চিন্তার নাম প্রশ্নপত্র টাইপ ও কম্পোজ করা। বিশেষ করে বাংলা ও ইংরেজির পাশাপাশি আরবি হরকতসহ কওমি বা আলিয়া মাদরাসার প্রশ্নপত্র নির্ভুলভাবে কম্পোজ করতে অনেক সময় ও টাকা খরচ হয়, পাশাপাশি প্রশ্ন ফাঁস হওয়ার ঝুঁকিও থাকে।',
    introEn:
      'Before every term exam or model test, typing and formatting question papers—especially Arabic with diacritics alongside Bangla and English—takes days, costs a lot at external shops, and risks paper leaks.',
    sections: [
      {
        id: 'old-method-problems',
        headingBn: '১. বাইরের দোকানে প্রশ্ন কম্পোজ করানোর অসুবিধা',
        headingEn: '1. Problems with Outsourcing Question Paper Typing',
        paragraphsBn: [
          'প্রতি পরীক্ষায় প্রতিটি শ্রেণির ৮–১২টি বিষয়ের প্রশ্নপত্র বাইরের কম্পিউটার দোকানে টাইপ করাতে গিয়ে প্রতি টার্মে হাজার হাজার টাকা খরচ হয়ে যায়। তারপর আবার প্রুফরিডিংয়ের বানান ভুল ঠিক করতে কয়েকবার দৌড়াদৌড়ি করতে হয়।',
        ],
        paragraphsEn: [
          'Formatting 8 to 12 subjects per class at commercial typing centers costs thousands of taka every exam cycle, with repeated proofreading trips for Bangla and Arabic typos.',
        ],
        bulletsBn: [
          'আরবি হরকত, কুরআনের আয়াত ও গণিতের ফর্মুলা কম্পোজে ঘন ঘন ভুল ও ফন্ট ভেঙে যাওয়া',
          'প্রতি পরীক্ষায় অতিরিক্ত কম্পোজ ও লেআউট চার্জ',
          'প্রতিষ্ঠানের বাইরের কম্পিউটারে প্রশ্ন ফাইল থাকার কারণে গোপনীয়তা ঝুঁকি',
        ],
        bulletsEn: [
          'Broken Arabic fonts, missing diacritics, and misaligned math equations',
          'Recurring composing fees every monthly, half-yearly, and annual exam',
          'Confidentiality risks when exam files sit on external shop computers',
        ],
      },
      {
        id: 'step-by-step-question-maker',
        headingBn: '২. ৫ মিনিটে প্রিন্ট-রেডি প্রশ্নপত্র তৈরির সহজ ধাপ',
        headingEn: '2. 5-Minute Workflow to Generate a Print-Ready Question Paper',
        paragraphsBn: [
          'দ্বীনোরার সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB) ব্যবহার করে যেকোনো শিক্ষক নিজের মোবাইল বা কম্পিউটার থেকেই নিখুঁত প্রশ্নপত্র তৈরি করতে পারেন।',
        ],
        paragraphsEn: [
          'Using Deenora’s Rich Question Bank & Auto Question Paper Maker (Noorani, Befaq, Alia, NCTB), any teacher can compose clean, formatted exam papers right from a phone or PC.',
        ],
        subheadings: [
          {
            titleBn: 'ধাপ ১: কারিকুলাম, শ্রেণি ও বিষয় নির্বাচন করুন',
            titleEn: 'Step 1: Choose Curriculum, Class & Subject',
            textBn:
              'নূরানী, বেফাক, আলিয়া অথবা NCTB কারিকুলাম থেকে আপনার শ্রেণি ও অধ্যায় নির্বাচন করুন।',
            textEn:
              'Pick your exact stream—Noorani, Befaq, Alia, or NCTB—then filter by class, subject, and chapter.',
          },
          {
            titleBn: 'ধাপ ২: প্রশ্ন বাছাই করুন বা নিজের প্রশ্ন যোগ করুন',
            titleEn: 'Step 2: Select Questions or Add Custom Ones',
            textBn:
              'সৃজনশীল, সংক্ষিপ্ত, বহুনির্বাচনী (MCQ), শূন্যস্থান পূরণ ও রচনামূলক প্রশ্ন এক ক্লিকে বাছাই করুন; প্রয়োজনে প্রতিষ্ঠানের নিজস্ব প্রশ্নও যোগ করতে পারবেন।',
            textEn:
              'Pick CQ, short questions, MCQs, fill-in-the-blanks, or essay questions in one click, or insert your own custom questions.',
          },
          {
            titleBn: 'ধাপ ৩: প্রতিষ্ঠানের লোগো ও হেডারসহ PDF ডাউনলোড করুন',
            titleEn: 'Step 3: Export Print-Ready PDF with Institution Header',
            textBn:
              'পরীক্ষার নাম, পূর্ণমান ও সময় দিয়ে "জেনারেট PDF" বাটনে ক্লিক করলেই প্রতিষ্ঠানের নাম, লোগো ও সঠিক মার্জিনসহ প্রিন্ট-রেডি A4 প্রশ্নপত্র তৈরি হয়ে যাবে।',
            textEn:
              'Enter exam title, full marks, and duration, then export an A4 print-ready PDF automatically branded with your institution’s name and logo.',
          },
        ],
      },
      {
        id: 'multi-language-tips',
        headingBn: '৩. বাংলা, ইংরেজি ও আরবি প্রশ্নপত্রের মান ভালো রাখার টিপস',
        headingEn: '3. Tips for Clean Bangla, English & Arabic Question Layouts',
        paragraphsBn: [
          'একটি পরিচ্ছন্ন ও নির্ভুল প্রশ্নপত্র শিক্ষার্থীদের মনোযোগ ধরে রাখতে সাহায্য করে এবং অভিভাবকদের কাছে প্রতিষ্ঠানের মান তুলে ধরে।',
        ],
        paragraphsEn: [
          'A crisp, readable question paper reduces student confusion in the exam hall and elevates your institution’s academic reputation.',
        ],
        bulletsBn: [
          'প্রতিটি প্রশ্নের পাশে স্পষ্ট নম্বর বণ্টন ও বিভাগের নির্দেশনা রাখুন',
          'একই সিলেবাস থেকে ২টি আলাদা সেট (Set A ও Set B) তৈরি করে নকল প্রবণতা কমান',
          'প্রশ্নপত্রের সাথেই উত্তরপত্র (Answer Key) সেভ করে রাখুন যাতে খাতা মূল্যায়ন দ্রুত হয়',
        ],
        bulletsEn: [
          'Display clear mark allocations and section instructions next to every question',
          'Generate shuffled Set A and Set B versions to prevent copying in exam halls',
          'Save an automatic Answer Key alongside the paper for faster grading',
        ],
        tipBn:
          'বাস্তব টিপস: পরীক্ষার প্রশ্নপত্র তৈরি ও প্রিন্টের পাশাপাশি দ্বীনোরা থেকে অটো প্রবেশপত্র (Admit Card), সিট প্ল্যান এবং পরীক্ষা শেষে অটো ট্যাবুলেশন শিট ও মার্কশিট বের করে নিলে পুরো পরীক্ষা ব্যবস্থাপনা ৮০% দ্রুত হয়ে যাবে।',
        tipEn:
          'Practical Tip: Pair the question paper maker with automated Admit Cards, seat plans, and GPA marksheets in Deenora to speed up the entire exam cycle by 80%.',
      },
    ],
    internalLinks: [
      {
        route: '/question-bank-maker',
        labelBn: 'সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB)',
        labelEn: 'Rich Question Bank & Auto Question Paper Maker',
        descBn: 'বাংলা, ইংরেজি ও আরবি প্রশ্নপত্র তৈরির সম্পূর্ণ সুবিধা ও ডেমো দেখুন।',
        descEn: 'Explore Bangla, English & Arabic question paper generation in detail.',
      },
      {
        route: '/madrasa-management-software',
        labelBn: 'কওমি, হিফজ ও আলিয়া মাদরাসা ম্যানেজমেন্ট সফটওয়্যার',
        labelEn: 'Qawmi, Hifz & Alia Madrasa Management Software',
        descBn: 'পরীক্ষা, প্রবেশপত্র, রেজাল্ট ও সার্বিক মাদরাসা ব্যবস্থাপনার বিস্তারিত জানুন।',
        descEn: 'See exams, admit cards, results, and complete madrasa management features.',
      },
    ],
  },

  '/blog/matro-50-takay-school-madrasa-software-o-website': {
    route: '/blog/matro-50-takay-school-madrasa-software-o-website',
    slug: 'matro-50-takay-school-madrasa-software-o-website',
    canonical:
      'https://tech.deenora.app/blog/matro-50-takay-school-madrasa-software-o-website',
    metaTitle:
      'মাত্র ৫০ টাকায় শিক্ষাপ্রতিষ্ঠানের ম্যানেজমেন্ট সফটওয়্যার ও নিজস্ব ওয়েবসাইট | Deenora (দিনোরা)',
    metaDescription:
      'ছোট ও মাঝারি স্কুল, কিন্ডারগার্টেন, কোচিং সেন্টার এবং মাদরাসার জন্য মাত্র ৫০৳/মাস থেকে পূর্ণাঙ্গ ম্যানেজমেন্ট সফটওয়্যার ও নিজস্ব ওয়েবসাইট পাওয়ার বাস্তব গাইড।',
    keywords:
      '৫০ টাকায় স্কুল সফটওয়্যার, সাশ্রয়ী মাদরাসা সফটওয়্যার, শিক্ষাপ্রতিষ্ঠানের নিজস্ব ওয়েবসাইট, কোচিং সেন্টার সফটওয়্যার, Deenora, দিনোরা',
    categoryBn: 'সাশ্রয়ী ডিজিটাল প্রতিষ্ঠান',
    categoryEn: 'Affordable Digital Campus',
    publishedDate: '2026-03-22',
    publishedLabelBn: '২২ মার্চ ২০২৬',
    publishedLabelEn: 'March 22, 2026',
    readingTimeBn: '৫ মিনিট পড়া',
    readingTimeEn: '5 min read',
    authorBn: 'দ্বীনোরা এডিটোরিয়াল টিম',
    authorEn: 'Deenora Editorial Team',
    coverImage: '/assets/aistudio/dashboard-desktop_2c5df3e5.png',
    coverAltBn: 'দ্বীনোরা সাশ্রয়ী শিক্ষাপ্রতিষ্ঠান ম্যানেজমেন্ট সফটওয়্যার ও নিজস্ব ওয়েবসাইট',
    coverAltEn: 'Deenora Affordable School & Madrasa Management Software and Website',
    h1Bn: 'মাত্র ৫০ টাকায় শিক্ষাপ্রতিষ্ঠানের ম্যানেজমেন্ট সফটওয়্যার ও নিজস্ব ওয়েবসাইট',
    h1En: 'School & Madrasa Management Software + Institution Website Starting at ৳50/Month',
    excerptBn:
      'বড় বাজেট ছাড়াই কীভাবে আপনার স্কুল, কিন্ডারগার্টেন, কোচিং বা মাদরাসায় আধুনিক ম্যানেজমেন্ট সফটওয়্যার এবং নিজস্ব ওয়েবসাইট চালু করবেন—জানুন দ্বীনোরার সাশ্রয়ী প্যাকেজ ও সুবিধা।',
    excerptEn:
      'Learn how small and growing schools, kindergartens, coaching centers, and madrasahs can launch full digital management and a live institution website starting at just ৳50/month.',
    introBn:
      'অনেক ছোট ও মাঝারি কিন্ডারগার্টেন, স্কুল, কোচিং সেন্টার কিংবা নতুন মাদরাসার কর্তৃপক্ষ মনে করেন—ডিজিটাল ম্যানেজমেন্ট সফটওয়্যার ও নিজস্ব ওয়েবসাইট মানেই ৩০–৫০ হাজার টাকা খরচ এবং প্রতি মাসে বড় অঙ্কের মেইনটেন্যান্স বিল। অথচ বর্তমানে মাত্র ৫০ টাকা মাসিক ফিতেই একটি সম্পূর্ণ আধুনিক সফটওয়্যার ও নিজস্ব ওয়েবসাইট পরিচালনা করা সম্ভব।',
    introEn:
      'Many small schools, kindergartens, coaching centers, and madrasahs assume digital management software and an official website require huge upfront fees. Today, you can run both starting from just ৳50 per month.',
    sections: [
      {
        id: 'what-you-get-for-50-bdt',
        headingBn: '১. মাত্র ৫০৳/মাস প্যাকেজে কী কী সুবিধা থাকছে?',
        headingEn: '1. What Is Included Starting at ৳50/Month?',
        paragraphsBn: [
          'দ্বীনোরার প্যাকেজগুলো তৈরি করা হয়েছে প্রতিষ্ঠানের শিক্ষার্থী সংখ্যা অনুযায়ী (সর্বোচ্চ ৪০০৳/মাস পর্যন্ত), যাতে ৫০ জন শিক্ষার্থীর একটি ছোট প্রতিষ্ঠানকেও বড় প্রতিষ্ঠানের সমান বিল দিতে না হয়। প্রতিটি প্যাকেজেই মূল ফিচারগুলো উন্মুক্ত থাকে:',
        ],
        paragraphsEn: [
          'Deenora scales fairly by student count (from ৳50 up to ৳400/month) so smaller institutions never overpay. Every plan includes core management features:',
        ],
        bulletsBn: [
          'ডিজিটাল শিক্ষার্থী ভর্তি, আইডি কার্ড ও অভিভাবক তথ্যভাণ্ডার',
          'মোবাইল ও বায়োমেট্রিক হাজিরা এবং অনুপস্থিতির রিপোর্ট',
          'মাসিক বেতন, বকেয়া তালিকা, প্রিন্টেড রশিদ ও আয়-ব্যয়ের ডেইলি ক্যাশবুক',
          'পরীক্ষার প্রবেশপত্র, অটো মার্কশিট ও ট্যাবুলেশন শিট',
          'সমৃদ্ধ প্রশ্ন ব্যাংক ও অটো প্রশ্নপত্র মেকার (নূরানী, বেফাক, আলিয়া, NCTB)',
          'প্রতিষ্ঠানের নিজস্ব পাবলিক ওয়েবসাইট (নোটিশ, গ্যালারি, অনলাইন ভর্তি ও রেজাল্ট পোর্টালসহ)',
        ],
        bulletsEn: [
          'Digital student admissions, printable ID cards, and guardian directory',
          'Mobile & biometric attendance with absence reporting',
          'Monthly tuition, due lists, printed receipts, and daily cashbook',
          'Exam admit cards, automated marksheets, and tabulation sheets',
          'Rich Question Bank & Auto Question Paper Maker (Noorani, Befaq, Alia, NCTB)',
          'Built-in institution website with notice board, gallery, online admission, and results',
        ],
      },
      {
        id: 'why-own-website-matters',
        headingBn: '২. একটি নিজস্ব ওয়েবসাইট কীভাবে আপনার প্রতিষ্ঠানের ভর্তি বাড়ায়?',
        headingEn: '2. How an Official Website Boosts Student Admissions',
        paragraphsBn: [
          'বর্তমানে অভিভাবকরা কোনো স্কুল, কোচিং বা মাদরাসায় সন্তান ভর্তি করানোর আগে Google বা Facebook-এ প্রতিষ্ঠানটির নাম লিখে খোঁজেন। প্রতিষ্ঠানের নিজস্ব ওয়েবসাইটে শিক্ষক পরিচিতি, নোটিশ বোর্ড, ফলাফল ও অনলাইন ভর্তি ফর্ম থাকলে অভিভাবকদের প্রথম ধারণা থেকেই গভীর আস্থা তৈরি হয়।',
          'দ্বীনোরায় আলাদা ডেভেলপার ভাড়া করার দরকার নেই—আপনার সফটওয়্যার ড্যাশবোর্ডে নোটিশ বা ফলাফল প্রকাশ করলেই সেটি সাথে সাথেই প্রতিষ্ঠানের ওয়েবসাইটে আপডেট হয়ে যাবে।',
        ],
        paragraphsEn: [
          'Modern parents look up institutions online before enrolling their children. Having a clean website with teacher profiles, notices, results, and an online admission form builds instant credibility.',
          'With Deenora, you never need a separate web developer—publishing a notice or exam result in your dashboard updates your public website automatically.',
        ],
      },
      {
        id: 'how-to-start-today',
        headingBn: '৩. আজই কীভাবে ফ্রি লাইভ ডেমো দেখে শুরু করবেন?',
        headingEn: '3. How to Test the Free Live Demo and Launch Today',
        paragraphsBn: [
          'কোনো টাকা দেওয়ার আগেই আপনি সরাসরি আমাদের লাইভ ডেমো ব্যবহার করে সব ফিচার নিজের চোখে যাচাই করে নিতে পারেন।',
        ],
        paragraphsEn: [
          'Before paying anything, you can test every module firsthand using our open live demo account.',
        ],
        subheadings: [
          {
            titleBn: 'ধাপ ১: সরাসরি লাইভ ডেমোতে প্রবেশ করুন',
            titleEn: 'Step 1: Open the Live Demo',
            textBn:
              'ওয়েব ব্রাউজার থেকে deenora.app ওপেন করুন অথবা Google Play Store থেকে Deenora অ্যাপ ইনস্টল করে ডেমো লগইন (admin@gmail.com / 2026) দিয়ে সব ফিচার পরখ করুন।',
            textEn:
              'Visit deenora.app or install the Deenora Android app from Google Play and sign in with demo credentials (admin@gmail.com / 2026).',
          },
          {
            titleBn: 'ধাপ ২: WhatsApp বা হেল্পলাইনে যোগাযোগ করুন',
            titleEn: 'Step 2: Contact Our Bangla Support Team',
            textBn:
              'আমাদের হেল্পলাইন ০১৬২৯-৭৮০২৯৭ নম্বরে কল বা WhatsApp করলেই আমাদের টিম ২৪ ঘণ্টার মধ্যে আপনার প্রতিষ্ঠানের নাম ও লোগো দিয়ে সম্পূর্ণ অ্যাকাউন্ট ও ওয়েবসাইট প্রস্তুত করে দেবে।',
            textEn:
              'Call or WhatsApp 01629-780297 and our team will set up your branded account and institution website within 24 hours.',
          },
        ],
        tipBn:
          'বাস্তব টিপস: শুরুতে পুরনো সব তথ্য তুলতে দেরি না করে বর্তমান শিক্ষাবর্ষের শিক্ষার্থী ও চলতি মাসের বেতন দিয়ে শুরু করুন—এক সপ্তাহের মধ্যেই আপনার পুরো অফিস ডিজিটাল হয়ে যাবে।',
        tipEn:
          'Practical Tip: Start with the current academic year’s students and this month’s fees—your office will be running smoothly digitally within a week.',
      },
    ],
    internalLinks: [
      {
        route: '/school-coaching-software',
        labelBn: 'স্কুল, কিন্ডারগার্টেন ও কোচিং সেন্টার ম্যানেজমেন্ট সফটওয়্যার',
        labelEn: 'School, Kindergarten & Coaching Management Software',
        descBn: 'ব্যাচ, হাজিরা, ফি আদায়, রেজাল্ট ও নিজস্ব ওয়েবসাইটের বিস্তারিত ফিচার দেখুন।',
        descEn: 'Explore batch management, attendance, fees, results, and institution websites.',
      },
      {
        route: '/madrasa-management-software',
        labelBn: 'কওমি, হিফজ ও আলিয়া মাদরাসা ম্যানেজমেন্ট সফটওয়্যার',
        labelEn: 'Qawmi, Hifz & Alia Madrasa Management Software',
        descBn: 'মাদরাসার হিসাব, হিফজ, হোস্টেল ও নিজস্ব ওয়েবসাইটের পূর্ণাঙ্গ সমাধান দেখুন।',
        descEn: 'See complete accounting, Hifz, hostel, and website features for madrasahs.',
      },
    ],
  },
};

export function isBlogPostRoute(path: string): path is BlogRoute {
  return Object.prototype.hasOwnProperty.call(BLOG_POSTS, path);
}
