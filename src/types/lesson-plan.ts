/**
 * Giáo án là một dãy khối chữ, để màn hình, bản in và file Word dùng chung.
 * Trong chữ: **đậm**, ~gạch chân~, "\n" là xuống dòng.
 */
export type PlanBlock =
  | { k: "title" | "center" | "h1" | "h2" | "p"; text: string }
  | { k: "meta"; left: string; right: string }
  | { k: "list"; items: string[] }
  | { k: "table"; head: string[]; widths: number[]; rows: string[][] };

export interface LessonPlan {
  id: string;
  /** Tên tiết trên nút chọn */
  label: string;
  blocks: PlanBlock[];
}

/** Thông tin đầu giáo án do giáo viên nhập, để trống thì in dòng chấm. */
export interface PlanInfo {
  school: string;
  department: string;
  teacher: string;
  className: string;
  minutes: number;
}
