export type MethodKey = 'DC' | 'KS' | 'CC' | 'BC' | 'LWC' | 'CNCD' | 'GC' | 'LC' | 'LGC';
export type ArpaMethodKey = 'DC' | 'CC' | 'BC' | 'LWC' | 'CNCD' | 'GC' | 'LC' | 'LGC';

export interface ArpaNode {
  id: number;
  x: number;
  y: number;
  degree: number;
  lc: number;
  scores: Record<ArpaMethodKey, number>;
}

// Exact 21-node ARPA network topology from Fig. 1, Table 1, and Table 2 (pp. 103-104)
export const ARPA_NODES: ArpaNode[] = [
  { id: 1, x: 52, y: 155, degree: 2, lc: 20, scores: { DC: 0.0, CC: 0.181, BC: 0.0, LWC: 0.752, CNCD: 0.544, GC: 0.167, LC: 0.214, LGC: 0.247 } },
  { id: 2, x: 145, y: 55, degree: 4, lc: 42, scores: { DC: 1.0, CC: 0.543, BC: 0.472, LWC: 1.0, CNCD: 1.0, GC: 1.0, LC: 1.0, LGC: 1.0 } },
  { id: 3, x: 318, y: 55, degree: 4, lc: 40, scores: { DC: 1.0, CC: 1.0, BC: 1.0, LWC: 0.503, CNCD: 0.902, GC: 0.889, LC: 0.929, LGC: 0.839 } },
  { id: 4, x: 446, y: 55, degree: 2, lc: 18, scores: { DC: 0.0, CC: 0.685, BC: 0.568, LWC: 0.086, CNCD: 0.284, GC: 0.111, LC: 0.143, LGC: 0.14 } },
  { id: 5, x: 564, y: 55, degree: 2, lc: 16, scores: { DC: 0.0, CC: 0.504, BC: 0.496, LWC: 0.044, CNCD: 0.161, GC: 0.056, LC: 0.071, LGC: 0.064 } },
  { id: 6, x: 678, y: 55, degree: 3, lc: 24, scores: { DC: 0.5, CC: 0.504, BC: 0.638, LWC: 0.187, CNCD: 0.376, GC: 0.278, LC: 0.357, LGC: 0.173 } },
  { id: 7, x: 740, y: 105, degree: 2, lc: 16, scores: { DC: 0.0, CC: 0.181, BC: 0.338, LWC: 0.044, CNCD: 0.161, GC: 0.056, LC: 0.071, LGC: 0.049 } },
  { id: 8, x: 794, y: 155, degree: 2, lc: 14, scores: { DC: 0.0, CC: 0.0, BC: 0.218, LWC: 0.0, CNCD: 0.0, GC: 0.0, LC: 0.0, LGC: 0.006 } },
  { id: 9, x: 740, y: 210, degree: 2, lc: 14, scores: { DC: 0.0, CC: 0.024, BC: 0.228, LWC: 0.0, CNCD: 0.0, GC: 0.0, LC: 0.0, LGC: 0.0 } },
  { id: 10, x: 678, y: 265, degree: 2, lc: 14, scores: { DC: 0.0, CC: 0.181, BC: 0.34, LWC: 0.0, CNCD: 0.0, GC: 0.0, LC: 0.0, LGC: 0.006 } },
  { id: 11, x: 564, y: 265, degree: 2, lc: 16, scores: { DC: 0.0, CC: 0.441, BC: 0.493, LWC: 0.044, CNCD: 0.161, GC: 0.056, LC: 0.071, LGC: 0.056 } },
  { id: 12, x: 454, y: 265, degree: 3, lc: 26, scores: { DC: 0.5, CC: 0.858, BC: 0.857, LWC: 0.228, CNCD: 0.485, GC: 0.361, LC: 0.429, LGC: 0.278 } },
  { id: 13, x: 344, y: 265, degree: 2, lc: 20, scores: { DC: 0.0, CC: 0.685, BC: 0.503, LWC: 0.125, CNCD: 0.544, GC: 0.167, LC: 0.214, LGC: 0.202 } },
  { id: 14, x: 232, y: 265, degree: 4, lc: 38, scores: { DC: 1.0, CC: 0.685, BC: 0.553, LWC: 0.512, CNCD: 0.835, GC: 0.778, LC: 0.857, LGC: 0.741 } },
  { id: 15, x: 145, y: 265, degree: 3, lc: 32, scores: { DC: 0.5, CC: 0.378, BC: 0.146, LWC: 0.908, CNCD: 0.827, GC: 0.611, LC: 0.643, LGC: 0.639 } },
  { id: 16, x: 192, y: 155, degree: 2, lc: 22, scores: { DC: 0.0, CC: 0.346, BC: 0.037, LWC: 0.209, CNCD: 0.751, GC: 0.222, LC: 0.286, LGC: 0.311 } },
  { id: 17, x: 274, y: 155, degree: 2, lc: 22, scores: { DC: 0.0, CC: 0.614, BC: 0.15, LWC: 0.173, CNCD: 0.751, GC: 0.222, LC: 0.286, LGC: 0.301 } },
  { id: 18, x: 372, y: 155, degree: 2, lc: 20, scores: { DC: 0.0, CC: 0.811, BC: 0.379, LWC: 0.136, CNCD: 0.544, GC: 0.167, LC: 0.214, LGC: 0.211 } },
  { id: 19, x: 454, y: 155, degree: 3, lc: 26, scores: { DC: 0.5, CC: 0.906, BC: 0.682, LWC: 0.241, CNCD: 0.485, GC: 0.361, LC: 0.429, LGC: 0.278 } },
  { id: 20, x: 544, y: 155, degree: 2, lc: 16, scores: { DC: 0.0, CC: 0.543, BC: 0.308, LWC: 0.053, CNCD: 0.161, GC: 0.056, LC: 0.071, LGC: 0.064 } },
  { id: 21, x: 632, y: 155, degree: 2, lc: 16, scores: { DC: 0.0, CC: 0.315, BC: 0.228, LWC: 0.053, CNCD: 0.161, GC: 0.056, LC: 0.071, LGC: 0.056 } },
];

