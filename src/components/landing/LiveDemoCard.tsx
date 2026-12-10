import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  KeyRound,
  Mail,
  MessageCircle,
  PhoneCall,
  Smartphone,
} from 'lucide-react';
import { DEENORA_CONTACT, type Language } from '../../data/landingContent';
import { trackOutboundClick } from '../../utils/analytics';
import { AlpanaCornerAccent } from './BanglaHeritageMotifs';

interface LiveDemoCardProps {
  lang: Language;
  selectedPackage?: string | null;
}

export function LiveDemoCard({ lang, selectedPackage }: LiveDemoCardProps) {
  const isBn = lang === 'bn';
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);

  const handleCopy = async (field: 'email' | 'password', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2000);
  };

  const whatsappHref = selectedPackage
    ? `https://wa.me/${DEENORA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        `আসসালামু আলাইকুম দ্বীনোরা টিম, আমি ${selectedPackage} প্যাকেজ এবং ডেমো সম্পর্কে জানতে চাই।`
      )}`
    : DEENORA_CONTACT.whatsappHref;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 deenora-card-shadow space-y-5">
      <AlpanaCornerAccent className="pointer-events-none absolute right-0 top-0 h-28 w-28 text-[#2563EB]" />
      {/* Header */}
      <div className="relative border-b border-slate-100 pb-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          {isBn ? 'তাৎক্ষণিক লাইভ ডেমো' : 'Instant Live Demo'}
        </p>
        <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
          {isBn ? 'ডেমো দেখতে এখানে লগইন করুন' : 'Log In Here to Explore the Demo'}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {isBn
            ? 'কোনো ফর্ম পূরণ করতে হবে না—সরাসরি অ্যান্ড্রয়েড অ্যাপ অথবা ওয়েব অ্যাপে নিচের ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করুন।'
            : 'No form needed—open the Android app or web portal and sign in directly using the demo credentials below.'}
        </p>
        {selectedPackage && (
          <p className="mt-2.5 text-xs font-semibold text-[#2563EB] tabular-bengali">
            {isBn ? 'নির্বাচিত প্যাকেজ' : 'Selected Package'}: {selectedPackage}
          </p>
        )}
      </div>

      {/* App & Web Portal Access Links */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-slate-500">
          {isBn ? 'অ্যাপ অথবা ওয়েব পোর্টাল ওপেন করুন' : 'Open App or Web Portal'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={DEENORA_CONTACT.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-2xl bg-[#2563EB] px-4 py-3.5 text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <Smartphone className="h-5 w-5 text-white" />
              </span>
              <div className="min-w-0 text-left">
                <p className="text-[11px] font-medium text-blue-100 leading-none">Google Play</p>
                <p className="mt-1 font-display text-sm font-bold text-white leading-tight truncate">
                  {isBn ? 'অ্যান্ড্রয়েড অ্যাপ' : 'Android App'}
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-blue-100 group-hover:text-white transition-colors" />
          </a>

          <a
            href={DEENORA_CONTACT.webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackOutboundClick('demo_click', {
                label: 'live_demo_web_portal',
                location: 'live_demo_card',
                url: DEENORA_CONTACT.webAppUrl,
              })
            }
            className="group flex items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-[#F0F7FF] px-4 py-3.5 text-[#1E3A8A] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-xs">
                <Globe className="h-5 w-5" />
              </span>
              <div className="min-w-0 text-left">
                <p className="text-[11px] font-medium text-slate-500 leading-none">Web Portal</p>
                <p className="mt-1 font-display text-sm font-bold text-[#0F172A] leading-tight truncate">
                  deenora.app
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-[#2563EB]" />
          </a>
        </div>
      </div>

      {/* Demo Login Credentials Box */}
      <div className="rounded-2xl border border-blue-100 bg-[#F8FBFF] p-4 sm:p-5 space-y-3">
        <p className="text-xs font-bold text-[#1E3A8A]">
          {isBn ? 'ডেমো লগইন তথ্য (ক্লিক করে কপি করুন)' : 'Demo Login Credentials (Click to Copy)'}
        </p>

        {/* Email Row */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-100/90 bg-white px-3.5 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
              <Mail className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-500">
                {isBn ? 'ইমেইল (Email)' : 'Email'}
              </p>
              <p className="font-mono text-sm sm:text-[15px] font-bold text-[#0F172A] truncate">
                {DEENORA_CONTACT.demoEmail}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('email', DEENORA_CONTACT.demoEmail)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              copiedField === 'email'
                ? 'bg-emerald-600 text-white'
                : 'border border-blue-200 bg-[#F8FBFF] text-[#1E3A8A] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white'
            }`}
          >
            {copiedField === 'email' ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{isBn ? 'কপি' : 'Copy'}</span>
              </>
            )}
          </button>
        </div>

        {/* Password Row */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-100/90 bg-white px-3.5 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
              <KeyRound className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-500">
                {isBn ? 'পাসওয়ার্ড (Password)' : 'Password'}
              </p>
              <p className="font-mono text-sm sm:text-[15px] font-bold text-[#0F172A] tracking-wider">
                {DEENORA_CONTACT.demoPassword}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('password', DEENORA_CONTACT.demoPassword)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              copiedField === 'password'
                ? 'bg-emerald-600 text-white'
                : 'border border-blue-200 bg-[#F8FBFF] text-[#1E3A8A] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white'
            }`}
          >
            {copiedField === 'password' ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{isBn ? 'কপি' : 'Copy'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Direct Support & Question Callout */}
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 space-y-3">
        <p className="text-xs sm:text-sm font-semibold text-slate-800 text-center">
          {isBn
            ? 'যেকোনো প্রশ্ন থাকলে সরাসরি আমাদের জানান'
            : 'Have any questions? Reach out to us directly'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackOutboundClick('whatsapp_click', {
                label: 'live_demo_whatsapp',
                location: 'live_demo_card',
                url: whatsappHref,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{isBn ? 'WhatsApp-এ মেসেজ দিন' : 'Chat on WhatsApp'}</span>
          </a>

          <a
            href={DEENORA_CONTACT.phoneHref}
            onClick={() =>
              trackOutboundClick('call_click', {
                label: 'live_demo_phone',
                location: 'live_demo_card',
                url: DEENORA_CONTACT.phoneHref,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:border-blue-400 hover:bg-[#F8FBFF] transition-colors tabular-bengali"
          >
            <PhoneCall className="h-4 w-4 shrink-0 text-[#2563EB]" />
            <span>{isBn ? 'কল করুন: ০১৬২৯-৭৮০২৯৭' : 'Call: +880 1629-780297'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
