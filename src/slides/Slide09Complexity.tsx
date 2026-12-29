import { useState } from 'react';
import { motion } from 'framer-motion';
import { COMPLEXITY_METHODS } from '../data/paperData';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

function formatOps(ops: number): string {
  if (ops >= 1e9) return `${(ops / 1e9).toFixed(1)}B`;
  if (ops >= 1e6) return `${(ops / 1e6).toFixed(1)}M`;
  if (ops >= 1e3) return `${(ops / 1e3).toFixed(1)}K`;
  return ops.toFixed(0);
}

export default function Slide09Complexity({ lang }: Props) {
  const isFa = lang === 'fa';
  const [n, setN] = useState<number>(5000);
  const [avgK, setAvgK] = useState<number>(5);
  const avgD = Math.max(2.2, Math.log(n) / Math.log(Math.max(2, avgK)));

  const opsList = COMPLEXITY_METHODS.map((m) => ({
    ...m,
    ops: m.estimateOps(n, avgK, avgD),
  }));
  const maxLog = Math.log10(Math.max(...opsList.map((o) => o.ops)));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch h-full">
      {/* Left: Complexity Table + Scaling Sliders */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500">
            {isFa ? 'بخش ۴.۵ · تحلیل پیچیدگی زمانی و مقیاس‌پذیری' : 'Section 4.5 · Asymptotic Time Complexity'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight headline-balance">
            {isFa ? 'تعادل طلایی دقت و سرعت: نزدیک به خطی در شبکه‌های خلوت' : 'Accuracy vs. Speed: Near-Linear Scaling in Sparse Networks'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isFa
              ? 'محاسبه LC تنها O(n⟨k⟩) هزینه دارد. با برش مسیرهای کوتاه در نصف میانگین فاصله، پیچیدگی LGC از O(n²) به O(n⟨k⟩^(⟨d⟩/2)) فروکاهش می‌یابد.'
              : 'Computing LC costs only O(n⟨k⟩). Restricting gravity sums to distance ≤ ⟨d⟩/2 collapses worst-case O(n²) down to O(n⟨k⟩^(⟨d⟩/2))—near-linear in sparse real networks.'}
          </p>
        </div>

        {/* Interactive Network Scale Sliders */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <label className="block space-y-1">
            <div className="flex justify-between">
              <span className="font-semibold text-slate-700">{isFa ? 'تعداد گره‌ها (n)' : 'Network Size (n)'}</span>
              <span className="font-math font-bold text-blue-700">{n.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={200}
              max={30000}
              step={200}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between">
              <span className="font-semibold text-slate-700">{isFa ? 'میانگین درجه ⟨k⟩ (خلوتی شبکه)' : 'Average Degree ⟨k⟩ (Sparsity)'}</span>
              <span className="font-math font-bold text-slate-900">{avgK}</span>
            </div>
            <input
              type="range"
              min={2}
              max={30}
              step={1}
              value={avgK}
              onChange={(e) => setAvgK(Number(e.target.value))}
              className="w-full accent-slate-700 cursor-pointer"
            />
          </label>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
            <span>{isFa ? 'نسبت سرعت LGC به BC:' : 'LGC Speedup vs. BC:'}</span>
            <span className="font-math font-bold text-emerald-700">
              {formatOps(opsList.find((o) => o.key === 'BC')!.ops / opsList.find((o) => o.key === 'LGC')!.ops)}× faster
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700 leading-relaxed">
          <strong className="text-blue-800">{isFa ? 'جمع‌بندی کارایی: ' : 'Efficiency Verdict: '}</strong>
          {isFa
            ? 'روش‌های CC و BC با پیچیدگی O(n³) در گراف‌های بزرگ غیرعملی‌اند و دقت کمتری هم دارند؛ LGC بالاترین میانگین τ (۰٫۸۵۹۳) را بدون هزینه مکعبی به دست می‌آورد.'
            : 'Global path methods CC and BC cost O(n³) yet yield lower τ; LGC achieves the highest 10-network mean τ (0.8593) without cubic blowup.'}
        </div>
      </div>

      {/* Right: Log-Scale Operations Bar Chart + Mean Accuracy Pairing */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {isFa ? 'مقایسه هزینه محاسباتی (مقیاس لگاریتمی) و میانگین دقت τ' : 'Estimated Operations (Log₁₀ Scale) vs. 10-Network Mean τ'}
            </h3>
            <p className="text-xs text-slate-500">
              {isFa ? 'میله کوتاه‌تر = سریع‌تر · عدد سمت راست = میانگین همبستگی کندال در ۱۰ شبکه' : 'Shorter bar = faster runtime · Right column = mean Kendall τ across 10 networks'}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1 flex flex-col justify-center gap-2.5">
          {opsList.map((item) => {
            const logPct = Math.max(8, (Math.log10(Math.max(10, item.ops)) / maxLog) * 100);
            const isLgc = item.key === 'LGC';
            const isCubic = item.bigO === 'O(n³)';
            return (
              <div key={item.key} className="grid grid-cols-12 items-center gap-2 text-xs">
                <div className="col-span-3 flex items-center justify-between gap-1">
                  <span className={`font-math ${isLgc ? 'font-bold text-blue-700' : 'font-semibold text-slate-800'}`}>
                    {item.key}
                  </span>
                  <span className="font-math text-[10px] text-slate-400">{item.bigO}</span>
                </div>

                <div className="col-span-6 h-4 bg-slate-100 rounded-md overflow-hidden">
                  <motion.div
                    animate={{ width: `${logPct}%` }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className={`h-full rounded-md ${
                      isLgc ? 'bg-blue-700' : isCubic ? 'bg-red-500/80' : 'bg-slate-400'
                    }`}
                  />
                </div>

                <div className="col-span-3 flex items-center justify-end gap-2 font-math tabular-nums text-[11px]">
                  <span className={isCubic ? 'text-red-700 font-semibold' : 'text-slate-600'}>
                    {formatOps(item.ops)}
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className={isLgc ? 'font-bold text-blue-700' : 'text-slate-700'}>
                    τ {item.avgTau.toFixed(3)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="p-2.5 rounded-xl bg-white border border-slate-200">
            <div className="font-math font-bold text-slate-900">O(n) / O(n⟨k⟩)</div>
            <div className="text-[11px] text-slate-500">{isFa ? 'DC, KS, LWC, CNCD, LC' : 'DC, KS, LWC, CNCD, LC'}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200">
            <div className="font-math font-bold text-blue-700">O(n⟨k⟩^⟨d⟩/2)</div>
            <div className="text-[11px] text-blue-700">{isFa ? 'LGC: بهینه دقت و سرعت' : 'LGC: Pareto Sweet Spot'}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-slate-200">
            <div className="font-math font-bold text-red-700">O(n³)</div>
            <div className="text-[11px] text-slate-500">{isFa ? 'CC, BC (کند در گراف بزرگ)' : 'CC, BC (Slow on Large N)'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
