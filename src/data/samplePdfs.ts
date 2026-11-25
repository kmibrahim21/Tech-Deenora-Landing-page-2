export type SamplePdfCategory = 'exam' | 'academic' | 'accounts' | 'admin';

export interface SamplePdfItem {
  id: string;
  category: SamplePdfCategory;
  categoryBn: string;
  categoryEn: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  previewImage: string;
  fileUrl: string;
  downloadFilename: string;
  pagesBn: string;
  pagesEn: string;
  icon:
    | 'award'
    | 'table'
    | 'grid'
    | 'calendar'
    | 'clock'
    | 'scroll'
    | 'idCard'
    | 'fileText'
    | 'bookOpen'
    | 'clipboardCheck'
    | 'receipt'
    | 'wallet';
}

export const SAMPLE_PDF_CATEGORIES: {
  id: 'all' | SamplePdfCategory;
  labelBn: string;
  labelEn: string;
}[] = [
  { id: 'all', labelBn: 'সকল স্যাম্পল', labelEn: 'All Samples' },
  { id: 'exam', labelBn: 'পরীক্ষা ও রেজাল্ট', labelEn: 'Exams & Results' },
  { id: 'academic', labelBn: 'একাডেমিক ও হিফজ', labelEn: 'Academic & Hifz' },
  { id: 'accounts', labelBn: 'হিসাব ও ফি', labelEn: 'Accounts & Fees' },
  { id: 'admin', labelBn: 'প্রশাসন ও আইডি', labelEn: 'Admin & ID' },
];

