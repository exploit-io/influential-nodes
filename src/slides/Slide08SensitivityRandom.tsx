import { useState } from 'react';
import { BETA_RATIOS, RANDOM_NETWORK_COMPARISON, SENSITIVITY_DATASETS } from '../data/paperData';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

const SERIES_STYLE: Record<'LGC' | 'GC' | 'LC' | 'CNCD' | 'CC' | 'DC', { color: string; width: number; dash?: string }> = {
  LGC: { color: '#1D4ED8', width: 3 },
  GC: { color: '#059669', width: 2 },
  LC: { color: '#D97706', width: 1.8, dash: '5 3' },
  CNCD: { color: '#7C3AED', width: 1.8 },
  CC: { color: '#0284C7', width: 1.5, dash: '3 3' },
  DC: { color: '#94A3B8', width: 1.5 },
};

export default function Slide08SensitivityRandom({ lang }: Props) {
  const isFa = lang === 'fa';
  const [viewMode, setViewMode] = useState<'sensitivity' | 'random'>('sensitivity');
  const [datasetIdx, setDatasetIdx] = useState<number>(0);
  const [hoverIdx, setHoverIdx] = useState<number>(5); // beta/beta_th = 1.0

  const dataset = SENSITIVITY_DATASETS[datasetIdx];
  const seriesKeys = Object.keys(SERIES_STYLE) as ('LGC' | 'GC' | 'LC' | 'CNCD' | 'CC' | 'DC')[];

  // Dynamic Y bounds for crisp legibility
  const allVals = seriesKeys.flatMap((k) => dataset.series[k]);
  const minY = Math.max(0.2, Math.floor((Math.min(...allVals) - 0.05) * 10) / 10);
  const maxY = Math.min(1.0, Math.ceil((Math.max(...allVals) + 0.04) * 10) / 10);

  const chartW = 540;
  const chartH = 230;
  const padL = 44;
  const padR = 18;
  const padT = 16;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const xPos = (i: number) => padL + (i / (BETA_RATIOS.length - 1)) * plotW;
  const yPos = (v: number) => padT + ((maxY - v) / (maxY - minY)) * plotH;

  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      {/* Header + Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            {isFa
              ? 'بخش‌های ۴.۴ و ۴.۶ · شکل‌های ۱۳–۱۵ و جداول ۵–۶ · آزمون پایداری'
              : 'Sections 4.4 & 4.6 · Figs. 13–15 & Tables 5–6 · Robustness Verification'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
            {isFa ? 'تحلیل حساسیت (β/β_th) و شبکه‌های تصادفی مقیاس‌آزاد' : 'Epidemic Sensitivity Sweep & Scale-Free Random Networks'}
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            onClick={() => setViewMode('sensitivity')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'sensitivity' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {isFa ? 'تحلیل حساسیت β/β_th' : 'β/β_th Sensitivity (Figs. 13–15)'}
          </button>
          <button
            onClick={() => setViewMode('random')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'random' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {isFa ? 'شبکه‌های واقعی و تصادفی (جدول ۶)' : 'Real vs. Scale-Free Random (Table 6)'}
          </button>
        </div>
      </div>

      {viewMode === 'sensitivity' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
          {/* Interactive Multi-Line Chart */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-4 gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {SENSITIVITY_DATASETS.map((ds, i) => (
                <button
                  key={ds.id}
                  onClick={() => setDatasetIdx(i)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    datasetIdx === i
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {ds.id}
                </button>
              ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3 flex-1 flex items-center justify-center">
              <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-full max-h-[250px]">
                {/* Horizontal grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const val = minY + frac * (maxY - minY);
                  const y = yPos(val);
                  return (
                    <g key={frac}>
                      <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#E2E8F0" strokeWidth={1} />
                      <text x={padL - 6} y={y + 3} textAnchor="end" className="font-math text-[10px] fill-slate-500">
                        {val.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {/* Threshold vertical marker at beta/beta_th = 1.0 */}
                <line
                  x1={xPos(5)}
                  y1={padT}
                  x2={xPos(5)}
                  y2={chartH - padB}
                  stroke="#94A3B8"
                  strokeDasharray="4 4"
                  strokeWidth={1.2}
                />
                <text x={xPos(5)} y={padT + 10} textAnchor="middle" className="font-math text-[9px] fill-slate-500">
                  β = β_th
                </text>

                {/* Active inspection vertical crosshair */}
                <line
                  x1={xPos(hoverIdx)}
                  y1={padT}
                  x2={xPos(hoverIdx)}
                  y2={chartH - padB}
                  stroke="#1D4ED8"
                  strokeOpacity={0.28}
                  strokeWidth={2}
                />

                {/* Series polylines */}
                {seriesKeys.map((key) => {
                  const pts = dataset.series[key].map((v, i) => `${xPos(i)},${yPos(v)}`).join(' ');
                  const st = SERIES_STYLE[key];
                  return (
                    <g key={key}>
                      <polyline
                        fill="none"
                        stroke={st.color}
                        strokeWidth={st.width}
                        strokeDasharray={st.dash}
                        points={pts}
                      />
                      <circle
                        cx={xPos(hoverIdx)}
                        cy={yPos(dataset.series[key][hoverIdx])}
                        r={key === 'LGC' ? 4.5 : 3}
                        fill={st.color}
                        stroke="#FFFFFF"
                        strokeWidth={1.2}
                      />
                    </g>
                  );
                })}

                {/* X-axis ticks + clickable hit areas */}
                {BETA_RATIOS.map((r, i) => (
                  <g key={r} onClick={() => setHoverIdx(i)} className="cursor-pointer">
                    <rect
                      x={xPos(i) - plotW / 22}
                      y={padT}
                      width={plotW / 11}
                      height={plotH + padB}
                      fill="transparent"
                    />
                    <text
                      x={xPos(i)}
                      y={chartH - 12}
                      textAnchor="middle"
                      className={`font-math text-[10px] ${hoverIdx === i ? 'fill-blue-700 font-bold' : 'fill-slate-500'}`}
                    >
                      {r.toFixed(1)}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                {seriesKeys.map((k) => (
                  <span key={k} className="inline-flex items-center gap-1.5 font-math text-[11px] text-slate-700">
                    <span className="inline-block w-3 h-0.5" style={{ backgroundColor: SERIES_STYLE[k].color }} />
                    {k}
                  </span>
                ))}
              </div>
              <span className="text-slate-500">
                {isFa ? 'برای بررسی دقیق روی هر نقطه β/β_th کلیک کنید' : 'Click any β/β_th column to inspect exact τ'}
              </span>
            </div>
          </div>

          {/* Right Inspector Card */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-4 gap-3">
            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-500">{isFa ? dataset.labelFa : dataset.label}</div>
              <div className="font-math text-lg font-bold text-blue-700">
                β / β<sub>th</sub> = {BETA_RATIOS[hoverIdx].toFixed(1)}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
              {seriesKeys
                .slice()
                .sort((a, b) => dataset.series[b][hoverIdx] - dataset.series[a][hoverIdx])
                .map((k, rank) => (
                  <div key={k} className="flex items-center justify-between text-xs py-1 border-b last:border-b-0 border-slate-100">
                    <span className={`font-math ${k === 'LGC' ? 'font-bold text-blue-700' : 'text-slate-700'}`}>
                      {rank + 1}. {k}
                    </span>
                    <span className={`font-math tabular-nums ${k === 'LGC' ? 'font-bold text-blue-700' : 'text-slate-800'}`}>
                      τ = {dataset.series[k][hoverIdx].toFixed(3)}
                    </span>
                  </div>
                ))}
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-white border border-slate-200 rounded-xl p-3">
              <strong className="text-slate-900">{isFa ? 'یافته کلیدی: ' : 'Key Finding: '}</strong>
              {isFa ? dataset.noteFa : dataset.noteEn}
            </p>
          </div>
        </div>
      ) : (
        /* Real vs. Scale-Free Random Networks View (Tables 5 & 6) */
        <div className="flex-1 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-4">
          <div className="text-sm text-slate-700 leading-relaxed">
            {isFa
              ? 'برای آزمون فرضیه بخش ۴.۴، دو شبکه تصادفی مقیاس‌آزاد (Barabási–Albert) دقیقاً هم‌تعداد گره و یال با Infectious و Email تولید شد. نتیجه جدول ۶: روش LGC در هر ۴ شبکه (واقعی و تصادفی) مقام اول را کسب کرد.'
              : 'To verify the sparse/long-path conjecture, Section 4.6 builds two Barabási–Albert scale-free random networks matching Infectious and Email in node and edge counts. Result (Table 6): LGC ranks #1 in all 4 networks.'}
          </div>

          <div className="overflow-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-3 text-start font-semibold">{isFa ? 'شبکه' : 'Network'}</th>
                  <th className="py-2.5 px-2 text-end font-math">⟨k⟩</th>
                  <th className="py-2.5 px-2 text-end font-math">⟨d⟩</th>
                  <th className="py-2.5 px-2 text-end font-math">DC</th>
                  <th className="py-2.5 px-2 text-end font-math">KS</th>
                  <th className="py-2.5 px-2 text-end font-math">CC</th>
                  <th className="py-2.5 px-2 text-end font-math">CNCD</th>
                  <th className="py-2.5 px-2 text-end font-math">GC</th>
                  <th className="py-2.5 px-2 text-end font-math">LC</th>
                  <th className="py-2.5 px-3 text-end font-math text-blue-700 font-bold">LGC ★</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {RANDOM_NETWORK_COMPARISON.map((row) => (
                  <tr key={row.name} className={row.type === 'random' ? 'bg-blue-50/30' : ''}>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">
                      {isFa ? row.nameFa : row.name}
                    </td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-500">{row.avgDegree.toFixed(2)}</td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-500">{row.avgDistance.toFixed(2)}</td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-600">{row.tau.DC.toFixed(4)}</td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-600">{row.tau.KS.toFixed(4)}</td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-600">{row.tau.CC.toFixed(4)}</td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-600">{row.tau.CNCD.toFixed(4)}</td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-600">{row.tau.GC.toFixed(4)}</td>
                    <td className="py-2.5 px-2 text-end font-math text-slate-600">{row.tau.LC.toFixed(4)}</td>
                    <td className="py-2.5 px-3 text-end font-math font-bold text-blue-700">
                      {row.tau.LGC.toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-white border border-slate-200">
              <strong className="text-slate-900">{isFa ? 'تأیید فرضیه ساختاری: ' : 'Conjecture Confirmed: '}</strong>
              {isFa
                ? 'هم در شبکه واقعی Email (۰٫۹۰۸۵) و هم در Random2 (۰٫۸۶۳۹) که درجه کمتر و مسیر بلندتری نسبت به Infectious و Random1 دارند، همبستگی LGC بالاتر است.'
                : 'Both Email (0.9085) and Random2 (0.8639)—which have smaller ⟨k⟩ and longer ⟨d⟩—achieve higher LGC correlation than Infectious (0.8454) and Random1 (0.8356).'}
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200">
              <strong className="text-slate-900">{isFa ? 'افت شدید K-Shell در شبکه‌های تصادفی: ' : 'K-Shell Collapse on Random Graphs: '}</strong>
              {isFa
                ? 'دقت K-Shell روی شبکه‌های تصادفی مقیاس‌آزاد به ۰٫۴۰–۰٫۴۶ سقوط می‌کند، در حالی که LGC بالای ۰٫۸۳۵ پایدار می‌ماند.'
                : 'K-Shell collapses to τ = 0.40–0.46 on Barabási–Albert random graphs, while LGC remains decisively above 0.835.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
