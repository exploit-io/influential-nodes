import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

interface DomainScenario {
  id: string;
  labelEn: string;
  labelFa: string;
  captionEn: string;
  captionFa: string;
  focusNode: number;
  waveNodes: number[];
  accent: string;
}

const SCENARIOS: DomainScenario[] = [
  {
    id: 'social',
    labelEn: 'Social Rumors',
    labelFa: 'مهار شایعه اجتماعی',
    captionEn: 'Identifying key spreaders curbs viral misinformation early.',
    captionFa: 'شناسایی ناشران کلیدی، گسترش شایعات را در مراحل اولیه متوقف می‌کند.',
    focusNode: 3,
    waveNodes: [1, 2, 4, 5, 6],
    accent: '#1D4ED8',
  },
  {
    id: 'supply',
    labelEn: 'Supply Chains',
    labelFa: 'زنجیره تأمین',
    captionEn: 'Disrupting one central factory ripples through non-adjacent partners.',
    captionFa: 'اختلال در یک کارخانه محوری، حتی شرکای غیرمستقیم کل شبکه را متأثر می‌کند.',
    focusNode: 4,
    waveNodes: [2, 3, 5, 7, 8],
    accent: '#D97706',
  },
  {
    id: 'power',
    labelEn: 'Power Grids',
    labelFa: 'شبکه توزیع برق',
    captionEn: 'Protecting high-LGC substations prevents cascading blackouts.',
    captionFa: 'محافظت از پست‌های با LGC بالا مانع خاموشی‌های آبشاری می‌شود.',
    focusNode: 5,
    waveNodes: [3, 4, 6, 8, 9],
    accent: '#DC2626',
  },
  {
    id: 'biology',
    labelEn: 'Protein Networks',
    labelFa: 'شبکه پروتئین‌ها',
    captionEn: 'Pinpointing essential hub proteins accelerates drug target discovery.',
    captionFa: 'کشف پروتئین‌های محوری، شناسایی اهداف دارویی را تسریع می‌کند.',
    focusNode: 2,
    waveNodes: [0, 1, 3, 4, 7],
    accent: '#059669',
  },
];

const DEMO_NODES = [
  { id: 0, x: 74, y: 118, r: 9 },
  { id: 1, x: 142, y: 66, r: 11 },
  { id: 2, x: 162, y: 168, r: 14 },
  { id: 3, x: 256, y: 92, r: 17 },
  { id: 4, x: 282, y: 204, r: 15 },
  { id: 5, x: 374, y: 138, r: 16 },
  { id: 6, x: 350, y: 54, r: 10 },
  { id: 7, x: 210, y: 266, r: 10 },
  { id: 8, x: 432, y: 224, r: 11 },
  { id: 9, x: 462, y: 88, r: 9 },
];

const DEMO_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [2, 7],
  [3, 4],
  [3, 5],
  [3, 6],
  [4, 5],
  [4, 7],
  [4, 8],
  [5, 6],
  [5, 8],
  [5, 9],
  [6, 9],
];

