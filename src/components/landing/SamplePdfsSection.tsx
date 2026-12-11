import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Download,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  IdCard,
  LayoutGrid,
  Maximize2,
  ReceiptText,
  ScrollText,
  Wallet,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Language } from '../../data/landingContent';
import {
  SAMPLE_PDFS,
  SAMPLE_PDF_CATEGORIES,
  type SamplePdfCategory,
  type SamplePdfItem,
} from '../../data/samplePdfs';
import { AlpanaCornerAccent } from './BanglaHeritageMotifs';

interface SamplePdfsSectionProps {
  lang: Language;
}

function PdfCardIcon({ icon }: { icon: SamplePdfItem['icon'] }) {
  const cls = 'h-4 w-4';
  switch (icon) {
    case 'award':
      return <Award className={cls} />;
    case 'table':
      return <FileSpreadsheet className={cls} />;
    case 'grid':
      return <LayoutGrid className={cls} />;
    case 'calendar':
      return <Calendar className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'scroll':
      return <ScrollText className={cls} />;
    case 'idCard':
      return <IdCard className={cls} />;
    case 'fileText':
      return <FileText className={cls} />;
    case 'bookOpen':
      return <BookOpen className={cls} />;
    case 'clipboardCheck':
      return <ClipboardCheck className={cls} />;
    case 'receipt':
      return <ReceiptText className={cls} />;
    case 'wallet':
      return <Wallet className={cls} />;
  }
}

