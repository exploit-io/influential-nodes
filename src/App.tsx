import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Globe,
  Layers,
  Loader2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { Lang, SLIDE_LIST, UI_COPY } from './data/bilingualContent';
import TranscriptModal from './components/TranscriptModal';
import { downloadProjectZip } from './utils/zipExporter';

import Slide01Intro from './slides/Slide01Intro';
import Slide02ClusterTrap from './slides/Slide02ClusterTrap';
import Slide03Laplacian from './slides/Slide03Laplacian';
import Slide04LgcFormula from './slides/Slide04LgcFormula';
import Slide05ArpaWalkthrough from './slides/Slide05ArpaWalkthrough';
import Slide06SirSetup from './slides/Slide06SirSetup';
import Slide07KendallResults from './slides/Slide07KendallResults';
import Slide08SensitivityRandom from './slides/Slide08SensitivityRandom';
import Slide09Complexity from './slides/Slide09Complexity';
import Slide10Conclusion from './slides/Slide10Conclusion';

const SLIDES = [
  Slide01Intro,
  Slide02ClusterTrap,
  Slide03Laplacian,
  Slide04LgcFormula,
  Slide05ArpaWalkthrough,
  Slide06SirSetup,
  Slide07KendallResults,
  Slide08SensitivityRandom,
  Slide09Complexity,
  Slide10Conclusion,
];

