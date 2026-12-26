import type { CurriculumUnit } from "@/types/exam";
import type { LessonPlan, PlanInfo } from "@/types/lesson-plan";
import { buildPrimaryLessons } from "./primary-plan";
import { buildSecondaryLessons } from "./secondary-plan";

/** Giáo án từng tiết của một Unit, lớp 1–12. Cùng Unit luôn cho cùng nội dung. */
export function buildUnitLessons(unit: CurriculumUnit, info: PlanInfo): LessonPlan[] {
  return unit.secondary ? buildSecondaryLessons(unit, info) : buildPrimaryLessons(unit, info);
}
