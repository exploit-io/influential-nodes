import { jsPDF } from 'jspdf';
import { PRESENTATION_TRANSCRIPT, SlideTranscript } from '../data/transcriptData';

export type PdfTranscriptMode = 'en' | 'fa' | 'bilingual';

const PAGE_W = 1240; // A4 at 150 DPI
const PAGE_H = 1754;
const MARGIN_X = 88;
const MARGIN_TOP = 92;
const MARGIN_BOTTOM = 96;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

interface PageState {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  y: number;
  pages: HTMLCanvasElement[];
}

function createPage(pages: HTMLCanvasElement[]): PageState {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  pages.push(canvas);
  return { canvas, ctx, y: MARGIN_TOP, pages };
}

function ensureSpace(state: PageState, neededHeight: number): void {
  if (state.y + neededHeight > PAGE_H - MARGIN_BOTTOM) {
    const next = createPage(state.pages);
    state.canvas = next.canvas;
    state.ctx = next.ctx;
    state.y = next.y;
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke?: string
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function drawParagraph(
  state: PageState,
  text: string,
  opts: {
    rtl: boolean;
    font: string;
    color: string;
    lineHeight: number;
    x?: number;
    maxWidth?: number;
    afterGap?: number;
  }
) {
  const xStart = opts.x ?? MARGIN_X;
  const maxW = opts.maxWidth ?? CONTENT_W;
  state.ctx.font = opts.font;
  const lines = wrapText(state.ctx, text, maxW);

  for (const line of lines) {
    ensureSpace(state, opts.lineHeight);
    state.ctx.font = opts.font;
    state.ctx.fillStyle = opts.color;
    state.ctx.direction = opts.rtl ? 'rtl' : 'ltr';
    state.ctx.textAlign = opts.rtl ? 'right' : 'left';
    const drawX = opts.rtl ? xStart + maxW : xStart;
    state.ctx.fillText(line, drawX, state.y);
    state.y += opts.lineHeight;
  }
  state.y += opts.afterGap ?? 10;
}

function drawCalloutBox(
  state: PageState,
  label: string,
  body: string,
  opts: { rtl: boolean; bg: string; border: string; labelColor: string; textColor: string }
) {
  const padX = 24;
  const padY = 18;
  const boxW = CONTENT_W;
  const innerW = boxW - padX * 2;
  const bodyFont = opts.rtl
    ? '400 20px "Vazirmatn", sans-serif'
    : '400 20px "Plus Jakarta Sans", sans-serif';
  const labelFont = opts.rtl
    ? '700 17px "Vazirmatn", sans-serif'
    : '700 16px "Plus Jakarta Sans", sans-serif';

  state.ctx.font = bodyFont;
  const lines = wrapText(state.ctx, body, innerW);
  const lineHeight = opts.rtl ? 34 : 30;
  const boxH = padY * 2 + 28 + lines.length * lineHeight;

  ensureSpace(state, boxH + 14);

  drawRoundedRect(state.ctx, MARGIN_X, state.y, boxW, boxH, 12, opts.bg, opts.border);

  // Label
  state.ctx.font = labelFont;
  state.ctx.fillStyle = opts.labelColor;
  state.ctx.direction = opts.rtl ? 'rtl' : 'ltr';
  state.ctx.textAlign = opts.rtl ? 'right' : 'left';
  const textX = opts.rtl ? MARGIN_X + boxW - padX : MARGIN_X + padX;
  state.ctx.fillText(label, textX, state.y + padY + 14);

  // Body lines
  state.ctx.font = bodyFont;
  state.ctx.fillStyle = opts.textColor;
  let lineY = state.y + padY + 46;
  for (const line of lines) {
    state.ctx.fillText(line, textX, lineY);
    lineY += lineHeight;
  }

  state.y += boxH + 16;
}

function drawCoverHeader(state: PageState, mode: PdfTranscriptMode) {
  const isFaOnly = mode === 'fa';
  const headerH = mode === 'bilingual' ? 236 : 196;
  drawRoundedRect(state.ctx, MARGIN_X, state.y, CONTENT_W, headerH, 16, '#0F172A');

  const pad = 32;
  let curY = state.y + 44;

  state.ctx.direction = isFaOnly ? 'rtl' : 'ltr';
  state.ctx.textAlign = isFaOnly ? 'right' : 'left';
  const anchorX = isFaOnly ? MARGIN_X + CONTENT_W - pad : MARGIN_X + pad;

  state.ctx.fillStyle = '#93C5FD';
  state.ctx.font = isFaOnly
    ? '600 18px "Vazirmatn", sans-serif'
    : '600 17px "Plus Jakarta Sans", sans-serif';
  const kicker =
    mode === 'en'
      ? 'ACADEMIC PRESENTATION TRANSCRIPT · ENGLISH EDITION'
      : mode === 'fa'
      ? 'متن گفتاری ارائه کلاسی · نسخه فارسی (همراه با راهنمای دموی زنده)'
      : 'BILINGUAL ACADEMIC PRESENTATION TRANSCRIPT · ENGLISH & PERSIAN';
  state.ctx.fillText(kicker, anchorX, curY);
  curY += 42;

  state.ctx.fillStyle = '#FFFFFF';
  state.ctx.font = isFaOnly
    ? '700 28px "Vazirmatn", sans-serif'
    : '700 30px "Fraunces", Georgia, serif';
  const titleLine = isFaOnly
    ? 'مرکزیت گرانشی لاپلاسین (LGC) در شبکه‌های پیچیده'
    : 'Laplacian Gravity Centrality in Complex Networks';
  state.ctx.fillText(titleLine, anchorX, curY);
  curY += 38;

  if (mode === 'bilingual') {
    state.ctx.direction = 'rtl';
    state.ctx.textAlign = 'right';
    state.ctx.fillStyle = '#E2E8F0';
    state.ctx.font = '600 24px "Vazirmatn", sans-serif';
    state.ctx.fillText(
      'شناسایی گره‌های اثرگذار در شبکه‌های پیچیده بر پایه مرکزیت گرانشی لاپلاسین',
      MARGIN_X + CONTENT_W - pad,
      curY
    );
    curY += 38;
  }

  state.ctx.direction = isFaOnly ? 'rtl' : 'ltr';
  state.ctx.textAlign = isFaOnly ? 'right' : 'left';
  state.ctx.fillStyle = '#CBD5E1';
  state.ctx.font = isFaOnly
    ? '400 18px "Vazirmatn", sans-serif'
    : '400 17px "Plus Jakarta Sans", sans-serif';
  const sub = isFaOnly
    ? 'برگرفته از مقاله ژانگ، شوای و لو · Information Sciences 618 (2022) · ۱۰ اسلاید (حدود ۱۵ دقیقه)'
    : 'Based on Q. Zhang, B. Shuai, & M. Lü · Information Sciences 618 (2022), 98–117 · 10 Slides (~15 min)';
  state.ctx.fillText(sub, anchorX, curY + 8);

  state.y += headerH + 34;
}

function renderSlideSection(state: PageState, item: SlideTranscript, mode: PdfTranscriptMode) {
  // Ensure header + opening fits cleanly without orphan titles
  ensureSpace(state, 190);

  // Divider hairline
  if (item.slideNumber > 1) {
    state.ctx.strokeStyle = '#E2E8F0';
    state.ctx.lineWidth = 1.5;
    state.ctx.beginPath();
    state.ctx.moveTo(MARGIN_X, state.y);
    state.ctx.lineTo(MARGIN_X + CONTENT_W, state.y);
    state.ctx.stroke();
    state.y += 28;
  }

  const isFaOnly = mode === 'fa';
  // Slide Index & Duration Kicker
  state.ctx.direction = isFaOnly ? 'rtl' : 'ltr';
  state.ctx.textAlign = isFaOnly ? 'right' : 'left';
  const kickerX = isFaOnly ? MARGIN_X + CONTENT_W : MARGIN_X;
  state.ctx.fillStyle = '#1D4ED8';
  state.ctx.font = isFaOnly
    ? '700 18px "Vazirmatn", sans-serif'
    : '700 17px "IBM Plex Mono", monospace';
  const kickerText = isFaOnly
    ? `اسلاید ${item.slideNumber} از ۱۰ · زمان تقریبی: ${item.duration}`
    : `SLIDE ${String(item.slideNumber).padStart(2, '0')} / 10  ·  EST. ${item.duration.toUpperCase()}`;
  state.ctx.fillText(kickerText, kickerX, state.y);
  state.y += 34;

  // English block (for 'en' or 'bilingual')
  if (mode === 'en' || mode === 'bilingual') {
    drawParagraph(state, item.titleEn, {
      rtl: false,
      font: '700 26px "Fraunces", Georgia, serif',
      color: '#0F172A',
      lineHeight: 34,
      afterGap: 14,
    });

    for (const para of item.spokenEn) {
      drawParagraph(state, para, {
        rtl: false,
        font: '400 21px "Plus Jakarta Sans", sans-serif',
        color: '#1E293B',
        lineHeight: 32,
        afterGap: 12,
      });
    }

    drawCalloutBox(state, 'LIVE DEMO CUE', item.demoCueEn, {
      rtl: false,
      bg: '#EFF6FF',
      border: '#BFDBFE',
      labelColor: '#1D4ED8',
      textColor: '#1E3A8A',
    });

    drawCalloutBox(state, 'TRANSITION TO NEXT SLIDE', item.transitionEn, {
      rtl: false,
      bg: '#F8FAFC',
      border: '#CBD5E1',
      labelColor: '#475569',
      textColor: '#334155',
    });
  }

  // Persian block (for 'fa' or 'bilingual')
  if (mode === 'fa' || mode === 'bilingual') {
    if (mode === 'bilingual') {
      state.y += 6;
    }
    drawParagraph(state, item.titleFa, {
      rtl: true,
      font: '700 25px "Vazirmatn", sans-serif',
      color: '#0F172A',
      lineHeight: 38,
      afterGap: 14,
    });

    for (const para of item.spokenFa) {
      drawParagraph(state, para, {
        rtl: true,
        font: '400 21px "Vazirmatn", sans-serif',
        color: '#1E293B',
        lineHeight: 36,
        afterGap: 12,
      });
    }

    drawCalloutBox(state, 'راهنمای دموی زنده', item.demoCueFa, {
      rtl: true,
      bg: '#EFF6FF',
      border: '#BFDBFE',
      labelColor: '#1D4ED8',
      textColor: '#1E3A8A',
    });

    drawCalloutBox(state, 'جمله گذار به اسلاید بعدی', item.transitionFa, {
      rtl: true,
      bg: '#F8FAFC',
      border: '#CBD5E1',
      labelColor: '#475569',
      textColor: '#334155',
    });
  }

  state.y += 14;
}

function stampFooters(pages: HTMLCanvasElement[], mode: PdfTranscriptMode) {
  const total = pages.length;
  pages.forEach((canvas, idx) => {
    const ctx = canvas.getContext('2d')!;
    const footerY = PAGE_H - 42;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, footerY - 22);
    ctx.lineTo(PAGE_W - MARGIN_X, footerY - 22);
    ctx.stroke();

    ctx.direction = 'ltr';
    ctx.fillStyle = '#64748B';
    ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      'Zhang, Shuai, & Lü (Information Sciences 618, 2022) — LGC Presentation Transcript',
      MARGIN_X,
      footerY
    );

    ctx.textAlign = 'right';
    ctx.font = mode === 'fa' ? '500 16px "Vazirmatn", sans-serif' : '500 15px "IBM Plex Mono", monospace';
    ctx.fillText(
      mode === 'fa' ? `صفحه ${idx + 1} از ${total}` : `Page ${idx + 1} / ${total}`,
      PAGE_W - MARGIN_X,
      footerY
    );
  });
}

export async function downloadTranscriptPdf(mode: PdfTranscriptMode): Promise<void> {
  // Ensure web fonts (especially Vazirmatn for Persian RTL & Fraunces/Plus Jakarta Sans) are fully loaded
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const pages: HTMLCanvasElement[] = [];
  const state = createPage(pages);

  drawCoverHeader(state, mode);
  for (const slide of PRESENTATION_TRANSCRIPT) {
    renderSlideSection(state, slide, mode);
  }
  stampFooters(pages, mode);

  // Assemble A4 multi-page PDF via jsPDF
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const a4W = 210;
  const a4H = 297;

  pages.forEach((canvas, idx) => {
    if (idx > 0) pdf.addPage();
    const imgData = canvas.toDataURL('image/jpeg', 0.92);
    pdf.addImage(imgData, 'JPEG', 0, 0, a4W, a4H, undefined, 'FAST');
  });

  const filename =
    mode === 'en'
      ? 'LGC-Presentation-Transcript-English.pdf'
      : mode === 'fa'
      ? 'LGC-Presentation-Transcript-Persian.pdf'
      : 'LGC-Presentation-Transcript-Bilingual.pdf';

  pdf.save(filename);
}
