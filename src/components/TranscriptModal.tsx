import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Loader2, X } from 'lucide-react';
import { Lang, UI_COPY } from '../data/bilingualContent';
import { PRESENTATION_TRANSCRIPT } from '../data/transcriptData';
import { downloadTranscriptPdf, PdfTranscriptMode } from '../utils/transcriptPdf';

interface Props {
  open: boolean;
  onClose: () => void;
  currentSlideIndex: number;
  lang: Lang;
  onJumpToSlide: (idx: number) => void;
}

export default function TranscriptModal({
  open,
  onClose,
  currentSlideIndex,
  lang,
  onJumpToSlide,
}: Props) {
  const isFa = lang === 'fa';
  const [viewMode, setViewMode] = useState<PdfTranscriptMode>(lang === 'fa' ? 'fa' : 'bilingual');
  const [scope, setScope] = useState<'current' | 'all'>('all');
  const [generatingMode, setGeneratingMode] = useState<PdfTranscriptMode | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const items =
    scope === 'current'
      ? [PRESENTATION_TRANSCRIPT[currentSlideIndex]]
      : PRESENTATION_TRANSCRIPT;

  const handleDownloadPdf = async (mode: PdfTranscriptMode) => {
    setPdfError(null);
    setGeneratingMode(mode);
    try {
      await downloadTranscriptPdf(mode);
    } catch {
      setPdfError(
        isFa
          ? 'خطا در تولید فایل PDF. لطفاً دوباره تلاش کنید.'
          : 'Failed to generate PDF. Please try again.'
      );
    } finally {
      setGeneratingMode(null);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50/70">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-slate-900">
                  <FileText className="w-4 h-4 text-blue-700 shrink-0" />
                  <h2 className="font-display text-lg font-semibold">
                    {UI_COPY.transcriptTitle[lang]}
                  </h2>
                </div>
                <p className="text-xs text-slate-500">{UI_COPY.transcriptSubtitle[lang]}</p>
              </div>
              <button
                onClick={onClose}
                aria-label={UI_COPY.close[lang]}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Toolbar: View Mode + Scope + PDF Downloads */}
            <div className="px-6 py-3 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {/* Language View Segmented Control */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['en', 'fa', 'bilingual'] as PdfTranscriptMode[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => setViewMode(m)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        viewMode === m
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {m === 'en'
                        ? UI_COPY.viewModeEn[lang]
                        : m === 'fa'
                        ? UI_COPY.viewModeFa[lang]
                        : UI_COPY.viewModeBi[lang]}
                    </button>
                  ))}
                </div>

                {/* Scope Segmented Control */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    onClick={() => setScope('current')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      scope === 'current'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {UI_COPY.currentSlideOnly[lang]}
                  </button>
                  <button
                    onClick={() => setScope('all')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      scope === 'all'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {UI_COPY.allSlides[lang]}
                  </button>
                </div>
              </div>

              {/* 3 Formatted PDF Download Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['en', 'fa', 'bilingual'] as PdfTranscriptMode[]).map((mode) => {
                  const busy = generatingMode === mode;
                  const label =
                    mode === 'en'
                      ? UI_COPY.downloadPdfEn[lang]
                      : mode === 'fa'
                      ? UI_COPY.downloadPdfFa[lang]
                      : UI_COPY.downloadPdfBi[lang];
                  return (
                    <button
                      key={mode}
                      disabled={generatingMode !== null}
                      onClick={() => handleDownloadPdf(mode)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 ${
                        mode === 'bilingual'
                          ? 'bg-blue-700 text-white hover:bg-blue-800'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {busy ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      {busy ? UI_COPY.generatingPdf[lang] : label}
                    </button>
                  );
                })}
              </div>
            </div>

            {pdfError && (
              <div className="px-6 py-2 bg-red-50 border-b border-red-200 text-xs text-red-700">
                {pdfError}
              </div>
            )}

            {/* Scrollable Transcript Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {items.map((slide) => {
                const isCurrent = slide.slideNumber - 1 === currentSlideIndex;
                return (
                  <article
                    key={slide.slideNumber}
                    className={`rounded-2xl border p-5 space-y-4 ${
                      isCurrent
                        ? 'border-blue-300 bg-blue-50/20'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="font-math font-bold text-blue-700">
                          {isFa
                            ? `اسلاید ${slide.slideNumber} از ۱۰`
                            : `Slide ${String(slide.slideNumber).padStart(2, '0')} / 10`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-math">{slide.duration}</span>
                      </div>

                      {!isCurrent && (
                        <button
                          onClick={() => {
                            onJumpToSlide(slide.slideNumber - 1);
                            onClose();
                          }}
                          className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          {isFa ? 'رفتن به این اسلاید' : 'Jump to slide'}
                        </button>
                      )}
                    </div>

                    {/* English Section */}
                    {(viewMode === 'en' || viewMode === 'bilingual') && (
                      <div dir="ltr" className="space-y-3 text-left">
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {slide.titleEn}
                        </h3>
                        <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                          {slide.spokenEn.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <div className="p-3 rounded-xl bg-blue-50 border border-blue-200/80 text-xs space-y-1">
                            <div className="font-semibold text-blue-800">Live Demo Cue</div>
                            <p className="text-slate-700 leading-relaxed">{slide.demoCueEn}</p>
                          </div>
                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                            <div className="font-semibold text-slate-700">Transition</div>
                            <p className="text-slate-600 leading-relaxed">{slide.transitionEn}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Persian Section */}
                    {(viewMode === 'fa' || viewMode === 'bilingual') && (
                      <div
                        dir="rtl"
                        className={`space-y-3 text-right ${
                          viewMode === 'bilingual' ? 'pt-4 border-t border-slate-200' : ''
                        }`}
                      >
                        <h3 className="text-base font-bold text-slate-900">{slide.titleFa}</h3>
                        <div className="space-y-2 text-sm text-slate-700 leading-8">
                          {slide.spokenFa.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <div className="p-3 rounded-xl bg-blue-50 border border-blue-200/80 text-xs space-y-1">
                            <div className="font-semibold text-blue-800">راهنمای دموی زنده</div>
                            <p className="text-slate-700 leading-relaxed">{slide.demoCueFa}</p>
                          </div>
                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                            <div className="font-semibold text-slate-700">جمله گذار</div>
                            <p className="text-slate-600 leading-relaxed">{slide.transitionFa}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
