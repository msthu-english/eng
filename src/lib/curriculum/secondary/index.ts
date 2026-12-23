import type { CurriculumUnit } from "@/types/exam";
import { GRADE_6_HK1 } from "./grade-6-hk1";
import { GRADE_6_HK2 } from "./grade-6-hk2";
import { GRADE_7_U01_03 } from "./grade-7-u01-03";
import { GRADE_7_U04_06 } from "./grade-7-u04-06";
import { GRADE_7_U07_09 } from "./grade-7-u07-09";
import { GRADE_7_U10_12 } from "./grade-7-u10-12";
import { GRADE_8_U01_03 } from "./grade-8-u01-03";
import { GRADE_8_U04_06 } from "./grade-8-u04-06";
import { GRADE_8_U07_09 } from "./grade-8-u07-09";
import { GRADE_8_U10_12 } from "./grade-8-u10-12";
import { GRADE_9_U01_03 } from "./grade-9-u01-03";
import { GRADE_9_U04_06 } from "./grade-9-u04-06";
import { GRADE_9_U07_09 } from "./grade-9-u07-09";
import { GRADE_9_U10_12 } from "./grade-9-u10-12";
import { GRADE_10_U01_03 } from "./grade-10-u01-03";
import { GRADE_10_U04_06 } from "./grade-10-u04-06";
import { GRADE_10_U07_10 } from "./grade-10-u07-10";
import { GRADE_11_U01_03 } from "./grade-11-u01-03";
import { GRADE_11_U04_06 } from "./grade-11-u04-06";
import { GRADE_11_U07_10 } from "./grade-11-u07-10";
import { GRADE_12_U01_03 } from "./grade-12-u01-03";
import { GRADE_12_U04_06 } from "./grade-12-u04-06";
import { GRADE_12_U07_10 } from "./grade-12-u07-10";
import { parseSecondaryUnits } from "./parse";

/** Unit lớp 6–12 (Global Success). */
export const SECONDARY_UNITS: CurriculumUnit[] = [
  ...parseSecondaryUnits([GRADE_6_HK1, GRADE_6_HK2].join("\n"), 6),
  ...parseSecondaryUnits([GRADE_7_U01_03, GRADE_7_U04_06, GRADE_7_U07_09, GRADE_7_U10_12].join("\n"), 7),
  ...parseSecondaryUnits([GRADE_8_U01_03, GRADE_8_U04_06, GRADE_8_U07_09, GRADE_8_U10_12].join("\n"), 8),
  ...parseSecondaryUnits([GRADE_9_U01_03, GRADE_9_U04_06, GRADE_9_U07_09, GRADE_9_U10_12].join("\n"), 9),
  ...parseSecondaryUnits([GRADE_10_U01_03, GRADE_10_U04_06, GRADE_10_U07_10].join("\n"), 10),
  ...parseSecondaryUnits([GRADE_11_U01_03, GRADE_11_U04_06, GRADE_11_U07_10].join("\n"), 11),
  ...parseSecondaryUnits([GRADE_12_U01_03, GRADE_12_U04_06, GRADE_12_U07_10].join("\n"), 12),
];