export function SamplePdfsSection({ lang }: SamplePdfsSectionProps) {
  const isBn = lang === 'bn';
  const [selectedCategory, setSelectedCategory] = useState<'all' | SamplePdfCategory>('all');
  const [showAllSamples, setShowAllSamples] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<SamplePdfItem | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const toBnDigits = (val: number) =>
    String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] ?? d);

  const filteredDocs = useMemo(() => {
    if (selectedCategory === 'all') return SAMPLE_PDFS;
    return SAMPLE_PDFS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const visibleDocs = useMemo(() => {
    if (selectedCategory === 'all' && !showAllSamples) {
      return filteredDocs.slice(0, 6);
    }
    return filteredDocs;
  }, [filteredDocs, selectedCategory, showAllSamples]);

  const activePreviewIndex = useMemo(() => {
    if (!previewDoc) return -1;
    return filteredDocs.findIndex((doc) => doc.id === previewDoc.id);
  }, [filteredDocs, previewDoc]);

  const openLightbox = (doc: SamplePdfItem) => {
    setIsZoomed(false);
    setPreviewDoc(doc);
  };

  // Keyboard navigation inside Lightbox (Escape, Left/Right arrows)
  useEffect(() => {
    if (!previewDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewDoc(null);
      } else if (e.key === 'ArrowRight' && filteredDocs.length > 1) {
        const nextIdx = (activePreviewIndex + 1 + filteredDocs.length) % filteredDocs.length;
        setIsZoomed(false);
        setPreviewDoc(filteredDocs[nextIdx]);
      } else if (e.key === 'ArrowLeft' && filteredDocs.length > 1) {
        const prevIdx = (activePreviewIndex - 1 + filteredDocs.length) % filteredDocs.length;
        setIsZoomed(false);
        setPreviewDoc(filteredDocs[prevIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewDoc, activePreviewIndex, filteredDocs]);

  const handleNavigate = (direction: -1 | 1) => {
    if (!previewDoc || filteredDocs.length <= 1) return;
    const nextIdx =
      (activePreviewIndex + direction + filteredDocs.length) % filteredDocs.length;
    setIsZoomed(false);
    setPreviewDoc(filteredDocs[nextIdx]);
  };

  return (
    <section
      id="sample-pdfs"
      className="relative overflow-hidden py-12 sm:py-16 bg-[#EFF6EE]"
    >
      <AlpanaCornerAccent className="pointer-events-none absolute right-0 top-0 h-32 w-32 text-emerald-700" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-9 sm:mb-11">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-700">
            <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
            <span>
              {isBn
                ? 'অফিশিয়াল ডকুমেন্ট ও PDF স্যাম্পল'
                : 'Official Documents & PDF Samples'}
            </span>
          </p>

          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 text-balance">
            {isBn
              ? 'সফটওয়্যার থেকে তৈরি অটোমেটিক PDF স্যাম্পল'
              : 'Print-Ready PDF Documents Generated in One Click'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {isBn
              ? 'এক ক্লিকেই বাংলা ও আরবি ফন্টসহ নিখুঁত প্রিন্ট-রেডি ডকুমেন্ট তৈরি হয় — যেকোনো স্যাম্পলে ক্লিক করে বড় করে দেখুন ও ডাউনলোড করুন'
              : 'Generate crisp Bangla & Arabic formatted transcripts, routines, ID cards, and accounting reports instantly—click any preview to inspect full size or download.'}
          </p>
        </div>

        {/* Category Filter Strip */}
        <div
          role="tablist"
          aria-label={isBn ? 'ডকুমেন্ট ক্যাটাগরি' : 'Document categories'}
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
        >
          {SAMPLE_PDF_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count =
              cat.id === 'all'
                ? SAMPLE_PDFS.length
                : SAMPLE_PDFS.filter((d) => d.category === cat.id).length;
            const displayCount = isBn
              ? String(count).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] ?? d)
              : String(count);

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setShowAllSamples(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'border border-emerald-200/80 bg-white/95 text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
                }`}
              >
                <span>{isBn ? cat.labelBn : cat.labelEn}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-bengali ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {displayCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive 3-Column Document Cards Grid with Visual Front Thumbnail */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleDocs.map((doc) => {
            const title = isBn ? doc.titleBn : doc.titleEn;
            const description = isBn ? doc.descriptionBn : doc.descriptionEn;
            const categoryLabel = isBn ? doc.categoryBn : doc.categoryEn;
            const pagesLabel = isBn ? doc.pagesBn : doc.pagesEn;

            return (
              <article
                key={doc.id}
                className="group flex flex-col justify-between h-full rounded-2xl border border-slate-200/80 bg-white p-4 deenora-card-shadow transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/80"
              >
                <div>
                  {/* Clickable Live Document Preview Thumbnail */}
                  <button
                    type="button"
                    onClick={() => openLightbox(doc)}
                    aria-label={`${title} - ${isBn ? 'বড় করে দেখুন' : 'Inspect full size'}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-zoom-in"
                  >
                    <img
                      src={doc.previewImage}
                      alt={title}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-xs opacity-90 sm:opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      <span>{isBn ? 'বড় করে দেখুন' : 'Click to Zoom'}</span>
                    </span>
                  </button>

                  {/* Clean Unboxed Typographic Metadata */}
                  <div className="mt-3.5 flex items-center gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <PdfCardIcon icon={doc.icon} />
                      <span>{categoryLabel}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pagesLabel}</span>
                  </div>

                  {/* Title & 1-Line Description */}
                  <h3 className="mt-2.5 font-display text-[17px] font-bold text-slate-900 leading-snug">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    {description}
                  </p>
                </div>

                {/* Action Buttons: Lightbox Preview + Direct PDF Download */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() => openLightbox(doc)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-white shadow-xs hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                    <span>{isBn ? 'বড় করে দেখুন' : 'View Larger'}</span>
                  </button>

                  <a
                    href={doc.fileUrl}
                    download={doc.downloadFilename}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" />
                    <span>{isBn ? 'ডাউনলোড' : 'Download'}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Expand / Collapse Toggle when Viewing Default All Samples */}
        {selectedCategory === 'all' && filteredDocs.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllSamples((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-emerald-200/90 bg-white/95 px-6 py-2.5 text-xs sm:text-sm font-bold text-[#1E3A8A] hover:border-emerald-400 hover:bg-white hover:text-emerald-800 transition-colors cursor-pointer tabular-bengali deenora-card-shadow"
            >
              <span>
                {showAllSamples
                  ? isBn
                    ? 'কম স্যাম্পল দেখুন'
                    : 'Show Fewer Samples'
                  : isBn
                    ? `আরও ${toBnDigits(filteredDocs.length - 6)}টি স্যাম্পল দেখুন (মোট ${toBnDigits(filteredDocs.length)}টি)`
                    : `View ${filteredDocs.length - 6} More Samples (${filteredDocs.length} Total)`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Interactive Document Lightbox Modal */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-lightbox-title"
          onClick={() => setPreviewDoc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-2.5 sm:p-5 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0F172A] shadow-2xl"
          >
            {/* Lightbox Header Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                    {isBn ? previewDoc.categoryBn : previewDoc.categoryEn}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {isBn ? previewDoc.pagesBn : previewDoc.pagesEn}
                  </span>
                </div>
                <h3
                  id="pdf-lightbox-title"
                  className="mt-1 font-display text-sm sm:text-base font-bold text-white truncate"
                >
                  {isBn ? previewDoc.titleBn : previewDoc.titleEn}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {/* Zoom Toggle */}
                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isZoomed
                      ? 'border-emerald-500 bg-emerald-600 text-white'
                      : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" />
                      <span>{isBn ? 'স্ক্রিনে ফিট করুন' : 'Fit Screen'}</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>{isBn ? 'আরও জুম করুন' : 'Zoom In'}</span>
                    </>
                  )}
                </button>

                {/* Prev / Next Navigation */}
                {filteredDocs.length > 1 && (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleNavigate(-1)}
                      aria-label={isBn ? 'আগের ডকুমেন্ট' : 'Previous document'}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigate(1)}
                      aria-label={isBn ? 'পরের ডকুমেন্ট' : 'Next document'}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {/* Direct PDF Download */}
                <a
                  href={previewDoc.fileUrl}
                  download={previewDoc.downloadFilename}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{isBn ? 'PDF ডাউনলোড' : 'Download PDF'}</span>
                </a>

                {/* Close */}
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* High-Resolution Document Stage */}
            <div
              onClick={() => setIsZoomed((prev) => !prev)}
              className={`flex-1 overflow-auto bg-[#070C17] p-3 sm:p-6 flex ${
                isZoomed
                  ? 'items-start justify-center cursor-zoom-out'
                  : 'items-center justify-center cursor-zoom-in'
              }`}
            >
              <img
                key={previewDoc.previewImage}
                src={previewDoc.previewImage}
                alt={isBn ? previewDoc.titleBn : previewDoc.titleEn}
                width={1000}
                height={1414}
                loading="lazy"
                decoding="async"
                className={`rounded-xl bg-white shadow-2xl border border-slate-700/60 transition-all duration-200 ${
                  isZoomed
                    ? 'w-[1000px] max-w-none h-auto'
                    : 'max-h-[78vh] w-auto max-w-full object-contain'
                }`}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