// Exact 26 edges of ARPA network
export const ARPA_EDGES: [number, number][] = [
  [1, 2],
  [1, 15],
  [2, 3],
  [2, 15],
  [2, 16],
  [3, 4],
  [3, 17],
  [3, 18],
  [4, 5],
  [5, 6],
  [6, 7],
  [6, 21],
  [7, 8],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 13],
  [12, 19],
  [13, 14],
  [14, 15],
  [14, 16],
  [14, 17],
  [18, 19],
  [19, 20],
  [20, 21],
];

export const ARPA_AVG_DISTANCE = 3.4667;
export const ARPA_TRUNCATION_RADIUS = 1.7334;

export function getArpaNeighbors(nodeId: number): number[] {
  const neighbors: number[] = [];
  for (const [u, v] of ARPA_EDGES) {
    if (u === nodeId) neighbors.push(v);
    else if (v === nodeId) neighbors.push(u);
  }
  return neighbors.sort((a, b) => a - b);
}

export function computeArpaRawLgc(nodeId: number): {
  total: number;
  terms: { neighbor: number; lcI: number; lcJ: number; force: number }[];
} {
  const node = ARPA_NODES.find((n) => n.id === nodeId)!;
  const neighbors = getArpaNeighbors(nodeId);
  const terms = neighbors.map((nbId) => {
    const nb = ARPA_NODES.find((n) => n.id === nbId)!;
    const force = (node.lc * nb.lc) / 1; // d_ij = 1 within truncation radius 1.7334
    return { neighbor: nbId, lcI: node.lc, lcJ: nb.lc, force };
  });
  return {
    total: terms.reduce((acc, t) => acc + t.force, 0),
    terms,
  };
}

export interface RealNetworkRecord {
  id: string;
  name: string;
  nameFa: string;
  domain: string;
  domainFa: string;
  regime: 'sparse-long' | 'dense-short';
  nodes: number;
  edges: number;
  avgDegree: number;
  avgDistance: number;
  betaTh: number;
  tau: Record<MethodKey, number>;
  winner: MethodKey;
}

