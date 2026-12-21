/**
 * Bộ chữ nét đơn kiểu vở tập viết (a, g một tầng), để vẽ chữ mẫu và chữ chấm bi
 * theo đường giữa nét, không phải viền chữ.
 *
 * Đơn vị: chân chữ y = 0, nét giữa (chiều cao chữ thường) y = -1,
 * đỉnh chữ cao y = -2, chân chữ có đuôi y = 1. x tính từ mép trái chữ.
 */
interface Glyph {
  w: number;
  d: string;
  /** Dấu chấm trên i, j. */
  dot?: [number, number];
}

const O = (cx: number) =>
  `M${cx + 0.5} -0.5 A0.5 0.5 0 1 0 ${cx - 0.5} -0.5 A0.5 0.5 0 1 0 ${cx + 0.5} -0.5`;
const ARCH = (x: number, w: number) =>
  `M${x} -0.55 Q${x + 0.04} -1 ${x + w / 2} -1 Q${x + w} -1 ${x + w} -0.55 V0`;

const GLYPHS: Record<string, Glyph> = {
  a: { w: 1, d: `${O(0.5)} M1 -1 V0` },
  b: { w: 1, d: `M0 -2 V0 ${O(0.5)}` },
  c: { w: 0.95, d: "M0.93 -0.82 A0.5 0.5 0 1 0 0.93 -0.18" },
  d: { w: 1, d: `${O(0.5)} M1 -2 V0` },
  e: { w: 1, d: "M0.04 -0.5 H0.98 A0.48 0.5 0 1 0 0.86 -0.16" },
  f: { w: 0.8, d: "M0.85 -1.88 Q0.75 -2 0.58 -2 Q0.3 -2 0.3 -1.65 V0 M0 -1 H0.72" },
  g: { w: 1, d: `${O(0.5)} M1 -1 V0.55 Q1 1 0.5 1 Q0.18 1 0.04 0.82` },
  h: { w: 0.9, d: `M0 -2 V0 ${ARCH(0, 0.9)}` },
  i: { w: 0.1, d: "M0.05 -1 V0", dot: [0.05, -1.45] },
  j: { w: 0.45, d: "M0.38 -1 V0.65 Q0.38 1 0.05 1", dot: [0.38, -1.45] },
  k: { w: 0.82, d: "M0 -2 V0 M0.8 -1 L0 -0.4 M0.28 -0.6 L0.82 0" },
  l: { w: 0.1, d: "M0.05 -2 V0" },
  m: { w: 1.45, d: `M0 -1 V0 ${ARCH(0, 0.72)} ${ARCH(0.72, 0.72)}` },
  n: { w: 0.9, d: `M0 -1 V0 ${ARCH(0, 0.9)}` },
  o: { w: 1, d: O(0.5) },
  p: { w: 1, d: `M0 -1 V1 ${O(0.5)}` },
  q: { w: 1, d: `${O(0.5)} M1 -1 V1` },
  r: { w: 0.62, d: "M0 -1 V0 M0 -0.55 Q0.08 -1 0.62 -0.96" },
  s: {
    w: 0.78,
    d: "M0.76 -0.86 Q0.6 -1 0.39 -1 Q0.06 -1 0.06 -0.75 Q0.06 -0.52 0.4 -0.5 Q0.78 -0.47 0.78 -0.24 Q0.78 0 0.4 0 Q0.15 0 0 -0.14",
  },
  t: { w: 0.66, d: "M0.28 -1.65 V-0.22 Q0.28 0 0.52 0 Q0.6 0 0.66 -0.04 M0 -1 H0.62" },
  u: { w: 0.9, d: "M0 -1 V-0.45 Q0 0 0.45 0 Q0.86 0 0.9 -0.45 M0.9 -1 V0" },
  v: { w: 0.9, d: "M0 -1 L0.45 0 L0.9 -1" },
  w: { w: 1.32, d: "M0 -1 L0.33 0 L0.66 -1 L0.99 0 L1.32 -1" },
  x: { w: 0.82, d: "M0 -1 L0.82 0 M0.82 -1 L0 0" },
  y: { w: 0.92, d: "M0 -1 L0.47 0 M0.92 -1 L0.3 1" },
  z: { w: 0.82, d: "M0 -1 H0.82 L0 0 H0.82" },
  // Chữ hoa: cao bằng chữ có nét cao (y = -2)
  A: { w: 1.1, d: "M0 0 L0.55 -2 L1.1 0 M0.22 -0.75 H0.88" },
  B: { w: 1.05, d: "M0 0 V-2 H0.5 Q0.95 -2 0.95 -1.5 Q0.95 -1 0.5 -1 H0 M0.5 -1 Q1.05 -1 1.05 -0.5 Q1.05 0 0.5 0 H0" },
  C: { w: 1.2, d: "M1.18 -1.62 Q1 -2 0.62 -2 Q0 -2 0 -1 Q0 0 0.62 0 Q1 0 1.18 -0.38" },
  D: { w: 1.1, d: "M0 0 V-2 H0.4 Q1.1 -2 1.1 -1 Q1.1 0 0.4 0 H0" },
  E: { w: 0.9, d: "M0.9 -2 H0 V0 H0.9 M0 -1 H0.75" },
  F: { w: 0.9, d: "M0.9 -2 H0 V0 M0 -1 H0.75" },
  G: { w: 1.25, d: "M1.18 -1.62 Q1 -2 0.62 -2 Q0 -2 0 -1 Q0 0 0.62 0 Q1.25 0 1.25 -0.85 H0.75" },
  H: { w: 1, d: "M0 -2 V0 M1 -2 V0 M0 -1 H1" },
  I: { w: 0.1, d: "M0.05 -2 V0" },
  J: { w: 0.75, d: "M0.75 -2 V-0.5 Q0.75 0 0.38 0 Q0 0 0 -0.45" },
  K: { w: 1, d: "M0 -2 V0 M0.95 -2 L0 -0.8 M0.38 -1.25 L1 0" },
  L: { w: 0.85, d: "M0 -2 V0 H0.85" },
  M: { w: 1.3, d: "M0 0 V-2 L0.65 -0.6 L1.3 -2 V0" },
  N: { w: 1, d: "M0 0 V-2 L1 0 V-2" },
  O: { w: 1.3, d: "M0.65 -2 Q0 -2 0 -1 Q0 0 0.65 0 Q1.3 0 1.3 -1 Q1.3 -2 0.65 -2" },
  P: { w: 1, d: "M0 0 V-2 H0.5 Q1 -2 1 -1.5 Q1 -1 0.5 -1 H0" },
  Q: { w: 1.35, d: "M0.65 -2 Q0 -2 0 -1 Q0 0 0.65 0 Q1.3 0 1.3 -1 Q1.3 -2 0.65 -2 M0.8 -0.4 L1.35 0.1" },
  R: { w: 1, d: "M0 0 V-2 H0.5 Q1 -2 1 -1.5 Q1 -1 0.5 -1 H0 M0.45 -1 L1 0" },
  S: { w: 1.05, d: "M1 -1.75 Q0.85 -2 0.5 -2 Q0.05 -2 0.05 -1.5 Q0.05 -1.05 0.55 -1 Q1.05 -0.95 1.05 -0.5 Q1.05 0 0.5 0 Q0.15 0 0 -0.25" },
  T: { w: 1, d: "M0 -2 H1 M0.5 -2 V0" },
  U: { w: 1, d: "M0 -2 V-0.6 Q0 0 0.5 0 Q1 0 1 -0.6 V-2" },
  V: { w: 1.1, d: "M0 -2 L0.55 0 L1.1 -2" },
  W: { w: 1.6, d: "M0 -2 L0.4 0 L0.8 -2 L1.2 0 L1.6 -2" },
  X: { w: 1, d: "M0 -2 L1 0 M1 -2 L0 0" },
  Y: { w: 1, d: "M0 -2 L0.5 -1 L1 -2 M0.5 -1 V0" },
  Z: { w: 1, d: "M0 -2 H1 L0 0 H1" },
  "'": { w: 0.1, d: "M0.05 -2 V-1.6" },
  "-": { w: 0.5, d: "M0 -0.5 H0.5" },
  " ": { w: 0.5, d: "" },
};

const GAP = 0.4;

/** Có vẽ được cả từ bằng nét đơn không (chữ a–z, A–Z, nháy, gạch, cách). */
export function canDrawSingleLine(word: string): boolean {
  return [...word].every((ch) => ch in GLYPHS);
}

/** Bề rộng của từ, theo đơn vị chiều cao chữ thường. */
export function singleLineWidth(word: string): number {
  return [...word].reduce((sum, ch, i) => sum + (GLYPHS[ch]?.w ?? 0.6) + (i ? GAP : 0), 0);
}

/** Nét của từng chữ và vị trí đặt chữ, theo đơn vị ở trên. */
export function singleLineGlyphs(word: string): {
  glyphs: { x: number; d: string }[];
  dots: [number, number][];
} {
  let x = 0;
  const glyphs: { x: number; d: string }[] = [];
  const dots: [number, number][] = [];
  for (const ch of word) {
    const g = GLYPHS[ch];
    if (!g) continue;
    if (g.d) glyphs.push({ x, d: g.d });
    if (g.dot) dots.push([x + g.dot[0], g.dot[1]]);
    x += g.w + GAP;
  }
  return { glyphs, dots };
}
