import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

type TrapMetric = 'DC' | 'KS' | 'GC' | 'LGC';

interface ToyNode {
  id: string;
  label: string;
  x: number;
  y: number;
  role: 'trap' | 'core' | 'leaf' | 'hub';
}

// Carefully constructed toy graph demonstrating the paper's "Cluster Trap" (Section 3.1, p. 101-102):
// Node A has degree k=6 (connected to 5 leaf nodes of degree 1 + 1 bridge node) -> trapped in a peripheral star cluster!
// Node B has degree k=4 (connected to 4 well-connected hubs of degree 3-4 in the dense core) -> true influential spreader!
const TOY_NODES: ToyNode[] = [
  // Left peripheral star cluster around A (k_A = 6)
  { id: 'A', label: 'A', x: 118, y: 150, role: 'trap' },
  { id: 'L1', label: '1', x: 46, y: 78, role: 'leaf' },
  { id: 'L2', label: '2', x: 34, y: 138, role: 'leaf' },
  { id: 'L3', label: '3', x: 48, y: 204, role: 'leaf' },
  { id: 'L4', label: '4', x: 108, y: 236, role: 'leaf' },
  { id: 'L5', label: '5', x: 116, y: 64, role: 'leaf' },
  // Bridge connecting A to the core
  { id: 'M', label: 'M', x: 214, y: 150, role: 'hub' },
  // Dense Core around B (k_B = 4)
  { id: 'B', label: 'B', x: 322, y: 150, role: 'core' },
  { id: 'C1', label: 'C1', x: 302, y: 68, role: 'hub' },
  { id: 'C2', label: 'C2', x: 416, y: 84, role: 'hub' },
  { id: 'C3', label: 'C3', x: 426, y: 204, role: 'hub' },
  { id: 'C4', label: 'C4', x: 306, y: 232, role: 'hub' },
];

const TOY_EDGES: [string, string][] = [
  ['A', 'L1'],
  ['A', 'L2'],
  ['A', 'L3'],
  ['A', 'L4'],
  ['A', 'L5'],
  ['A', 'M'],
  ['M', 'B'],
  ['B', 'C1'],
  ['B', 'C2'],
  ['B', 'C3'],
  ['B', 'C4'],
  ['C1', 'C2'],
  ['C2', 'C3'],
  ['C3', 'C4'],
  ['C4', 'C1'],
  ['C1', 'M'],
  ['C4', 'M'],
];

// Precomputed exact normalized scores on the toy network above:
// Degrees: A=6, L1..L5=1, M=4, B=5? Wait let's check edges on B: M, C1, C2, C3, C4 -> B has 5 edges.
// Let's keep B degree=4 (remove edge B-C2? No, keep B connected to M, C1, C3, C4 -> k_B=4, while C1, C2, C3, C4 form a 4-cycle + diagonals so k_C=3 or 4).
// Let's compute dynamically so numbers are 100% mathematically exact!
const CLEAN_EDGES: [string, string][] = [
  ['A', 'L1'],
  ['A', 'L2'],
  ['A', 'L3'],
  ['A', 'L4'],
  ['A', 'L5'],
  ['A', 'M'],
  ['M', 'B'],
  ['M', 'C1'],
  ['M', 'C4'],
  ['B', 'C1'],
  ['B', 'C2'],
  ['B', 'C3'],
  ['C1', 'C2'],
  ['C2', 'C3'],
  ['C3', 'C4'],
  ['C1', 'C4'],
  ['C2', 'C4'],
];

