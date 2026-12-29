import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ARPA_AVG_DISTANCE,
  ARPA_EDGES,
  ARPA_NODES,
  ARPA_TRUNCATION_RADIUS,
  ArpaMethodKey,
  computeArpaRawLgc,
  getArpaNeighbors,
} from '../data/paperData';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

const METRICS: ArpaMethodKey[] = ['LGC', 'LC', 'GC', 'CNCD', 'DC', 'CC', 'BC'];

export default function Slide05ArpaWalkthrough({ lang }: Props) {
  const [selectedId, setSelectedId] = useState<number>(2);
  const [metric, setMetric] = useState<ArpaMethodKey>('LGC');
  const isFa = lang === 'fa';

  const selectedNode = ARPA_NODES.find((n) => n.id === selectedId)!;
  const neighbors = getArpaNeighbors(selectedId);
  const lgcCalc = computeArpaRawLgc(selectedId);

  // Tie count diagnostic for active metric
  const uniqueScores = new Set(ARPA_NODES.map((n) => n.scores[metric].toFixed(3))).size;

  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            {isFa
              ? `بخش ۳.۲ · شکل ۱ و جداول ۱–۲ · ۲۱ گره، ۲۶ یال · ⟨d⟩ = ${ARPA_AVG_DISTANCE} · شعاع برش = ${ARPA_TRUNCATION_RADIUS}`
              : `Section 3.2 · Fig. 1 & Tables 1–2 · 21 Nodes, 26 Edges · ⟨d⟩ = ${ARPA_AVG_DISTANCE} · R = ${ARPA_TRUNCATION_RADIUS}`}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
            {isFa ? 'مثال عددی: شبکه ۲۱ گره‌ای ARPA' : 'Numerical Walkthrough: The 21-Node ARPA Network'}
          </h2>
        </div>

        {/* Metric Overlay Selector */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {METRICS.map((m) => (
            <button
              key={m}
              onClick={() => setMetric(m)}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                metric === m
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Interactive ARPA Graph (8 cols) + Live Calculation Inspector (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
        {/* ARPA Interactive SVG */}
        <div className="lg:col-span-8 flex flex-col rounded-2xl bg-slate-50 border border-slate-200 p-4 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              {isFa
                ? 'روی هر یک از ۲۱ گره کلیک کنید تا همسایگان شعاع برش و مقدار LGC آن را ببینید'
                : 'Click any of the 21 nodes to inspect its truncation-radius neighbors & scores'}
            </span>
            <span className="font-math text-slate-700">
              {isFa ? `مقادیر متمایز (${metric}):` : `Distinct Ranks (${metric}):`}{' '}
              <strong className={metric === 'LGC' ? 'text-blue-700' : 'text-slate-900'}>
                {uniqueScores} / 21
              </strong>
            </span>
          </div>

          <div className="flex-1 bg-white rounded-xl border border-slate-200 flex items-center justify-center p-2">
            <svg viewBox="0 0 845 315" className="w-full h-full max-h-[300px]" role="img" aria-label="Interactive ARPA 21-node network">
              {/* Edges */}
              {ARPA_EDGES.map(([uId, vId], idx) => {
                const u = ARPA_NODES.find((n) => n.id === uId)!;
                const v = ARPA_NODES.find((n) => n.id === vId)!;
                const isIncident = uId === selectedId || vId === selectedId;
                return (
                  <line
                    key={idx}
                    x1={u.x}
                    y1={u.y}
                    x2={v.x}
                    y2={v.y}
                    stroke={isIncident ? '#1D4ED8' : '#CBD5E1'}
                    strokeWidth={isIncident ? 2.8 : 1.5}
                  />
                );
              })}

              {/* Nodes */}
              {ARPA_NODES.map((node) => {
                const score = node.scores[metric];
                const isSelected = node.id === selectedId;
                const isNb = neighbors.includes(node.id);
                const radius = 12 + score * 10;

                const fill = isSelected
                  ? '#1D4ED8'
                  : isNb
                  ? '#FEF3C7'
                  : score >= 0.7
                  ? '#DBEAFE'
                  : '#FFFFFF';
                const stroke = isSelected
                  ? '#0F172A'
                  : isNb
                  ? '#D97706'
                  : score >= 0.7
                  ? '#2563EB'
                  : '#64748B';

                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                  >
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      animate={{ r: radius }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 2.6 : isNb ? 2.2 : 1.5}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      className="font-math text-[11px] font-semibold select-none"
                      fill={isSelected ? '#FFFFFF' : '#0F172A'}
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Quick Classroom Jump Buttons for Tie-Breaking Proof */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-medium">
              {isFa ? 'بررسی سریع شکست تساوی:' : 'Inspect Tie-Breaking:'}
            </span>
            {[
              { id: 2, labelEn: 'Node 2 (#1 LGC = 4788)', labelFa: 'گره ۲ (نفر اول: ۴۷۸۸)' },
              { id: 3, labelEn: 'Node 3 (Tied DC=1.0)', labelFa: 'گره ۳ (تساوی DC=1)' },
              { id: 16, labelEn: 'Node 16 vs 17 (GC/LC tie)', labelFa: 'گره ۱۶ در برابر ۱۷' },
              { id: 8, labelEn: 'Node 8 vs 9 (GC/LC tie)', labelFa: 'گره ۸ در برابر ۹' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setSelectedId(btn.id)}
                className={`px-2.5 py-1 rounded-md border text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  selectedId === btn.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                {isFa ? btn.labelFa : btn.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Right Inspector: Exact Formula Terms & Normalized Table 2 Comparison */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-4 gap-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">
                {isFa ? `جزئیات گره ${selectedNode.id}` : `Node ${selectedNode.id} Breakdown`}
              </h3>
              <span className="font-math text-xs text-blue-700 font-semibold">
                k = {selectedNode.degree} · LC = {selectedNode.lc}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {isFa
                ? 'چون ⟨d⟩/2 = 1.7334، فقط همسایگان با فاصله ۱ محاسبه می‌شوند:'
                : 'Since ⟨d⟩/2 = 1.7334, only integer distance d = 1 pairs enter the sum:'}
            </p>
          </div>

          {/* Exact lgf(i,j) terms */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5 font-math text-xs">
            {lgcCalc.terms.map((t) => (
              <div key={t.neighbor} className="flex items-center justify-between text-slate-700 tabular-nums">
                <span>
                  lgf({selectedNode.id}, {t.neighbor}) = ({t.lcI}×{t.lcJ})/1²
                </span>
                <span className="font-semibold text-slate-900">{t.force}</span>
              </div>
            ))}
            <div className="pt-2 mt-1 border-t border-slate-200 flex items-center justify-between text-blue-700 font-bold text-sm">
              <span>Raw LGC({selectedNode.id})</span>
              <span>{lgcCalc.total}</span>
            </div>
          </div>

          {/* Normalized Table 2 comparison */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {isFa ? 'امتیازهای نرمال‌شده جدول ۲ (بین ۰ و ۱)' : 'Normalized Table 2 Scores [0, 1]'}
            </div>
            <div className="space-y-1.5">
              {METRICS.map((m) => {
                const val = selectedNode.scores[m];
                return (
                  <div key={m} className="flex items-center gap-2 text-xs">
                    <span className={`font-math w-11 shrink-0 ${m === 'LGC' ? 'font-bold text-blue-700' : 'text-slate-600'}`}>
                      {m}
                    </span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ width: `${Math.max(2, val * 100)}%` }}
                        transition={{ duration: 0.25 }}
                        className={`h-full rounded-full ${m === 'LGC' ? 'bg-blue-700' : 'bg-slate-400'}`}
                      />
                    </div>
                    <span className="font-math w-12 text-right tabular-nums text-slate-800">{val.toFixed(3)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] text-slate-600 leading-relaxed">
            {isFa
              ? 'نکته: در کل شبکه ARPA، مقدار K-Shell برای همه ۲۱ گره برابر ۲ است؛ اما LGC گره‌های ۱۶ (0.311) و ۱۷ (0.301) و نیز ۸ (0.006) و ۹ (0.000) را تفکیک می‌کند.'
              : 'Note: K-Shell assigns 2 to all 21 nodes; LGC cleanly separates ties missed by GC & LC—e.g. Nodes 16 (0.311) vs 17 (0.301) and 8 (0.006) vs 9 (0.000).'}
          </div>
        </div>
      </div>
    </div>
  );
}
