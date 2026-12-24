import { lunarToSolar } from "@/lib/lunar";

export type SeasonId =
  | "tet"
  | "women"
  | "summer"
  | "school"
  | "midautumn"
  | "halloween"
  | "teachers"
  | "noel";

/** Dịp theo dương lịch: ngày bắt đầu và kết thúc dạng "ngày/tháng". */
export interface FixedRange {
  start: string;
  end: string;
}
/** Dịp theo âm lịch: số ngày trước và sau ngày chính. */
export interface LunarRange {
  before: number;
  after: number;
}

export interface Season {
  id: SeasonId;
  label: string;
  greeting: string;
  /** Nền tối thì chữ trên nền dùng màu trắng. */
  dark: boolean;
  fixed?: FixedRange;
  lunar?: LunarRange & { day: number; month: number; name: string };
}

export const SEASONS: Season[] = [
  {
    id: "tet",
    label: "Tết",
    greeting: "Chúc mừng năm mới",
    dark: true,
    lunar: { day: 1, month: 1, name: "mùng 1 Tết", before: 14, after: 9 },
  },
  { id: "women", label: "8/3", greeting: "Happy Women's Day", dark: false, fixed: { start: "1/3", end: "8/3" } },
  { id: "summer", label: "Hè", greeting: "Hello Summer", dark: false, fixed: { start: "1/6", end: "31/7" } },
  { id: "school", label: "Khai giảng", greeting: "Back to School", dark: true, fixed: { start: "25/8", end: "10/9" } },
  {
    id: "midautumn",
    label: "Trung thu",
    greeting: "Vui Tết Trung thu",
    dark: true,
    lunar: { day: 15, month: 8, name: "rằm tháng 8", before: 14, after: 0 },
  },
  { id: "halloween", label: "Halloween", greeting: "Happy Halloween", dark: true, fixed: { start: "20/10", end: "31/10" } },
  { id: "teachers", label: "20/11", greeting: "Tri ân thầy cô", dark: true, fixed: { start: "10/11", end: "20/11" } },
  { id: "noel", label: "Noel", greeting: "Merry Christmas", dark: true, fixed: { start: "1/12", end: "5/1" } },
];

export interface SeasonConfig {
  off?: boolean;
  fixed?: FixedRange;
  lunar?: LunarRange;
}
export type SeasonConfigs = Partial<Record<SeasonId, SeasonConfig>>;

/** "ngày/tháng" hợp lệ thì trả [ngày, tháng], sai thì null. */
export function parseDayMonth(text: string): [number, number] | null {
  const m = /^\s*(\d{1,2})\s*\/\s*(\d{1,2})\s*$/.exec(text);
  if (!m) return null;
  const [d, mo] = [Number(m[1]), Number(m[2])];
  if (mo < 1 || mo > 12 || d < 1 || d > new Date(2025, mo, 0).getDate()) return null;
  return [d, mo];
}

const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

function rangeIn(year: number, s: Season, cfg?: SeasonConfig): { start: Date; end: Date } | null {
  if (s.lunar) {
    const { before, after } = { ...s.lunar, ...cfg?.lunar };
    const main = lunarToSolar(s.lunar.day, s.lunar.month, year);
    return { start: addDays(main, -before), end: addDays(main, after) };
  }
  const f = cfg?.fixed ?? s.fixed;
  const a = f && parseDayMonth(f.start);
  const b = f && parseDayMonth(f.end);
  if (!a || !b) return null;
  const start = new Date(year, a[1] - 1, a[0]);
  let end = new Date(year, b[1] - 1, b[0]);
  if (end < start) end = new Date(year + 1, b[1] - 1, b[0]);
  return { start, end };
}

/** Đợt đang diễn ra hoặc sắp tới gần nhất. */
export function nextRange(s: Season, cfg?: SeasonConfig, now = new Date()) {
  const today = addDays(now, 0);
  for (const y of [today.getFullYear() - 1, today.getFullYear(), today.getFullYear() + 1]) {
    const r = rangeIn(y, s, cfg);
    if (r && r.end >= today) return r;
  }
  return null;
}

/** Dịp của hôm nay. Hai dịp chồng nhau thì dịp kết thúc trước được ưu tiên. */
export function seasonOn(now: Date, configs: SeasonConfigs = {}): Season | null {
  const today = addDays(now, 0);
  const hits = SEASONS.flatMap((s) => {
    const cfg = configs[s.id];
    const r = cfg?.off ? null : nextRange(s, cfg, now);
    return r && r.start <= today ? [{ s, end: r.end }] : [];
  });
  hits.sort((a, b) => +a.end - +b.end);
  return hits[0]?.s ?? null;
}