// Exact Tables 3 & 4 from Zhang, Shuai, & Lü (Information Sciences 618, 2022, p. 104)
export const REAL_NETWORKS: RealNetworkRecord[] = [
  {
    id: 'Dolphins',
    name: 'Dolphins',
    nameFa: 'دلفین‌ها (Dolphins)',
    domain: 'Biology / Social',
    domainFa: 'زیست‌شناسی / اجتماعی',
    regime: 'sparse-long',
    nodes: 62,
    edges: 159,
    avgDegree: 5.129,
    avgDistance: 3.357,
    betaTh: 0.1723,
    tau: { DC: 0.7167, KS: 0.6985, CC: 0.7613, BC: 0.5451, LWC: 0.6404, CNCD: 0.7731, GC: 0.7426, LC: 0.7424, LGC: 0.7741 },
    winner: 'LGC',
  },
  {
    id: 'Jazz',
    name: 'Jazz',
    nameFa: 'نوازندگان جاز (Jazz)',
    domain: 'Cooperation',
    domainFa: 'همکاری هنری',
    regime: 'dense-short',
    nodes: 198,
    edges: 2472,
    avgDegree: 27.697,
    avgDistance: 2.235,
    betaTh: 0.0266,
    tau: { DC: 0.8145, KS: 0.7805, CC: 0.7363, BC: 0.4801, LWC: 0.7712, CNCD: 0.868, GC: 0.8605, LC: 0.8679, LGC: 0.9033 },
    winner: 'LGC',
  },
  {
    id: 'USAir',
    name: 'USAir',
    nameFa: 'خطوط هوایی آمریکا (USAir)',
    domain: 'Transportation',
    domainFa: 'حمل‌ونقل هوایی',
    regime: 'dense-short',
    nodes: 332,
    edges: 2126,
    avgDegree: 12.8072,
    avgDistance: 2.7381,
    betaTh: 0.0231,
    tau: { DC: 0.7391, KS: 0.7744, CC: 0.799, BC: 0.549, LWC: 0.7051, CNCD: 0.8571, GC: 0.8632, LC: 0.8987, LGC: 0.8923 },
    winner: 'LC',
  },
  {
    id: 'NetScience',
    name: 'NetScience',
    nameFa: 'هم‌نویسندگی علم شبکه',
    domain: 'Cooperation',
    domainFa: 'هم‌نویسندگی علمی',
    regime: 'sparse-long',
    nodes: 379,
    edges: 914,
    avgDegree: 4.8232,
    avgDistance: 6.0419,
    betaTh: 0.1424,
    tau: { DC: 0.4633, KS: 0.393, CC: 0.4838, BC: 0.3723, LWC: 0.4481, CNCD: 0.5954, GC: 0.7192, LC: 0.6576, LGC: 0.8164 },
    winner: 'LGC',
  },
  {
    id: 'Infectious',
    name: 'Infectious',
    nameFa: 'تماس چهره‌به‌چهره (Infectious)',
    domain: 'Social / Contact',
    domainFa: 'تماس اجتماعی',
    regime: 'dense-short',
    nodes: 410,
    edges: 2765,
    avgDegree: 13.4878,
    avgDistance: 3.6309,
    betaTh: 0.0564,
    tau: { DC: 0.7547, KS: 0.7533, CC: 0.6622, BC: 0.4204, LWC: 0.6352, CNCD: 0.8253, GC: 0.8034, LC: 0.8097, LGC: 0.8454 },
    winner: 'LGC',
  },
  {
    id: 'Email',
    name: 'Email',
    nameFa: 'ایمیل دانشگاهی (Email)',
    domain: 'Communication',
    domainFa: 'ارتباطات ایمیلی',
    regime: 'sparse-long',
    nodes: 1133,
    edges: 5451,
    avgDegree: 9.6222,
    avgDistance: 3.606,
    betaTh: 0.0565,
    tau: { DC: 0.7933, KS: 0.8091, CC: 0.8382, BC: 0.6461, LWC: 0.6609, CNCD: 0.8792, GC: 0.8582, LC: 0.88, LGC: 0.9085 },
    winner: 'LGC',
  },
  {
    id: 'PBlogs',
    name: 'PBlogs',
    nameFa: 'وبلاگ‌های سیاسی (PBlogs)',
    domain: 'Communication',
    domainFa: 'وبلاگ‌های سیاسی',
    regime: 'dense-short',
    nodes: 1222,
    edges: 16714,
    avgDegree: 27.3552,
    avgDistance: 2.7375,
    betaTh: 0.0125,
    tau: { DC: 0.8666, KS: 0.8776, CC: 0.7927, BC: 0.6842, LWC: 0.6988, CNCD: 0.9058, GC: 0.9043, LC: 0.9041, LGC: 0.8972 },
    winner: 'CNCD',
  },
  {
    id: 'Yeast',
    name: 'Yeast',
    nameFa: 'پروتئین مخمر (Yeast)',
    domain: 'Biology',
    domainFa: 'زیست‌شناسی پروتئین',
    regime: 'sparse-long',
    nodes: 2224,
    edges: 6829,
    avgDegree: 6.1412,
    avgDistance: 4.3763,
    betaTh: 0.0639,
    tau: { DC: 0.6655, KS: 0.7031, CC: 0.8379, BC: 0.5781, LWC: 0.5468, CNCD: 0.7871, GC: 0.8408, LC: 0.8383, LGC: 0.8997 },
    winner: 'LGC',
  },
  {
    id: 'Facebook',
    name: 'Facebook',
    nameFa: 'فیسبوک (Facebook)',
    domain: 'Social',
    domainFa: 'شبکه اجتماعی',
    regime: 'dense-short',
    nodes: 4039,
    edges: 88234,
    avgDegree: 43.691,
    avgDistance: 3.6925,
    betaTh: 0.0095,
    tau: { DC: 0.688, KS: 0.7265, CC: 0.378, BC: 0.4563, LWC: 0.2717, CNCD: 0.7787, GC: 0.7525, LC: 0.7715, LGC: 0.7765 },
    winner: 'CNCD',
  },
  {
    id: 'Power',
    name: 'Power',
    nameFa: 'شبکه برق غرب آمریکا (Power)',
    domain: 'Infrastructure',
    domainFa: 'زیرساخت برق',
    regime: 'sparse-long',
    nodes: 4941,
    edges: 6964,
    avgDegree: 2.6691,
    avgDistance: 18.9892,
    betaTh: 0.3483,
    tau: { DC: 0.4439, KS: 0.4088, CC: 0.4051, BC: 0.3543, LWC: 0.5403, CNCD: 0.5823, GC: 0.6935, LC: 0.5923, LGC: 0.7794 },
    winner: 'LGC',
  },
];

