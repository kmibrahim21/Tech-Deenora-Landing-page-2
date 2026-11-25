import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, PlayCircle, X } from 'lucide-react';
import type { LandingCopy, Language } from '../../data/landingContent';

interface VideoDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookDemo: () => void;
  copy: LandingCopy['videoModal'];
  lang: Language;
}

export function VideoDemoModal({
  isOpen,
  onClose,
  onBookDemo,
  copy,
  lang,
}: VideoDemoModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeVideo = copy.videos[activeIndex] ?? copy.videos[0];
  const isBn = lang === 'bn';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-blue-100 bg-[#F8FBFF] px-5 py-4 sm:px-6">
          <div>
            <h3 id="video-modal-title" className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
              {copy.title}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-slate-600 hover:bg-blue-50 hover:text-[#1E3A8A] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Clickable Video Switcher Tabs */}
        <div className="border-b border-blue-100 bg-white px-5 py-3 sm:px-6">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={copy.videosLabel}
          >
            {copy.videos.map((vid, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={vid.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                      : 'border border-blue-100 bg-[#F8FBFF] text-slate-700 hover:border-blue-300 hover:text-[#1E3A8A]'
                  }`}
                >
                  <PlayCircle className="h-4 w-4 shrink-0" />
                  <span>{vid.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Modal Body with Real Embedded YouTube Player */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-blue-100 bg-[#0F172A] shadow-lg">
            <iframe
              key={activeVideo.youtubeId}
              src={activeVideo.embedUrl}
              title={activeVideo.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-[#F8FBFF] p-4">
            <div className="space-y-1">
              <h4 className="font-display text-base sm:text-lg font-bold text-[#0F172A]">
                {activeVideo.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeVideo.summary}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <a
                href={activeVideo.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-blue-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:bg-blue-50 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="h-4 w-4 text-[#2563EB]" />
                <span>{copy.watchOnYoutube}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookDemo();
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{copy.bookDemoCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
