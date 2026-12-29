import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

export default function Slide04LgcFormula({ lang }: Props) {
  const [lcI, setLcI] = useState(42);
  const [lcJ, setLcJ] = useState(32);
  const [distance, setDistance] = useState(1);
  const [avgD, setAvgD] = useState(4.0);
  const isFa = lang === 'fa';

  const truncRadius = avgD / 2;
  const withinRadius = distance <= truncRadius;
  const rawForce = (lcI * lcJ) / (distance * distance);
  const activeForce = withinRadius ? rawForce : 0;

  // Curve points for d = 1..5
  const distances = [1, 2, 3, 4, 5];
  const maxForceAtD1 = lcI * lcJ;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left: Formula & Algorithm */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500">
            {isFa ? 'بخش ۳.۱ · معادله اصلی و الگوریتم ۱' : 'Section 3.1 · Core Proposal & Algorithm 1'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight headline-balance">
            {isFa ? 'روش پیشنهادی: مرکزیت گرانشی لاپلاسین (LGC)' : 'Proposed Method: Laplacian Gravity Centrality (LGC)'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isFa
              ? 'جایگزینی درجه خام با مرکزیت لاپلاسین در قانون گرانش نیوتن، به همراه برش تعاملات در شعاع نصف میانگین کوتاه‌ترین مسیر.'
              : 'Substituting Laplacian centrality for vertex degree inside Newton’s gravity model, truncated at half the network’s average shortest path length.'}
          </p>
        </div>

        {/* Equation 12 Highlight Box */}
        <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{isFa ? 'نیروی گرانشی لاپلاسین و معادله ۱۲' : 'Laplacian Gravitational Force & Eq. (12)'}</span>
            <span className="font-math text-blue-300">Eq. (12)</span>
          </div>
          <div className="font-math text-center text-sm sm:text-base text-blue-200">
            lgf(i, j) = ( LC(i) · LC(j) ) / d<sub>ij</sub>²
          </div>
          <div className="font-math text-center text-lg sm:text-xl font-semibold py-2.5 px-3 rounded-xl bg-white/10 text-white">
            LGC(i) = ∑<sub>j≠i, d_ij ≤ ⟨d⟩/2</sub> [ LC(i) · LC(j) ] / d<sub>ij</sub>²
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div>
              <span className="font-math text-white">LC(i)</span> · {isFa ? 'جرم نیمه‌محلی' : 'Semi-local mass'}
            </div>
            <div>
              <span className="font-math text-white">d_ij²</span> · {isFa ? 'افت معکوس مجذور' : 'Inverse-square decay'}
            </div>
            <div>
              <span className="font-math text-white">⟨d⟩/2</span> · {isFa ? 'شعاع برش نویز' : 'Truncation horizon'}
            </div>
          </div>
        </div>

        {/* Algorithm 1 Clean 3-Step Flow */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              step: '01',
              en: 'Shortest Paths',
              fa: 'فواصل کوتاه‌ترین مسیر',
              descEn: 'Compute d_ij via BFS / Dijkstra up to R = ⟨d⟩/2',
              descFa: 'محاسبه فاصله توپولوژیکی d_ij تا شعاع R = ⟨d⟩/2',
            },
            {
              step: '02',
              en: 'Laplacian Mass',
              fa: 'جرم لاپلاسین',
              descEn: 'Compute LC(i) = k_i² + k_i + 2∑k_j in O(n⟨k⟩)',
              descFa: 'محاسبه LC(i) برای تمام گره‌ها در زمان O(n⟨k⟩)',
            },
            {
              step: '03',
              en: 'Truncated Sum',
              fa: 'جمع گرانشی برش‌خورده',
              descEn: 'Sum lgf(i,j) for all d_ij ≤ 0.5⟨d⟩; isolated → 0',
              descFa: 'جمع lgf(i,j) درون شعاع برش؛ گره‌های منفرد ← صفر',
            },
          ].map((item) => (
            <div key={item.step} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-math text-xs font-semibold text-blue-700">{item.step}</div>
              <div className="text-xs font-semibold text-slate-900">{isFa ? item.fa : item.en}</div>
              <p className="text-[11px] text-slate-600 leading-relaxed">{isFa ? item.descFa : item.descEn}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Interactive Force & Truncation Curve Lab */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {isFa ? 'آزمایشگاه نیروی گرانشی و شعاع برش' : 'Gravitational Force & Truncation Horizon Lab'}
            </h3>
            <p className="text-xs text-slate-500">
              {isFa ? 'اسلایدرها را تغییر دهید و افت ۱/d² و برش ⟨d⟩/2 را ببینید' : 'Tune parameters to inspect 1/d² decay & ⟨d⟩/2 cutoff'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-slate-500">{isFa ? 'نیروی مؤثر' : 'Effective Force'}</div>
            <div className={`font-math text-xl font-bold tabular-nums ${withinRadius ? 'text-blue-700' : 'text-red-600'}`}>
              {activeForce.toFixed(1)}
            </div>
          </div>
        </div>

        {/* SVG Decay Curve */}
        <div className="bg-white rounded-xl border border-slate-200 p-3 flex-1 min-h-[185px] flex items-center justify-center">
          <svg viewBox="0 0 420 190" className="w-full h-full max-h-[195px]">
            {/* Grid & Axes */}
            <line x1="46" y1="158" x2="396" y2="158" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="46" y1="18" x2="46" y2="158" stroke="#CBD5E1" strokeWidth="1.2" />

            {/* Shaded Active Horizon vs Pruned Zone */}
            {(() => {
              const xForD = (d: number) => 46 + ((d - 0.5) / 5) * 340;
              const rX = Math.min(390, Math.max(54, xForD(truncRadius)));
              return (
                <>
                  <rect x={46} y={18} width={rX - 46} height={140} fill="#EFF6FF" opacity={0.65} />
                  <rect x={rX} y={18} width={396 - rX} height={140} fill="#F8FAFC" opacity={0.85} />
                  <line x1={rX} y1={18} x2={rX} y2={158} stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 4" />
                  <text x={rX} y={13} textAnchor="middle" className="font-math text-[10px] font-semibold fill-red-600">
                    R = ⟨d⟩/2 = {truncRadius.toFixed(1)}
                  </text>
                </>
              );
            })()}

            {/* Bars / Points for discrete topological distances d=1..5 */}
            {distances.map((d) => {
              const x = 46 + ((d - 0.5) / 5) * 340;
              const val = (lcI * lcJ) / (d * d);
              const h = Math.max(4, (val / maxForceAtD1) * 124);
              const y = 158 - h;
              const active = d <= truncRadius;
              const isCurrent = d === distance;

              return (
                <g key={d} onClick={() => setDistance(d)} className="cursor-pointer">
                  <motion.rect
                    x={x - 18}
                    animate={{ y, height: h }}
                    transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                    width={36}
                    rx={5}
                    fill={
                      isCurrent
                        ? active
                          ? '#1D4ED8'
                          : '#DC2626'
                        : active
                        ? '#93C5FD'
                        : '#E2E8F0'
                    }
                    stroke={isCurrent ? '#0F172A' : 'none'}
                    strokeWidth={1.6}
                  />
                  <text x={x} y={174} textAnchor="middle" className="font-math text-[11px] fill-slate-700 font-medium">
                    d={d}
                  </text>
                  <text x={x} y={y - 5} textAnchor="middle" className="font-math text-[10px] fill-slate-600">
                    {active ? val.toFixed(0) : '0 (cut)'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="grid grid-cols-2 gap-3 bg-white border border-slate-200 rounded-xl p-3.5 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600 font-medium">LC(i)</span>
              <span className="font-math font-semibold text-slate-900">{lcI}</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={2}
              value={lcI}
              onChange={(e) => setLcI(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600 font-medium">LC(j)</span>
              <span className="font-math font-semibold text-slate-900">{lcJ}</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={2}
              value={lcJ}
              onChange={(e) => setLcJ(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600 font-medium">{isFa ? 'فاصله d_ij' : 'Distance d_ij'}</span>
              <span className="font-math font-semibold text-slate-900">{distance}</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600 font-medium">{isFa ? 'میانگین فاصله ⟨d⟩' : 'Avg Path ⟨d⟩'}</span>
              <span className="font-math font-semibold text-red-600">{avgD.toFixed(1)} (R={truncRadius.toFixed(1)})</span>
            </div>
            <input
              type="range"
              min={2}
              max={9}
              step={0.5}
              value={avgD}
              onChange={(e) => setAvgD(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