// Exact Tables 5 & 6: Real vs. Scale-Free Random Networks (pp. 115-116)
export interface RandomComparisonRow {
  name: string;
  nameFa: string;
  type: 'real' | 'random';
  nodes: number;
  edges: number;
  avgDegree: number;
  avgDistance: number;
  betaTh: number;
  tau: Record<MethodKey, number>;
}

export const RANDOM_NETWORK_COMPARISON: RandomComparisonRow[] = [
  {
    name: 'Infectious',
    nameFa: 'شبکه واقعی Infectious',
    type: 'real',
    nodes: 410,
    edges: 2765,
    avgDegree: 13.4878,
    avgDistance: 3.6309,
    betaTh: 0.0564,
    tau: { DC: 0.7547, KS: 0.7533, CC: 0.6622, BC: 0.4204, LWC: 0.6352, CNCD: 0.8253, GC: 0.8034, LC: 0.8097, LGC: 0.8454 },
  },
  {
    name: 'Random1 (BA)',
    nameFa: 'شبکه تصادفی مقیاس‌آزاد Random1',
    type: 'random',
    nodes: 410,
    edges: 2765,
    avgDegree: 13.4878,
    avgDistance: 2.5976,
    betaTh: 0.0747,
    tau: { DC: 0.8164, KS: 0.4623, CC: 0.8178, BC: 0.7319, LWC: 0.7297, CNCD: 0.8187, GC: 0.828, LC: 0.8286, LGC: 0.8356 },
  },
  {
    name: 'Email',
    nameFa: 'شبکه واقعی Email',
    type: 'real',
    nodes: 1133,
    edges: 5451,
    avgDegree: 9.6222,
    avgDistance: 3.606,
    betaTh: 0.0565,
    tau: { DC: 0.7933, KS: 0.8091, CC: 0.8382, BC: 0.6461, LWC: 0.6609, CNCD: 0.8792, GC: 0.8582, LC: 0.88, LGC: 0.9085 },
  },
  {
    name: 'Random2 (BA)',
    nameFa: 'شبکه تصادفی مقیاس‌آزاد Random2',
    type: 'random',
    nodes: 1133,
    edges: 5451,
    avgDegree: 9.6222,
    avgDistance: 3.3644,
    betaTh: 0.1041,
    tau: { DC: 0.8124, KS: 0.407, CC: 0.8607, BC: 0.771, LWC: 0.6948, CNCD: 0.8349, GC: 0.8422, LC: 0.8437, LGC: 0.8639 },
  },
];

