import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Scissors } from 'lucide-react';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

const MINI_NODES = [
  { id: 1, x: 75, y: 125 },
  { id: 2, x: 185, y: 70 },
  { id: 3, x: 300, y: 70 },
  { id: 4, x: 185, y: 185 },
  { id: 5, x: 300, y: 185 },
  { id: 6, x: 395, y: 125 },
];

const MINI_EDGES: [number, number][] = [
  [1, 2],
  [1, 4],
  [2, 3],
  [2, 4],
  [2, 5],
  [3, 5],
  [3, 6],
  [4, 5],
  [5, 6],
];

function getNeighbors(id: number) {
  return MINI_EDGES.filter(([u, v]) => u === id || v === id).map(([u, v]) => (u === id ? v : u));
}

function getDegree(id: number) {
  return getNeighbors(id).length;
}

export default function Slide03Laplacian({ lang }: Props) {
  const [selectedId, setSelectedId] = useState<number>(2);
  const [removed, setRemoved] = useState<boolean>(false);
  const isFa = lang === 'fa';

  const neighbors = getNeighbors(selectedId);
  const ki = getDegree(selectedId);
  const sumNeighborDeg = neighbors.reduce((sum, nb) => sum + getDegree(nb), 0);

  // Total graph energy E(G) = sum(k_v^2 + k_v)
  const totalEnergyBefore = MINI_NODES.reduce((sum, n) => {
    const d = getDegree(n.id);
    return sum + d * d + d;
  }, 0);

  const lcValue = ki * ki + ki + 2 * sumNeighborDeg;
  const totalEnergyAfter = totalEnergyBefore - lcValue;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left: Mathematical Derivation */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500">
            {isFa ? 'بخش ۳.۱ · مبنای ریاضی (معادلات ۶ تا ۱۱)' : 'Section 3.1 · Mathematical Basis (Eqs. 6–11)'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight headline-balance">
            {isFa ? 'از مرکزیت گرانشی تا انرژی لاپلاسین' : 'From Gravity Centrality to Laplacian Energy Loss'}
          </h2>
        </div>

        {/* Step 1: Original GC */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>{isFa ? '۱. مرکزیت گرانشی اولیه (Li et al., 2019)' : '1. Initial Truncated Gravity Centrality (Eq. 7)'}</span>
            <span className="font-math text-slate-400">Eq. (7)</span>
          </div>
          <div className="font-math text-sm sm:text-base bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-slate-900 text-center">
            GC(i) = ∑<sub>j≠i, d_ij ≤ ⟨d⟩/2</sub> ( k<sub>i</sub> · k<sub>j</sub> ) / d<sub>ij</sub>²
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {isFa
              ? 'نقطه ضعف: جرم گره فقط برابر درجه k_i است و هیچ اطلاعی از میزان اتصال همسایگان گره ندارد.'
              : 'Limitation: mass = k_i ignores whether neighbors are hubs or degree-1 leaves.'}
          </p>
        </div>

        {/* Step 2: Laplacian Matrix & Energy */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>{isFa ? '۲. ماتریس لاپلاسین و افت انرژی پس از حذف گره' : '2. Laplacian Matrix & Node-Removal Energy Drop'}</span>
            <span className="font-math text-slate-400">Eqs. (10–11)</span>
          </div>
          <div className="font-math text-xs sm:text-sm bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-slate-800 space-y-1.5 text-center">
            <div>L = K − A , &nbsp; E(G) = ∑ λ<sub>i</sub>² = ∑ (k<sub>i</sub>² + k<sub>i</sub>)</div>
            <div className="text-blue-700 font-semibold text-sm sm:text-base pt-1 border-t border-slate-100">
              LC(i) = E(G) − E(G<sub>−i</sub>) = k<sub>i</sub>² + k<sub>i</sub> + 2 ∑<sub>j∈Γ_i</sub> k<sub>j</sub>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {isFa
              ? 'یافته کلیدی: با حذف گره i، درجه هر همسایه دقیقاً ۱ واحد کم می‌شود. در نتیجه انرژی لاپلاسین بدون محاسبه مقادیر ویژه و تنها در زمان O(n⟨k⟩) محاسبه می‌شود!'
              : 'Key algebraic collapse: deleting node i lowers each neighbor’s degree by 1, turning global eigenvalues into a pure semi-local formula computable in O(n⟨k⟩)!'}
          </p>
        </div>
      </div>

      {/* Right: Interactive Node-Removal Energy Simulator */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {isFa ? 'شبیه‌ساز حذف گره و افت انرژی لاپلاسین' : 'Interactive Node-Removal Energy Simulator'}
            </h3>
            <p className="text-xs text-slate-500">
              {isFa ? 'روی هر گره کلیک کنید و سپس دکمه حذف را بزنید' : 'Click any node to inspect, then toggle removal'}
            </p>
          </div>
          <button
            onClick={() => setRemoved((r) => !r)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              removed
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            {removed ? <RotateCcw className="w-3.5 h-3.5" /> : <Scissors className="w-3.5 h-3.5" />}
            {removed
              ? isFa
                ? `بازگرداندن گره ${selectedId}`
                : `Restore Node ${selectedId}`
              : isFa
              ? `حذف گره ${selectedId}`
              : `Remove Node ${selectedId}`}
          </button>
        </div>

        {/* SVG Graph */}
        <div className="relative flex-1 min-h-[210px] rounded-xl bg-white border border-slate-200 flex items-center justify-center">
          <svg viewBox="0 0 460 250" className="w-full h-full max-h-[240px]">
            {MINI_EDGES.map(([u, v], idx) => {
              const nu = MINI_NODES.find((n) => n.id === u)!;
              const nv = MINI_NODES.find((n) => n.id === v)!;
              const incident = u === selectedId || v === selectedId;
              return (
                <motion.line
                  key={idx}
                  x1={nu.x}
                  y1={nu.y}
                  x2={nv.x}
                  y2={nv.y}
                  stroke={incident ? (removed ? '#DC2626' : '#1D4ED8') : '#CBD5E1'}
                  strokeWidth={incident ? 2.4 : 1.6}
                  strokeDasharray={incident && removed ? '5 5' : undefined}
                  animate={{ opacity: incident && removed ? 0.3 : 1 }}
                  transition={{ duration: 0.25 }}
                />
              );
            })}

            {MINI_NODES.map((n) => {
              const isSelected = n.id === selectedId;
              const isNb = neighbors.includes(n.id);
              const baseDeg = getDegree(n.id);
              const shownDeg = removed && isNb ? baseDeg - 1 : baseDeg;

              return (
                <g
                  key={n.id}
                  onClick={() => {
                    setSelectedId(n.id);
                    setRemoved(false);
                  }}
                  className="cursor-pointer"
                >
                  <motion.circle
                    cx={n.x}
                    cy={n.y}
                    r={isSelected ? 22 : 18}
                    animate={{
                      opacity: isSelected && removed ? 0.28 : 1,
                      scale: isSelected && removed ? 0.85 : 1,
                    }}
                    fill={
                      isSelected
                        ? removed
                          ? '#FEE2E2'
                          : '#1D4ED8'
                        : isNb
                        ? '#FEF3C7'
                        : '#F8FAFC'
                    }
                    stroke={
                      isSelected
                        ? removed
                          ? '#DC2626'
                          : '#0F172A'
                        : isNb
                        ? '#D97706'
                        : '#94A3B8'
                    }
                    strokeWidth={isSelected || isNb ? 2.2 : 1.5}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    className="font-math text-xs font-semibold select-none"
                    fill={isSelected && !removed ? '#FFFFFF' : '#0F172A'}
                  >
                    {n.id}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 34}
                    textAnchor="middle"
                    className={`font-math text-[11px] font-medium select-none ${
                      removed && isNb ? 'fill-amber-700' : 'fill-slate-500'
                    }`}
                  >
                    {isSelected && removed ? 'removed' : `k=${shownDeg}${removed && isNb ? ' (-1)' : ''}`}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Energy Calculation Breakdown */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg bg-slate-50">
              <div className="text-[11px] text-slate-500">{isFa ? 'انرژی اولیه E(G)' : 'Initial E(G)'}</div>
              <div className="font-math text-base font-semibold text-slate-900 tabular-nums">{totalEnergyBefore}</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-50">
              <div className="text-[11px] text-slate-500">{isFa ? 'پس از حذف E(G₋ᵢ)' : 'After E(G₋ᵢ)'}</div>
              <div className="font-math text-base font-semibold text-slate-900 tabular-nums">
                {removed ? totalEnergyAfter : '—'}
              </div>
            </div>
            <div className="p-2 rounded-lg bg-blue-50 border border-blue-200">
              <div className="text-[11px] text-blue-700 font-medium">{isFa ? `افت انرژی LC(${selectedId})` : `Energy Loss LC(${selectedId})`}</div>
              <div className="font-math text-base font-bold text-blue-700 tabular-nums">{lcValue}</div>
            </div>
          </div>

          <div className="font-math text-xs text-slate-700 text-center bg-slate-50 rounded-lg py-2 px-3">
            LC({selectedId}) = {ki}² + {ki} + 2 × ({neighbors.map((nb) => getDegree(nb)).join(' + ')}) = {ki * ki} + {ki} +{' '}
            {2 * sumNeighborDeg} = <strong className="text-blue-700">{lcValue}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
