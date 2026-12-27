import type { CurriculumUnit } from "@/types/exam";
import { FF_STORIES } from "./family-and-friends";
import { GS_STORIES_1_2 } from "./global-success-1-2";
import { GS_STORIES_3 } from "./global-success-3";
import { GS_STORIES_4 } from "./global-success-4";
import { GS_STORIES_5 } from "./global-success-5";
import { SS_STORIES } from "./smart-start";

/*
 * Hai đoạn văn đọc của mỗi Unit lớp 1–5. Cách ghi:
 *   #id Unit
 *   A đoạn văn, [từ] là chỗ trống của bài điền từ; mỗi chỗ trống phải có gợi ý trong câu
 *   ? câu hỏi về đoạn A | đáp án đúng | sai | sai
 *   B đoạn văn cho bài Đúng / Sai
 *   T / F nhận định về đoạn B
 */
export interface UnitStory {
  unitId: string;
  /** Đoạn A, còn dấu [từ] */
  gapText: string;
  questions: { question: string; options: string[] }[];
  tfText: string;
  statements: { text: string; isTrue: boolean }[];
}

const parse = (source: string): UnitStory[] =>
  source
    .split(/^#/m)
    .slice(1)
    .map((chunk) => {
      const [id, ...rows] = chunk.trim().split("\n");
      const of = (mark: string) => rows.filter((l) => l.startsWith(`${mark} `)).map((l) => l.slice(2).trim());
      return {
        unitId: id.trim(),
        gapText: of("A")[0],
        questions: of("?").map((l) => {
          const [question, ...options] = l.split(" | ");
          return { question, options };
        }),
        tfText: of("B")[0],
        statements: rows
          .filter((l) => /^[TF] /.test(l))
          .map((l) => ({ text: l.slice(2).trim(), isTrue: l[0] === "T" })),
      };
    });

const STORIES = new Map(
  [GS_STORIES_1_2, GS_STORIES_3, GS_STORIES_4, GS_STORIES_5, SS_STORIES, FF_STORIES]
    .flatMap(parse)
    .map((s) => [s.unitId, s])
);

export const storyOf = (unit: Pick<CurriculumUnit, "id">): UnitStory | undefined => STORIES.get(unit.id);