export default function App() {
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [lang, setLang] = useState<Lang>('fa');
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [zipLoading, setZipLoading] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const deckRef = useRef<HTMLDivElement | null>(null);

  const isFa = lang === 'fa';
  const totalSlides = SLIDES.length;

  // Keep <html lang dir> cleanly synced for full RTL/LTR switching
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';
  }, [lang, isFa]);

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, target));
      if (clamped === slideIdx) return;
      setDirection(clamped > slideIdx ? 1 : -1);
      setSlideIdx(clamped);
      setOverviewOpen(false);
    },
    [slideIdx, totalSlides]
  );

  const goNext = useCallback(() => goTo(slideIdx + 1), [goTo, slideIdx]);
  const goPrev = useCallback(() => goTo(slideIdx - 1), [goTo, slideIdx]);
  const toggleLang = useCallback(() => setLang((prev) => (prev === 'en' ? 'fa' : 'en')), []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && deckRef.current) {
        await deckRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in some embedded iframe contexts
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard navigation respecting LTR / RTL orientation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        setTranscriptOpen(false);
        setOverviewOpen(false);
        return;
      }
      if (transcriptOpen) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isFa) goPrev();
        else goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isFa) goNext();
        else goPrev();
      } else if (e.key === ' ' && tag !== 'BUTTON') {
        e.preventDefault();
        goNext();
      } else if (e.key.toLowerCase() === 't') {
        setTranscriptOpen((o) => !o);
      } else if (e.key.toLowerCase() === 'l') {
        toggleLang();
      } else if (e.key.toLowerCase() === 'f') {
        handleToggleFullscreen();
      } else if (e.key >= '1' && e.key <= '9') {
        goTo(Number(e.key) - 1);
      } else if (e.key === '0') {
        goTo(9);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, goTo, handleToggleFullscreen, isFa, toggleLang, transcriptOpen]);

  const handleDownloadZip = async () => {
    if (zipLoading) return;
    setZipLoading(true);
    try {
      await downloadProjectZip();
    } finally {
      setZipLoading(false);
    }
  };

  const ActiveSlide = SLIDES[slideIdx];
  const currentMeta = SLIDE_LIST[slideIdx];
  const progressPct = ((slideIdx + 1) / totalSlides) * 100;

  // Slide horizontal offset respects RTL direction
  const slideOffset = (isFa ? -1 : 1) * direction * 32;

  return (
    <div
      ref={deckRef}
      dir={isFa ? 'rtl' : 'ltr'}
      className="min-h-screen h-screen flex flex-col bg-slate-50 text-slate-900 overflow-hidden"
    >
      {/* Top Progress Hairline */}
      <div className="h-1 w-full bg-slate-200/80 shrink-0">
        <motion.div
          className="h-full bg-blue-700"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Minimal 3-Zone Top Bar */}
      <header className="shrink-0 bg-white border-b border-slate-200/90 px-4 sm:px-8 h-14 flex items-center justify-between gap-8">
        <button
          onClick={() => goTo(0)}
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {UI_COPY.deckBrand[lang]}
        </button>

        <nav
          aria-label="Slide sections"
          className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-500 overflow-hidden"
        >
          {[
            { idx: 0, en: 'Motivation', fa: 'مقدمه' },
            { idx: 2, en: 'Laplacian LGC', fa: 'مدل LGC' },
            { idx: 4, en: 'ARPA Case', fa: 'شبکه ARPA' },
            { idx: 6, en: '10-Net Results', fa: 'نتایج تجربی' },
            { idx: 8, en: 'Complexity', fa: 'پیچیدگی زمانی' },
          ].map((item) => {
            const active =
              (item.idx === 0 && slideIdx <= 1) ||
              (item.idx === 2 && (slideIdx === 2 || slideIdx === 3)) ||
              (item.idx === 4 && (slideIdx === 4 || slideIdx === 5)) ||
              (item.idx === 6 && (slideIdx === 6 || slideIdx === 7)) ||
              (item.idx === 8 && slideIdx >= 8);
            return (
              <button
                key={item.idx}
                onClick={() => goTo(item.idx)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  active
                    ? 'text-slate-900 border-blue-700 font-semibold'
                    : 'text-slate-500 border-transparent hover:text-slate-900'
                }`}
              >
                {isFa ? item.fa : item.en}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setTranscriptOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            {UI_COPY.transcriptBtn[lang]}
          </button>
        </div>
      </header>

      {/* Main Animated Slide Stage */}
      <main className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-center">
        <div className="w-full max-w-[1280px] h-full min-h-[540px] max-h-[760px] bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-8 flex flex-col overflow-y-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${slideIdx}-${lang}`}
              initial={{ opacity: 0, x: slideOffset }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -slideOffset }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col min-h-0"
            >
              <ActiveSlide lang={lang} />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Control Bar — Houses Navigation, Language Toggle (EN/FA), Transcript, ZIP Export, Fullscreen */}
      <footer className="shrink-0 bg-white border-t border-slate-200 px-4 sm:px-8 py-2.5">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Navigation & Slide Index Popover */}
          <div className="flex items-center gap-2 relative">
            <button
              onClick={goPrev}
              disabled={slideIdx === 0}
              aria-label={UI_COPY.prev[lang]}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-35 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFa ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span className="hidden sm:inline">{UI_COPY.prev[lang]}</span>
            </button>

            <button
              onClick={() => setOverviewOpen((o) => !o)}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              title={UI_COPY.slidesMenu[lang]}
            >
              <Layers className="w-3.5 h-3.5 text-slate-500" />
              <span className="font-math tabular-nums">
                {String(slideIdx + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <span className="hidden md:inline text-slate-500 font-normal truncate max-w-[180px]">
                · {currentMeta.shortTitle[lang]}
              </span>
            </button>

            <button
              onClick={goNext}
              disabled={slideIdx === totalSlides - 1}
              aria-label={UI_COPY.next[lang]}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-35 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="hidden sm:inline">{UI_COPY.next[lang]}</span>
              {isFa ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>

            {/* Clickable Slide Directory Popover */}
            <AnimatePresence>
              {overviewOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-13 start-0 z-40 w-80 rounded-xl bg-white border border-slate-200 shadow-xl p-2 space-y-0.5"
                >
                  <div className="px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 border-b border-slate-100">
                    {UI_COPY.slidesMenu[lang]}
                  </div>
                  {SLIDE_LIST.map((s) => (
                    <button
                      key={s.index}
                      onClick={() => goTo(s.index)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer text-start ${
                        s.index === slideIdx
                          ? 'bg-blue-50 text-blue-800 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-math text-slate-400 me-2">
                          {String(s.index + 1).padStart(2, '0')}
                        </span>
                        {s.shortTitle[lang]}
                      </span>
                      <span className="font-math text-[10px] text-slate-400 shrink-0">{s.durationMin}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center Subtle Keyboard Hint */}
          <div className="hidden xl:block text-[11px] text-slate-400 whitespace-nowrap">
            {UI_COPY.keyboardHint[lang]}
          </div>

          {/* Right Action Cluster: Language Toggle + Source/Docker ZIP + Fullscreen */}
          <div className="flex items-center gap-2">
            {/* Required Language Toggle Button in Bottom Control Bar */}
            <button
              onClick={toggleLang}
              aria-label="Toggle English / Persian language"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'EN · فارسی' : 'فارسی · EN'}</span>
            </button>

            {/* Download Complete Source Code + Docker Setup (.zip) */}
            <button
              onClick={handleDownloadZip}
              disabled={zipLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              {zipLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-slate-600" />
              )}
              <span>{zipLoading ? UI_COPY.zipBuilding[lang] : UI_COPY.zipBtn[lang]}</span>
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? UI_COPY.exitFullscreen[lang] : UI_COPY.fullscreen[lang]}
              title={isFullscreen ? UI_COPY.exitFullscreen[lang] : UI_COPY.fullscreen[lang]}
              className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </footer>

      {/* Spoken Presentation Transcript & PDF Export Modal */}
      <TranscriptModal
        open={transcriptOpen}
        onClose={() => setTranscriptOpen(false)}
        currentSlideIndex={slideIdx}
        lang={lang}
        onJumpToSlide={goTo}
      />
    </div>
  );
}
