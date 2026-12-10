import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  MapPin,
  Network,
  RotateCcw,
  School,
  Search,
  X,
} from 'lucide-react';
import {
  BANGLADESH_DIVISIONS,
  DIVISION_BY_ID,
  INSTITUTIONS_BY_DIVISION,
  type BangladeshDivisionId,
} from '../../data/bangladeshDivisions';
import { type Language } from '../../data/landingContent';
import { InstitutionsDirectory } from './InstitutionsDirectory';

interface BangladeshNetworkMapProps {
  lang: Language;
  selectedDivision: 'all' | BangladeshDivisionId;
  onSelectDivision: (division: 'all' | BangladeshDivisionId) => void;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatBnNum(val: number, lang: Language): string {
  const s = String(val);
  if (lang !== 'bn') return s;
  return s.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

const DHAKA_HUB = DIVISION_BY_ID.dhaka;

/** Stepped 3D extrusion slab layers (bottom to top) giving real solid thickness to Bangladesh */
const EXTRUSION_STEPS = [
  { dy: 16, fill: '#1E3A8A', stroke: '#1E3A8A' },
  { dy: 13, fill: '#1D4ED8', stroke: '#1D4ED8' },
  { dy: 10, fill: '#2563EB', stroke: '#2563EB' },
  { dy: 7, fill: '#60A5FA', stroke: '#3B82F6' },
  { dy: 4, fill: '#93C5FD', stroke: '#60A5FA' },
] as const;

/** Extrusion bevel layers directly beneath a hovered/lifted 3D division block */
const LIFTED_EXTRUSION_STEPS = [
  { dy: 10, fill: '#172554' },
  { dy: 7, fill: '#1E3A8A' },
  { dy: 4, fill: '#1D4ED8' },
] as const;

export function BangladeshNetworkMap({
  lang,
  selectedDivision,
  onSelectDivision,
}: BangladeshNetworkMapProps) {
  const isBn = lang === 'bn';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapStageRef = useRef<HTMLDivElement | null>(null);
  const mapPlaneRef = useRef<HTMLDivElement | null>(null);

  const [inView, setInView] = useState(true);
  const [previewDivision, setPreviewDivision] = useState<BangladeshDivisionId>(
    selectedDivision !== 'all' ? selectedDivision : 'dhaka',
  );
  const [directoryExpanded, setDirectoryExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (selectedDivision !== 'all') {
      setPreviewDivision(selectedDivision);
    }
  }, [selectedDivision]);

  // Pause animations when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(Boolean(entry && entry.isIntersecting));
      },
      { threshold: 0.04 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth 60fps lerped 3D mouse-tilt on the isometric Bangladesh relief slab (desktop)
  useEffect(() => {
    if (typeof window === 'undefined' || !inView) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (reduced || coarse) return;

    const stageEl = mapStageRef.current;
    const planeEl = mapPlaneRef.current;
    if (!stageEl || !planeEl) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId: number | null = null;
    let lastTs = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = stageEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = (ts: number) => {
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      const lerp = 1 - Math.exp(-dt * 6.5);
      curX += (targetX - curX) * lerp;
      curY += (targetY - curY) * lerp;

      const rotX = 22 - curY * 6.5;
      const rotY = curX * 9.5;
      const rotZ = -3 + curX * 1.8;
      planeEl.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;

      rafId = window.requestAnimationFrame(tick);
    };

    stageEl.addEventListener('pointermove', handleMove, { passive: true });
    stageEl.addEventListener('pointerleave', handleLeave, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      stageEl.removeEventListener('pointermove', handleMove);
      stageEl.removeEventListener('pointerleave', handleLeave);
    };
  }, [inView]);

  const activeSummary = INSTITUTIONS_BY_DIVISION[previewDivision];
  const activeMeta = activeSummary.division;

  const scrollToExpandedResults = () => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById('institutions-results');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  };

  const handleOpenDivisionList = (divId: BangladeshDivisionId) => {
    setPreviewDivision(divId);
    onSelectDivision(divId);
    setDirectoryExpanded(true);
    scrollToExpandedResults();
  };

  const handleOpenAllInstitutions = () => {
    onSelectDivision('all');
    setDirectoryExpanded(true);
    scrollToExpandedResults();
  };