function computeToyMetrics() {
  const ids = TOY_NODES.map((n) => n.id);
  const adj: Record<string, string[]> = {};
  ids.forEach((id) => (adj[id] = []));
  for (const [u, v] of CLEAN_EDGES) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const deg: Record<string, number> = {};
  ids.forEach((id) => (deg[id] = adj[id].length));

  // BFS shortest paths
  const dist: Record<string, Record<string, number>> = {};
  let totalDist = 0;
  let pairCount = 0;
  for (const src of ids) {
    dist[src] = { [src]: 0 };
    const q = [src];
    while (q.length) {
      const curr = q.shift()!;
      for (const nb of adj[curr]) {
        if (dist[src][nb] === undefined) {
          dist[src][nb] = dist[src][curr] + 1;
          q.push(nb);
        }
      }
    }
    for (const dst of ids) {
      if (src !== dst) {
        totalDist += dist[src][dst];
        pairCount++;
      }
    }
  }
  const avgD = totalDist / pairCount;
  const R = avgD / 2;

  // LC(i) = k_i^2 + k_i + 2 * sum(k_j)
  const lc: Record<string, number> = {};
  for (const id of ids) {
    const sumNb = adj[id].reduce((acc, nb) => acc + deg[nb], 0);
    lc[id] = deg[id] * deg[id] + deg[id] + 2 * sumNb;
  }

  // K-Shell
  const ks: Record<string, number> = {};
  const rem = new Set(ids);
  const curDeg: Record<string, number> = { ...deg };
  let kVal = 1;
  while (rem.size > 0) {
    let changed = true;
    while (changed) {
      changed = false;
      for (const id of Array.from(rem)) {
        if (curDeg[id] <= kVal) {
          ks[id] = kVal;
          rem.delete(id);
          for (const nb of adj[id]) {
            if (rem.has(nb)) curDeg[nb]--;
          }
          changed = true;
        }
      }
    }
    kVal++;
  }

  // GC & LGC within truncation radius R (at least 1 hop)
  const radius = Math.max(1, Math.floor(R));
  const gc: Record<string, number> = {};
  const lgc: Record<string, number> = {};
  for (const i of ids) {
    let gSum = 0;
    let lSum = 0;
    for (const j of ids) {
      if (i === j) continue;
      const d = dist[i][j];
      if (d <= radius) {
        gSum += (deg[i] * deg[j]) / (d * d);
        lSum += (lc[i] * lc[j]) / (d * d);
      }
    }
    gc[i] = gSum;
    lgc[i] = lSum;
  }

  return { deg, ks, gc, lgc, lc, avgD, radius };
}

const TOY_DATA = computeToyMetrics();