// Sensitivity profiles digitized faithfully from Figs. 13, 14, 15 (beta / beta_th from 0.5 to 1.5)
export const BETA_RATIOS = [0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5];

export interface SensitivityDataset {
  id: string;
  label: string;
  labelFa: string;
  noteEn: string;
  noteFa: string;
  series: Record<'LGC' | 'GC' | 'LC' | 'CNCD' | 'CC' | 'DC', number[]>;
}

export const SENSITIVITY_DATASETS: SensitivityDataset[] = [
  {
    id: 'Power',
    label: 'Power Grid (<k>=2.67, <d>=18.99)',
    labelFa: 'شبکه برق (درجه کم، مسیر طولانی)',
    noteEn: 'LGC surges to τ ≈ 0.86 as β/β_th rises, widening a massive gap over GC, LC, and CNCD.',
    noteFa: 'در شبکه برق، همبستگی LGC با افزایش نسبت احتمال سرایت تا ۰٫۸۶ اوج می‌گیرد و فاصله چشمگیری با GC و LC ایجاد می‌کند.',
    series: {
      LGC: [0.64, 0.67, 0.71, 0.74, 0.76, 0.7794, 0.80, 0.82, 0.84, 0.85, 0.86],
      GC: [0.58, 0.61, 0.63, 0.66, 0.68, 0.6935, 0.71, 0.73, 0.74, 0.76, 0.77],
      LC: [0.65, 0.63, 0.62, 0.61, 0.60, 0.5923, 0.58, 0.58, 0.57, 0.57, 0.57],
      CNCD: [0.65, 0.63, 0.61, 0.60, 0.59, 0.5823, 0.57, 0.57, 0.56, 0.56, 0.56],
      CC: [0.43, 0.46, 0.49, 0.52, 0.55, 0.57, 0.59, 0.60, 0.62, 0.63, 0.64],
      DC: [0.41, 0.39, 0.37, 0.35, 0.33, 0.32, 0.31, 0.30, 0.29, 0.28, 0.28],
    },
  },
  {
    id: 'NetScience',
    label: 'NetScience (<k>=4.82, <d>=6.04)',
    labelFa: 'علم شبکه (خوشه‌ای و کم‌تراکم)',
    noteEn: 'LGC stays decisively on top (~0.76–0.85) across every infection probability while local methods fade.',
    noteFa: 'در کل بازه ۰٫۵ تا ۱٫۵ آستانه سرایت، LGC با اختلاف قاطع در صدر می‌ماند در حالی که معیارهای محلی افت می‌کنند.',
    series: {
      LGC: [0.76, 0.78, 0.79, 0.80, 0.81, 0.8164, 0.82, 0.83, 0.84, 0.84, 0.85],
      GC: [0.68, 0.70, 0.71, 0.715, 0.72, 0.7192, 0.725, 0.73, 0.73, 0.735, 0.73],
      LC: [0.74, 0.73, 0.71, 0.69, 0.67, 0.6576, 0.65, 0.64, 0.63, 0.62, 0.62],
      CNCD: [0.69, 0.67, 0.65, 0.63, 0.61, 0.5954, 0.58, 0.56, 0.55, 0.53, 0.52],
      CC: [0.51, 0.55, 0.59, 0.62, 0.64, 0.66, 0.67, 0.68, 0.69, 0.70, 0.71],
      DC: [0.47, 0.43, 0.40, 0.38, 0.36, 0.35, 0.34, 0.33, 0.31, 0.30, 0.29],
    },
  },
  {
    id: 'Email',
    label: 'Email (<k>=9.62, <d>=3.61)',
    labelFa: 'ایمیل دانشگاهی (متوسط و پایدار)',
    noteEn: 'LGC holds a remarkably steady τ ≈ 0.90–0.92 across the entire regime, beating GC, LC, and CNCD.',
    noteFa: 'روش LGC همبستگی بسیار پایداری حدود ۰٫۹۰ تا ۰٫۹۲ را در تمام مقادیر β حفظ می‌کند و بر تمام رقبا برتری دارد.',
    series: {
      LGC: [0.92, 0.92, 0.915, 0.91, 0.91, 0.9085, 0.905, 0.90, 0.898, 0.895, 0.895],
      LC: [0.895, 0.89, 0.888, 0.885, 0.882, 0.88, 0.876, 0.873, 0.87, 0.868, 0.866],
      CNCD: [0.89, 0.888, 0.885, 0.882, 0.88, 0.8792, 0.875, 0.872, 0.87, 0.867, 0.865],
      GC: [0.85, 0.852, 0.854, 0.856, 0.857, 0.8582, 0.857, 0.856, 0.855, 0.854, 0.854],
      CC: [0.80, 0.815, 0.825, 0.832, 0.836, 0.8382, 0.84, 0.842, 0.843, 0.845, 0.846],
      DC: [0.84, 0.825, 0.815, 0.805, 0.798, 0.7933, 0.788, 0.785, 0.782, 0.78, 0.778],
    },
  },
  {
    id: 'Facebook',
    label: 'Facebook (<k>=43.69, <d>=3.69)',
    labelFa: 'فیسبوک (بسیار متراکم)',
    noteEn: 'Below threshold CNCD leads slightly, but once β surpasses β_th, LGC overtakes every competitor and keeps climbing!',
    noteFa: 'زیر آستانه سرایت، CNCD کمی جلوتر است اما به محض عبور از β_th، روش LGC از تمام رقبا سبقت می‌گیرد و صعود می‌کند.',
    series: {
      LGC: [0.758, 0.761, 0.764, 0.768, 0.772, 0.7765, 0.782, 0.787, 0.792, 0.796, 0.801],
      CNCD: [0.774, 0.775, 0.776, 0.777, 0.778, 0.7787, 0.778, 0.777, 0.776, 0.775, 0.774],
      LC: [0.768, 0.769, 0.77, 0.771, 0.771, 0.7715, 0.772, 0.772, 0.773, 0.773, 0.774],
      GC: [0.742, 0.745, 0.747, 0.749, 0.751, 0.7525, 0.754, 0.756, 0.758, 0.76, 0.762],
      DC: [0.715, 0.708, 0.702, 0.696, 0.691, 0.688, 0.684, 0.681, 0.678, 0.676, 0.674],
      CC: [0.33, 0.34, 0.35, 0.36, 0.37, 0.378, 0.386, 0.394, 0.402, 0.41, 0.418],
    },
  },
  {
    id: 'Dolphins',
    label: 'Dolphins (<k>=5.13, <d>=3.36)',
    labelFa: 'دلفین‌ها (اجتماع کوچک)',
    noteEn: 'LGC dominates below and at β_th; at very high β, global Closeness (CC) rises because epidemics saturate the small graph.',
    noteFa: 'در آستانه سرایت و پایین‌تر از آن LGC بهترین است؛ اما در β بسیار بالا به دلیل کوچک بودن شبکه، مرکزیت نزدیکی (CC) پیشی می‌گیرد.',
    series: {
      LGC: [0.855, 0.825, 0.815, 0.802, 0.79, 0.7741, 0.75, 0.728, 0.71, 0.718, 0.722],
      CNCD: [0.83, 0.81, 0.795, 0.785, 0.778, 0.7731, 0.76, 0.745, 0.735, 0.738, 0.736],
      GC: [0.828, 0.805, 0.79, 0.775, 0.758, 0.7426, 0.732, 0.715, 0.705, 0.712, 0.714],
      LC: [0.825, 0.802, 0.788, 0.772, 0.755, 0.7424, 0.73, 0.718, 0.708, 0.71, 0.712],
      CC: [0.65, 0.68, 0.705, 0.73, 0.748, 0.7613, 0.772, 0.785, 0.788, 0.81, 0.785],
      DC: [0.805, 0.795, 0.75, 0.742, 0.728, 0.7167, 0.708, 0.695, 0.692, 0.705, 0.696],
    },
  },
];