  const handleSearchInput = (nextVal: string) => {
    setSearchQuery(nextVal);
    if (nextVal.trim().length > 0 && !directoryExpanded) {
      setDirectoryExpanded(true);
    }
  };

  return (
    <div
      id="institutions"
      ref={containerRef}
      className="scroll-mt-24 mt-12 sm:mt-16 rounded-3xl border border-blue-100/90 bg-gradient-to-br from-[#F8FBFF] via-white to-[#EFF6FF]/75 p-4 sm:p-6 lg:p-8 deenora-card-shadow"
    >
      {/* Top Band Header + Integrated Quick Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-blue-100/80">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2563EB]">
            <Network className="h-4 w-4 shrink-0" />
            <span>
              {isBn
                ? '৩ডি বাংলাদেশ নেটওয়ার্ক ও সম্মানিত প্রতিষ্ঠানসমূহ'
                : '3D Bangladesh Network & Respected Institutions'}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-xl sm:text-2xl lg:text-[28px] font-bold text-[#0F172A] leading-tight text-balance">
            {isBn ? (
              <>
                দেশের <span className="text-[#2563EB]">৮টি বিভাগেই</span> সক্রিয় ৪৯২+ শিক্ষাপ্রতিষ্ঠান
              </>
            ) : (
              <>
                492+ Active Institutions Across All <span className="text-[#2563EB]">8 Divisions</span>
              </>
            )}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {isBn
              ? '৩ডি ম্যাপের যেকোনো বিভাগে ক্লিক করে অথবা সার্চ করে সাথে সাথেই প্রতিষ্ঠানের সম্পূর্ণ তালিকা দেখুন।'
              : 'Click any division on the 3D map, search by name or district, or open the full institution directory right here.'}
          </p>
        </div>

        {/* Compact Live Search + Status Pill */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:w-[430px] shrink-0">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder={
                isBn
                  ? 'প্রতিষ্ঠান বা জেলার নাম খুঁজুন...'
                  : 'Search institution or district...'
              }
              aria-label={isBn ? 'প্রতিষ্ঠান খুঁজুন' : 'Search institutions'}
              className="w-full rounded-full border border-blue-200/90 bg-white py-2.5 pl-10 pr-9 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={isBn ? 'খোঁজা মুছুন' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-slate-400 hover:bg-blue-50 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (directoryExpanded && selectedDivision === 'all' && !searchQuery) {
                setDirectoryExpanded(false);
              } else {
                handleOpenAllInstitutions();
              }
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-blue-200 bg-white px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-[#1E3A8A] hover:border-blue-400 hover:bg-[#F0F7FF] transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
          >
            <Building2 className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
            <span>
              {directoryExpanded && selectedDivision === 'all' && !searchQuery
                ? isBn
                  ? 'তালিকা লুকান'
                  : 'Hide All'
                : isBn
                  ? 'সব প্রতিষ্ঠান দেখুন'
                  : 'View All'}
            </span>
            {directoryExpanded ? (
              <ChevronUp className="h-3.5 w-3.5 text-[#2563EB]" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-[#2563EB]" />
            )}
          </button>
        </div>
      </div>

      {/* Main 12-Col Bento Layout: Left 3D Extruded Bangladesh Map + Right Live Division Inspector */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-8">
        {/* Left: True 3D Extruded Isometric Interactive Bangladesh Network Map */}
        <div className="lg:col-span-6">
          <div
            ref={mapStageRef}
            className="bd-map-3d-stage relative overflow-hidden rounded-2xl border border-blue-100/90 bg-gradient-to-b from-[#EDF5FF] via-[#E4F0FF]/80 to-[#D6E9FF]/90 px-3 pt-2 pb-4 sm:px-5 sm:pt-3 sm:pb-5"
          >
            {/* Subtle 3D radial sky floor glow */}
            <div
              className="pointer-events-none absolute inset-x-10 bottom-10 h-44 rounded-full bg-blue-500/15 blur-3xl"
              aria-hidden="true"
            />

            {/* 3D Perspective Tilted Plane */}
            <div ref={mapPlaneRef} className="bd-map-3d-plane relative mx-auto max-w-[440px]">
              <svg
                viewBox="0 0 460 575"
                className="block w-full h-auto select-none overflow-visible"
                role="img"
                aria-label={
                  isBn
                    ? 'বাংলাদেশের ৮টি বিভাগের ৩ডি ইন্টারেক্টিভ দ্বীনোরা নেটওয়ার্ক ম্যাপ'
                    : '3D Interactive Bangladesh 8-division Deenora network map'
                }
              >
                <defs>
                  <pattern
                    id="bd-net-3d-grid"
                    width="22"
                    height="22"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="11" cy="11" r="1" fill="#60A5FA" fillOpacity="0.38" />
                  </pattern>

                  <linearGradient id="bd-3d-surface-idle" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#E6F1FF" />
                    <stop offset="100%" stopColor="#C7E0FF" />
                  </linearGradient>

                  <linearGradient id="bd-3d-surface-selected" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#DBEAFE" />
                    <stop offset="100%" stopColor="#93C5FD" />
                  </linearGradient>

                  <linearGradient id="bd-3d-surface-active" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="55%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>

                  <linearGradient id="bd-3d-arc-beam" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="50%" stopColor="#0EA5E9" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>

                  <filter id="bd-3d-floor-shadow" x="-20%" y="-20%" width="140%" height="145%">
                    <feGaussianBlur stdDeviation="10" />
                  </filter>

                  <filter id="bd-3d-lift-shadow" x="-25%" y="-25%" width="150%" height="150%">
                    <feDropShadow
                      dx="0"
                      dy="12"
                      stdDeviation="7"
                      floodColor="#1E3A8A"
                      floodOpacity="0.32"
                    />
                  </filter>

                  <filter id="bd-3d-beam-glow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle 3D Grid Floor */}
                <rect x="0" y="10" width="460" height="555" rx="24" fill="url(#bd-net-3d-grid)" />

                {/* Bay of Bengal soft label */}
                <text
                  x="178"
                  y="526"
                  textAnchor="middle"
                  className="fill-blue-500/65 text-[11px] font-bold tracking-widest"
                >
                  {isBn ? 'বঙ্গোপসাগর' : 'BAY OF BENGAL'}
                </text>

                {/* LAYER 1: Deep Ground Cast Shadow beneath the 3D Bangladesh Slab */}
                <g transform="translate(8, 28)" filter="url(#bd-3d-floor-shadow)" opacity="0.34">
                  {BANGLADESH_DIVISIONS.map((div) => (
                    <path key={`shadow-${div.id}`} d={div.svgPath} fill="#1E3A8A" />
                  ))}
                </g>

                {/* LAYER 2: Multi-Stepped 3D Extruded Side Walls (gives real physical 3D thickness) */}
                <g className="pointer-events-none">
                  {EXTRUSION_STEPS.map((step) => (
                    <g key={`slab-${step.dy}`} transform={`translate(0, ${step.dy})`}>
                      {BANGLADESH_DIVISIONS.map((div) => (
                        <path
                          key={`extrude-${step.dy}-${div.id}`}
                          d={div.svgPath}
                          fill={step.fill}
                          stroke={step.stroke}
                          strokeWidth="1.2"
                          strokeLinejoin="round"
                        />
                      ))}
                    </g>
                  ))}
                </g>

                {/* LAYER 3: Base 3D Top Surface for non-lifted divisions */}
                <g>
                  {BANGLADESH_DIVISIONS.filter((d) => d.id !== previewDivision).map((div) => {
                    const isFiltered = selectedDivision === div.id;
                    const count = INSTITUTIONS_BY_DIVISION[div.id].total;
                    return (
                      <g
                        key={div.id}
                        role="button"
                        tabIndex={0}
                        aria-label={
                          isBn
                            ? `${div.nameBn} — ${formatBnNum(count, lang)}টি তালিকাভুক্ত প্রতিষ্ঠান। দেখতে ক্লিক করুন`
                            : `${div.nameEn} — ${count} listed institutions. Click to view`
                        }
                        aria-pressed={isFiltered}
                        onMouseEnter={() => setPreviewDivision(div.id)}
                        onFocus={() => setPreviewDivision(div.id)}
                        onClick={() => handleOpenDivisionList(div.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleOpenDivisionList(div.id);
                          }
                        }}
                        className="bd-div-3d-lift cursor-pointer focus:outline-none"
                      >
                        <path
                          d={div.svgPath}
                          fill={
                            isFiltered
                              ? 'url(#bd-3d-surface-selected)'
                              : 'url(#bd-3d-surface-idle)'
                          }
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </g>
                    );
                  })}
                </g>

                {/* LAYER 3B: Elevated 3D Pop-Up Block for the Active / Hovered Division */}
                {(() => {
                  const div = DIVISION_BY_ID[previewDivision];
                  const count = INSTITUTIONS_BY_DIVISION[div.id].total;
                  return (
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label={
                        isBn
                          ? `${div.nameBn} — ${formatBnNum(count, lang)}টি তালিকাভুক্ত প্রতিষ্ঠান। দেখতে ক্লিক করুন`
                          : `${div.nameEn} — ${count} listed institutions. Click to view`
                      }
                      aria-pressed={selectedDivision === div.id}
                      onClick={() => handleOpenDivisionList(div.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenDivisionList(div.id);
                        }
                      }}
                      filter="url(#bd-3d-lift-shadow)"
                      className="bd-div-3d-lift bd-div-3d-lifted cursor-pointer focus:outline-none"
                    >
                      {/* Extruded royal-navy vertical walls of the lifted 3D block */}
                      {LIFTED_EXTRUSION_STEPS.map((st) => (
                        <path
                          key={`lifted-wall-${st.dy}`}
                          d={div.svgPath}
                          transform={`translate(0, ${st.dy})`}
                          fill={st.fill}
                          stroke={st.fill}
                          strokeWidth="1"
                          strokeLinejoin="round"
                        />
                      ))}
                      {/* Beveled top face of the lifted 3D division */}
                      <path
                        d={div.svgPath}
                        fill="url(#bd-3d-surface-active)"
                        stroke="#FFFFFF"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })()}

                {/* LAYER 4: High-Arcing 3D Cloud Network Beams radiating above the 3D landmass */}
                <g className="pointer-events-none" fill="none">
                  {BANGLADESH_DIVISIONS.filter((d) => d.id !== 'dhaka' && d.arcControl).map(
                    (div) => {
                      const [cx, cy] = div.arcControl!;
                      const isHighlighted =
                        previewDivision === div.id || previewDivision === 'dhaka';
                      const startY =
                        DHAKA_HUB.nodeY - (previewDivision === 'dhaka' ? 14 : 5);
                      const endY = div.nodeY - (previewDivision === div.id ? 14 : 5);
                      // Lift control point upward for true 3D orbital arc height
                      const arcD = `M ${DHAKA_HUB.nodeX} ${startY} Q ${cx} ${cy - 34} ${div.nodeX} ${endY}`;

                      return (
                        <g key={`arc-3d-${div.id}`}>
                          <path
                            d={arcD}
                            stroke={isHighlighted ? '#2563EB' : '#60A5FA'}
                            strokeOpacity={isHighlighted ? 0.45 : 0.28}
                            strokeWidth={isHighlighted ? 2.2 : 1.3}
                            strokeDasharray="4 4"
                          />
                          <path
                            d={arcD}
                            stroke="url(#bd-3d-arc-beam)"
                            strokeWidth={isHighlighted ? 3 : 1.7}
                            strokeLinecap="round"
                            strokeDasharray="18 138"
                            strokeOpacity={isHighlighted ? 0.98 : 0.55}
                            filter={isHighlighted ? 'url(#bd-3d-beam-glow)' : undefined}
                            className={`bangla-net-flow ${!inView ? 'bangla-net-paused' : ''}`}
                          />
                        </g>
                      );
                    },
                  )}
                </g>

                {/* LAYER 5: Elevated 3D Pin Stems, Glowing Orbs & Floating Division Badges */}
                <g className="pointer-events-none">
                  {BANGLADESH_DIVISIONS.map((div) => {
                    const isPreviewed = previewDivision === div.id;
                    const isHub = div.id === 'dhaka';
                    const count = INSTITUTIONS_BY_DIVISION[div.id].total;
                    const liftY = isPreviewed ? -10 : 0;
                    const stemTopY = div.nodeY + liftY - (isPreviewed ? 14 : 8);
                    const labelX = div.nodeX + (div.labelDx ?? 0);
                    const labelY = stemTopY - 12;

                    return (
                      <g key={`pin-3d-${div.id}`}>
                        {/* Ground anchor ellipse on the 3D surface */}
                        <ellipse
                          cx={div.nodeX}
                          cy={div.nodeY + liftY}
                          rx={isPreviewed ? 7.5 : 5}
                          ry={isPreviewed ? 3.5 : 2.4}
                          fill={isPreviewed ? '#FFFFFF' : '#1D4ED8'}
                          fillOpacity={isPreviewed ? 0.55 : 0.32}
                        />
                        {/* Vertical 3D pin stem */}
                        <line
                          x1={div.nodeX}
                          y1={div.nodeY + liftY}
                          x2={div.nodeX}
                          y2={stemTopY}
                          stroke={isPreviewed ? '#FFFFFF' : '#2563EB'}
                          strokeWidth={isPreviewed ? 2.2 : 1.5}
                          strokeLinecap="round"
                        />
                        {/* Elevated 3D beacon sphere */}
                        <circle
                          cx={div.nodeX}
                          cy={stemTopY}
                          r={isPreviewed ? 5.6 : isHub ? 5 : 3.8}
                          fill={isPreviewed ? '#FFFFFF' : isHub ? '#1D4ED8' : '#2563EB'}
                          stroke={isPreviewed ? '#1D4ED8' : '#FFFFFF'}
                          strokeWidth="1.6"
                        />

                        {/* Floating Crisp Label + Count Badge */}
                        <g transform={`translate(${labelX}, ${labelY})`}>
                          <rect
                            x={-35}
                            y={-11}
                            width={70}
                            height={20}
                            rx={10}
                            fill={isPreviewed ? '#0F172A' : '#FFFFFF'}
                            fillOpacity={isPreviewed ? 0.96 : 0.95}
                            stroke={isPreviewed ? '#60A5FA' : '#93C5FD'}
                            strokeWidth="1.1"
                          />
                          <text
                            x={0}
                            y={2.5}
                            textAnchor="middle"
                            className={`text-[10.5px] font-bold tabular-bengali ${
                              isPreviewed ? 'fill-white' : 'fill-[#1E3A8A]'
                            }`}
                          >
                            {isBn
                              ? `${div.shortBn} · ${formatBnNum(count, lang)}`
                              : `${div.shortEn} · ${count}`}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* Bottom Legend Strip */}
            <div className="relative z-10 mt-1 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-100/90 bg-white/92 px-3 py-2 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] shrink-0" />
                <span>
                  {isBn
                    ? 'তালিকাভুক্ত ২৪৫টি প্রতিষ্ঠান প্রকাশ্যে প্রদর্শিত (মোট ৪৯২+ সক্রিয় ক্যাম্পাস)'
                    : '245 public directory listings shown (492+ total active campuses nationwide)'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#1E3A8A] font-semibold">
                <span className="h-0.5 w-4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#10B981]" />
                <span>{isBn ? 'লাইভ ক্লাউড নেটওয়ার্ক' : 'Live Cloud Network'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right: Quick Division Selector Chips + Live Division Inspector Panel */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* 8 Clickable / Tap-Friendly Division Selector Chips */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isBn ? 'বিভাগ নির্বাচন করুন' : 'Select Division'}
              </p>
              {selectedDivision !== 'all' && (
                <button
                  type="button"
                  onClick={() => onSelectDivision('all')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{isBn ? 'ফিল্টার রিসেট' : 'Reset'}</span>
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {BANGLADESH_DIVISIONS.map((div) => {
                const count = INSTITUTIONS_BY_DIVISION[div.id].total;
                const isPreviewed = previewDivision === div.id;
                const isFiltered = selectedDivision === div.id;

                return (
                  <button
                    key={div.id}
                    type="button"
                    onMouseEnter={() => setPreviewDivision(div.id)}
                    onFocus={() => setPreviewDivision(div.id)}
                    onClick={() => handleOpenDivisionList(div.id)}
                    className={`flex items-center justify-between gap-1.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-150 cursor-pointer ${
                      isPreviewed
                        ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/20'
                        : isFiltered
                          ? 'border-blue-400 bg-[#EFF6FF] text-[#1E3A8A]'
                          : 'border-blue-100 bg-white text-[#0F172A] hover:border-blue-300 hover:bg-[#F8FBFF]'
                    }`}
                  >
                    <span className="font-display text-xs sm:text-[13px] font-bold truncate">
                      {isBn ? div.shortBn : div.shortEn}
                    </span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold tabular-bengali shrink-0 ${
                        isPreviewed
                          ? 'bg-white/20 text-white'
                          : 'bg-[#EFF6FF] text-[#2563EB]'
                      }`}
                    >
                      {formatBnNum(count, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Division Inspector Card */}
          <div className="rounded-2xl border border-blue-100/90 bg-white p-5 sm:p-6 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{isBn ? activeMeta.hubTagBn : activeMeta.hubTagEn}</span>
                </span>
                <h4 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {isBn ? activeMeta.nameBn : activeMeta.nameEn}
                </h4>
              </div>

              <div className="rounded-2xl bg-[#EFF6FF] border border-blue-100 px-3.5 py-2 text-right">
                <p className="font-display text-2xl sm:text-[26px] font-bold text-[#2563EB] leading-none tabular-bengali">
                  {formatBnNum(activeSummary.total, lang)}
                  {isBn ? 'টি' : '+'}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#1E3A8A]">
                  {isBn ? 'পাবলিক ডিরেক্টরি তালিকা' : 'Public Directory Listed'}
                </p>
              </div>
            </div>

            {/* Category Breakdown Row */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-blue-100/80 bg-[#F8FBFF] p-3 text-center">
                <Building2 className="mx-auto h-4 w-4 text-[#2563EB]" />
                <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A] tabular-bengali leading-none">
                  {formatBnNum(activeSummary.byCategory.madrasah, lang)}
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-600">
                  {isBn ? 'মাদরাসা' : 'Madrasah'}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100/80 bg-[#F8FBFF] p-3 text-center">
                <School className="mx-auto h-4 w-4 text-emerald-600" />
                <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A] tabular-bengali leading-none">
                  {formatBnNum(activeSummary.byCategory.school, lang)}
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-600">
                  {isBn ? 'স্কুল ও কোচিং' : 'School'}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100/80 bg-[#F8FBFF] p-3 text-center">
                <GraduationCap className="mx-auto h-4 w-4 text-indigo-600" />
                <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A] tabular-bengali leading-none">
                  {formatBnNum(activeSummary.byCategory.kindergarten, lang)}
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-600">
                  {isBn ? 'কিন্ডারগার্টেন' : 'Kindergarten'}
                </p>
              </div>
            </div>

            {/* Real Featured Institutions in this Division */}
            <div className="mt-5">
              <p className="text-xs font-bold text-slate-500 mb-2.5">
                {isBn
                  ? `${activeMeta.shortBn} বিভাগের উল্লেখযোগ্য সক্রিয় প্রতিষ্ঠান`
                  : `Featured Active Institutions in ${activeMeta.shortEn}`}
              </p>

              {activeSummary.featured.length > 0 ? (
                <ul className="space-y-2">
                  {activeSummary.featured.map((inst) => (
                    <li
                      key={inst.id}
                      className="flex items-start gap-2.5 rounded-xl border border-blue-100/70 bg-[#F8FBFF]/80 px-3 py-2.5"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8] text-[11px] font-bold">
                        <Building2 className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-xs sm:text-[13.5px] font-bold text-[#0F172A] leading-snug truncate">
                          {inst.name}
                        </p>
                        {inst.address && (
                          <p className="mt-0.5 text-[11px] text-slate-500 truncate">
                            {inst.address}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-xl bg-[#F8FBFF] p-3 text-xs text-slate-500">
                  {isBn
                    ? 'এই বিভাগে নতুন প্রতিষ্ঠান যুক্ত হচ্ছে।'
                    : 'New institutions are joining in this division.'}
                </p>
              )}
            </div>

            {/* Dual Expand Actions: Current Division or All Institutions */}
            <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleOpenDivisionList(previewDivision)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                <span>
                  {isBn
                    ? `${activeMeta.shortBn} বিভাগের প্রতিষ্ঠান দেখুন`
                    : `Show ${activeMeta.shortEn} Institutions`}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={handleOpenAllInstitutions}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-blue-200 bg-[#F8FBFF] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isBn ? 'সব প্রতিষ্ঠান দেখুন' : 'Show All'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Expandable Searchable & Paginated Institutions Directory (Revealed on Map Click, Search, or "Show All") */}
      {directoryExpanded && (
        <InstitutionsDirectory
          lang={lang}
          selectedDivision={selectedDivision}
          onSelectDivision={onSelectDivision}
          query={searchQuery}
          onQueryChange={setSearchQuery}
          embedded
          onCollapse={() => setDirectoryExpanded(false)}
        />
      )}
    </div>
  );
}
