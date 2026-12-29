import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import { ARPA_EDGES, ARPA_NODES, getArpaNeighbors, REAL_NETWORKS } from '../data/paperData';
import { Lang } from '../data/bilingualContent';

interface Props {
  lang: Lang;
}

type SirState = 'S' | 'I' | 'R';

export default function Slide06SirSetup({ lang }: Props) {
  const isFa = lang === 'fa';
  const [seedId, setSeedId] = useState<number>(2);
  const [beta, setBeta] = useState<number>(0.42);
  const [mu, setMu] = useState<number>(0.1);
  const [step, setStep] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const [states, setStates] = useState<Record<number, SirState>>(() => initStates(2));
  const [showTable3, setShowTable3] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  function initStates(seed: number): Record<number, SirState> {
    const map: Record<number, SirState> = {};
    ARPA_NODES.forEach((n) => {
      map[n.id] = n.id === seed ? 'I' : 'S';
    });
    return map;
  }

  const resetSim = (newSeed = seedId) => {
    setRunning(false);
    setStep(0);
    setStates(initStates(newSeed));
  };

  const advanceOneStep = () => {
    setStep((prevStep) => {
      if (prevStep >= 10) {
        setRunning(false);
        return prevStep;
      }
      setStates((prev) => {
        const next: Record<number, SirState> = { ...prev };
        const currentlyInfected = Object.keys(prev)
          .map(Number)
          .filter((id) => prev[id] === 'I');

        for (const infId of currentlyInfected) {
          const nbs = getArpaNeighbors(infId);
          for (const nb of nbs) {
            if (prev[nb] === 'S' && Math.random() < beta) {
              next[nb] = 'I';
            }
          }
          if (Math.random() < mu) {
            next[infId] = 'R';
          }
        }
        return next;
      });
      return prevStep + 1;
    });
  };

  useEffect(() => {
    if (!running) return;
    timerRef.current = window.setInterval(() => {
      advanceOneStep();
    }, 520);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [running, beta, mu]);

  useEffect(() => {
    const infectedCount = Object.values(states).filter((s) => s === 'I').length;
    if (running && (step >= 10 || infectedCount === 0)) {
      setRunning(false);
    }
  }, [step, states, running]);

  const countS = Object.values(states).filter((s) => s === 'S').length;
  const countI = Object.values(states).filter((s) => s === 'I').length;
  const countR = Object.values(states).filter((s) => s === 'R').length;
  const totalAffected = countI + countR;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch h-full">
      {/* Left: Experimental Setup & Equations / Table 3 Toggle */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">
              {isFa ? 'بخش‌های ۲.۲، ۲.۳ و ۴.۱ · روش‌شناسی ارزیابی' : 'Sections 2.2, 2.3 & 4.1 · Evaluation Protocol'}
            </span>
            <button
              onClick={() => setShowTable3((v) => !v)}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-2 cursor-pointer whitespace-nowrap"
            >
              {showTable3
                ? isFa
                  ? 'مشاهده معادلات SIR'
                  : 'View SIR Formulas'
                : isFa
                ? 'مشاهده جدول ۱۰ شبکه (جدول ۳)'
                : 'Inspect 10 Datasets (Table 3)'}
            </button>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight headline-balance">
            {isFa ? '۱۰ شبکه واقعی، مدل SIR و همبستگی کندال' : '10 Real Networks, SIR Spreading & Kendall’s τ'}
          </h2>
        </div>

        {showTable3 ? (
          <div className="flex-1 overflow-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 sticky top-0">
                <tr>
                  <th className="py-2 px-2.5 text-start font-semibold">{isFa ? 'شبکه' : 'Network'}</th>
                  <th className="py-2 px-2 text-end font-math">N</th>
                  <th className="py-2 px-2 text-end font-math">⟨k⟩</th>
                  <th className="py-2 px-2 text-end font-math">⟨d⟩</th>
                  <th className="py-2 px-2.5 text-end font-math">β_th</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {REAL_NETWORKS.map((net) => (
                  <tr key={net.id} className="hover:bg-slate-50">
                    <td className="py-1.5 px-2.5 font-medium text-slate-800">{net.name}</td>
                    <td className="py-1.5 px-2 text-end font-math text-slate-600">{net.nodes}</td>
                    <td className="py-1.5 px-2 text-end font-math text-slate-600">{net.avgDegree.toFixed(2)}</td>
                    <td className="py-1.5 px-2 text-end font-math text-slate-600">{net.avgDistance.toFixed(2)}</td>
                    <td className="py-1.5 px-2.5 text-end font-math text-blue-700">{net.betaTh.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-3 flex-1 flex flex-col justify-between">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>{isFa ? '۱. آستانه سرایت SIR (معادله ۸)' : '1. SIR Epidemic Threshold (Eq. 8)'}</span>
                <span className="font-math text-slate-400">μ = 0.1 · t = 10</span>
              </div>
              <div className="font-math text-sm bg-white border border-slate-200 rounded-lg py-2 px-3 text-center text-slate-900">
                β<sub>th</sub> = ⟨k⟩ / ( ⟨k²⟩ − ⟨k⟩ )
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isFa
                  ? 'برای هر گره به عنوان منبع اولیه، شبیه‌سازی ۱۰۰ بار تکرار می‌شود و میانگین کل آلودگان در گام t=10 توانایی انتشار واقعی گره است.'
                  : 'Each node seeds 100 independent SIR runs; mean total infected at t = 10 defines ground-truth spreading power.'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>{isFa ? '۲. ضریب همبستگی رتبه‌ای کندال (معادله ۹)' : '2. Kendall’s Rank Correlation τ (Eq. 9)'}</span>
                <span className="font-math text-slate-400">τ ∈ [−1, 1]</span>
              </div>
              <div className="font-math text-sm bg-white border border-slate-200 rounded-lg py-2 px-3 text-center text-slate-900">
                τ = 2(n<sub>c</sub> − n<sub>i</sub>) / [ n(n − 1) ]
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isFa
                  ? 'میزان هم‌راستایی رتبه‌بندی معیار مرکزیت با خروجی واقعی SIR را می‌سنجد؛ τ نزدیک‌تر به ۱ یعنی دقت بالاتر.'
                  : 'Measures concordant (n_c) vs. discordant (n_i) rank pairs against SIR ground truth. Higher τ = better accuracy.'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              <span className="font-semibold text-slate-900">
                {isFa ? 'تنوع ۶ حوزه علمی: ' : '6 Empirical Domains: '}
              </span>
              {isFa
                ? 'ارتباطات (Email, PBlogs) · اجتماعی (Facebook, Infectious) · همکاری (Jazz, NetScience) · حمل‌ونقل (USAir) · زیرساخت (Power) · زیست‌شناسی (Dolphins, Yeast).'
                : 'Communication (Email, PBlogs) · Social (Facebook, Infectious) · Cooperation (Jazz, NetScience) · Transport (USAir) · Infrastructure (Power) · Biology (Dolphins, Yeast).'}
            </div>
          </div>
        )}
      </div>

      {/* Right: Interactive SIR Contagion Sandbox on ARPA */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-slate-50 border border-slate-200 p-4 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {isFa ? 'شبیه‌ساز زنده انتشار اپیدمی SIR (روی گراف ARPA)' : 'Live SIR Contagion Sandbox (ARPA Topology)'}
            </h3>
            <p className="text-xs text-slate-500">
              {isFa
                ? 'روی هر گره کلیک کنید تا منبع اولیه (Patient Zero) شود، سپس اجرا کنید'
                : 'Click any node to choose Patient Zero, then step or run propagation'}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? (isFa ? 'توقف' : 'Pause') : isFa ? 'اجرا' : 'Run'}
            </button>
            <button
              onClick={advanceOneStep}
              disabled={running || step >= 10}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              <StepForward className="w-3.5 h-3.5" />
              {isFa ? 'گام' : 'Step'}
            </button>
            <button
              onClick={() => resetSim(seedId)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isFa ? 'ریست' : 'Reset'}
            </button>
          </div>
        </div>

        {/* SIR Graph Stage */}
        <div className="flex-1 min-h-[215px] bg-white rounded-xl border border-slate-200 flex items-center justify-center p-2">
          <svg viewBox="0 0 845 315" className="w-full h-full max-h-[260px]">
            {ARPA_EDGES.map(([uId, vId], idx) => {
              const u = ARPA_NODES.find((n) => n.id === uId)!;
              const v = ARPA_NODES.find((n) => n.id === vId)!;
              const hot = states[uId] === 'I' || states[vId] === 'I';
              return (
                <line
                  key={idx}
                  x1={u.x}
                  y1={u.y}
                  x2={v.x}
                  y2={v.y}
                  stroke={hot ? '#FCA5A5' : '#CBD5E1'}
                  strokeWidth={hot ? 2.2 : 1.4}
                />
              );
            })}

            {ARPA_NODES.map((node) => {
              const st = states[node.id];
              const isSeed = node.id === seedId;
              const fill = st === 'I' ? '#DC2626' : st === 'R' ? '#059669' : '#F8FAFC';
              const stroke = isSeed ? '#0F172A' : st === 'I' ? '#991B1B' : st === 'R' ? '#047857' : '#94A3B8';
              return (
                <g
                  key={node.id}
                  onClick={() => {
                    setSeedId(node.id);
                    resetSim(node.id);
                  }}
                  className="cursor-pointer"
                >
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    animate={{ r: isSeed ? 18 : st === 'I' ? 16 : 14 }}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSeed ? 2.8 : 1.6}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    className="font-math text-[11px] font-semibold select-none"
                    fill={st === 'S' ? '#334155' : '#FFFFFF'}
                  >
                    {node.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Status Tally + Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white border border-slate-200 rounded-xl p-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-slate-500">{isFa ? 'گام زمان:' : 'Time Step:'}</span>{' '}
              <span className="font-math font-bold text-slate-900">t = {step} / 10</span>
            </div>
            <div>
              <span className="text-slate-500">{isFa ? 'گره شروع:' : 'Seed:'}</span>{' '}
              <span className="font-math font-semibold text-blue-700">
                #{seedId} (LGC={ARPA_NODES.find((n) => n.id === seedId)?.scores.LGC.toFixed(2)})
              </span>
            </div>
            <div className="w-full flex items-center gap-3 font-math text-[11px] pt-1 border-t border-slate-100">
              <span className="text-slate-600">S (Susceptible): <strong>{countS}</strong></span>
              <span className="text-red-700">▲ I (Infected): <strong>{countI}</strong></span>
              <span className="text-emerald-700">✓ R (Recovered): <strong>{countR}</strong></span>
              <span className="text-blue-700 font-semibold">I+R: {totalAffected}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 items-center">
            <label className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-600">β ({isFa ? 'سرایت' : 'Infect'})</span>
                <span className="font-math font-semibold">{beta.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.15}
                max={0.85}
                step={0.05}
                value={beta}
                onChange={(e) => setBeta(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-600">μ ({isFa ? 'بهبودی' : 'Recover'})</span>
                <span className="font-math font-semibold">{mu.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.4}
                step={0.05}
                value={mu}
                onChange={(e) => setMu(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