export const SAMPLE_PDFS: SamplePdfItem[] = [
  {
    id: 'result-marksheet',
    category: 'exam',
    categoryBn: 'পরীক্ষা',
    categoryEn: 'Exam',
    titleBn: 'রেজাল্ট / মার্কশিট (Marksheet)',
    titleEn: 'Academic Transcript / Marksheet',
    descriptionBn: 'গ্রেড, মেধাক্রম ও বিষয়ভিত্তিক পূর্ণাঙ্গ ফলাফল পত্র',
    descriptionEn: 'Complete individual transcript with GPA, grade, merit rank, and marks.',
    previewImage: '/assets/aistudio/Result_____.______________________230300dc.png',
    fileUrl: '/samples/result-marksheet.pdf',
    downloadFilename: 'Deenora-Academic-Transcript-Marksheet.pdf',
    pagesBn: '১ পৃষ্ঠা · প্রিন্ট-রেডি',
    pagesEn: '1 Page · Print-Ready',
    icon: 'award',
  },
  {
    id: 'tabulation-sheet',
    category: 'exam',
    categoryBn: 'পরীক্ষা',
    categoryEn: 'Exam',
    titleBn: 'শ্রেণিভিত্তিক ফলাফল ও ট্যাবুলেশন',
    titleEn: 'Class Result & Tabulation Sheet',
    descriptionBn: 'পুরো শ্রেণির নম্বর, পাসের হার ও গ্রেড স্কেল সামারি',
    descriptionEn: 'Full class tabulation sheet with subject scores, pass rate & grade scale.',
    previewImage: '/assets/aistudio/Premium_Result_1st_tutorial_exam_62edbb33.png',
    fileUrl: '/samples/tabulation-sheet.pdf',
    downloadFilename: 'Deenora-Class-Result-Tabulation.pdf',
    pagesBn: '২ পৃষ্ঠা · প্রিন্ট-রেডি',
    pagesEn: '2 Pages · Print-Ready',
    icon: 'table',
  },
  {
    id: 'seat-plan',
    category: 'exam',
    categoryBn: 'পরীক্ষা',
    categoryEn: 'Exam',
    titleBn: 'সিট প্ল্যান (Seat Plan)',
    titleEn: 'Exam Seat Plan Grid',
    descriptionBn: 'রুম ও আসন নম্বর অনুযায়ী পরীক্ষার আসন বিন্যাস কার্ড',
    descriptionEn: 'Room-wise automated exam seating arrangement cards with roll numbers.',
    previewImage: '/assets/aistudio/seat-plan-grid_06e0547d.png',
    fileUrl: '/samples/seat-plan.pdf',
    downloadFilename: 'Deenora-Exam-Seat-Plan.pdf',
    pagesBn: '৩ পৃষ্ঠা · রুম গ্রিড',
    pagesEn: '3 Pages · Room Grid',
    icon: 'grid',
  },
  {
    id: 'exam-routine',
    category: 'exam',
    categoryBn: 'পরীক্ষা',
    categoryEn: 'Exam',
    titleBn: 'পরীক্ষার রুটিন (Exam Routine)',
    titleEn: 'Exam Routine (Multi-Class)',
    descriptionBn: 'তারিখ, সময় ও জামাতভিত্তিক পরীক্ষার পূর্ণাঙ্গ সময়সূচি',
    descriptionEn: 'Landscape multi-class exam timetable with dates, timings, and rules.',
    previewImage: '/assets/aistudio/__-______________________Exam_Routine__4__c059d100.png',
    fileUrl: '/samples/exam-routine.pdf',
    downloadFilename: 'Deenora-Exam-Routine.pdf',
    pagesBn: '১ পৃষ্ঠা · ল্যান্ডস্কেপ',
    pagesEn: '1 Page · Landscape',
    icon: 'calendar',
  },
  {
    id: 'exam-routine-dual',
    category: 'exam',
    categoryBn: 'পরীক্ষা',
    categoryEn: 'Exam',
    titleBn: 'পরীক্ষার সময়সূচি (শিক্ষার্থী ও অভিভাবক কপি)',
    titleEn: 'Exam Schedule (Student & Guardian Copy)',
    descriptionBn: 'পাশাপাশি শিক্ষার্থী ও অভিভাবক কপিসহ ২-ইন-১ রুটিন',
    descriptionEn: 'Two-up printable exam schedule featuring Student Copy and Guardian Copy.',
    previewImage: '/assets/aistudio/____________________2__fe20cc40.png',
    fileUrl: '/samples/exam-routine-dual.pdf',
    downloadFilename: 'Deenora-Exam-Schedule-Dual-Copy.pdf',
    pagesBn: '১ পৃষ্ঠা · ২-কপি লেআউট',
    pagesEn: '1 Page · Dual Copy',
    icon: 'calendar',
  },
  {
    id: 'class-routine',
    category: 'academic',
    categoryBn: 'একাডেমিক',
    categoryEn: 'Academic',
    titleBn: 'ক্লাস রুটিন (Class Routine)',
    titleEn: 'Weekly Class Routine',
    descriptionBn: 'পিরিয়ড, সময় ও বার অনুযায়ী সাপ্তাহিক ক্লাস রুটিন',
    descriptionEn: 'Structured weekly class timetable with periods, breaks, and guidelines.',
    previewImage: '/assets/aistudio/3_4_routine_0f0aa4f7.png',
    fileUrl: '/samples/class-routine.pdf',
    downloadFilename: 'Deenora-Class-Routine.pdf',
    pagesBn: '১ পৃষ্ঠা · সাপ্তাহিক',
    pagesEn: '1 Page · Weekly',
    icon: 'clock',
  },
  {
    id: 'hifz-weekly-report',
    category: 'academic',
    categoryBn: 'একাডেমিক',
    categoryEn: 'Academic',
    titleBn: 'সাপ্তাহিক হিফজ ও সবক রিপোর্ট',
    titleEn: 'Weekly Hifz & Sabak Report',
    descriptionBn: 'সবক, পৃষ্ঠা সংখ্যা, তিলাওয়াত ও সাপ্তাহিক সবিনা খতিয়ান',
    descriptionEn: 'Weekly Hifz progress report tracking sabak pages, tilawat, and sabina.',
    previewImage: '/assets/aistudio/Hifz_weekly___________2026-11-19_to_2026-11-25_8814d4ca.png',
    fileUrl: '/samples/hifz-weekly-report.pdf',
    downloadFilename: 'Deenora-Hifz-Weekly-Report.pdf',
    pagesBn: '৪ পৃষ্ঠা · হিফজ লগ',
    pagesEn: '4 Pages · Hifz Log',
    icon: 'bookOpen',
  },
  {
    id: 'attendance-report',
    category: 'academic',
    categoryBn: 'একাডেমিক',
    categoryEn: 'Academic',
    titleBn: 'মাসিক হাজিরা রিপোর্ট (Attendance Report)',
    titleEn: 'Monthly Attendance Report',
    descriptionBn: 'আরবি-বাংলা হেডারসহ উপস্থিতি, অনুপস্থিতি ও শতকরা হার',
    descriptionEn: 'Monthly class attendance summary with Arabic calligraphy header & stats.',
    previewImage: '/assets/aistudio/Attendance_Report_____________________________5644eadb.png',
    fileUrl: '/samples/attendance-report.pdf',
    downloadFilename: 'Deenora-Attendance-Report.pdf',
    pagesBn: '২ পৃষ্ঠা · মাসিক রিপোর্ট',
    pagesEn: '2 Pages · Monthly',
    icon: 'clipboardCheck',
  },
  {
    id: 'certificate',
    category: 'admin',
    categoryBn: 'প্রশাসন',
    categoryEn: 'Admin',
    titleBn: 'প্রশংসাপত্র ও সার্টিফিকেট (Certificate)',
    titleEn: 'Testimonial / Certificate',
    descriptionBn: 'বর্ডারযুক্ত প্রিন্ট-রেডি প্রশংসাপত্র, প্রত্যয়নপত্র ও ছাড়পত্র',
    descriptionEn: 'Gold-bordered official testimonial & character certificate ready to print.',
    previewImage: '/assets/aistudio/_________Testimonial_051b8743.png',
    fileUrl: '/samples/certificate.pdf',
    downloadFilename: 'Deenora-Testimonial-Certificate.pdf',
    pagesBn: '১ পৃষ্ঠা · অফিশিয়াল',
    pagesEn: '1 Page · Official',
    icon: 'scroll',
  },
  {
    id: 'id-card',
    category: 'admin',
    categoryBn: 'প্রশাসন',
    categoryEn: 'Admin',
    titleBn: 'স্মার্ট আইডি কার্ড (Batch ID Card)',
    titleEn: 'Smart Student ID Cards (Batch)',
    descriptionBn: 'ছবি, রোল, রক্তের গ্রুপ ও স্বাক্ষরসহ ব্যাচভিত্তিক আইডি কার্ড',
    descriptionEn: 'Batch-printable student ID cards with photo, ID/roll, blood group & seal.',
    previewImage: '/assets/aistudio/Student_ID_Cards_Batch_front_30_23fdc476.png',
    fileUrl: '/samples/id-card.pdf',
    downloadFilename: 'Deenora-Student-ID-Cards-Batch.pdf',
    pagesBn: '৪ পৃষ্ঠা · ৩০টি কার্ড',
    pagesEn: '4 Pages · 30 Cards',
    icon: 'idCard',
  },
  {
    id: 'admission-form',
    category: 'admin',
    categoryBn: 'প্রশাসন',
    categoryEn: 'Admin',
    titleBn: 'ভর্তি ফরম (Admission Form)',
    titleEn: 'Auto-Filled Admission Form',
    descriptionBn: 'ছবি, এনআইডি, ঠিকানা ও অঙ্গীকারনামাসহ প্রিন্ট-রেডি ভর্তি ফরম',
    descriptionEn: 'Complete admission dossier with guardian NID, checklist & office approval.',
    previewImage: '/assets/aistudio/Admission_Form_MD__ABDULLAH_AL_MAMUN_32ac2859.png',
    fileUrl: '/samples/admission-form.pdf',
    downloadFilename: 'Deenora-Admission-Form.pdf',
    pagesBn: '১ পৃষ্ঠা · পূর্ণাঙ্গ ফরম',
    pagesEn: '1 Page · Full Form',
    icon: 'fileText',
  },
  {
    id: 'fee-report',
    category: 'accounts',
    categoryBn: 'হিসাব',
    categoryEn: 'Accounts',
    titleBn: 'মাসিক ফি কালেকশন রিপোর্ট (Fee Report)',
    titleEn: 'Monthly Fee Collection Report',
    descriptionBn: 'শিক্ষার্থীভিত্তিক প্রদেয়, মোট জমা, বকেয়া ও পরিশোধিত স্ট্যাটাস',
    descriptionEn: 'Student-by-student monthly tuition ledger showing paid, due & status.',
    previewImage: '/assets/aistudio/Fee-Report-_______________-2026-02_f5ad33cf.png',
    fileUrl: '/samples/fee-report.pdf',
    downloadFilename: 'Deenora-Monthly-Fee-Report.pdf',
    pagesBn: '২ পৃষ্ঠা · ফি লেজার',
    pagesEn: '2 Pages · Fee Ledger',
    icon: 'receipt',
  },
  {
    id: 'accounting-report',
    category: 'accounts',
    categoryBn: 'হিসাব',
    categoryEn: 'Accounts',
    titleBn: 'হিসাব ও আয়-ব্যয় সামারি রিপোর্ট',
    titleEn: 'Accounting Summary Report',
    descriptionBn: 'প্রত্যাশিত ফি, সংগৃহীত অর্থ, নিট আয় ও ফি ব্রেকডাউন রিপোর্ট',
    descriptionEn: 'Executive financial summary with collection rate, net income & breakdown.',
    previewImage: '/assets/aistudio/Accounting_Report_2026-01_148aceed.png',
    fileUrl: '/samples/accounting-report.pdf',
    downloadFilename: 'Deenora-Accounting-Summary-Report.pdf',
    pagesBn: '২ পৃষ্ঠা · আর্থিক সামারি',
    pagesEn: '2 Pages · Summary',
    icon: 'wallet',
  },
];
