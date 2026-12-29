import { useState } from 'react';
import { REAL_NETWORKS, RealNetworkRecord } from '../data/paperData';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

export default function Slide10Conclusion({ lang }: Props) {
  const isFa = lang === 'fa';
  const [hovered, setHovered] = useState<RealNetworkRecord>(
    REAL_NETWORKS.find((n) => n.id === 'Power')!
  );

  // Map (<k>, <d>) onto clean log-scaled 2D phase space so Power (<d>=18.99) & Facebook (<k>=43.69) fit cleanly
  const chartW = 460;
  const chartH = 260;
  const padL = 48;
  const padR = 24;
  const padT = 20;
  const padB = 38;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const mapX = (k: number) => {
    const minL = Math.log10(2);
    const maxL = Math.log10(55);
    return padL + ((Math.log10(k) - minL) / (maxL - minL)) * plotW;
  };
  const mapY = (d: number) => {
    const minL = Math.log10(1.9);
    const maxL = Math.log10(24);
    return padT + ((maxL - Math.log10(d)) / (maxL - minL)) * plotH;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left: Interactive 2D Topological Applicability Map */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-3">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            {isFa ? 'بخش ۵ · نقشه ساختاری قلمرو برتری LGC' : 'Section 5 · Structural Regime Applicability Map'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
            {isFa ? 'جمع‌بندی: LGC در کدام شبکه‌ها می‌درخشد؟' : 'Conclusion: Where LGC Excels Most'}
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3 flex-1 flex items-center justify-center">
          <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-full max-h-[260px]">
            {/* Upper-left shaded "LGC Ideal Regime" (Low <k>, Long <d>) */}
            <rect
              x={padL}
              y={padT}
              width={plotW * 0.56}
              height={plotH * 0.72}
              rx={8}
              fill="#EFF6FF"
              stroke="#BFDBFE"
              strokeDasharray="4 4"
            />
            <text x={padL + 10} y={padT + 16} className="text-[10px] font-semibold fill-blue-700">
              {isFa ? 'قلمرو طلایی LGC (درجه کمتر، مسیر بلندتر)' : 'LGC Sweet Spot (Lower ⟨k⟩, Longer ⟨d⟩)'}
            </text>

            {/* Axes */}
            <line x1={padL} y1={chartH - padB} x2={chartW - padR} y2={chartH - padB} stroke="#94A3B8" strokeWidth={1.2} />
            <line x1={padL} y1={padT} x2={padL} y2={chartH - padB} stroke="#94A3B8" strokeWidth={1.2} />

            {/* Axis Labels */}
            <text x={padL + plotW / 2} y={chartH - 8} textAnchor="middle" className="font-math text-[10px] fill-slate-600">
              {isFa ? 'میانگین درجه ⟨k⟩ (مقیاس لگاریتمی)' : 'Average Degree ⟨k⟩ (log scale)'}
            </text>
            <text
              x={14}
              y={padT + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 14 ${padT + plotH / 2})`}
              className="font-math text-[10px] fill-slate-600"
            >
              {isFa ? 'میانگین فاصله ⟨d⟩' : 'Avg Path ⟨d⟩'}
            </text>

            {/* Plot 10 Networks */}
            {REAL_NETWORKS.map((net) => {
              const cx = mapX(net.avgDegree);
              const cy = mapY(net.avgDistance);
              const isWin = net.winner === 'LGC';
              const isActive = hovered.id === net.id;
              return (
                <g
                  key={net.id}
                  onMouseEnter={() => setHovered(net)}
                  onClick={() => setHovered(net)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isActive ? 9 : 6.5}
                    fill={isWin ? '#1D4ED8' : '#D97706'}
                    stroke={isActive ? '#0F172A' : '#FFFFFF'}
                    strokeWidth={isActive ? 2.2 : 1.4}
                  />
                  <text
                    x={cx}
                    y={cy - 10}
                    textAnchor="middle"
                    className={`font-math text-[9.5px] select-none ${isActive ? 'fill-slate-900 font-bold' : 'fill-slate-600'}`}
                  >
                    {net.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Hovered Network Summary Strip */}
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-semibold text-slate-900">{isFa ? hovered.nameFa : hovered.name}</span>
            <span className="text-slate-400 mx-1.5">·</span>
            <span className="font-math text-slate-600">
              ⟨k⟩ = {hovered.avgDegree.toFixed(2)}, ⟨d⟩ = {hovered.avgDistance.toFixed(2)}
            </span>
          </div>
          <div className="font-math font-semibold">
            {hovered.winner === 'LGC' ? (
              <span className="text-blue-700">★ LGC #1 (τ = {hovered.tau.LGC.toFixed(4)})</span>
            ) : (
              <span className="text-amber-700">
                LGC τ = {hovered.tau.LGC.toFixed(4)} ({hovered.winner}: {hovered.tau[hovered.winner].toFixed(4)})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right: Key Takeaways, Limitations & Future Work */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-900">
            {isFa ? 'سه دستاورد اصلی پژوهش' : 'Three Core Contributions'}
          </h3>
          <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
            <li>
              <strong className="text-slate-900">{isFa ? '۱. غلبه بر تله خوشه: ' : '1. Escapes Cluster Traps: '}</strong>
              {isFa
                ? 'جایگزینی درجه با انرژی لاپلاسین، هم درجه گره و هم قدرت همسایگان را در معادله گرانش وارد می‌کند.'
                : 'Replacing raw degree with Laplacian centrality injects neighbor degrees directly into Newtonian gravity.'}
            </li>
            <li>
              <strong className="text-slate-900">{isFa ? '۲. تفکیک دقیق و همبستگی برتر: ' : '2. Superior Discrimination & Accuracy: '}</strong>
              {isFa
                ? 'گره‌های هم‌امتیاز در DC، GC و LC را جدا می‌کند و در ۷/۱۰ شبکه واقعی و ۴/۴ آزمون واقعی/تصادفی اول می‌شود.'
                : 'Breaks ties missed by DC, GC, and LC; ranks #1 in 7/10 real networks and 4/4 real-vs-random benchmarks.'}
            </li>
            <li>
              <strong className="text-slate-900">{isFa ? '۳. مقیاس‌پذیر برای زیرساخت‌های حیاتی: ' : '3. Practical for Infrastructure & Bio-Networks: '}</strong>
              {isFa
                ? 'در شبکه‌های خلوت مانند شبکه برق و شبکه‌های عصبی با پیچیدگی نزدیک به خطی عمل می‌کند.'
                : 'Approaches linear complexity in sparse topologies like power grids, neuronal nets, and protein webs.'}
            </li>
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
          <h3 className="text-sm font-semibold text-slate-900">
            {isFa ? 'محدودیت‌ها و مسیرهای پژوهش آینده' : 'Limitations & Future Research'}
          </h3>
          <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
            <div className="p-3 rounded-lg bg-white border border-slate-200">
              <div className="font-semibold text-slate-900 mb-0.5">
                {isFa ? '۱. شبکه‌های اجتماعی بسیار متراکم' : '1. High-Degree, Short-Diameter Social Networks'}
              </div>
              <p className="text-slate-600">
                {isFa
                  ? 'در شبکه‌هایی با میانگین درجه بالا و فاصله کوتاه (مانند Facebook، PBlogs، USAir) نیاز به تنظیم دقیق‌تر شعاع و وزن‌دهی است.'
                  : 'Slightly trails CNCD or LC on ultra-dense, short-path graphs (Facebook, PBlogs, USAir); adaptive truncation merits study.'}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-white border border-slate-200">
              <div className="font-semibold text-slate-900 mb-0.5">
                {isFa ? '۲. تعمیم به شبکه‌های وزن‌دار (Weighted Networks)' : '2. Extension to Weighted Networks'}
              </div>
              <p className="text-slate-600">
                {isFa
                  ? 'گسترش فرمول انرژی لاپلاسین و فاصله مؤثر برای شبکه‌هایی که یال‌ها دارای وزن یا ظرفیت متفاوت هستند.'
                  : 'Extending weighted Laplacian energy and effective edge-weighted distances to capture heterogeneous link strengths.'}
              </p>
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 flex items-center justify-between">
          <span>{isFa ? 'ژانگ، شوای و لو (Information Sciences, 2022)' : 'Zhang, Shuai, & Lü (Information Sciences, 2022)'}</span>
          <span className="font-semibold text-slate-800">{isFa ? 'پرسش و پاسخ؟' : 'Questions & Discussion'}</span>
        </div>
      </div>
    </div>
  );
}
