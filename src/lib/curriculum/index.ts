import {
  GLOBAL_SUCCESS_META,
  GLOBAL_SUCCESS_UNITS,
} from "@/lib/curriculum/global-success";
import {
  SMART_START_META,
  SMART_START_UNITS,
} from "@/lib/curriculum/smart-start";
import {
  FAMILY_AND_FRIENDS_META,
  FAMILY_AND_FRIENDS_UNITS,
} from "@/lib/curriculum/family-and-friends";
import { SECONDARY_UNITS } from "@/lib/curriculum/secondary";
import type {
  BookSeriesId,
  BookSeriesMeta,
  CurriculumUnit,
  GradeLevel,
  Semester,
} from "@/types/exam";

export const CUSTOM_BOOK_META: BookSeriesMeta = {
  id: "custom",
  name: "Tự nhập Chủ đề / Từ vựng tùy chỉnh (Cambridge / Sách khác)",
  shortName: "Custom Topic",
  publisher: "Tùy chỉnh bởi Giáo viên",
  regionNote: "Dành cho Wonderful World, English Discovery, Cambridge Starters/Movers/Flyers",
  characters: [
    { name: "Nam", gender: "boy", visualDesc: "Cheerful Vietnamese primary boy student" },
    { name: "Mai", gender: "girl", visualDesc: "Cheerful Vietnamese primary girl student" },
    { name: "Tom", gender: "boy", visualDesc: "Friendly primary boy student" },
    { name: "Lucy", gender: "girl", visualDesc: "Friendly primary girl student" },
  ],
};

export const BOOK_SERIES_LIST: BookSeriesMeta[] = [
  GLOBAL_SUCCESS_META,
  SMART_START_META,
  FAMILY_AND_FRIENDS_META,
  CUSTOM_BOOK_META,
];

/** Chỉ các Unit tiểu học. Unit lớp 6 trở lên ở SECONDARY_UNITS, ra đề bằng secondary-generator. */
export const ALL_CURRICULUM_UNITS: CurriculumUnit[] = [
  ...GLOBAL_SUCCESS_UNITS,
  ...SMART_START_UNITS,
  ...FAMILY_AND_FRIENDS_UNITS,
];

export function getBookMeta(bookId: BookSeriesId): BookSeriesMeta {
  return (
    BOOK_SERIES_LIST.find((b) => b.id === bookId) || GLOBAL_SUCCESS_META
  );
}

export function getUnitsByFilter(filter: {
  bookId: BookSeriesId;
  grade?: GradeLevel;
  semester?: Semester;
}): CurriculumUnit[] {
  return [...ALL_CURRICULUM_UNITS, ...SECONDARY_UNITS].filter((u) => {
    if (u.bookId !== filter.bookId) return false;
    if (filter.grade && u.grade !== filter.grade) return false;
    if (filter.semester && u.semester !== filter.semester) return false;
    return true;
  }).sort((a, b) => a.unitNumber - b.unitNumber);
}

export function getUnitsByIds(
  bookId: BookSeriesId,
  unitIds: string[]
): CurriculumUnit[] {
  const set = new Set(unitIds);
  return [...ALL_CURRICULUM_UNITS, ...SECONDARY_UNITS].filter(
    (u) => u.bookId === bookId && set.has(u.id)
  ).sort((a, b) => a.unitNumber - b.unitNumber);
}