export interface ComplexityMethod {
  key: MethodKey;
  name: string;
  nameFa: string;
  bigO: string;
  sparseBigO: string;
  avgTau: number;
  wins: number;
  category: 'local' | 'semi-local' | 'hybrid' | 'global';
  estimateOps: (n: number, avgK: number, avgD: number) => number;
}

const avgTauFor = (m: MethodKey) =>
  Number((REAL_NETWORKS.reduce((acc, r) => acc + r.tau[m], 0) / REAL_NETWORKS.length).toFixed(4));

export const COMPLEXITY_METHODS: ComplexityMethod[] = [
  {
    key: 'DC',
    name: 'Degree Centrality',
    nameFa: 'مرکزیت درجه (DC)',
    bigO: 'O(n)',
    sparseBigO: 'O(n)',
    avgTau: avgTauFor('DC'),
    wins: 0,
    category: 'local',
    estimateOps: (n) => n,
  },
  {
    key: 'KS',
    name: 'K-Shell',
    nameFa: 'تجزیه K-Shell',
    bigO: 'O(n)',
    sparseBigO: 'O(n)',
    avgTau: avgTauFor('KS'),
    wins: 0,
    category: 'global',
    estimateOps: (n) => n * 1.4,
  },
  {
    key: 'LWC',
    name: 'Local Weighted (LWC)',
    nameFa: 'مرکزیت وزنی محلی (LWC)',
    bigO: 'O(n<k>)',
    sparseBigO: 'O(n<k>)',
    avgTau: avgTauFor('LWC'),
    wins: 0,
    category: 'local',
    estimateOps: (n, k) => n * k * 2.2,
  },
  {
    key: 'CNCD',
    name: 'Coreness + Path Div.',
    nameFa: 'هسته‌ای همسایگی (CNCD)',
    bigO: 'O(n<k>)',
    sparseBigO: 'O(n<k>)',
    avgTau: avgTauFor('CNCD'),
    wins: 2,
    category: 'semi-local',
    estimateOps: (n, k) => n * k * 1.8,
  },
  {
    key: 'LC',
    name: 'Laplacian Centrality',
    nameFa: 'مرکزیت لاپلاسین (LC)',
    bigO: 'O(n<k>)',
    sparseBigO: 'O(n<k>)',
    avgTau: avgTauFor('LC'),
    wins: 1,
    category: 'semi-local',
    estimateOps: (n, k) => n * k,
  },
  {
    key: 'GC',
    name: 'Gravity Centrality',
    nameFa: 'مرکزیت گرانشی (GC)',
    bigO: 'O(n²)',
    sparseBigO: 'O(n<k>^(<d>/2))',
    avgTau: avgTauFor('GC'),
    wins: 0,
    category: 'hybrid',
    estimateOps: (n, k, d) => Math.min(n * n, n * Math.pow(Math.max(1.6, k), Math.min(2.2, d / 2))),
  },
  {
    key: 'LGC',
    name: 'Laplacian Gravity (LGC)',
    nameFa: 'مرکزیت گرانشی لاپلاسین (LGC)',
    bigO: 'O(n²)',
    sparseBigO: 'O(n<k>^(<d>/2)) ≈ Linear',
    avgTau: avgTauFor('LGC'),
    wins: 7,
    category: 'hybrid',
    estimateOps: (n, k, d) => Math.min(n * n, n * Math.pow(Math.max(1.6, k), Math.min(2.2, d / 2)) * 1.05),
  },
  {
    key: 'CC',
    name: 'Closeness Centrality',
    nameFa: 'مرکزیت نزدیکی (CC)',
    bigO: 'O(n³)',
    sparseBigO: 'O(n³)',
    avgTau: avgTauFor('CC'),
    wins: 0,
    category: 'global',
    estimateOps: (n) => Math.pow(n, 2.75),
  },
  {
    key: 'BC',
    name: 'Betweenness Centrality',
    nameFa: 'مرکزیت بینابینی (BC)',
    bigO: 'O(n³)',
    sparseBigO: 'O(n³)',
    avgTau: avgTauFor('BC'),
    wins: 0,
    category: 'global',
    estimateOps: (n) => Math.pow(n, 3),
  },
];
