import { useEffect, useRef, useState } from 'react';
import {
  Calculator,
  ClipboardCheck,
  PhoneCall,
  Play,
  RotateCw,
} from 'lucide-react';
import type { Language } from '../../data/landingContent';
import {
  mountCampusDeskScene,
  type DeskTaskStage,
} from './section23d/mountCampusDeskScene';

export interface InstitutionDesk3DCardProps {
  lang: Language;
  videoBadge: string;
  videoDuration: string;
  onPlayVideo: () => void;
}

interface TaskStepInfo {
  stage: DeskTaskStage;
  shortBn: string;
  shortEn: string;
  titleBn: string;
  titleEn: string;
  subBn: string;
  subEn: string;
}

const TASK_STEPS: TaskStepInfo[] = [
  {
    stage: 0,
    shortBn: '১. কল ও SMS',
    shortEn: '1. Call & SMS',
    titleBn: 'শিক্ষার্থী ও অভিভাবক কল',
    titleEn: 'Calling Students & Parents',
    subBn: 'স্বয়ংক্রিয় ভয়েস কল ও হাজিরা বার্তা',
    subEn: 'Auto voice alerts & attendance SMS',
  },
  {
    stage: 1,
    shortBn: '২. হিসাব-নিকাশ',
    shortEn: '2. Accounts',
    titleBn: 'আয়-ব্যয় ও ফি কালেকশন',
    titleEn: 'Fees & Daily Accounting',
    subBn: 'ডিজিটাল রসিদ, বকেয়া ও ফান্ড রিপোর্ট',
    subEn: 'Digital receipts, dues & ledger sync',
  },
  {
    stage: 2,
    shortBn: '৩. পরীক্ষা অ্যাড',
    shortEn: '3. Exams',
    titleBn: 'পরীক্ষা ও রেজাল্ট তৈরি',
    titleEn: 'Adding Exams & Results',
    subBn: 'অটো মার্কশিট, প্রশ্নপত্র ও হিফজ ট্র্যাকিং',
    subEn: 'Auto marksheets, papers & Hifz logs',
  },
];

function TaskIcon({ stage, className }: { stage: DeskTaskStage; className?: string }) {
  const cls = className ?? 'h-3.5 w-3.5 shrink-0';
  switch (stage) {
    case 0:
      return <PhoneCall className={cls} />;
    case 1:
      return <Calculator className={cls} />;
    case 2:
      return <ClipboardCheck className={cls} />;
  }
}

export function InstitutionDesk3DCard({
  lang,
  videoBadge,
  videoDuration,
  onPlayVideo,
}: InstitutionDesk3DCardProps) {
  const isBn = lang === 'bn';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const calloutRef = useRef<HTMLDivElement | null>(null);

  const [activeStage, setActiveStage] = useState<DeskTaskStage>(0);
  const [lockedStage, setLockedStage] = useState<DeskTaskStage | null>(null);
  const lockedStageRef = useRef<DeskTaskStage | null>(null);
  lockedStageRef.current = lockedStage;

  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let cleanedUp = false;
    let cleanupFn: (() => void) | null = null;

    mountCampusDeskScene({
      canvas,
      container,
      reducedMotion,
      getForcedStage: () => lockedStageRef.current,
      onActiveStageChange: (stage) => {
        if (!cleanedUp) setActiveStage(stage);
      },
      getCalloutElement: () => calloutRef.current,
    })
      .then((cleanup) => {
        if (cleanedUp) {
          cleanup();
        } else {
          cleanupFn = cleanup;
        }
      })
      .catch(() => {
        if (!cleanedUp) setWebglFailed(true);
      });

    return () => {
      cleanedUp = true;
      cleanupFn?.();
      cleanupFn = null;
    };
  }, []);

  const currentTask = TASK_STEPS[activeStage] ?? TASK_STEPS[0];

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl border border-blue-200/80 deenora-hero-blue-bg deenora-hero-shadow min-h-[340px] sm:min-h-[390px] aspect-[4/3.6] sm:aspect-[16/13] lg:aspect-[4/3.8] w-full select-none"
    >
      {/* Pure Three.js 3D Institution Desk Scene */}
      {!webglFailed && (
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label={
            isBn
              ? 'দ্বীনোরা শিক্ষা প্রতিষ্ঠান ম্যানেজমেন্ট থ্রিডি ড্যাশবোর্ড ওয়ার্কফ্লো'
              : 'Deenora 3D educational institution management workflow'
          }
        />
      )}

      {/* Top Overlay: Live 3D Badge + Preserved Video Demo Play CTA */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#072459]/90 px-3 py-1 text-[11px] font-bold text-[#E3F2FD] shadow-sm">
          <RotateCw className="h-3 w-3 text-[#7DD3FC] shrink-0" />
          <span className="truncate">{videoBadge}</span>
        </div>

        <button
          type="button"
          onClick={onPlayVideo}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#0A3D91] shadow-md shadow-slate-950/25 hover:bg-[#E3F2FD] transition-colors cursor-pointer shrink-0"
        >
          <Play className="h-3 w-3 fill-[#0A3D91] text-[#0A3D91]" />
          <span>{isBn ? 'ভিডিও ডেমো' : 'Watch Video'}</span>
          <span className="text-[10px] font-semibold text-[#1E88E5] tabular-bengali">
            {videoDuration}
          </span>
        </button>
      </div>

      {/* Live 3D-Projected Floating Callout Pill over the Active Desk Object */}
      {!webglFailed && (
        <div
          ref={calloutRef}
          style={{ opacity: 0, willChange: 'transform' }}
          className="pointer-events-none absolute top-0 left-0 z-10 transition-opacity duration-300"
        >
          <div className="flex items-center gap-2 rounded-2xl border border-[#7DD3FC] bg-white/96 px-3 py-1.5 shadow-lg shadow-slate-950/30">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
              <TaskIcon stage={currentTask.stage} />
            </span>
            <div className="leading-tight">
              <p className="font-display text-[11.5px] sm:text-xs font-bold text-[#0A3D91] whitespace-nowrap">
                {isBn ? currentTask.titleBn : currentTask.titleEn}
              </p>
              <p className="text-[10px] font-medium text-slate-600 whitespace-nowrap">
                {isBn ? currentTask.subBn : currentTask.subEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Interactive 3-Step Workflow Switcher */}
      <div className="absolute bottom-3 left-3 right-3 z-20">
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/20 bg-[#072459]/92 p-1.5 shadow-lg shadow-slate-950/25">
          {TASK_STEPS.map((step) => {
            const isActive = activeStage === step.stage;
            return (
              <button
                key={step.stage}
                type="button"
                onClick={() => {
                  if (lockedStage === step.stage) {
                    setLockedStage(null);
                  } else {
                    setLockedStage(step.stage);
                    setActiveStage(step.stage);
                  }
                }}
                aria-pressed={isActive}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-[#0A3D91] shadow-sm'
                    : 'text-[#E3F2FD] hover:bg-white/12'
                }`}
              >
                <TaskIcon
                  stage={step.stage}
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? 'text-[#1E88E5]' : 'text-[#7DD3FC]'
                  }`}
                />
                <span className="truncate">{isBn ? step.shortBn : step.shortEn}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
