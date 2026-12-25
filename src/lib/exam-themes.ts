import type { ExamThemeId } from "@/types/exam";

/** Cách sắp đầu đề và khung từng bài (paper-layouts.tsx). */
export type PaperLayout =
  | "classic"
  | "official"
  | "international"
  | "storybook"
  | "tabs"
  | "chalkboard"
  | "toeic"
  | "ielts";

/** Một mẫu đề: màu trang A4 (qua CSS trong globals.css) và màu tương ứng cho file Word. */
export interface ExamTheme {
  id: ExamThemeId;
  label: string;
  hint: string;
  layout: PaperLayout;
  /** Màu ô số bài, lặp theo thứ tự bài. */
  badges: string[];
  /** Màu cho file Word, dạng hex không có dấu #. */
  word: { brand: string; band: string; soft: string; bandSoft: string; accent: string };
}

export const EXAM_THEMES: ExamTheme[] = [
  {
    id: "pastel-frame",
    label: "Pastel dịu",
    hint: "Xanh bạc hà, màu nhẹ mắt",
    layout: "classic",
    badges: ["#e0788a", "#3f9f86", "#e39553", "#8f78cc", "#4f8ad6", "#2b9a9a", "#c96aa5", "#c99a3a"],
    word: { brand: "2F7F73", band: "CDEEE3", soft: "E6F4F0", bandSoft: "E3F5EE", accent: "C9566F" },
  },
  {
    id: "school-official",
    label: "Đề nhà trường",
    hint: "Tên trường, khung điểm, lời phê",
    layout: "official",
    badges: ["#1a1a1a"],
    word: { brand: "1A1A1A", band: "EDEDED", soft: "F5F5F5", bandSoft: "F2F2F2", accent: "1A1A1A" },
  },
  {
    id: "international",
    label: "Thi quốc tế",
    hint: "Chia Part, ô thông tin thí sinh",
    layout: "international",
    badges: ["#0b4f6c"],
    word: { brand: "0B4F6C", band: "D5E6EE", soft: "EDF5F9", bandSoft: "EDF5F9", accent: "0B4F6C" },
  },
  {
    id: "folder-tabs",
    label: "Thẻ màu",
    hint: "Mỗi bài một khung có nhãn",
    layout: "tabs",
    badges: ["#0f6e6a", "#b4431f", "#5b4bb5", "#2a6a35", "#a83267", "#1f5fae"],
    word: { brand: "0F6E6A", band: "FFD98A", soft: "E4F2F0", bandSoft: "FFF0CF", accent: "B4431F" },
  },
  {
    id: "storybook",
    label: "Truyện tranh",
    hint: "Có tranh, khung nét đứt, cho bé",
    layout: "storybook",
    badges: ["#c9471f", "#26794a", "#2468b0", "#a5387a", "#7a4bb0", "#a16207"],
    word: { brand: "2468B0", band: "CFEAF8", soft: "E9F5FC", bandSoft: "FFF1CC", accent: "C9471F" },
  },
  {
    id: "chalkboard",
    label: "Bảng đen",
    hint: "Tựa viết phấn trên bảng",
    layout: "chalkboard",
    badges: ["#1f4a3d"],
    word: { brand: "1F4A3D", band: "F3DFC3", soft: "E8F1ED", bandSoft: "F8EFE1", accent: "9A5B1E" },
  },
  {
    id: "toeic",
    label: "Kiểu TOEIC",
    hint: "Chia Part, Directions, đáp án xếp dọc",
    layout: "toeic",
    badges: ["#111111"],
    word: { brand: "111111", band: "E3E3E3", soft: "F4F4F4", bandSoft: "F1F1F1", accent: "111111" },
  },
  {
    id: "ielts",
    label: "Kiểu IELTS",
    hint: "Khung dặn thí sinh, chia Section",
    layout: "ielts",
    badges: ["#a8122a"],
    word: { brand: "A8122A", band: "F0E3E5", soft: "F8F1F2", bandSoft: "F8F1F2", accent: "A8122A" },
  },
];

export const DEFAULT_THEME: ExamThemeId = "pastel-frame";

/** Đề lưu từ trước có thể mang mã mẫu cũ không còn dùng: quay về mẫu mặc định. */
export function getExamTheme(id?: string): ExamTheme {
  return EXAM_THEMES.find((t) => t.id === id) || EXAM_THEMES[0];
}

export function themeColor(themeId: string | undefined, exerciseNumber: number): string {
  const { badges } = getExamTheme(themeId);
  return badges[(exerciseNumber - 1) % badges.length];
}

export function badgeStyle(themeId: string | undefined, exerciseNumber: number) {
  return { backgroundColor: themeColor(themeId, exerciseNumber), color: "#ffffff" };
}
