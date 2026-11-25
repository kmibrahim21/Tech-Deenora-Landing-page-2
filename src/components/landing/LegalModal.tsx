import { useEffect } from 'react';
import { Mail, MapPin, PhoneCall, ShieldCheck, X } from 'lucide-react';
import { DEENORA_CONTACT, type Language } from '../../data/landingContent';
import { trackOutboundClick } from '../../utils/analytics';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
  lang: Language;
}

export function LegalModal({ docType, onClose, lang }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const isBn = lang === 'bn';
  const isPrivacy = docType === 'privacy';

  const title = isPrivacy
    ? isBn
      ? 'গোপনীয়তা নীতি (Privacy Policy)'
      : 'Privacy Policy'
    : isBn
      ? 'ব্যবহারের শর্তাবলি (Terms of Service)'
      : 'Terms of Service';

  const updated = isBn ? 'সর্বশেষ হালনাগাদ: ২০২৬' : 'Last updated: 2026';

  const sections = isPrivacy
    ? isBn
      ? [
          {
            heading: '১. প্রতিষ্ঠানের তথ্যের সম্পূর্ণ মালিকানা ও নিরাপত্তা',
            body: 'দ্বীনোরায় সংরক্ষিত প্রতিটি মাদরাসা, স্কুল বা কোচিং সেন্টারের শিক্ষার্থী, শিক্ষক, হাজিরা, হিফজ রিপোর্ট এবং আর্থিক হিসাবের পূর্ণ মালিকানা সংশ্লিষ্ট প্রতিষ্ঠানের। প্রতিটি প্রতিষ্ঠানের ডেটা সম্পূর্ণ আলাদা (মাল্টি-টেন্যান্ট আইসোলেশন) এবং এনক্রিপ্টেড ক্লাউডে সংরক্ষিত থাকে।',
          },
          {
            heading: '২. তথ্য সংগ্রহ ও ব্যবহার',
            body: 'ডেমো রিকোয়েস্ট বা নিবন্ধনের সময় প্রদত্ত প্রতিষ্ঠানের নাম, মোবাইল নম্বর, জেলা ও শিক্ষার্থীর সংখ্যা শুধুমাত্র সফটওয়্যার সেটআপ, সাপোর্ট ও সার্ভিস প্রদানের কাজে ব্যবহৃত হয়। আমরা কোনো তৃতীয় পক্ষের কাছে প্রতিষ্ঠানের বা অভিভাবকের তথ্য বিক্রি বা শেয়ার করি না।',
          },
          {
            heading: '৩. অটো ক্লাউড ব্যাকআপ ও ডেটা সুরক্ষা',
            body: 'দৈনিক স্বয়ংক্রিয় ক্লাউড ব্যাকআপের মাধ্যমে আপনার প্রতিষ্ঠানের হিসাব ও একাডেমিক রেকর্ড সুরক্ষিত রাখা হয়। কোনো প্রতিষ্ঠান চাইলে যেকোনো সময় তাদের সম্পূর্ণ ডেটা এক্সপোর্ট করতে পারে।',
          },
          {
            heading: '৪. গোপনীয়তা সংক্রান্ত যোগাযোগ',
            body: 'আপনার ডেটা সুরক্ষা বা গোপনীয়তা নীতি সম্পর্কে কোনো প্রশ্ন থাকলে সরাসরি আমাদের অফিসিয়াল হেল্পলাইন অথবা ইমেইলে যোগাযোগ করতে পারেন।',
          },
        ]
      : [
          {
            heading: '1. Institution Data Ownership & Tenant Isolation',
            body: 'Every madrasah, school, or coaching center retains 100% ownership of its student, teacher, attendance, Hifz, and accounting records. Each organization’s data is strictly tenant-isolated and protected with encrypted cloud storage.',
          },
          {
            heading: '2. Information We Collect & Use',
            body: 'Information submitted via demo requests or onboarding (institution name, mobile number, district, and student count) is used strictly for live demos, onboarding setup, and technical support. We never sell or share institution or guardian data with third parties.',
          },
          {
            heading: '3. Automated Cloud Backups',
            body: 'Daily automated backups safeguard your academic and financial records against device loss or hardware failure. Authorized institution administrators may request data exports at any time.',
          },
          {
            heading: '4. Privacy Inquiries',
            body: 'For any questions regarding data handling or security, please contact our official support team via helpline or email below.',
          },
        ]
    : isBn
      ? [
          {
            heading: '১. সার্ভিস ব্যবহারের নিয়মাবলি',
            body: 'দ্বীনোরা (Deenora) শিক্ষাপ্রতিষ্ঠান পরিচালনার একটি ক্লাউড-ভিত্তিক প্ল্যাটফর্ম। নিবন্ধিত প্রতিষ্ঠানের অনুমোদিত অ্যাডমিন, শিক্ষক ও অভিভাবকেরা নিজ নিজ রোল অনুযায়ী সিস্টেম ব্যবহার করতে পারবেন।',
          },
          {
            heading: '২. মাসিক প্যাকেজ ও SMS/ভয়েস চার্জ',
            body: 'স্টার্টার (৳৫০/মাস), স্মার্ট/একাডেমিক (৳১০০/মাস) এবং এন্টারপ্রাইজ/Ultimate (৳২৫০–৳৪০০/মাস) প্যাকেজের নির্ধারিত মাসিক ফি ছাড়া কোনো হিডেন চার্জ নেই। বাল্ক SMS ও ভয়েস কল ক্রেডিট প্রতিষ্ঠানের প্রয়োজন অনুযায়ী রিচার্জযোগ্য।',
          },
          {
            heading: '৩. সাপোর্ট ও সার্ভিস আপটাইম',
            body: 'আমরা ৯৯.৯% সার্ভার আপটাইম এবং সারা বছর বাংলা সাপোর্ট নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ। নিয়মিত সিস্টেম আপডেট ও নিরাপত্তা উন্নয়ন কোনো অতিরিক্ত চার্জ ছাড়াই প্রদান করা হয়।',
          },
          {
            heading: '৪. অ্যাকাউন্ট নিরাপত্তা',
            body: 'অ্যাডমিন ও স্টাফ অ্যাকাউন্টের পাসওয়ার্ড গোপন রাখার দায়িত্ব সংশ্লিষ্ট ব্যবহারকারীর। সন্দেহজনক লগইন বা সহায়তার প্রয়োজনে দ্রুত আমাদের হেল্পলাইনে যোগাযোগ করুন।',
          },
        ]
      : [
          {
            heading: '1. Platform Usage',
            body: 'Deenora is a cloud-based institution management platform. Authorized administrators, teachers, and guardians may access features strictly according to their assigned roles and enabled organization modules.',
          },
          {
            heading: '2. Subscription Packages & Messaging Credits',
            body: 'Monthly plans (Starter ৳50/month, Smart/Academic ৳100/month, Enterprise/Ultimate ৳250–৳400/month) carry zero hidden charges. Bulk SMS and Voice Call credits are pay-as-you-go based on usage.',
          },
          {
            heading: '3. Uptime & Year-Round Support',
            body: 'We strive for 99.9% platform uptime and provide year-round live Bangla & English technical support along with continuous security and feature updates.',
          },
          {
            heading: '4. Account Security',
            body: 'Users are responsible for safeguarding their portal credentials. If you suspect unauthorized access or need assistance, please reach out to our helpline immediately.',
          },
        ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-blue-100 bg-[#F8FBFF] px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h3 id="legal-modal-title" className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                {title}
              </h3>
              <p className="text-xs text-slate-500">{updated}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-slate-600 hover:bg-blue-50 hover:text-[#1E3A8A] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-5 space-y-5 text-sm leading-relaxed text-slate-600">
          {sections.map((sec) => (
            <div key={sec.heading}>
              <h4 className="font-display text-base font-bold text-[#0F172A] mb-1.5">
                {sec.heading}
              </h4>
              <p>{sec.body}</p>
            </div>
          ))}

          {/* Official Deenora Contact Box */}
          <div className="rounded-2xl border border-blue-100 bg-[#F0F7FF] p-4 space-y-2 text-xs sm:text-sm text-[#1E3A8A]">
            <p className="font-display font-bold text-[#0F172A]">
              {isBn ? 'দ্বীনোরা (Deenora) অফিসিয়াল যোগাযোগ' : 'Deenora Official Contact'}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              <a
                href={DEENORA_CONTACT.phoneHref}
                onClick={() =>
                  trackOutboundClick('call_click', {
                    label: 'legal_modal_phone',
                    location: 'legal_modal',
                    url: DEENORA_CONTACT.phoneHref,
                  })
                }
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#2563EB] tabular-bengali"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>{isBn ? '০১৬২৯-৭৮০২৯৭' : '+880 1629-780297'}</span>
              </a>
              <a
                href={DEENORA_CONTACT.emailHref}
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#2563EB]"
              >
                <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>{DEENORA_CONTACT.email}</span>
              </a>
            </div>
            <p className="flex items-start gap-1.5 text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
              <span>
                {isBn
                  ? 'কুরগাও, নবীনগর, সাভার, ঢাকা, বাংলাদেশ'
                  : 'Kurgaon, Nabinagar, Savar, Dhaka, Bangladesh'}
              </span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-blue-100 bg-[#F8FBFF] px-6 py-3.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#2563EB] px-6 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            {isBn ? 'বুঝেছি' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