export default function Slide01Intro({ lang }: Props) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const active = SCENARIOS[scenarioIdx];
  const isFa = lang === 'fa';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
      {/* Left / Primary Editorial Column */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>{isFa ? 'نشریه Information Sciences · جلد ۶۱۸ (۲۰۲۲)، ص ۹۸–۱۱۷' : 'Information Sciences · Vol. 618 (2022), pp. 98–117'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-math">DOI: 10.1016/j.ins.2022.10.070</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-slate-900 leading-[1.18] headline-balance">
            {isFa
              ? 'روشی نوین برای شناسایی گره‌های اثرگذار در شبکه‌های پیچیده بر پایه مرکزیت گرانشی'
              : 'A Novel Method to Identify Influential Nodes in Complex Networks Based on Gravity Centrality'}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {isFa
              ? 'قینیو ژانگ، بین شوای و مین لو — دانشگاه جیائوتونگ جنوب‌غربی، چنگدو، چین. معرفی مرکزیت گرانشی لاپلاسین (LGC) برای ترکیب ساختار نیمه‌محلی همسایگان با فاصله توپولوژیکی در شبکه‌های پیچیده.'
              : 'Qinyu Zhang, Bin Shuai, and Min Lü — Southwest Jiaotong University, Chengdu, China. Introducing Laplacian Gravity Centrality (LGC) to unify neighbor-level semi-local energy with Newtonian distance decay.'}
          </p>
        </div>

        {/* Core Paper Highlights — clean hairline grid, no pills, no thick left borders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <div className="font-math text-2xl font-semibold text-blue-700 tabular-nums">7 / 10</div>
            <div className="text-xs font-semibold text-slate-800">
              {isFa ? 'رتبه نخست در شبکه‌های واقعی' : 'Top Kendall τ in Real Networks'}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isFa ? 'بالاترین همبستگی با مدل SIR در ۷ از ۱۰ شبکه' : 'Highest SIR rank correlation across diverse domains'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <div className="font-math text-2xl font-semibold text-slate-900 tabular-nums">O(n⟨k⟩^⟨d⟩/2)</div>
            <div className="text-xs font-semibold text-slate-800">
              {isFa ? 'نزدیک به زمان خطی' : 'Near-Linear in Sparse Graphs'}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isFa ? 'کاهش چشمگیر پیچیدگی با شعاع برش نصف میانگین فاصله' : 'Truncation radius R = ⟨d⟩/2 slashes O(n²) cost'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
            <div className="font-math text-2xl font-semibold text-emerald-700 tabular-nums">4 / 4</div>
            <div className="text-xs font-semibold text-slate-800">
              {isFa ? 'برتری در شبکه‌های تصادفی' : 'Real & Scale-Free Random Wins'}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isFa ? 'پیشتاز در شبکه‌های کم‌درجه با مسیر بلند' : 'Excels when ⟨k⟩ is small and ⟨d⟩ is long'}
            </p>
          </div>
        </div>
      </div>

      {/* Right / Interactive Network Motivation Stage */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5 gap-4">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            {isFa ? 'دموی تعاملی · کاربرد در شبکه‌های واقعی' : 'Interactive Preview · Real-World Spreading'}
          </div>
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-200/60 rounded-lg">
            {SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                onClick={() => setScenarioIdx(idx)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                  scenarioIdx === idx
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isFa ? sc.labelFa : sc.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Animated SVG Network Canvas */}
        <div className="relative flex-1 min-h-[230px] rounded-xl bg-white border border-slate-200/90 flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 520 310" className="w-full h-full max-h-[280px]" role="img" aria-label="Complex network propagation diagram">
            {/* Gravitational influence radius rings around focus node */}
            {(() => {
              const focus = DEMO_NODES[active.focusNode];
              return (
                <>
                  <motion.circle
                    key={`ring-outer-${active.id}`}
                    cx={focus.x}
                    cy={focus.y}
                    initial={{ r: focus.r, opacity: 0.45 }}
                    animate={{ r: 120, opacity: 0 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    fill="none"
                    stroke={active.accent}
                    strokeWidth={1.5}
                  />
                  <motion.circle
                    key={`ring-mid-${active.id}`}
                    cx={focus.x}
                    cy={focus.y}
                    r={92}
                    fill={active.accent}
                    fillOpacity={0.05}
                    stroke={active.accent}
                    strokeOpacity={0.35}
                    strokeDasharray="4 4"
                    strokeWidth={1.2}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.35 }}
                  />
                </>
              );
            })()}

            {/* Network Edges */}
            {DEMO_EDGES.map(([u, v], idx) => {
              const nu = DEMO_NODES[u];
              const nv = DEMO_NODES[v];
              const isFocusEdge = u === active.focusNode || v === active.focusNode;
              const isWaveEdge =
                (active.waveNodes.includes(u) && active.waveNodes.includes(v)) || isFocusEdge;
              return (
                <line
                  key={idx}
                  x1={nu.x}
                  y1={nu.y}
                  x2={nv.x}
                  y2={nv.y}
                  stroke={isFocusEdge ? active.accent : isWaveEdge ? '#94A3B8' : '#CBD5E1'}
                  strokeWidth={isFocusEdge ? 2.4 : 1.3}
                  strokeOpacity={isFocusEdge ? 0.9 : 0.75}
                />
              );
            })}

            {/* Network Nodes */}
            {DEMO_NODES.map((node) => {
              const isFocus = node.id === active.focusNode;
              const isWave = active.waveNodes.includes(node.id);
              return (
                <g key={node.id}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={isFocus ? node.r + 3 : node.r}
                    fill={isFocus ? active.accent : isWave ? '#EFF6FF' : '#F8FAFC'}
                    stroke={isFocus ? '#0F172A' : isWave ? active.accent : '#94A3B8'}
                    strokeWidth={isFocus ? 2.2 : 1.6}
                    transition={{ duration: 0.25 }}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    className="font-math text-[10px] font-semibold select-none"
                    fill={isFocus ? '#FFFFFF' : '#334155'}
                  >
                    {node.id + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="text-xs text-slate-700 leading-relaxed bg-white border border-slate-200/80 rounded-lg px-3.5 py-2.5">
          <span className="font-semibold text-slate-900">
            {isFa ? `${active.labelFa}: ` : `${active.labelEn}: `}
          </span>
          {isFa ? active.captionFa : active.captionEn}
        </div>
      </div>
    </div>
  );
}
