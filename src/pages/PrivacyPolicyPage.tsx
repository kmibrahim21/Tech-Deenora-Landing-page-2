import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Database,
  FileText,
  Globe,
  Lock,
  Mail,
  Shield,
  ShieldAlert,
  UserCheck,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DEENORA_CONTACT, type Language } from '../data/landingContent';
import { DeenoraLogo } from '../components/landing/DeenoraLogo';

interface PrivacySection {
  id: string;
  icon: typeof Shield;
  tocEn: string;
  tocBn: string;
  titleEn: string;
  titleBn: string;
  contentEn: ReactNode;
  contentBn: ReactNode;
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'intro',
    icon: Shield,
    tocEn: 'Introduction',
    tocBn: 'ভূমিকা',
    titleEn: 'Privacy Policy',
    titleBn: 'প্রাইভেসী পলিসি',
    contentEn: (
      <div className="space-y-4">
        <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
          Deenora (“we”, “our”, or “us”) is committed to protecting the privacy and security of our
          users. This Privacy Policy explains how we collect, use, store, and protect information
          when you use the Deenora Management System, website, mobile application, and related
          services.
        </p>
        <p className="p-4 bg-[#EFF6FF] border border-blue-200/80 rounded-2xl text-[#1E3A8A] font-bold">
          By using Deenora, you agree to the practices described in this Privacy Policy.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
          দীনোরা (“আমরা”, “আমাদের”, অথবা “আমাদেরকে”) আমাদের ব্যবহারকারীদের গোপনীয়তা এবং নিরাপত্তা রক্ষায়
          সম্পূর্ণ প্রতিশ্রুতিবদ্ধ। আপনি যখন দীনোরা ম্যানেজমেন্ট সিস্টেম, ওয়েবসাইট, মোবাইল অ্যাপ্লিকেশন এবং
          সংশ্লিষ্ট সার্ভিসসমূহ ব্যবহার করেন, তখন আমরা কীভাবে তথ্য সংগ্রহ, ব্যবহার, সংরক্ষণ এবং সুরক্ষিত করি তা
          এই প্রাইভেসী পলিসির মাধ্যমে ব্যাখ্যা করা হয়েছে।
        </p>
        <p className="p-4 bg-[#EFF6FF] border border-blue-200/80 rounded-2xl text-[#1E3A8A] font-bold">
          দীনোরা ব্যবহারের মাধ্যমে, আপনি এই প্রাইভেসী পলিসিতে বর্ণিত নীতিমালার সাথে একমত পোষণ করছেন।
        </p>
      </div>
    ),
  },
  {
    id: 'collection',
    icon: FileText,
    tocEn: 'Information We Collect',
    tocBn: 'আমরা যেসব তথ্য সংগ্রহ করি',
    titleEn: '1. Information We Collect',
    titleBn: '১. আমরা যেসব তথ্য সংগ্রহ করি',
    contentEn: (
      <div className="space-y-6">
        <p>Depending on how you use Deenora, we may collect the following information:</p>
        <div className="space-y-4">
          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            Institution Information
          </h4>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Institution name</li>
            <li>Institution address</li>
            <li>Contact information</li>
            <li>Institution type</li>
            <li>Administrative information</li>
          </ul>

          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            User Information
          </h4>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Name</li>
            <li>Phone number</li>
            <li>Email address</li>
            <li>Profile information</li>
            <li>Login and authentication information</li>
          </ul>

          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            Student and Academic Information
          </h4>
          <p className="text-sm text-slate-500">
            Institutions using Deenora may enter and manage information such as:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Student name and ID</li>
            <li>Guardian information</li>
            <li>Class and academic information</li>
            <li>Attendance records</li>
            <li>Examination and result information</li>
            <li>Fee and payment records</li>
            <li>Academic records</li>
          </ul>

          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            Communication Information
          </h4>
          <p className="text-sm text-slate-500">
            When communication features are used, we may process:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Phone numbers</li>
            <li>SMS information</li>
            <li>Voice broadcast information</li>
            <li>WhatsApp-related communication data, where applicable</li>
          </ul>
        </div>
      </div>
    ),
    contentBn: (
      <div className="space-y-6">
        <p>
          আপনি দীনোরা কীভাবে ব্যবহার করছেন তার উপর ভিত্তি করে আমরা নিম্নোক্ত তথ্যসমূহ সংগ্রহ করতে পারি:
        </p>
        <div className="space-y-4">
          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            প্রতিষ্ঠানের তথ্য
          </h4>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>প্রতিষ্ঠানের নাম</li>
            <li>প্রতিষ্ঠানের ঠিকানা</li>
            <li>যোগাযোগের তথ্য</li>
            <li>প্রতিষ্ঠানের ধরণ</li>
            <li>প্রশাসনিক তথ্য</li>
          </ul>

          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            ব্যবহারকারীর তথ্য
          </h4>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>নাম</li>
            <li>ফোন নম্বর</li>
            <li>ইমেইল ঠিকানা</li>
            <li>প্রোফাইলের বিবরণ</li>
            <li>লগইন এবং অথেন্টিকেশন সংক্রান্ত তথ্য</li>
          </ul>

          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            শিক্ষার্থী এবং একাডেমিক তথ্য
          </h4>
          <p className="text-sm text-slate-500">
            দীনোরা ব্যবহারকারী প্রতিষ্ঠানসমূহ নিম্নোক্ত তথ্যসমূহ সিস্টেমে যুক্ত বা পরিচালনা করতে পারেন:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>শিক্ষার্থীর নাম এবং আইডি</li>
            <li>অভিভাবকের তথ্য</li>
            <li>শ্রেণী এবং একাডেমিক তথ্য</li>
            <li>উপস্থিতির রেকর্ড</li>
            <li>পরীক্ষা এবং ফলাফল সংক্রান্ত তথ্য</li>
            <li>ফি এবং পেমেন্ট সংক্রান্ত রেকর্ড</li>
            <li>অন্যান্য একাডেমিক রেকর্ড</li>
          </ul>

          <h4 className="font-bold text-slate-900 border-l-4 border-[#2563EB] pl-3">
            যোগাযোগ সংক্রান্ত তথ্য
          </h4>
          <p className="text-sm text-slate-500">
            যখন আমাদের যোগাযোগের ফিচারসমূহ ব্যবহার করা হয়, তখন আমরা প্রক্রিয়াজাত করতে পারি:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>ফোন নম্বর</li>
            <li>এসএমএস (SMS) সংক্রান্ত তথ্য</li>
            <li>ভয়েস ব্রডকাস্টের তথ্য</li>
            <li>ক্ষেত্রবিশেষে হোয়াটসঅ্যাপ সংক্রান্ত যোগাযোগের ডাটা</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'usage',
    icon: Database,
    tocEn: 'How We Use Information',
    tocBn: 'তথ্য কীভাবে ব্যবহার করা হয়',
    titleEn: '2. How We Use Information',
    titleBn: '২. তথ্য কীভাবে ব্যবহার করা হয়',
    contentEn: (
      <div className="space-y-4">
        <p>We use collected information to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Provide and operate Deenora services</li>
          <li>
            Manage students, teachers, classes, attendance, fees, exams, and academic records
          </li>
          <li>Provide communication services such as SMS and voice notifications</li>
          <li>Authenticate users and secure accounts</li>
          <li>Improve system performance and user experience</li>
          <li>Provide technical support</li>
          <li>Detect and prevent fraud, abuse, and security threats</li>
          <li>Comply with applicable legal requirements</li>
        </ul>
        <p className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 font-bold text-slate-900">
          We do not sell users&apos; personal information to third parties.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>আমরা সংগৃহীত তথ্য নিম্নোক্ত উদ্দেশ্যে ব্যবহার করি:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>দীনোরা সার্ভিসসমূহ প্রদান এবং পরিচালনা করতে</li>
          <li>শিক্ষার্থী, শিক্ষক, ক্লাস, উপস্থিতি, ফি, পরীক্ষা এবং একাডেমিক রেকর্ডসমূহ পরিচালনা করতে</li>
          <li>যোগাযোগ সেবা যেমন এসএমএস (SMS) এবং ভয়েস নোটিফিকেশন প্রদান করতে</li>
          <li>ব্যবহারকারীদের পরিচয় যাচাই (Authenticate) এবং অ্যাকাউন্ট সুরক্ষিত করতে</li>
          <li>সিস্টেমের কার্যকারিতা ও ব্যবহারকারীর অভিজ্ঞতা উন্নত করতে</li>
          <li>কারিগরি সহায়তা প্রদান করতে</li>
          <li>জালিয়াতি, অপব্যবহার এবং নিরাপত্তা হুমকি সনাক্ত ও প্রতিরোধ করতে</li>
          <li>প্রযোজ্য আইনি প্রয়োজনীয়তা মেনে চলতে</li>
        </ul>
        <p className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 font-bold text-slate-900">
          আমরা ব্যবহারকারীদের ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি করি না।
        </p>
      </div>
    ),
  },
  {
    id: 'ownership',
    icon: UserCheck,
    tocEn: 'Data Ownership',
    tocBn: 'ডাটার মালিকানা',
    titleEn: '3. Data Ownership',
    titleBn: '৩. ডাটার মালিকানা',
    contentEn: (
      <div className="space-y-4">
        <p>
          The institution or organization that uses Deenora is generally responsible for the data
          it enters into the system.
        </p>
        <p>
          Deenora provides the technology and infrastructure to help institutions manage their data.
          Institutions are responsible for ensuring that the information they collect and manage
          through Deenora is collected and used lawfully.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>
          দীনোরা ব্যবহারকারী শিক্ষাপ্রতিষ্ঠান বা সংস্থা সাধারণত সিস্টেমে প্রবেশ করানো ডাটার জন্য সম্পূর্ণ
          দায়িত্বশীল।
        </p>
        <p>
          দীনোরা প্রতিষ্ঠানগুলোকে তাদের ডাটা পরিচালনা করতে প্রয়োজনীয় প্রযুক্তি এবং অবকাঠামো সরবরাহ করে
          থাকে। দীনোরার মাধ্যমে তারা যে তথ্য সংগ্রহ এবং পরিচালনা করছে তা আইনানুগভাবে করা হচ্ছে কিনা তা
          নিশ্চিত করার দায়িত্ব সংশ্লিষ্ট প্রতিষ্ঠানের।
        </p>
      </div>
    ),
  },
  {
    id: 'security',
    icon: Lock,
    tocEn: 'Data Security',
    tocBn: 'ডাটার নিরাপত্তা',
    titleEn: '4. Data Security',
    titleBn: '৪. ডাটার নিরাপত্তা',
    contentEn: (
      <div className="space-y-4">
        <p>We take reasonable technical and organizational measures to protect information from:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Unauthorized access</li>
          <li>Unauthorized modification</li>
          <li>Loss</li>
          <li>Misuse</li>
          <li>Disclosure</li>
        </ul>
        <p className="text-sm text-slate-500 italic">
          However, no online system can guarantee absolute security.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>
          আমরা নিম্নোক্ত বিষয়গুলো থেকে তথ্য সুরক্ষিত রাখতে প্রয়োজনীয় কারিগরি এবং সাংগঠনিক পদক্ষেপ গ্রহণ
          করি:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>অননুমোদিত অ্যাক্সেস</li>
          <li>অননুমোদিত পরিবর্তন</li>
          <li>তথ্য হারিয়ে যাওয়া</li>
          <li>অপব্যবহার</li>
          <li>তথ্য ফাঁস হওয়া</li>
        </ul>
        <p className="text-sm text-slate-500 italic">
          তবে, কোনো অনলাইন সিস্টেমই শতভাগ নিরাপত্তার নিশ্চয়তা দিতে পারে না।
        </p>
      </div>
    ),
  },
  {
    id: 'third_party',
    icon: Globe,
    tocEn: 'Third-Party Services',
    tocBn: 'তৃতীয় পক্ষের সেবাসমূহ',
    titleEn: '5. Third-Party Services',
    titleBn: '৫. তৃতীয় পক্ষের সেবাসমূহ',
    contentEn: (
      <div className="space-y-4">
        <p>Deenora may use trusted third-party service providers for services such as:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Cloud hosting and database infrastructure</li>
          <li>Authentication</li>
          <li>SMS delivery</li>
          <li>Voice communication</li>
          <li>Payment processing</li>
          <li>Analytics and system monitoring</li>
        </ul>
        <p>
          These service providers may process information only as necessary to provide their
          services and are expected to maintain appropriate security measures.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>দীনোরা বিশ্বস্ত তৃতীয় পক্ষের সার্ভিস প্রোভাইডারদের ব্যবহার করতে পারে যেমন:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>ক্লাউড হোস্টিং এবং ডাটাবেজ অবকাঠামো</li>
          <li>অথেন্টিকেশন (Authentication)</li>
          <li>এসএমএস (SMS) ডেলিভারি</li>
          <li>ভয়েস কমিউনিকেশন</li>
          <li>পেমেন্ট প্রসেসিং</li>
          <li>অ্যানালিটিক্স এবং সিস্টেম মনিটরিং</li>
        </ul>
        <p>
          এই সার্ভিস প্রোভাইডাররা কেবল তাদের নির্দিষ্ট সেবা প্রদানের জন্য প্রয়োজনীয় তথ্য প্রক্রিয়াজাত করতে
          পারে এবং তারা উপযুক্ত নিরাপত্তা ব্যবস্থা বজায় রাখবে বলে প্রত্যাশা করা হয়।
        </p>
      </div>
    ),
  },
  {
    id: 'retention',
    icon: Clock,
    tocEn: 'Data Retention',
    tocBn: 'ডাটা সংরক্ষণ',
    titleEn: '6. Data Retention',
    titleBn: '৬. ডাটা সংরক্ষণ',
    contentEn: (
      <div className="space-y-4">
        <p>We retain information for as long as necessary to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Provide our services</li>
          <li>Maintain user accounts</li>
          <li>Fulfill contractual or legal obligations</li>
          <li>Resolve disputes</li>
          <li>Enforce our agreements</li>
        </ul>
        <p>
          When data is no longer required, it may be deleted or securely removed in accordance with
          our policies and applicable requirements.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>আমরা প্রয়োজনীয় সময় পর্যন্ত তথ্য সংরক্ষণ করি যাতে:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>আমাদের সার্ভিসসমূহ প্রদান করতে পারি</li>
          <li>ব্যবহারকারীর অ্যাকাউন্ট সচল রাখতে পারি</li>
          <li>চুক্তিভিত্তিক বা আইনি বাধ্যবাধকতা পূরণ করতে পারি</li>
          <li>বিরোধ নিষ্পত্তি করতে পারি</li>
          <li>আমাদের চুক্তি বাস্তবায়ন করতে পারি</li>
        </ul>
        <p>
          যখন কোনো ডাটার আর প্রয়োজন থাকবে না, তখন আমাদের নীতিমালা এবং প্রযোজ্য নিয়মানুযায়ী তা মুছে ফেলা বা
          সুরক্ষিতভাবে অপসারন করা হতে পারে।
        </p>
      </div>
    ),
  },
  {
    id: 'user_rights',
    icon: ShieldAlert,
    tocEn: 'User Rights',
    tocBn: 'ব্যবহারকারীর অধিকার',
    titleEn: '7. User Rights',
    titleBn: '৭. ব্যবহারকারীর অধিকার',
    contentEn: (
      <div className="space-y-4">
        <p>
          Depending on applicable laws and the user&apos;s relationship with the institution, users
          may have rights to:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Access their personal information</li>
          <li>Request correction of inaccurate information</li>
          <li>Request deletion of information where applicable</li>
          <li>Request information about how data is processed</li>
        </ul>
        <p className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-sm">
          Requests related to student or institution data may need to be directed to the relevant
          institution administrator.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>
          প্রযোজ্য আইন এবং প্রতিষ্ঠানের সাথে ব্যবহারকারীর সম্পর্কের উপর ভিত্তি করে ব্যবহারকারীদের নিম্নোক্ত
          অধিকার থাকতে পারে:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>তাদের ব্যক্তিগত তথ্যে অ্যাক্সেস পাওয়া</li>
          <li>ভুল বা নির্ভুল নয় এমন তথ্য সংশোধনের অনুরোধ করা</li>
          <li>প্রযোজ্য ক্ষেত্রে তথ্য মুছে ফেলার অনুরোধ করা</li>
          <li>ডাটা কীভাবে প্রক্রিয়াজাত করা হচ্ছে সে সম্পর্কে তথ্য জানার অনুরোধ করা</li>
        </ul>
        <p className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-sm">
          শিক্ষার্থী বা প্রাতিষ্ঠানিক ডাটা সম্পর্কিত অনুরোধসমূহ সংশ্লিষ্ট প্রতিষ্ঠানের প্রশাসকের (Admin) মাধ্যমে
          প্রেরণ করতে হতে পারে।
        </p>
      </div>
    ),
  },
  {
    id: 'children',
    icon: Users,
    tocEn: "Children's Privacy",
    tocBn: 'শিশুদের গোপনীয়তা',
    titleEn: "8. Children's Privacy",
    titleBn: '৮. শিশুদের গোপনীয়তা',
    contentEn: (
      <div className="space-y-4">
        <p>
          Deenora may be used by educational institutions that manage information about students,
          including minors.
        </p>
        <p>
          Deenora does not intentionally collect children&apos;s information for independent
          commercial purposes. Student information is entered and managed by authorized educational
          institutions for legitimate educational and administrative purposes.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>
          দীনোরা শিক্ষাপ্রতিষ্ঠানসমূহ দ্বারা ব্যবহৃত হতে পারে যা নাবালকসহ শিক্ষার্থীদের তথ্য পরিচালনা করে।
        </p>
        <p>
          দীনোরা কোনো স্বাধীন বাণিজ্যিক উদ্দেশ্যে ইচ্ছাকৃতভাবে শিশুদের তথ্য সংগ্রহ করে না। শিক্ষার্থীদের তথ্য
          শুধুমাত্র অনুমোদিত শিক্ষাপ্রতিষ্ঠানসমূহ দ্বারা বৈধ শিক্ষামূলক এবং প্রশাসনিক উদ্দেশ্যে সিস্টেমে যুক্ত ও
          পরিচালনা করা হয়।
        </p>
      </div>
    ),
  },
  {
    id: 'cookies',
    icon: Globe,
    tocEn: 'Cookies & Technologies',
    tocBn: 'কুকিজ এবং অনুরূপ প্রযুক্তি',
    titleEn: '9. Cookies and Similar Technologies',
    titleBn: '৯. কুকিজ এবং অনুরূপ প্রযুক্তি',
    contentEn: (
      <div className="space-y-4">
        <p>Our website and services may use cookies and similar technologies to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Maintain login sessions</li>
          <li>Improve functionality</li>
          <li>Understand service usage</li>
          <li>Improve security and performance</li>
        </ul>
        <p>Users may manage cookies through their browser settings.</p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>আমাদের ওয়েবসাইট এবং সেবাসমূহ নিম্নোক্ত উদ্দেশ্যে কুকিজ এবং অনুরূপ প্রযুক্তি ব্যবহার করতে পারে:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>লগইন সেশন সক্রিয় রাখতে</li>
          <li>কার্যকারিতা বৃদ্ধি করতে</li>
          <li>সার্ভিসের ব্যবহার বুঝতে</li>
          <li>নিরাপত্তা এবং কর্মদক্ষতা উন্নত করতে</li>
        </ul>
        <p>ব্যবহারকারীরা তাদের ব্রাউজার সেটিংসের মাধ্যমে কুকিজ পরিচালনা করতে পারেন।</p>
      </div>
    ),
  },
  {
    id: 'account_security',
    icon: Lock,
    tocEn: 'Account Security',
    tocBn: 'অ্যাকাউন্টের নিরাপত্তা',
    titleEn: '10. Account Security',
    titleBn: '১০. অ্যাকাউন্টের নিরাপত্তা',
    contentEn: (
      <div className="space-y-4">
        <p>
          Users are responsible for maintaining the confidentiality of their login credentials and
          should immediately notify the relevant administrator or Deenora support team if they
          believe their account has been accessed without authorization.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>
          ব্যবহারকারীরা তাদের লগইন তথ্যের (Credentials) গোপনীয়তা বজায় রাখার জন্য সম্পূর্ণ দায়ী এবং তারা যদি
          বিশ্বাস করেন যে তাদের অনুমতি ছাড়া অ্যাকাউন্টে প্রবেশ করা হয়েছে, তবে অবিলম্বে সংশ্লিষ্ট এডমিন বা
          দীনোরা সাপোর্ট টিমকে অবহিত করা উচিত।
        </p>
      </div>
    ),
  },
  {
    id: 'changes',
    icon: Shield,
    tocEn: 'Changes to Policy',
    tocBn: 'প্রাইভেসী পলিসির পরিবর্তন',
    titleEn: '11. Changes to This Privacy Policy',
    titleBn: '১১. প্রাইভেসী পলিসির পরিবর্তন',
    contentEn: (
      <div className="space-y-4">
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our services,
          technology, or legal requirements.
        </p>
        <p>
          Any updates will be published on this page with a revised “Last Updated” date.
        </p>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>
          আমাদের সেবা, প্রযুক্তি বা আইনি প্রয়োজনীয়তার পরিবর্তনের সাথে সামঞ্জস্য রেখে আমরা সময়ে সময়ে এই
          প্রাইভেসী পলিসি আপডেট করতে পারি।
        </p>
        <p>
          যেকোনো পরিবর্তন এই পৃষ্ঠায় একটি সংশোধিত “Last Updated” তারিখসহ প্রকাশ করা হবে।
        </p>
      </div>
    ),
  },
  {
    id: 'contact',
    icon: Mail,
    tocEn: 'Contact Us',
    tocBn: 'যোগাযোগ করুন',
    titleEn: '12. Contact Us',
    titleBn: '১২. যোগাযোগ করুন',
    contentEn: (
      <div className="space-y-4">
        <p>
          If you have any questions or concerns about this Privacy Policy or the handling of your
          information, please contact us through the official Deenora support channels.
        </p>
        <div className="bg-[#F0F7FF] p-6 rounded-3xl border border-blue-100 space-y-4">
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">
              Deenora Management System
            </p>
            <div className="flex items-center gap-2 text-[#2563EB] font-bold text-base">
              <Globe size={16} />
              <a
                href="https://www.facebook.com/share/1JcpZNLpJs/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Deenora Official Facebook Page
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-800">
            <Mail className="text-[#2563EB] w-6 h-6 shrink-0" />
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Email Address
              </p>
              <a
                href={DEENORA_CONTACT.emailHref}
                className="font-bold text-lg text-[#2563EB] hover:underline break-all"
              >
                {DEENORA_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    ),
    contentBn: (
      <div className="space-y-4">
        <p>
          এই প্রাইভেসী পলিসি বা আপনার তথ্যের ব্যবস্থাপনা নিয়ে কোনো প্রশ্ন বা উদ্বেগ থাকলে, দয়া করে দীনোরার
          অফিশিয়াল সাপোর্ট চ্যানেলের মাধ্যমে আমাদের সাথে যোগাযোগ করুন।
        </p>
        <div className="bg-[#F0F7FF] p-6 rounded-3xl border border-blue-100 space-y-4">
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">
              দীনোরা ম্যানেজমেন্ট সিস্টেম
            </p>
            <div className="flex items-center gap-2 text-[#2563EB] font-bold text-base">
              <Globe size={16} />
              <a
                href="https://www.facebook.com/share/1JcpZNLpJs/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                দীনোরা অফিশিয়াল ফেসবুক পেজ
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-800">
            <Mail className="text-[#2563EB] w-6 h-6 shrink-0" />
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                ইমেইল এড্রেস
              </p>
              <a
                href={DEENORA_CONTACT.emailHref}
                className="font-bold text-lg text-[#2563EB] hover:underline break-all"
              >
                {DEENORA_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

interface PrivacyPolicyPageProps {
  lang?: Language;
  onChangeLang?: (lang: Language) => void;
  onNavigateHome: () => void;
}

export function PrivacyPolicyPage({
  lang: controlledLang,
  onChangeLang,
  onNavigateHome,
}: PrivacyPolicyPageProps) {
  const [internalLang, setInternalLang] = useState<Language>(controlledLang ?? 'bn');
  const [activeSection, setActiveSection] = useState<string>('intro');

  const lang = controlledLang ?? internalLang;
  const setLang = (next: Language) => {
    setInternalLang(next);
    onChangeLang?.(next);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Privacy Policy — Deenora (দিনোরা / দ্বীনোরা)'
        : 'প্রাইভেসী পলিসি — Deenora (দিনোরা / দ্বীনোরা)';

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://tech.deenora.app/privacy';

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = 'https://tech.deenora.app/privacy';
    }
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    PRIVACY_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const isEn = lang === 'en';

  const handleJump = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl py-3.5 border-b border-blue-100/80 shadow-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-[#F8FBFF] px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:border-blue-300 hover:text-[#2563EB] transition-all cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>{isEn ? 'Back to Home' : 'হোমে ফিরে যান'}</span>
            </a>

            <div className="hidden sm:block">
              <DeenoraLogo
                brandName={isEn ? 'Deenora' : 'দ্বীনোরা'}
                tagline={isEn ? 'Smart Education Platform' : 'স্মার্ট শিক্ষা ব্যবস্থাপনা'}
                priority
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLang(isEn ? 'bn' : 'en')}
            className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-blue-50 hover:text-[#1E3A8A] text-slate-800 text-xs font-bold tracking-wider transition-all uppercase cursor-pointer border border-slate-200/70"
          >
            {isEn ? 'বাংলা সংস্করণ' : 'English Version'}
          </button>
        </div>
      </nav>

      {/* Hero Header */}
      <div className="pt-14 pb-12 sm:pt-20 sm:pb-16 bg-gradient-to-b from-[#EFF6FF]/75 to-transparent relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[560px] rounded-full bg-blue-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto px-4 sm:px-6 max-w-5xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFF6FF] border border-blue-200/70 text-[#2563EB] font-bold text-xs tracking-wider uppercase mb-5"
          >
            <Shield size={14} />
            <span>{isEn ? 'Security & Trust' : 'নিরাপত্তা ও বিশ্বাস'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            {isEn ? 'Privacy Policy' : 'প্রাইভেসী পলিসি'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-base sm:text-lg text-slate-700 font-semibold max-w-2xl mx-auto leading-relaxed"
          >
            {isEn
              ? 'Last updated: July 21, 2026. Learn how we store, secure, and manage your data with extreme priority.'
              : 'সর্বশেষ পরিমার্জন: ২১ জুলাই, ২০২৬। জানুন কীভাবে আমরা সর্বোচ্চ সতর্কতায় আপনার প্রাতিষ্ঠানিক তথ্য সংরক্ষণ ও পরিচালনা করি।'}
          </motion.p>
        </div>
      </div>

      {/* Main Content + TOC */}
      <main className="mx-auto w-full px-4 sm:px-6 pb-24 max-w-6xl flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Sidebar TOC */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-1.5">
              <h2 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest px-3 mb-3">
                {isEn ? 'TOC / NAVIGATION' : 'সূচিপত্র / অধ্যায় সমূহ'}
              </h2>
              <div className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
                {PRIVACY_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleJump(sec.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-2xl text-left transition-all font-bold text-sm cursor-pointer ${
                        isActive
                          ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-600/20'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={17}
                          className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`}
                        />
                        <span className="truncate">{isEn ? sec.tocEn : sec.tocBn}</span>
                      </div>
                      <ChevronRight
                        size={16}
                        className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-tr from-slate-900 to-slate-800 p-6 rounded-3xl text-white shadow-xl space-y-3.5">
              <h3 className="font-display font-bold text-lg">
                {isEn ? 'Need Assistance?' : 'সহায়তা প্রয়োজন?'}
              </h3>
              <p className="text-xs text-slate-300 font-medium leading-relaxed">
                {isEn
                  ? "We are always ready to answer any questions or inquiries about your institution's privacy compliance."
                  : 'আপনার প্রতিষ্ঠানের তথ্য বা সিকিউরিটি পলিসি নিয়ে যেকোনো প্রশ্ন থাকলে আমাদের সাপোর্ট টিম প্রস্তুত আছে।'}
              </p>
              <div className="pt-1">
                <a
                  href={DEENORA_CONTACT.emailHref}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all"
                >
                  <Mail size={14} />
                  <span>{DEENORA_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Policy Sections */}
          <div className="lg:col-span-8 space-y-8">
            {PRIVACY_SECTIONS.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <motion.section
                  key={sec.id}
                  id={sec.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: Math.min(idx * 0.03, 0.2) }}
                  className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl border border-slate-200/80 shadow-xs space-y-6 scroll-mt-24"
                >
                  <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                    <div className="w-12 h-12 bg-[#EFF6FF] rounded-2xl flex items-center justify-center text-[#2563EB] shrink-0">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h2 className="font-display text-xl md:text-2xl font-extrabold text-slate-900 leading-tight">
                        {isEn ? sec.titleEn : sec.titleBn}
                      </h2>
                      <p className="text-xs text-slate-400 font-bold tracking-wider mt-0.5 uppercase">
                        {isEn ? `Section ${idx + 1}` : `অধ্যায় ${idx + 1}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-slate-600 font-medium leading-relaxed text-[15px] sm:text-base space-y-4">
                    {isEn ? sec.contentEn : sec.contentBn}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-8">
        <div className="mx-auto px-4 sm:px-6 max-w-6xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-bold text-slate-400">
            © 2026 Deenora Tech. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-sm font-bold text-slate-500">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="hover:text-[#2563EB] transition-colors"
            >
              {isEn ? 'Home' : 'হোম'}
            </a>
            <span aria-hidden="true">•</span>
            <a href={DEENORA_CONTACT.emailHref} className="hover:text-[#2563EB] transition-colors">
              {isEn ? 'Support' : 'সাপোর্ট'}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PrivacyPolicyPage;
