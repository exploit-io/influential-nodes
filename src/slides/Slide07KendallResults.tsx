import { useState } from 'react';
import { motion } from 'framer-motion';
import { MethodKey, REAL_NETWORKS } from '../data/paperData';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

const ALL_METHODS: MethodKey[] = ['DC', 'KS', 'CC', 'BC', 'LWC', 'CNCD', 'GC', 'LC', 'LGC'];

export default function Slide07KendallResults({ lang }: Props) {
  const isFa = lang === 'fa';
  const [filter, setFilter] = useState<'all' | 'sparse-long' | 'dense-short'>('all');
  const [selectedNetId, setSelectedNetId] = useState<string>('NetScience');

  const visibleNetworks = REAL_NETWORKS.filter((n) => (filter === 'all' ? true : n.regime === filter));
  const activeNet =
    visibleNetworks.find((n) => n.id === selectedNetId) ?? visibleNetworks[0];

  const lgcTau = activeNet.tau.LGC;
  const gcTau = activeNet.tau.GC;
  const bestTau = Math.max(...ALL_METHODS.map((m) => activeNet.tau[m]));
  const gainOverGc = lgcTau - gcTau;

  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      {/* Top Title + Regime Filter */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            {isFa ? 'بخش ۴.۲ · جدول ۴ و شکل ۲ · مقایسه ۹ معیار مرکزیت در ۱۰ شبکه واقعی' : 'Section 4.2 · Table 4 & Fig. 2 · 9 Centrality Methods Across 10 Real Networks'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
            {isFa ? 'نتایج اصلی: پیروزی LGC در ۷ از ۱۰ شبکه واقعی' : 'Headline Benchmark: LGC Achieves #1 Kendall’s τ in 7 of 10 Networks'}
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {[
            { id: 'all', en: 'All 10 (7/10 Wins)', fa: 'همه ۱۰ شبکه (۷ برد)' },
            { id: 'sparse-long', en: 'Sparse & Long-Path (5/5)', fa: 'خلوت و مسیر بلند (۵/۵)' },
            { id: 'dense-short', en: 'Dense & Short-Path (2/5)', fa: 'متراکم و کوتاه (۲/۵)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id as 'all' | 'sparse-long' | 'dense-short');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isFa ? tab.fa : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Clickable 10-Network Selector List */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl bg-slate-50 border border-slate-200 p-3.5 overflow-auto">
          <div className="grid grid-cols-12 text-[11px] font-semibold text-slate-500 px-2.5 pb-2 border-b border-slate-200">
            <span className="col-span-5">{isFa ? 'شبکه' : 'Network'}</span>
            <span className="col-span-2 text-end font-math">⟨k⟩</span>
            <span className="col-span-2 text-end font-math">⟨d⟩</span>
            <span className="col-span-3 text-end font-math">LGC τ</span>
          </div>
          <div className="divide-y divide-slate-200/60 mt-1">
            {visibleNetworks.map((net) => {
              const isSelected = net.id === activeNet.id;
              const isWinner = net.winner === 'LGC';
              return (
                <button
                  key={net.id}
                  onClick={() => setSelectedNetId(net.id)}
                  className={`w-full grid grid-cols-12 items-center px-2.5 py-2 text-xs rounded-lg transition-colors cursor-pointer text-start ${
                    isSelected
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  <span className="col-span-5 font-semibold truncate">
                    {net.name}{' '}
                    <span className={`font-normal text-[10px] ${isSelected ? 'text-blue-200' : isWinner ? 'text-emerald-700' : 'text-slate-400'}`}>
                      {isWinner ? '★ #1' : `(${net.winner})`}
                    </span>
                  </span>
                  <span className={`col-span-2 text-end font-math tabular-nums ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                    {net.avgDegree.toFixed(1)}
                  </span>
                  <span className={`col-span-2 text-end font-math tabular-nums ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                    {net.avgDistance.toFixed(1)}
                  </span>
                  <span className={`col-span-3 text-end font-math font-bold tabular-nums ${isSelected ? 'text-white' : isWinner ? 'text-blue-700' : 'text-slate-700'}`}>
                    {net.tau.LGC.toFixed(4)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Animated Grouped Bar Comparison for Selected Network */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {isFa ? activeNet.nameFa : `${activeNet.name} (${activeNet.domain})`}
              </h3>
              <div className="text-xs text-slate-500 font-math">
                N = {activeNet.nodes.toLocaleString()} · E = {activeNet.edges.toLocaleString()} · ⟨k⟩ = {activeNet.avgDegree.toFixed(2)} · ⟨d⟩ = {activeNet.avgDistance.toFixed(2)} · β_th = {activeNet.betaTh.toFixed(4)}
              </div>
            </div>

            <div className="text-end">
              <div className="text-[11px] text-slate-500">{isFa ? 'اختلاف LGC با GC اولیه' : 'LGC vs. Original GC'}</div>
              <div className={`font-math text-base font-bold tabular-nums ${gainOverGc >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                {gainOverGc >= 0 ? '+' : ''}
                {gainOverGc.toFixed(4)} τ
              </div>
            </div>
          </div>

          {/* 9-Method Bar Chart */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1 flex flex-col justify-center gap-2">
            {ALL_METHODS.map((m) => {
              const val = activeNet.tau[m];
              const isLgc = m === 'LGC';
              const isTop = Math.abs(val - bestTau) < 1e-6;
              return (
                <div key={m} className="grid grid-cols-12 items-center gap-2 text-xs">
                  <span
                    className={`col-span-2 font-math text-end ${
                      isLgc ? 'font-bold text-blue-700' : isTop ? 'font-bold text-emerald-700' : 'text-slate-600'
                    }`}
                  >
                    {m}
                  </span>
                  <div className="col-span-8 h-4 bg-slate-100 rounded-md overflow-hidden relative">
                    <motion.div
                      animate={{ width: `${Math.max(4, val * 100)}%` }}
                      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                      className={`h-full rounded-md ${
                        isLgc ? 'bg-blue-700' : isTop ? 'bg-emerald-600' : 'bg-slate-400/80'
                      }`}
                    />
                  </div>
                  <span
                    className={`col-span-2 font-math tabular-nums text-end ${
                      isLgc ? 'font-bold text-blue-700' : isTop ? 'font-bold text-emerald-700' : 'text-slate-700'
                    }`}
                  >
                    {val.toFixed(4)}
                    {isTop ? ' ★' : ''}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="text-xs text-slate-600 leading-relaxed">
            {activeNet.winner === 'LGC' ? (
              <span>
                <strong className="text-slate-900">{isFa ? 'تحلیل: ' : 'Takeaway: '}</strong>
                {isFa
                  ? `در شبکه ${activeNet.name}، روش LGC رتبه نخست (τ = ${lgcTau.toFixed(4)}) را کسب می‌کند و از روش‌های GC (${gcTau.toFixed(4)}) و BC (${activeNet.tau.BC.toFixed(4)}) به شکل محسوسی پیشی می‌گیرد.`
                  : `In ${activeNet.name}, LGC wins outright (τ = ${lgcTau.toFixed(4)}), beating original GC (${gcTau.toFixed(4)}) and classical BC (${activeNet.tau.BC.toFixed(4)}).`}
              </span>
            ) : (
              <span>
                <strong className="text-slate-900">{isFa ? 'تحلیل: ' : 'Takeaway: '}</strong>
                {isFa
                  ? `در شبکه بسیار متراکم ${activeNet.name}، روش ${activeNet.winner} با اختلاف بسیار اندک (${(bestTau - lgcTau).toFixed(4)}) اول می‌شود و LGC همچنان عملکردی رقابتی و بسیار نزدیک دارد.`
                  : `In dense short-path ${activeNet.name}, ${activeNet.winner} edges ahead by only ${(bestTau - lgcTau).toFixed(4)}, confirming LGC remains highly competitive even outside its ideal sparse regime.`}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
