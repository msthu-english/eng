import type { ExamThemeId } from "@/types/exam";

/** Một mẫu đề: màu trang A4 (qua CSS trong globals.css) và màu tương ứng cho file Word. */
export interface ExamTheme {
  id: ExamThemeId;
  label: string;
  hint: string;
  /** Màu ô số bài, lặp theo thứ tự bài. */
  badges: string[];
  /** Ô số bài chỉ có viền (mẫu tiết kiệm mực). */
  outlineBadges?: boolean;
  /** Màu cho file Word, dạng hex không có dấu #. */
  word: { brand: string; band: string; soft: string; bandSoft: string; accent: string };
}

export const EXAM_THEMES: ExamTheme[] = [
  {
    id: "vibrant-cards",
    label: "Rực rỡ",
    hint: "Băng vàng, số bài nhiều màu",
    badges: ["#ef4444", "#16a34a", "#f97316", "#8b5cf6", "#2563eb", "#0d9488", "#db2777", "#d97706"],
    word: { brand: "2340C7", band: "FFC93C", soft: "ECEFFD", bandSoft: "FFE9B0", accent: "D93A26" },
  },
  {
    id: "pastel-frame",
    label: "Pastel dịu",
    hint: "Xanh bạc hà, màu nhẹ mắt",
    badges: ["#e0788a", "#3f9f86", "#e39553", "#8f78cc", "#4f8ad6", "#2b9a9a", "#c96aa5", "#c99a3a"],
    word: { brand: "2F7F73", band: "CDEEE3", soft: "E6F4F0", bandSoft: "E3F5EE", accent: "C9566F" },
  },
  {
    id: "navy-academic",
    label: "Trang trọng",
    hint: "Xanh than, kiểu đề kiểm tra",
    badges: ["#1e3a8a"],
    word: { brand: "1E3A8A", band: "E8EDF7", soft: "EEF2FA", bandSoft: "EEF2FA", accent: "1E3A8A" },
  },
  {
    id: "ink-saver",
    label: "Tiết kiệm mực",
    hint: "Trắng đen, in máy thường",
    badges: ["#111111"],
    outlineBadges: true,
    word: { brand: "111111", band: "FFFFFF", soft: "F3F3F3", bandSoft: "F3F3F3", accent: "111111" },
  },
];

export const DEFAULT_THEME: ExamThemeId = "vibrant-cards";

/** Đề lưu từ trước có thể mang mã mẫu cũ không còn dùng: quay về mẫu mặc định. */
export function getExamTheme(id?: string): ExamTheme {
  return EXAM_THEMES.find((t) => t.id === id) || EXAM_THEMES[0];
}

export function badgeStyle(themeId: string | undefined, exerciseNumber: number) {
  const t = getExamTheme(themeId);
  const color = t.badges[(exerciseNumber - 1) % t.badges.length];
  return t.outlineBadges
    ? { backgroundColor: "#ffffff", color, border: `2px solid ${color}` }
    : { backgroundColor: color, color: "#ffffff" };
}