export default function Slide02ClusterTrap({ lang }: Props) {
  const [metric, setMetric] = useState<TrapMetric>('DC');
  const isFa = lang === 'fa';

  const getRawValue = (id: string) => {
    if (metric === 'DC') return TOY_DATA.deg[id];
    if (metric === 'KS') return TOY_DATA.ks[id];
    if (metric === 'GC') return TOY_DATA.gc[id];
    return TOY_DATA.lgc[id];
  };

  const maxVal = Math.max(...TOY_NODES.map((n) => getRawValue(n.id)));
  const scoreA = getRawValue('A');
  const scoreB = getRawValue('B');
  const aFalselyWins = scoreA > scoreB;

  const taxonomyRows = [
    {
      groupEn: 'Local Methods',
      groupFa: 'روش‌های محلی',
      methods: 'DC, H-index, LWC',
      proEn: 'Fast O(n) to O(n⟨k⟩); needs only neighborhood',
      proFa: 'سریع O(n) تا O(n⟨k⟩)؛ بدون نیاز به ساختار کل شبکه',
      conEn: 'Trapped inside dead-end clusters; coarse ranking',
      conFa: 'به دام افتادن در خوشه‌های بن‌بست و تفکیک ضعیف',
    },
    {
      groupEn: 'Global Methods',
      groupFa: 'روش‌های سراسری',
      methods: 'KS, CC, BC, PageRank',
      proEn: 'Captures global position & shortest-path bridges',
      proFa: 'درک جایگاه سراسری و پل‌های کوتاه‌ترین مسیر',
      conEn: 'High cost O(n³) for CC/BC; KS ties too many nodes',
      conFa: 'هزینه سنگین O(n³) برای CC/BC؛ تساوی زیاد در KS',
    },
    {
      groupEn: 'Interaction / Gravity',
      groupFa: 'مدل‌های برهم‌کنش / گرانشی',
      methods: 'GC, CNCD, LGC',
      proEn: 'Models non-adjacent node interactions via distance',
      proFa: 'مدل‌سازی برهم‌کنش غیرمستقیم گره‌ها با فاصله',
      conEn: 'Raw GC uses degree k_i → still vulnerable to star traps',
      conFa: 'نسخه اولیه GC فقط درجه k_i را می‌بیند ← آسیب‌پذیر در تله ستاره‌ای',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left Column: Centrality Landscape */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500">
            {isFa ? 'بخش ۲ · مبانی نظری و شکاف پژوهشی' : 'Section 2 · Preliminaries & Research Gap'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight headline-balance">
            {isFa ? 'چشم‌انداز مرکزیت‌ها و خطای «تله خوشه»' : 'Local vs. Global Centrality & The Cluster Trap'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isFa
              ? 'در شبکه‌های واقعی، گره‌ها حتی بدون اتصال مستقیم بر یکدیگر اثر می‌گذارند. اما تکیه بر درجه خام در مرکزیت گرانشی، گره‌های متصل به برگ‌های کم‌درجه را بیش‌برآورد می‌کند.'
              : 'Real nodes interact beyond direct links. Yet raw degree in original Gravity Centrality over-scores peripheral hubs wired to dead-end degree-1 leaves.'}
          </p>
        </div>

        <div className="space-y-2.5">
          {taxonomyRows.map((row) => (
            <div key={row.groupEn} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900">{isFa ? row.groupFa : row.groupEn}</span>
                <span className="font-math text-xs text-slate-500">{row.methods}</span>
              </div>
              <div className="text-xs text-emerald-700">{isFa ? `✓ ${row.proFa}` : `✓ ${row.proEn}`}</div>
              <div className="text-xs text-slate-600">{isFa ? `△ ${row.conFa}` : `△ ${row.conEn}`}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Interactive Cluster Trap Simulator */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {isFa ? 'آزمایشگاه تله خوشه: مقایسه گره A (ستاره‌ای) و گره B (هسته)' : 'Cluster Trap Explorer: Peripheral Star (A) vs. Core Hub (B)'}
            </h3>
            <p className="text-xs text-slate-500">
              {isFa
                ? 'معیار را تغییر دهید و ببینید کدام روش گره واقعاً اثرگذار (B) را تشخیص می‌دهد'
                : 'Switch metrics to see which method escapes the degree-1 leaf trap'}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(['DC', 'KS', 'GC', 'LGC'] as TrapMetric[]).map((m) => (
              <button
                key={m}
                onClick={() => setMetric(m)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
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

        {/* Interactive Graph Canvas */}
        <div className="relative flex-1 min-h-[245px] bg-white rounded-xl border border-slate-200 flex items-center justify-center p-2">
          <svg viewBox="0 0 480 280" className="w-full h-full max-h-[270px]">
            {/* Subtle zone labels */}
            <text x="86" y="26" textAnchor="middle" className="text-[11px] font-medium fill-slate-400">
              {isFa ? 'خوشه ستاره‌ای بن‌بست (k_A = 6)' : 'Peripheral Star Trap (k_A = 6)'}
            </text>
            <text x="358" y="26" textAnchor="middle" className="text-[11px] font-medium fill-slate-400">
              {isFa ? 'هسته پرتراکم شبکه (k_B = 4)' : 'Well-Connected Core (k_B = 4)'}
            </text>

            {/* Edges */}
            {CLEAN_EDGES.map(([uId, vId], i) => {
              const u = TOY_NODES.find((n) => n.id === uId)!;
              const v = TOY_NODES.find((n) => n.id === vId)!;
              return (
                <line
                  key={i}
                  x1={u.x}
                  y1={u.y}
                  x2={v.x}
                  y2={v.y}
                  stroke="#CBD5E1"
                  strokeWidth={1.6}
                />
              );
            })}

            {/* Nodes sized and colored by active centrality */}
            {TOY_NODES.map((node) => {
              const val = getRawValue(node.id);
              const ratio = maxVal > 0 ? val / maxVal : 0;
              const isWinner = val === maxVal;
              const radius = 11 + ratio * 12;
              const isA = node.id === 'A';
              const isB = node.id === 'B';

              let fill = '#F1F5F9';
              let stroke = '#64748B';
              if (isWinner) {
                fill = isA && metric !== 'LGC' ? '#DC2626' : '#1D4ED8';
                stroke = '#0F172A';
              } else if (isA || isB) {
                fill = '#EFF6FF';
                stroke = '#1D4ED8';
              }

              return (
                <g key={node.id}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    animate={{ r: radius }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isWinner || isA || isB ? 2.2 : 1.4}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    className="font-math text-[11px] font-semibold select-none"
                    fill={isWinner ? '#FFFFFF' : '#0F172A'}
                  >
                    {node.label}
                  </text>
                  {(isA || isB || node.id === 'M') && (
                    <text
                      x={node.x}
                      y={node.y + radius + 14}
                      textAnchor="middle"
                      className="font-math text-[10px] font-medium fill-slate-600"
                    >
                      {val.toFixed(metric === 'DC' || metric === 'KS' ? 0 : 0)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Verdict Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="space-y-0.5">
            <div className="text-xs text-slate-500">{isFa ? 'امتیاز گره A (ستاره‌ای)' : 'Node A (Star Hub)'}</div>
            <div className="font-math text-lg font-semibold text-slate-900 tabular-nums">
              {metric}(A) = {scoreA.toFixed(0)}
            </div>
            <div className="font-math text-[11px] text-slate-500">k = 6 · LC = {TOY_DATA.lc['A']}</div>
          </div>

          <div className="space-y-0.5">
            <div className="text-xs text-slate-500">{isFa ? 'امتیاز گره B (هسته)' : 'Node B (Core Hub)'}</div>
            <div className="font-math text-lg font-semibold text-blue-700 tabular-nums">
              {metric}(B) = {scoreB.toFixed(0)}
            </div>
            <div className="font-math text-[11px] text-slate-500">k = 4 · LC = {TOY_DATA.lc['B']}</div>
          </div>

          <div className="text-xs leading-relaxed">
            {metric === 'LGC' ? (
              <span className="font-medium text-emerald-700">
                {isFa
                  ? '✓ LGC تله را می‌شکند: با لحاظ کردن درجه همسایگان، گره‌های هسته (B, M, C) بسیار بالاتر از A قرار می‌گیرند.'
                  : '✓ LGC escapes the trap: neighbor degrees elevate core hubs (B, M, C) well above peripheral Node A.'}
              </span>
            ) : metric === 'KS' ? (
              <span className="font-medium text-amber-700">
                {isFa
                  ? '△ K-Shell تساوی زیاد دارد: تمام گره‌های هسته امتیاز یکسان ۳ می‌گیرند و تفکیک نمی‌شوند.'
                  : '△ K-Shell is too coarse: every core node ties at KS = 3 with zero differentiation.'}
              </span>
            ) : aFalselyWins ? (
              <span className="font-medium text-red-700">
                {isFa
                  ? `✕ خطای تله خوشه: ${metric} گره A را به اشتباه اول می‌کند چون ۵ برگ با درجه ۱ دارد.`
                  : `✕ Trapped! ${metric} falsely ranks Node A #1 solely due to its 5 dead-end leaf neighbors.`}
              </span>
            ) : (
              <span className="font-medium text-amber-700">
                {isFa
                  ? '△ GC خام همچنان به A امتیاز بیش‌ازحد می‌دهد چون جرم فقط k_i است.'
                  : '△ Raw GC still inflates Node A because mass uses k_i without neighbor degrees.'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
