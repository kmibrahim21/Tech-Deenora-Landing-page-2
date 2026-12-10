import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  BarChart3,
  Bell,
  Building2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Users,
} from 'lucide-react';
import type { Language } from '../../data/landingContent';
import { mountHeroScene } from './hero3d/mountHeroScene';
import type { FloatingPropId } from './hero3d/props';

type BackdropMode = 'idle' | 'three' | 'static';

export interface HeroThreeBackdropProps {
  heroSectionRef: RefObject<HTMLElement | null>;
  stageSlotRef: RefObject<HTMLDivElement | null>;
  lang: Language;
  showPropLabels: boolean;
}

interface PropCalloutSpec {
  id: FloatingPropId;
  valueBn: string;
  valueEn: string;
  labelBn: string;
  labelEn: string;
  subBn: string;
  subEn: string;
  tagBn: string;
  tagEn: string;
  accentBg: string;
  accentText: string;
}

const PROP_CALLOUTS: PropCalloutSpec[] = [
  {
    id: 'idCard',
    valueBn: '৪৮,৬৪০+',
    valueEn: '48,640+',
    labelBn: 'মোট শিক্ষার্থী',
    labelEn: 'Total Students',
    subBn: 'নিয়মিত ডিজিটাল রেকর্ড · ২,২৫২+ মোট শিক্ষক',
    subEn: 'Active digital records · 2,252+ Teachers',
    tagBn: 'সারা দেশ',
    tagEn: 'Nationwide',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#1D4ED8]',
  },
  {
    id: 'megaphone',
    valueBn: '৯৮.৪%',
    valueEn: '98.4%',
    labelBn: 'অভিভাবক নোটিফিকেশন',
    labelEn: 'Guardian Alerts',
    subBn: 'হিফজ ও সবক আপডেট ৯২.৮% · স্বয়ংক্রিয় SMS',
    subEn: 'Hifz & Sabak sync 92.8% · Auto SMS',
    tagBn: 'লাইভ সিস্টেম',
    tagEn: 'Live System',
    accentBg: 'bg-sky-50',
    accentText: 'text-[#0369A1]',
  },
  {
    id: 'chart',
    valueBn: 'গড় ৯৬.২%',
    valueEn: 'Avg 96.2%',
    labelBn: 'দৈনিক উপস্থিতি',
    labelEn: 'Daily Attendance',
    subBn: 'দৈনিক সক্রিয় প্রতিষ্ঠান ও উপস্থিতি (শনি–বৃহঃ)',
    subEn: 'Daily active institutions (Sat–Thu)',
    tagBn: 'রিপোর্ট',
    tagEn: 'Live Rate',
    accentBg: 'bg-blue-50',
    accentText: 'text-[#2563EB]',
  },
  {
    id: 'phone',
    valueBn: '৪৯২+ টি',
    valueEn: '492+',
    labelBn: 'মোট প্রতিষ্ঠান',
    labelEn: 'Total Institutions',
    subBn: 'মাদ্রাসা, স্কুল ও কোচিং · দৈনিক অ্যাপ সক্রিয়',
    subEn: 'Madrasah, School & Coaching · Daily App',
    tagBn: 'সক্রিয়',
    tagEn: 'Active',
    accentBg: 'bg-indigo-50',
    accentText: 'text-[#1E3A8A]',
  },
];

