export type Lang = 'en' | 'fa';

export interface SlideMeta {
  index: number;
  shortTitle: { en: string; fa: string };
  section: { en: string; fa: string };
  durationMin: string;
}

export const SLIDE_LIST: SlideMeta[] = [
  {
    index: 0,
    shortTitle: { en: 'Title & Motivation', fa: 'عنوان و انگیزه پژوهش' },
    section: { en: 'Introduction', fa: 'مقدمه' },
    durationMin: '1.5 min',
  },
  {
    index: 1,
    shortTitle: { en: 'Local vs. Global & Cluster Trap', fa: 'محلی در برابر سراسری و تله خوشه' },
    section: { en: 'Preliminaries', fa: 'مبانی نظری' },
    durationMin: '1.5 min',
  },
  {
    index: 2,
    shortTitle: { en: 'From Gravity to Laplacian Energy', fa: 'از گرانش تا انرژی لاپلاسین' },
    section: { en: 'Mathematical Basis', fa: 'پایه ریاضی' },
    durationMin: '1.5 min',
  },
  {
    index: 3,
    shortTitle: { en: 'Laplacian Gravity Centrality (LGC)', fa: 'مرکزیت گرانشی لاپلاسین (LGC)' },
    section: { en: 'Proposed Method', fa: 'روش پیشنهادی' },
    durationMin: '1.5 min',
  },
  {
    index: 4,
    shortTitle: { en: 'ARPA Network Numerical Walkthrough', fa: 'مثال عددی شبکه ARPA' },
    section: { en: 'Case Study', fa: 'مطالعه موردی' },
    durationMin: '2.0 min',
  },
  {
    index: 5,
    shortTitle: { en: '10 Real Networks & SIR Benchmark', fa: '۱۰ شبکه واقعی و شبیه‌سازی SIR' },
    section: { en: 'Experimental Setup', fa: 'چارچوب آزمایش' },
    durationMin: '1.5 min',
  },
  {
    index: 6,
    shortTitle: { en: 'Kendall τ Benchmark Results', fa: 'نتایج همبستگی کندال τ' },
    section: { en: 'Key Findings', fa: 'یافته‌های کلیدی' },
    durationMin: '1.5 min',
  },
  {
    index: 7,
    shortTitle: { en: 'Sensitivity Analysis & Random Graphs', fa: 'تحلیل حساسیت و شبکه‌های تصادفی' },
    section: { en: 'Robustness', fa: 'تحلیل پایداری' },
    durationMin: '1.5 min',
  },
  {
    index: 8,
    shortTitle: { en: 'Time Complexity & Scalability', fa: 'پیچیدگی زمانی و مقیاس‌پذیری' },
    section: { en: 'Efficiency', fa: 'کارایی محاسباتی' },
    durationMin: '1.5 min',
  },
  {
    index: 9,
    shortTitle: { en: 'Conclusions & Future Frontiers', fa: 'جمع‌بندی و چشم‌انداز آینده' },
    section: { en: 'Conclusion', fa: 'نتیجه‌گیری' },
    durationMin: '1.0 min',
  },
];

export const UI_COPY = {
  deckBrand: {
    en: 'Laplacian Gravity Centrality',
    fa: 'مرکزیت گرانشی لاپلاسین',
  },
  prev: { en: 'Previous', fa: 'اسلاید قبلی' },
  next: { en: 'Next', fa: 'اسلاید بعدی' },
  slidesMenu: { en: 'Slides', fa: 'فهرست اسلایدها' },
  transcriptBtn: { en: 'Transcript & PDF', fa: 'متن ارائه و PDF' },
  zipBtn: { en: 'Code + Docker (.zip)', fa: 'کد و داکر (.zip)' },
  zipBuilding: { en: 'Packaging...', fa: 'در حال ساخت ZIP...' },
  fullscreen: { en: 'Fullscreen', fa: 'تمام‌صفحه' },
  exitFullscreen: { en: 'Exit Fullscreen', fa: 'خروج از تمام‌صفحه' },
  languageToggle: { en: 'فارسی', fa: 'English' },
  keyboardHint: {
    en: 'Keys: ← / → navigate · T transcript · L language',
    fa: 'کلیدها: چپ/راست پیمایش · T متن ارائه · L تغییر زبان',
  },
  transcriptTitle: {
    en: 'Spoken Presentation Transcript',
    fa: 'متن گفتاری ارائه کلاسی',
  },
  transcriptSubtitle: {
    en: 'Slide-by-slide speaker script with live demo cues and transitions',
    fa: 'متن گفتاری اسلاید به اسلاید همراه با راهنمای دموی زنده و جملات گذار',
  },
  downloadPdfEn: { en: 'Download PDF (English)', fa: 'دانلود PDF (انگلیسی)' },
  downloadPdfFa: { en: 'Download PDF (Persian)', fa: 'دانلود PDF (فارسی)' },
  downloadPdfBi: { en: 'Download PDF (Bilingual)', fa: 'دانلود PDF (دوزبانه)' },
  generatingPdf: { en: 'Generating PDF...', fa: 'در حال تولید PDF...' },
  viewModeEn: { en: 'English', fa: 'انگلیسی' },
  viewModeFa: { en: 'Persian', fa: 'فارسی' },
  viewModeBi: { en: 'Bilingual', fa: 'دوزبانه' },
  currentSlideOnly: { en: 'Current Slide', fa: 'اسلاید فعلی' },
  allSlides: { en: 'All 10 Slides', fa: 'همه ۱۰ اسلاید' },
  demoCueLabel: { en: 'Live Demo Cue', fa: 'راهنمای دموی زنده' },
  transitionLabel: { en: 'Transition to Next Slide', fa: 'جمله گذار به اسلاید بعدی' },
  close: { en: 'Close', fa: 'بستن' },
};