function PropBadgeIcon({ id }: { id: FloatingPropId }) {
  switch (id) {
    case 'idCard':
      return <Users className="h-3.5 w-3.5 shrink-0" />;
    case 'megaphone':
      return <Bell className="h-3.5 w-3.5 shrink-0" />;
    case 'chart':
      return <BarChart3 className="h-3.5 w-3.5 shrink-0" />;
    case 'phone':
      return <Building2 className="h-3.5 w-3.5 shrink-0" />;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function HeroThreeBackdrop({
  heroSectionRef,
  stageSlotRef,
  lang,
  showPropLabels,
}: HeroThreeBackdropProps) {
  const isBn = lang === 'bn';
  const [mode, setMode] = useState<BackdropMode>('idle');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [expandedPropId, setExpandedPropId] = useState<FloatingPropId | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propElementRefs = useRef<Partial<Record<FloatingPropId, HTMLElement | null>>>({});

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(motionMq.matches);
    syncMotion();

    // Use the exact same 3D Three.js scene on both desktop and mobile whenever WebGL is supported (never show video)
    setMode(hasWebGLSupport() ? 'three' : 'static');

    motionMq.addEventListener('change', syncMotion);
    return () => {
      motionMq.removeEventListener('change', syncMotion);
    };
  }, []);

  useEffect(() => {
    if (mode !== 'three') return;
    const canvas = canvasRef.current;
    const heroSection = heroSectionRef.current;
    if (!canvas || !heroSection) return;

    let cleanedUp = false;
    let sceneCleanup: (() => void) | null = null;

    mountHeroScene({
      canvas,
      heroSection,
      stageSlot: stageSlotRef.current,
      reducedMotion,
      getPropElements: () => propElementRefs.current,
    })
      .then((cleanup) => {
        if (cleanedUp) {
          cleanup();
        } else {
          sceneCleanup = cleanup;
        }
      })
      .catch(() => {
        if (!cleanedUp) {
          setMode('static');
        }
      });

    return () => {
      cleanedUp = true;
      sceneCleanup?.();
      sceneCleanup = null;
    };
  }, [mode, reducedMotion, heroSectionRef, stageSlotRef]);

  return (
    <>
      {/* Full-viewport Pure Three.js Canvas Layer (Desktop & Mobile) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {mode === 'three' && (
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Directional readable scrim (solid rgba gradient, zero backdrop-filter over WebGL) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] deenora-hero-scrim"
        aria-hidden="true"
      />

      {/* Live 3D-Projected Floating Element Callout Toggles */}
      {mode === 'three' && (
        <div
          className={`pointer-events-none absolute inset-0 z-[15] overflow-hidden transition-opacity duration-200 ${
            showPropLabels ? 'opacity-100' : 'opacity-0 invisible'
          }`}
          aria-hidden={!showPropLabels}
          aria-label={isBn ? 'থ্রিডি এলিমেন্ট তথ্য ট্যাগ' : '3D element info callouts'}
        >
          {PROP_CALLOUTS.map((item) => {
            const isExpanded = expandedPropId === item.id;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  propElementRefs.current[item.id] = el;
                }}
                style={{ opacity: 0, willChange: 'transform' }}
                className={`${
                  showPropLabels ? 'pointer-events-auto' : 'pointer-events-none'
                } absolute top-0 left-0 transition-opacity duration-300`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedPropId((prev) => (prev === item.id ? null : item.id))
                  }
                  aria-expanded={isExpanded}
                  className={`group flex flex-col items-start rounded-2xl border text-left transition-all duration-150 cursor-pointer ${
                    isExpanded
                      ? 'w-[205px] sm:w-[228px] border-[#38BDF8] bg-white px-3 py-2.5 shadow-xl shadow-slate-950/30'
                      : 'border-white/70 bg-white/95 px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-lg shadow-slate-950/25 hover:border-[#38BDF8] hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center gap-2">
                    <span
                      className={`flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-xl ${item.accentBg} ${item.accentText}`}
                    >
                      <PropBadgeIcon id={item.id} />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="font-display text-[13px] sm:text-[14px] font-bold text-[#0A3D91] tabular-bengali whitespace-nowrap">
                        {isBn ? item.valueBn : item.valueEn}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-semibold text-slate-700 whitespace-nowrap">
                        {isBn ? item.labelBn : item.labelEn}
                      </p>
                    </div>
                    <span className="ml-auto pl-1 text-[#1E88E5]">
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 opacity-75 group-hover:opacity-100" />
                      )}
                    </span>
                  </div>

                  {isExpanded && (
                    <div className="mt-2 w-full border-t border-blue-100 pt-2 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                          {isBn ? item.tagBn : item.tagEn}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-700">
                          {isBn ? 'লাইভ' : 'Live'}
                        </span>
                      </div>
                      <p className="text-[11px] leading-snug text-slate-600 tabular-bengali">
                        {isBn ? item.subBn : item.subEn}
                      </p>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

interface HeroStageOverlayProps {
  lang: Language;
  showPropLabels: boolean;
  onTogglePropLabels: () => void;
}

export function HeroStageOverlay({
  lang,
  showPropLabels,
  onTogglePropLabels,
}: HeroStageOverlayProps) {
  const isBn = lang === 'bn';

  return (
    <div className="relative flex h-full w-full flex-col justify-start pointer-events-none">
      {/* Top Floating Toggle Button for 3D Element Labels */}
      <div className="flex items-center justify-end pointer-events-auto z-30">
        <button
          type="button"
          onClick={onTogglePropLabels}
          aria-pressed={showPropLabels}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold shadow-md transition-colors cursor-pointer ${
            showPropLabels
              ? 'border-[#7DD3FC] bg-white text-[#0A3D91]'
              : 'border-white/30 bg-[#0A3D91]/90 text-[#E3F2FD] hover:bg-[#0A3D91]'
          }`}
        >
          {showPropLabels ? (
            <Eye className="h-3.5 w-3.5 text-[#1E88E5]" />
          ) : (
            <EyeOff className="h-3.5 w-3.5 text-[#7DD3FC]" />
          )}
          <span>{isBn ? '3D লেবেল' : '3D Labels'}</span>
        </button>
      </div>
    </div>
  );
}
