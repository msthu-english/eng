import {
  clientGetCachedAsset,
  clientGetSettings,
  clientQueryBankQuestions,
} from "@/lib/client/saas-store";
import {
  EXERCISE_CATALOG,
  SECONDARY_CATALOG,
  getPresetExercises,
  getRecommendedTheme,
} from "@/lib/generator/presets";
import {
  capitalize,
  isSingularThing,
  makeAlignedViEnPair,
  shortMeaningVi,
  makeNamingSentence,
  makeNarrativeSentenceForVocab,
  makeSimpleSentenceForVocab,
  variedPatterns,
  withArticle,
} from "@/lib/generator/vocab-sentence";
import { storyOf, type UnitStory } from "@/lib/curriculum/stories";
import { buildLookWriteItems } from "@/lib/generator/look-write-items";
import { ALL_CURRICULUM_UNITS, getUnitsByFilter } from "@/lib/curriculum";
import { VISUAL_KEY_RECIPES } from "@/lib/media/illustration-bank.generated";
import { resolveStaticCartoonWebpUrl } from "@/lib/media/svg-clipart";
import type {
  BookSeriesMeta,
  CategorizeColumn,
  CurriculumUnit,
  ExamBranding,
  ExamExercise,
  ExamThemeId,
  ExamType,
  ExerciseType,
  GeneratedExam,
  GradeLevel,
  QuestionItem,
  ReviewDensity,
  Semester,
  SentencePattern,
  VocabCategory,
  VocabItem,
} from "@/types/exam";
import { buildSecondaryExercises } from "@/lib/generator/secondary-generator";

const BADGE_PALETTE = [
  "#ef4444", // Red (Ex 1)
  "#16a34a", // Green (Ex 2)
  "#f97316", // Orange (Ex 3)
  "#8b5cf6", // Purple (Ex 4)
  "#2563eb", // Blue (Ex 5)
  "#0d9488", // Teal (Ex 6)
  "#db2777", // Pink
  "#d97706", // Amber
];

const CATEGORY_LABELS: Record<VocabCategory, string> = {
  greetings: "Greetings",
  numbers: "Numbers",
  colours: "Colours",
  school_things: "School things",
  family: "Family",
  body_parts: "Body parts",
  animals: "Animals",
  food_drink: "Food & Drinks",
  toys: "Toys",
  clothes: "Clothes",
  hobbies_sports: "Hobbies & Sports",
  places: "Places",
  rooms_house: "Rooms & House",
  weather: "Weather",
  jobs: "Jobs",
  transport: "Transport",
  daily_routines: "Daily routines",
  time_days: "Time & Days",
  countries: "Countries",
  health: "Health",
  festivals: "Festivals",
  actions: "Actions",
  adjectives: "Adjectives",
  nature: "Nature",
  phonics: "Words",
};

export { EXERCISE_CATALOG, SECONDARY_CATALOG, getPresetExercises, getRecommendedTheme };

function createRng(seedNum: number) {
  let s = seedNum >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function parseCustomTopicToUnit(input: {
  grade: GradeLevel;
  semester: Semester;
  title: string;
  rawVocabLines: string;
  rawPatternLines: string;
}): CurriculumUnit {
  const vocabLines = input.rawVocabLines
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const vocabulary: VocabItem[] = vocabLines.map((line, idx) => {
    const parts = line.split(/[:\-–=]/).map((s) => s.trim());
    const word = parts[0] || `word_${idx + 1}`;
    const meaningVi = parts[1] || "từ vựng chủ đề";
    const cleanKey = word.toLowerCase().replace(/[^a-z0-9]+/g, "_");
    return {
      word,
      meaningVi,
      category: idx % 2 === 0 ? "school_things" : "hobbies_sports",
      visualKey: cleanKey,
      imagePrompt: `Cute flat vector children textbook clipart of ${word}, white background, no text`,
    };
  });

  if (vocabulary.length < 5) {
    const defaults: [string, string, VocabCategory][] = [
      ["hello", "xin chào", "greetings"],
      ["book", "quyển sách", "school_things"],
      ["pencil", "bút chì", "school_things"],
      ["ruler", "thước kẻ", "school_things"],
      ["badminton", "cầu lông", "hobbies_sports"],
      ["football", "bóng đá", "hobbies_sports"],
    ];
    for (const [w, m, cat] of defaults) {
      if (!vocabulary.some((v) => v.word.toLowerCase() === w)) {
        vocabulary.push({
          word: w,
          meaningVi: m,
          category: cat,
          visualKey: w,
          imagePrompt: `Cute flat vector clipart of ${w}, pure white background`,
        });
      }
    }
  }

  const patLines = input.rawPatternLines
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const patterns: SentencePattern[] = patLines.map((line) => {
    const [enPart, viPart] = line.split("|").map((s) => s.trim());
    const [q, a] = (enPart || "What is this? - It is a book.").split(/\s+-\s+/);
    return {
      pattern: enPart || "What is this? - It is a ___.",
      usageVi: "Mẫu câu trọng tâm",
      question: q || "What is this?",
      answer: a || "It is a book.",
      exampleVi: viPart || "Đây là cái gì? - Đây là một quyển sách.",
    };
  });

  if (patterns.length < 2) {
    patterns.push(
      {
        pattern: "What's this? - It's a ___.",
        usageVi: "Hỏi và trả lời tên đồ vật",
        question: "What's this?",
        answer: `It's a ${vocabulary[0].word}.`,
        exampleVi: `Đây là cái gì? - Đó là ${vocabulary[0].meaningVi}.`,
      },
      {
        pattern: "Do you like ___? - Yes, I do.",
        usageVi: "Hỏi sở thích",
        question: `Do you like ${vocabulary[1].word}?`,
        answer: "Yes, I do.",
        exampleVi: `Bạn có thích ${vocabulary[1].meaningVi} không? - Có, mình thích.`,
      }
    );
  }

  return {
    id: "custom-u1",
    bookId: "custom",
    grade: input.grade,
    semester: input.semester,
    unitNumber: 1,
    title: input.title || "Custom Topic Review",
    topicVi: "Chủ đề tùy chỉnh của giáo viên",
    vocabulary,
    patterns,
  };
}

export interface GenerateExamOptions {
  bookMeta: BookSeriesMeta;
  grade: GradeLevel;
  semester: Semester;
  units: CurriculumUnit[];
  examType: ExamType;
  reviewDensity?: ReviewDensity;
  theme?: ExamThemeId;
  exerciseTypes?: ExerciseType[];
  variantIndex?: number; // 1, 2, 3...
  brandingOverrides?: Partial<ExamBranding>;
  useAiEnhancement?: boolean;
  /** Cấp 2: các mã đề tạo cùng lúc dùng chung số này để không lấy trùng câu */
  mixSeed?: number;
}

export async function generateExamVariant(
  opts: GenerateExamOptions
): Promise<GeneratedExam> {
  const variantIdx = opts.variantIndex || 1;
  const seedBase =
    Date.now() % 100000 + variantIdx * 7919 + opts.grade * 131 + opts.units.length * 37;
  const rng = createRng(seedBase);

  const settings = clientGetSettings();
  const theme: ExamThemeId = opts.theme || "pastel-frame";
  // Luyện viết là loại riêng: phiếu luyện viết chỉ có bài tập viết, đề khác không có bài này
  const requested =
    opts.exerciseTypes && opts.exerciseTypes.length > 0
      ? opts.exerciseTypes
      : getPresetExercises(opts.grade, opts.examType);
  const chosenExercises: ExerciseType[] =
    opts.examType === "handwriting"
      ? ["handwriting-trace"]
      : requested.filter((t) => t !== "handwriting-trace");

  const allVocabRaw = opts.units.flatMap((u) => u.vocabulary);
  // Deduplicate by lowercase word
  const vocabMap = new Map<string, VocabItem>();
  for (const v of allVocabRaw) {
    if (!vocabMap.has(v.word.toLowerCase())) {
      vocabMap.set(v.word.toLowerCase(), v);
    }
  }
  const poolVocab = shuffleWithRng(Array.from(vocabMap.values()), rng);
  const poolPatterns = shuffleWithRng(
    opts.units.flatMap((u) => u.patterns),
    rng
  );

  const chars = opts.bookMeta.characters.length
    ? opts.bookMeta.characters
    : [
        { name: "Nam", gender: "boy" as const, visualDesc: "Vietnamese boy student" },
        { name: "Mai", gender: "girl" as const, visualDesc: "Vietnamese girl student" },
        { name: "Ben", gender: "boy" as const, visualDesc: "Boy student" },
        { name: "Lucy", gender: "girl" as const, visualDesc: "Girl student" },
      ];

  const unitLabel =
    opts.units.length === 1
      ? opts.units[0].title.toUpperCase()
      : `UNITS ${opts.units[0].unitNumber}–${opts.units[opts.units.length - 1].unitNumber}`;

  // Đề cương: ghi đúng các Unit đã chọn, Unit rời nhau thì liệt kê (Unit 1–3, 5)
  const unitNumbers = opts.units.map((u) => u.unitNumber);
  const unitRanges = unitNumbers
    .filter((n) => !unitNumbers.includes(n - 1))
    .map((from) => {
      let to = from;
      while (unitNumbers.includes(to + 1)) to++;
      return from === to ? `${from}` : `${from}–${to}`;
    })
    .join(", ");
  const outlineUnits = opts.units.length === 1 ? opts.units[0].title : `Unit ${unitRanges}`;

  const defaultTitle =
    opts.examType === "unit-15m"
      ? "ENGLISH 15-MINUTE TEST"
      : opts.examType === "midterm"
      ? `MID-SEMESTER ${opts.semester} TEST`
      : opts.examType === "final"
      ? `END-OF-SEMESTER ${opts.semester} TEST`
      : opts.examType === "handwriting"
      ? `ENGLISH HANDWRITING PRACTICE - GRADE ${opts.grade}`
      : `ĐỀ CƯƠNG ÔN TẬP TIẾNG ANH LỚP ${opts.grade}`;

  const isSecondary = opts.grade >= 6;
  const defaultDuration =
    opts.examType === "unit-15m"
      ? 15
      : isSecondary
      ? 60
      : opts.examType === "review-outline"
      ? 60
      : 35;

  const activeDensity: ReviewDensity =
    opts.reviewDensity ||
    (opts.examType === "review-outline" ? "extended" : "standard");

  const defaultTotalScore = opts.examType === "unit-15m" && !isSecondary ? 20 : 10;

  const branding: ExamBranding = {
    authorCredit:
      opts.brandingOverrides?.authorCredit ||
      settings.defaultBrandingCredit ||
      "Ms Thư - English",
    schoolName: opts.brandingOverrides?.schoolName ?? "",
    examTitle: opts.brandingOverrides?.examTitle || defaultTitle,
    examSubtitle:
      opts.brandingOverrides?.examSubtitle ||
      (opts.examType === "handwriting"
        ? `Luyện viết từ vựng tiếng Anh lớp ${opts.grade} - Học kỳ ${opts.semester}`
        : opts.examType === "review-outline"
        ? `Học kỳ ${opts.semester} • ${outlineUnits} • ${opts.bookMeta.shortName}`
        : `${unitLabel} • Grade ${opts.grade} (${opts.bookMeta.shortName})`),
    variantLabel: opts.brandingOverrides?.variantLabel || `Test ${variantIdx}`,
    durationMinutes: opts.brandingOverrides?.durationMinutes || defaultDuration,
    totalScore: opts.brandingOverrides?.totalScore || defaultTotalScore,
    semesterLabel: `Semester ${opts.semester}`,
    academicYear: opts.brandingOverrides?.academicYear || "2026 – 2027",
    showCornerCredit: opts.brandingOverrides?.showCornerCredit ?? true,
    showScoreBox: opts.brandingOverrides?.showScoreBox ?? true,
    showExampleRow: opts.brandingOverrides?.showExampleRow ?? false,
    audioQrUrl: opts.brandingOverrides?.audioQrUrl || "",
  };

  const exercises: ExamExercise[] = [];
  let exNum = 1;

  if (isSecondary) {
    exercises.push(
      ...buildSecondaryExercises({
        units: opts.units,
        types: chosenExercises,
        examType: opts.examType,
        density: activeDensity,
        variantIndex: variantIdx,
        mixSeed: opts.mixSeed ?? seedBase,
        totalScore: branding.totalScore,
        colors: BADGE_PALETTE,
      })
    );
  }

  const stories = planStories({
    units: opts.units,
    types: chosenExercises,
    variantIndex: variantIdx,
    seed: opts.mixSeed ?? seedBase,
    passages: activeDensity === "standard" ? 1 : 2,
  });
  for (const exType of isSecondary ? [] : chosenExercises) {
    const color = BADGE_PALETTE[(exNum - 1) % BADGE_PALETTE.length];
    const built = buildSingleExercise({
      exNum,
      exType,
      color,
      grade: opts.grade,
      density: activeDensity,
      bookId: opts.bookMeta.id,
      units: opts.units,
      poolVocab: shuffleWithRng(poolVocab, rng),
      poolPatterns: shuffleWithRng(poolPatterns, rng),
      chars,
      rng,
      stories,
    });
    if (built) {
      // Attach any cached ComfyUI PNG assets automatically!
      for (const item of built.items) {
        if (item.visualKey && !item.imageUrl) {
          const cached = clientGetCachedAsset(item.visualKey);
          if (cached) item.imageUrl = cached;
        }
      }
      exercises.push(withoutRepeatedItems(built));
      exNum++;
    }
  }

  // Optional LLM contextual polish for Reading / Dialogue when configured
  if (
    !isSecondary &&
    opts.useAiEnhancement !== false &&
    settings.llmProvider !== "builtin" &&
    settings.llmApiKey.trim().length > 8
  ) {
    await tryEnhanceReadingWithLlm(exercises, opts.grade, poolVocab, poolPatterns, chars, settings);
  }

  const now = new Date().toISOString();
  const randId = Math.random().toString(36).slice(2, 10);
  return {
    id: `exam-${randId}`,
    createdAt: now,
    updatedAt: now,
    bookId: opts.bookMeta.id,
    bookName: opts.bookMeta.shortName,
    grade: opts.grade,
    semester: opts.semester,
    unitIds: opts.units.map((u) => u.id),
    examType: opts.examType,
    theme,
    branding,
    exercises,
  };
}

function pickCycle<T>(arr: T[], count: number): T[] {
  if (arr.length === 0) return [];
  const res: T[] = [];
  for (let i = 0; i < count; i++) {
    res.push(arr[i % arr.length]);
  }
  return res;
}

/**
 * Selects vocabulary items for picture-identification exercises ensuring:
 * 1. Concrete, clearly picturable categories are preferred over abstract days/months/adverbs.
 * 2. Every selected card within the same exercise has a DISTINCT rendered graphic (never two identical flags or calendars in one grid!).
 */
function pickDistinctVisualVocab(pool: VocabItem[], count: number): VocabItem[] {
  if (pool.length === 0) return [];
  const concrete = pool.filter(
    (v) =>
      v.category !== "time_days" &&
      !(
        v.category === "adjectives" &&
        !/^(shape_|prep_|feeling_|color_|colour_)/.test(v.visualKey)
      )
  );
  const ordered = [...concrete, ...pool.filter((v) => !concrete.includes(v))];

  const chosen: VocabItem[] = [];
  const usedGraphics = new Set<string>();

  for (const v of ordered) {
    if (chosen.length >= count) break;
    const recipe = VISUAL_KEY_RECIPES[v.visualKey] || v.visualKey;
    const mainGraphic = recipe.split("|").slice(1).join("|");
    if (!usedGraphics.has(mainGraphic)) {
      usedGraphics.add(mainGraphic);
      chosen.push(v);
    }
  }

  // Only fill remaining if unit had very few unique graphics
  let idx = 0;
  while (chosen.length < count && idx < ordered.length) {
    const candidate = ordered[idx++];
    if (!chosen.includes(candidate)) {
      chosen.push(candidate);
    }
  }
  return pickCycle(chosen, count);
}

function containsWord(sentence: string, word: string): boolean {
  return replaceWordIgnoreCase(sentence, word, "\u0000") !== sentence;
}

const SAME_MEANING: string[][] = [
  ["hi", "hello"],
  ["bye", "goodbye"],
  ["mum", "mom", "mother"],
  ["dad", "father"],
  ["grandma", "grandmother"],
  ["grandpa", "grandfather"],
  ["autumn", "fall"],
  ["shop", "store"],
  ["cinema", "movie theater"],
  ["picture", "photo"],
  ["rubber", "eraser"],
  ["football", "soccer"],
  ["trousers", "pants"],
  ["jumper", "sweater"],
  ["chips", "fries"],
  ["big", "large"],
  ["bike", "bicycle"],
  ["america", "american", "the usa"],
  ["britain", "the uk"],
  ["australia", "australian"],
  ["japan", "japanese"],
  ["malaysia", "malaysian"],
];

/** Cả hai từ đều có thể là đáp án cho cùng một tranh. */
function couldBothFit(a: VocabItem, b: VocabItem): boolean {
  const wa = a.word.toLowerCase();
  const wb = b.word.toLowerCase();
  if (containsWord(wa, wb) || containsWord(wb, wa)) return true;
  if (SAME_MEANING.some((g) => g.includes(wa) && g.includes(wb))) return true;
  const meaning = (v: VocabItem) => v.meaningVi.toLowerCase().split(/[,;/(]/)[0].trim();
  if (meaning(a) && meaning(a) === meaning(b)) return true;
  const image = (v: VocabItem) =>
    resolveStaticCartoonWebpUrl(v.visualKey) || VISUAL_KEY_RECIPES[v.visualKey] || v.visualKey;
  return image(a) === image(b);
}

/** Từ của các Unit khác cùng sách, cùng lớp: dùng khi Unit đang chọn quá ít từ. */
function sameGradeVocab(
  bookId: BookSeriesMeta["id"],
  grade: GradeLevel,
  exclude: VocabItem[]
): VocabItem[] {
  const have = new Set(exclude.map((v) => v.word.toLowerCase()));
  return ALL_CURRICULUM_UNITS.filter((u) => u.bookId === bookId && u.grade === grade)
    .flatMap((u) => u.vocabulary)
    .filter((v) => !have.has(v.word.toLowerCase()) && (have.add(v.word.toLowerCase()), true));
}

/** Đáp án ngoài từ vựng của Unit: tìm tranh ở Unit khác để câu chỉ còn một đáp án đúng. */
function findPicturableVocab(word: string, bookId: BookSeriesMeta["id"]): VocabItem | null {
  const w = word.toLowerCase();
  if (/^(is|are|am|do|does|can|you|it|go|one|here|there)$/.test(w)) return null;
  const forms = [w, w.replace(/s$/, "")];
  const matches = ALL_CURRICULUM_UNITS.flatMap((u) =>
    u.vocabulary
      .filter(
        (v) =>
          forms.includes(v.word.toLowerCase()) &&
          !["greetings", "adjectives", "actions"].includes(v.category)
      )
      .map((v) => ({ sameBook: u.bookId === bookId, v }))
  );
  const found = (matches.find((x) => x.sameBook) || matches[0])?.v;
  return found ? { ...found, word } : null;
}

/** Đáp án nhiễu cho câu trắc nghiệm: không từ nào cũng đúng với câu đó. */
function pickDistractors(
  target: VocabItem | string,
  pool: VocabItem[],
  count: number,
  rng: () => number
): string[] {
  const answer: VocabItem =
    typeof target === "string"
      ? { word: target, meaningVi: "", category: "adjectives", visualKey: target }
      : target;
  const fillers: VocabItem[] = (
    [
      ["monkey", "con khỉ", "animals"],
      ["milk", "sữa", "food_drink"],
      ["book", "quyển sách", "school_things"],
      ["rainbow", "cầu vồng", "nature"],
      ["robot", "người máy", "toys"],
    ] as const
  ).map(([word, meaningVi, category]) => ({ word, meaningVi, category, visualKey: word }));
  const chosen: VocabItem[] = [];
  for (const v of [...shuffleWithRng(pool, rng), ...fillers]) {
    if (chosen.length === count) break;
    if (![answer, ...chosen].some((c) => couldBothFit(c, v))) chosen.push(v);
  }
  return chosen.map((v) => v.word);
}

// Bài mà câu gắn với nhau (thứ tự nghe, nối cột, đoạn văn đánh số) thì giữ nguyên
const KEEP_ALL_ITEMS = new Set<ExerciseType>([
  "listen-number",
  "picture-word-match",
  "word-categorize",
  "unit-theory",
  "reading-cloze",
]);
// Bài hỏi một từ: hai câu cùng đáp án là trùng
const ONE_WORD_ANSWER = new Set<ExerciseType>([
  "look-write-word",
  "missing-letter",
  "unscramble-letters",
]);

/** Unit ít từ thì bộ sinh đề phải dùng lại từ: bỏ câu trùng và đánh số lại. */
function withoutRepeatedItems(ex: ExamExercise): ExamExercise {
  if (KEEP_ALL_ITEMS.has(ex.type)) return ex;
  const key = (it: QuestionItem) => {
    const answer = it.answer.replace(/^[A-D]\.\s*/, "").replace(/\s*\(.\)$/, "").toLowerCase();
    if (ONE_WORD_ANSWER.has(ex.type)) return answer;
    if (ex.type === "speech-bubble" && it.speechBubble) {
      return `${it.speechBubble.bubbleLeft}|${it.speechBubble.bubbleRight}|${it.speechBubble.blankSide}`.toLowerCase();
    }
    if (ex.type === "mcq") return `${it.prompt}|${answer}`.toLowerCase();
    return [
      it.prompt,
      it.subPrompt,
      it.visualKey,
      JSON.stringify(it.speechBubble),
      it.options?.join("/"),
      answer,
    ]
      .join("|")
      .toLowerCase();
  };
  const seen = new Set<string>();
  const kept = ex.items.filter((it) => {
    const k = key(it);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  if (kept.length === ex.items.length) return ex;

  const items = kept.map((it, idx) => ({
    ...it,
    number: idx + 1,
    prompt: ex.type === "listen-tick-cross" ? `${idx + 1}.` : it.prompt,
    subPrompt: it.subPrompt?.replace(/\(\d+\)(\s*_{2,})/, `(${idx + 1})$1`),
  }));
  const wordBank = ex.wordBank && [...ex.wordBank];
  if (wordBank) {
    for (const it of ex.items.filter((x) => !kept.includes(x))) {
      const i = wordBank.indexOf(it.answer);
      if (i >= 0) wordBank.splice(i, 1);
    }
  }
  return {
    ...ex,
    items,
    wordBank,
    listeningFullScript:
      ex.part === "LISTENING"
        ? items.map((it) => `${it.number}. ${it.listeningScriptLine}`).join("\n")
        : ex.listeningFullScript,
  };
}

/** Đoạn văn soạn sẵn cho từng dạng bài đọc; trống khi là chủ đề tự nhập. */
interface StoryPlan {
  cloze?: UnitStory;
  trueFalse: UnitStory[];
  choice: UnitStory[];
}

/**
 * Mỗi Unit có đoạn A (điền từ, hoặc trả lời câu hỏi) và đoạn B (Đúng / Sai).
 * Chọn sao cho đoạn của bài điền từ không hiện đủ chữ ở bài trả lời câu hỏi.
 */
function planStories(opts: {
  units: CurriculumUnit[];
  types: ExerciseType[];
  variantIndex: number;
  seed: number;
  passages: number;
}): StoryPlan {
  const { units, types, variantIndex, seed, passages } = opts;
  const all = shuffleWithRng(
    units.flatMap((u) => storyOf(u) ?? []),
    createRng(seed)
  );
  if (all.length === 0) return { trueFalse: [], choice: [] };
  const from = (start: number) => all.map((_, i) => all[(start + i) % all.length]);
  const start = (variantIndex - 1) * 2;
  const cloze = from(start)[0];
  let choice = from(start + 2);
  if (types.includes("reading-cloze")) {
    choice = choice.filter((s) => s !== cloze);
    if (choice.length === 0) {
      // Chỉ chọn một Unit: lấy đoạn của Unit liền trước (đã học) hoặc liền sau
      const unit = units.find((u) => u.id === cloze.unitId)!;
      const near = getUnitsByFilter({ bookId: unit.bookId, grade: unit.grade }).filter(
        (u) => Math.abs(u.unitNumber - unit.unitNumber) === 1
      );
      choice = near.slice(0, 1).flatMap((u) => storyOf(u) ?? []);
    }
  }
  return { cloze, trueFalse: from(start + 1).slice(0, passages), choice: choice.slice(0, passages) };
}

/** Từ trong ô từ: viết như bảng từ vựng (tên riêng vẫn viết hoa). */
const bankWord = (vocab: VocabItem[]) => (word: string) =>
  vocab.find((v) => v.word.toLowerCase() === word.toLowerCase())?.word ?? word;

/** Hai đoạn trở lên thì ghi Text 1, Text 2 ở đoạn văn và ở câu hỏi. */
const textLabel = (stories: UnitStory[], i: number) => (stories.length > 1 ? `Text ${i + 1}: ` : "");
/** Lời hỏi đáp: mỗi lượt lời một dòng. */
const dialogueLines = (text: string) => text.replace(/([.?!]") (?=")/g, "$1\n");
const fullText = (s: UnitStory) => s.gapText.replace(/[[\]]/g, "");

function buildSingleExercise(ctx: {
  exNum: number;
  exType: ExerciseType;
  color: string;
  grade: GradeLevel;
  density: ReviewDensity;
  bookId: BookSeriesMeta["id"];
  units: CurriculumUnit[];
  poolVocab: VocabItem[];
  poolPatterns: SentencePattern[];
  chars: BookSeriesMeta["characters"];
  rng: () => number;
  stories: StoryPlan;
}): ExamExercise | null {
  const { exNum, exType, color, grade, density, bookId, units, poolVocab, poolPatterns, chars, rng, stories } = ctx;
  // Tuổi nhân vật đã có ở câu mở đầu, thêm "years old" sẽ tự mâu thuẫn
  const storyVocab = poolVocab.filter((v) => v.word.toLowerCase() !== "years old");
  const uid = () => `q-${exNum}-${Math.random().toString(36).slice(2, 7)}`;
  const pickCount = (std: number, ext: number, inten: number) =>
    density === "intensive" ? inten : density === "extended" ? ext : std;

  switch (exType) {
    case "unit-theory": {
      const maxVocab = pickCount(16, 40, 60);
      const maxPats = pickCount(8, 16, 24);
      const theoryVocab = poolVocab.slice(0, Math.min(maxVocab, poolVocab.length)).map((v, idx) => ({
        stt: idx + 1,
        word: v.word,
        phonics: v.phonics,
        meaningVi: v.meaningVi,
        visualKey: v.visualKey,
      }));
      // Mẫu câu lấy lần lượt theo từng Unit (giữ thứ tự sách), Unit nào cũng có phần của mình
      const perUnit = Math.max(2, Math.ceil(maxPats / Math.max(1, units.length)));
      const seenPats = new Set<string>();
      const theoryPatterns = units
        .flatMap((u) =>
          u.patterns
            .filter((p) => {
              const k = p.pattern.toLowerCase();
              if (seenPats.has(k)) return false;
              seenPats.add(k);
              return true;
            })
            .slice(0, perUnit)
            .map((p) => ({ ...p, unitTitle: u.title }))
        )
        .map((p) => ({
        unitTitle: p.unitTitle,
        pattern: p.pattern,
        usageVi: p.usageVi,
        exampleEn: `${p.question} — ${p.answer}`,
        exampleVi: p.exampleVi,
      }));
      return {
        id: `ex-${exNum}`,
        part: "THEORY",
        exerciseNumber: exNum,
        type: "unit-theory",
        badgeColor: color,
        title: "Vocabulary & Sentence Patterns Summary",
        instruction: `(Bảng tổng hợp Từ vựng & Mẫu câu trọng tâm — ${theoryVocab.length} từ, ${theoryPatterns.length} mẫu câu)`,
        pointsPerItem: 0,
        theoryUnitTitle: units.map((u) => u.title).join(" • "),
        theoryVocab,
        theoryPatterns,
        items: [],
      };
    }

    case "listen-number": {
      const count = pickCount(5, 6, 8);
      const chosen = pickDistinctVisualVocab(poolVocab, count);
      const letters = "abcdefghijkl".split("");
      const spokenOrder = shuffleWithRng(
        Array.from({ length: count }, (_, idx) => idx),
        rng
      );
      const orderForCard = new Array<number>(count);
      spokenOrder.forEach((cardIdx, pos) => {
        orderForCard[cardIdx] = pos + 1;
      });

      const scriptLines: string[] = [];
      const items: QuestionItem[] = chosen.map((v, idx) => {
        const numHeard = orderForCard[idx];
        return {
          id: uid(),
          number: idx + 1,
          prompt: `${letters[idx]}.`,
          visualKey: v.visualKey,
          imagePrompt: v.imagePrompt || v.word,
          answer: String(numHeard),
          level: "nhan-biet",
        };
      });

      spokenOrder.forEach((cardIdx, spokenPos) => {
        const v = chosen[cardIdx];
        const char = chars[spokenPos % chars.length];
        const line =
          grade <= 2
            ? `Look! ${makeNamingSentence(v, grade)} ${capitalize(v.word)}.`
            : `Hi, I'm ${char.name}. Look at this! ${makeSimpleSentenceForVocab(v, grade)}`;
        scriptLines.push(`${spokenPos + 1}. ${line}`);
        // Audio đọc theo thứ tự nghe, nên lời và giọng gắn theo vị trí đọc
        items[spokenPos].listeningScriptLine = line;
        items[spokenPos].speakerVoice = (
          { girl: "girl", boy: "boy", adult_female: "woman", adult_male: "man" } as const
        )[char.gender];
      });

      // Keep spoken sequence for audio worker cleanly via listeningFullScript and ordered lines
      return {
        id: `ex-${exNum}`,
        part: "LISTENING",
        exerciseNumber: exNum,
        type: "listen-number",
        badgeColor: color,
        title: "Listen and number.",
        instruction: `(Listen and write numbers 1–${chosen.length} in the boxes.)`,
        pointsPerItem: 0.5,
        listeningFullScript: scriptLines.join("\n"),
        items,
      };
    }

    case "listen-tick-cross": {
      const chosen = pickDistinctVisualVocab(poolVocab, pickCount(5, 6, 8));
      const spokenWords = new Set(chosen.map((c) => c.word));
      // Khoảng một nửa câu đúng, xen kẽ ngẫu nhiên
      const matches = shuffleWithRng(
        chosen.map((_, i) => i < Math.ceil(chosen.length / 2)),
        rng
      );
      const scriptLines: string[] = [];
      const items: QuestionItem[] = chosen.map((v, idx) => {
        const isMatch = matches[idx];
        const vRoot = v.word.toLowerCase().replace(/s$/, "");
        const sentenceOf = (x: VocabItem) =>
          grade <= 2 ? makeNamingSentence(x, grade) : makeSimpleSentenceForVocab(x, grade);
        // Câu của từ khác không được nhắc tới từ trong tranh, nếu không đáp án sai
        const differs = (other: VocabItem) =>
          other.visualKey !== v.visualKey &&
          other.word.toLowerCase().replace(/s$/, "") !== vRoot &&
          !containsWord(sentenceOf(other), v.word) &&
          !containsWord(sentenceOf(other), vRoot);
        const fresh = (o: VocabItem) => differs(o) && !spokenWords.has(o.word);
        const alt =
          shuffleWithRng(poolVocab, rng).find((o) => fresh(o) && o.category === v.category) ||
          shuffleWithRng(poolVocab, rng).find(fresh) ||
          shuffleWithRng(sameGradeVocab(bookId, grade, poolVocab), rng).find(fresh) ||
          v;
        const spokenVocab = isMatch ? v : alt;
        const line = sentenceOf(spokenVocab);
        spokenWords.add(spokenVocab.word);
        const actualMatch =
          spokenVocab === v || containsWord(line, v.word) || containsWord(line, vRoot);
        scriptLines.push(`${idx + 1}. ${line}`);
        return {
          id: uid(),
          number: idx + 1,
          prompt: `${idx + 1}.`,
          visualKey: v.visualKey,
          imagePrompt: v.imagePrompt || v.word,
          listeningScriptLine: line,
          speakerVoice: idx % 2 === 0 ? "girl" : "boy",
          answer: actualMatch ? "✓" : "✗",
          explanation: actualMatch
            ? `Audio nói "${spokenVocab.word}" khớp với tranh.`
            : `Audio nói "${spokenVocab.word}", khác với tranh "${v.word}".`,
          level: "nhan-biet",
        };
      });

      return {
        id: `ex-${exNum}`,
        part: "LISTENING",
        exerciseNumber: exNum,
        type: "listen-tick-cross",
        badgeColor: color,
        title: "Listen and tick (✓) or cross (✗).",
        instruction: "(Put a tick ✓ or a cross ✗ in the box.)",
        pointsPerItem: 0.5,
        listeningFullScript: scriptLines.join("\n"),
        items,
      };
    }

    case "listen-write": {
      const chosen = pickCycle(poolVocab, pickCount(5, 6, 8));
      const scriptLines: string[] = [];
      const items: QuestionItem[] = chosen.map((v, idx) => {
        const fullSentence = makeSimpleSentenceForVocab(v, grade);
        const blanked = replaceWordIgnoreCase(fullSentence, v.word, "______________");
        scriptLines.push(`${idx + 1}. ${fullSentence}`);
        return {
          id: uid(),
          number: idx + 1,
          prompt: blanked.includes("____") ? blanked : `I can see ${withArticle("__________")}.`,
          listeningScriptLine: blanked.includes("____")
            ? fullSentence
            : `I can see ${withArticle(v.word)}.`,
          speakerVoice: idx % 2 === 0 ? "woman" : "boy",
          answer: v.word,
          level: "thong-hieu",
        };
      });

      return {
        id: `ex-${exNum}`,
        part: "LISTENING",
        exerciseNumber: exNum,
        type: "listen-write",
        badgeColor: color,
        title: "Listen and write the missing word.",
        instruction: "(Listen carefully and fill in each blank with ONE word/phrase.)",
        pointsPerItem: 0.5,
        listeningFullScript: scriptLines.join("\n"),
        items,
      };
    }

    case "missing-letter": {
      const singleWords = poolVocab.filter((v) => v.word.length >= 3);
      const chosen = pickDistinctVisualVocab(
        singleWords.length ? singleWords : poolVocab,
        pickCount(5, 8, 10)
      );
      const items: QuestionItem[] = chosen.map((v, idx) => {
        const { masked, missing } = maskOneLetter(v.word, grade <= 2 ? 0 : undefined);
        return {
          id: uid(),
          number: idx + 1,
          prompt: masked,
          visualKey: v.visualKey,
          imagePrompt: v.imagePrompt || v.word,
          answer: `${v.word} (${missing})`,
          level: "nhan-biet",
        };
      });
      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "missing-letter",
        badgeColor: color,
        title: "Look and write the missing letter.",
        instruction: "(Look at the pictures and complete the words.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "unscramble-letters": {
      const compactWords = poolVocab.filter((v) => !v.word.includes(" ") && v.word.length >= 3);
      const chosen = pickDistinctVisualVocab(
        compactWords.length >= 4 ? compactWords : poolVocab,
        pickCount(5, 8, 10)
      );
      const items: QuestionItem[] = chosen.map((v, idx) => {
        const clean = v.word.replace(/\s+/g, "");
        let letters = shuffleWithRng(clean.split(""), rng);
        if (letters.join("") === clean && clean.length > 1) {
          letters = [letters[letters.length - 1], ...letters.slice(0, -1)];
        }
        return {
          id: uid(),
          number: idx + 1,
          prompt: letters.join(" / "),
          visualKey: v.visualKey,
          imagePrompt: v.imagePrompt || v.word,
          answer: v.word,
          level: "nhan-biet",
        };
      });
      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "unscramble-letters",
        badgeColor: color,
        title: "Look and put the letters in order.",
        instruction: "(Unscramble the letters to write the correct words.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "handwriting-trace": {
      // Từ ngắn, chỉ có chữ cái, để tô được nhiều lần trên một dòng
      const writable = poolVocab.filter(
        (v) => /^[A-Za-z][A-Za-z' -]*$/.test(v.word) && v.word.length <= 12
      );
      const chosen = pickDistinctVisualVocab(
        writable.length >= 4 ? writable : poolVocab,
        Math.min(pickCount(6, 12, 18), writable.length || poolVocab.length)
      );
      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "handwriting-trace",
        badgeColor: color,
        title: "Trace and write.",
        instruction: "(Tô theo nét chữ mờ, rồi tự viết lại.)",
        pointsPerItem: 0,
        items: chosen.map((v, idx) => ({
          id: uid(),
          number: idx + 1,
          prompt: v.word,
          visualKey: v.visualKey,
          imagePrompt: v.imagePrompt || v.word,
          answer: v.word,
          level: "nhan-biet",
        })),
      };
    }

    case "look-write-word": {
      const chosen = pickDistinctVisualVocab(poolVocab, pickCount(6, 10, 12));
      const items: QuestionItem[] = chosen.map((v, idx) => ({
        id: uid(),
        number: idx + 1,
        prompt: "____________________",
        visualKey: v.visualKey,
        imagePrompt: v.imagePrompt || v.word,
        answer: v.word,
        level: "nhan-biet",
      }));
      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "look-write-word",
        badgeColor: color,
        title: "Look at the pictures and write the words.",
        instruction: "(Write the correct English word under each picture.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "odd-one-out": {
      const byCat = new Map<VocabCategory, VocabItem[]>();
      for (const v of poolVocab) {
        const list = byCat.get(v.category) || [];
        list.push(v);
        byCat.set(v.category, list);
      }
      const richCats = Array.from(byCat.entries()).filter(([, arr]) => arr.length >= 3);
      const allCats = Array.from(byCat.entries());

      const items: QuestionItem[] = [];
      const oddCount = pickCount(5, 8, 12);
      const shuffledRichCats = shuffleWithRng(richCats, rng);
      const fallbackRows: [string[], string][] = [
        [["red", "blue", "pen", "yellow"], "pen"],
        [["book", "ruler", "eraser", "cat"], "cat"],
        [["one", "three", "hello", "five"], "hello"],
        [["mother", "father", "sister", "apple"], "apple"],
        [["football", "badminton", "swimming", "desk"], "desk"],
        [["Monday", "Sunday", "Friday", "green"], "green"],
        [["sunny", "rainy", "windy", "teacher"], "teacher"],
        [["banana", "orange", "milk", "pencil"], "pencil"],
        [["dog", "tiger", "elephant", "chair"], "chair"],
        [["doctor", "nurse", "pilot", "school"], "school"],
        [["bus", "train", "bike", "kitchen"], "kitchen"],
        [["shirt", "dress", "hat", "happy"], "happy"],
      ];
      for (let i = 0; i < oddCount; i++) {
        if (shuffledRichCats.length >= 1 && allCats.length >= 2) {
          const [mainCat, mainList] = shuffledRichCats[i % shuffledRichCats.length];
          const threeSame = pickCycle(shuffleWithRng(mainList, rng), 3);
          const otherPool = poolVocab.filter((v) => v.category !== mainCat);
          const oddItem = otherPool[i % Math.max(1, otherPool.length)] || poolVocab[0];
          const options = shuffleWithRng(
            [...threeSame.map((x) => x.word), oddItem.word],
            rng
          );
          const letterIdx = options.indexOf(oddItem.word);
          const letter = ["A", "B", "C", "D"][Math.max(0, letterIdx)];
          items.push({
            id: uid(),
            number: i + 1,
            prompt: `Choose the odd one out:`,
            options,
            answer: `${letter}. ${oddItem.word}`,
            explanation: `Ba từ còn lại thuộc nhóm ${CATEGORY_LABELS[mainCat]}.`,
            level: "thong-hieu",
          });
        } else {
          const [opts, ans] = fallbackRows[i % fallbackRows.length];
          const letter = ["A", "B", "C", "D"][opts.indexOf(ans)];
          items.push({
            id: uid(),
            number: i + 1,
            prompt: "Choose the odd one out:",
            options: opts,
            answer: `${letter}. ${ans}`,
            level: "thong-hieu",
          });
        }
      }

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "odd-one-out",
        badgeColor: color,
        title: "Circle the odd one out.",
        instruction: "(Circle A, B, C or D that is different from the others.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "word-categorize": {
      const byCat = new Map<VocabCategory, VocabItem[]>();
      for (const v of poolVocab) {
        const list = byCat.get(v.category) || [];
        list.push(v);
        byCat.set(v.category, list);
      }
      const maxCols = pickCount(3, 4, 4);
      const maxPerCol = pickCount(3, 4, 5);
      const sortedCats = Array.from(byCat.entries())
        .filter(([, arr]) => arr.length >= 2)
        .slice(0, maxCols);

      const columns: CategorizeColumn[] =
        sortedCats.length >= 2
          ? sortedCats.map(([cat, list]) => ({
              title: CATEGORY_LABELS[cat],
              category: cat,
              expectedWords: list.slice(0, maxPerCol).map((x) => x.word),
            }))
          : [
              {
                title: "Group A",
                category: "school_things",
                expectedWords: poolVocab.slice(0, maxPerCol).map((v) => v.word),
              },
              {
                title: "Group B",
                category: "hobbies_sports",
                expectedWords: poolVocab.slice(maxPerCol, maxPerCol * 2).map((v) => v.word),
              },
            ];

      const wordBank = shuffleWithRng(
        columns.flatMap((c) => c.expectedWords),
        rng
      );

      const items: QuestionItem[] = columns.map((col, idx) => ({
        id: uid(),
        number: idx + 1,
        prompt: col.title,
        answer: col.expectedWords.join(", "),
        level: "thong-hieu",
      }));

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "word-categorize",
        badgeColor: color,
        title: "Write the words in the correct groups.",
        instruction: "(Use the words from the box to complete the table.)",
        pointsPerItem: 1,
        wordBank,
        categorizeColumns: columns,
        items,
      };
    }

    case "picture-word-match": {
      const count = pickCount(5, 8, 10);
      const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
      if (grade <= 2 || poolPatterns.length < 3) {
        const chosen = pickCycle(poolVocab, count);
        const shuffledMeanings = shuffleWithRng(
          chosen.map((v, idx) => ({ word: v.word, meaning: v.meaningVi, origIdx: idx })),
          rng
        );
        const items: QuestionItem[] = chosen.map((v, idx) => {
          const rightPos = shuffledMeanings.findIndex((m) => m.origIdx === idx);
          return {
            id: uid(),
            number: idx + 1,
            prompt: v.word,
            visualKey: v.visualKey,
            matchRight: `${letters[idx]}. ${shuffledMeanings[idx].meaning}`,
            answer: `${idx + 1} - ${letters[rightPos]}`,
            level: "nhan-biet",
          };
        });
        return {
          id: `ex-${exNum}`,
          part: "READING_WRITING",
          exerciseNumber: exNum,
          type: "picture-word-match",
          badgeColor: color,
          title: "Look, read and match.",
          instruction: "(Match the words on the left with their meanings on the right.)",
          pointsPerItem: 0.5,
          items,
        };
      }

      const pats = pickCycle(poolPatterns, count);
      const shuffledAnswers = shuffleWithRng(
        pats.map((p, idx) => ({ answerText: p.answer, origIdx: idx })),
        rng
      );
      const items: QuestionItem[] = pats.map((p, idx) => {
        const rightPos = shuffledAnswers.findIndex((a) => a.origIdx === idx);
        return {
          id: uid(),
          number: idx + 1,
          prompt: p.question,
          matchRight: `${letters[idx]}. ${shuffledAnswers[idx].answerText}`,
          answer: `${idx + 1} - ${letters[rightPos]}`,
          level: "thong-hieu",
        };
      });
      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "picture-word-match",
        badgeColor: color,
        title: "Read and match.",
        instruction: "(Match the questions in Column A with the answers in Column B.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "mcq": {
      const bankItems = clientQueryBankQuestions({
        bookId,
        grade,
        exerciseType: "mcq",
        limit: 3,
      });
      const baseTotal = grade <= 3 ? 6 : 5;
      const total = pickCount(baseTotal, 10, 15);
      const optionCount = grade <= 3 ? 3 : 4;
      const items: QuestionItem[] = [];

      for (const b of bankItems.slice(0, pickCount(2, 3, 4))) {
        items.push({
          ...b.item,
          id: uid(),
          number: items.length + 1,
        });
      }

      const usedStems = new Set<string>(items.map((x) => x.prompt));
      const usedAnswers = new Set<string>();
      const mcqPatterns = variedPatterns(poolPatterns, poolVocab, total);
      let cursor = 0;
      while (items.length < total && cursor < total * 5) {
        const num = items.length + 1;
        const halfIdx = Math.floor(cursor / 2);
        if (cursor % 2 === 0 && mcqPatterns.length > 0 && halfIdx < mcqPatterns.length * 2) {
          const pat = mcqPatterns[halfIdx % mcqPatterns.length];
          const words = pat.answer.replace(/[\.\!\?]$/, "").split(/\s+/);
          // Từ dài nhất trước, để "riding a bike" không bị che mất một nửa thành "bike"
          const targetVocab = [...poolVocab]
            .sort((a, b) => b.word.length - a.word.length)
            .find((v) => containsWord(pat.answer, v.word));
          const targetWord = targetVocab?.word || words[words.length - 1];
          const target = targetVocab || findPicturableVocab(targetWord, bookId) || targetWord;
          const stem = `— ${pat.question}\n— ${replaceWordIgnoreCase(
            pat.answer,
            targetWord,
            "________"
          )}`;
          if (
            (usedStems.has(stem) && cursor < total * 2) ||
            (usedAnswers.has(targetWord.toLowerCase()) && cursor < total * 3)
          ) {
            cursor++;
            continue;
          }
          usedStems.add(stem);
          usedAnswers.add(targetWord.toLowerCase());
          const distractors = pickDistractors(
            target,
            poolVocab,
            optionCount - 1,
            rng
          );
          const options = shuffleWithRng([targetWord, ...distractors], rng);
          const letter = ["A", "B", "C", "D"][options.indexOf(targetWord)];
          items.push({
            id: uid(),
            number: num,
            prompt: stem,
            visualKey: typeof target === "string" ? undefined : target.visualKey,
            imagePrompt: typeof target === "string" ? undefined : target.imagePrompt,
            options,
            answer: `${letter}. ${targetWord}`,
            level: "thong-hieu",
          });
        } else {
          const v = poolVocab[(halfIdx + cursor) % poolVocab.length];
          const sentence = makeSimpleSentenceForVocab(v, grade);
          const stem = replaceWordIgnoreCase(sentence, v.word, "________");
          const finalStem = stem.includes("____") ? stem : `Look! It is ${withArticle("________")}.`;
          if (
            (usedStems.has(finalStem) && cursor < total * 2) ||
            (usedAnswers.has(v.word.toLowerCase()) && cursor < total * 3)
          ) {
            cursor++;
            continue;
          }
          usedStems.add(finalStem);
          usedAnswers.add(v.word.toLowerCase());
          const distractors = pickDistractors(v, poolVocab, optionCount - 1, rng);
          const options = shuffleWithRng([v.word, ...distractors], rng);
          const letter = ["A", "B", "C", "D"][options.indexOf(v.word)];
          items.push({
            id: uid(),
            number: num,
            prompt: finalStem,
            visualKey: v.visualKey,
            imagePrompt: v.imagePrompt,
            options,
            answer: `${letter}. ${v.word}`,
            level: "nhan-biet",
          });
        }
        cursor++;
      }

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "mcq",
        badgeColor: color,
        title: "Choose the correct answer.",
        instruction:
          optionCount === 3
            ? "(Look at the pictures and circle A, B or C.)"
            : "(Look at the pictures and circle A, B, C or D.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "speech-bubble": {
      const items = buildLookWriteItems({
        units,
        grade,
        count: pickCount(5, 8, 10),
        shuffle: (arr) => shuffleWithRng(arr, rng),
        uid,
      });

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "speech-bubble",
        badgeColor: color,
        title: "Look and write.",
        instruction: "(Look at the pictures and the words. Write the sentences.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "look-tick-cross": {
      const chosen = pickDistinctVisualVocab(poolVocab, pickCount(5, 8, 10));
      const sentenceOf = (x: VocabItem) => makeSimpleSentenceForVocab(x, grade);
      // Câu đúng của các tranh khác cũng không được dùng làm câu sai
      const used = new Set<string>(chosen.map(sentenceOf));
      const shownWords = new Set(chosen.map((c) => c.word.toLowerCase()));
      const extra = sameGradeVocab(bookId, grade, poolVocab);
      // Khoảng một nửa câu đúng, xen kẽ ngẫu nhiên
      const ticks = shuffleWithRng(
        chosen.map((_, i) => i < Math.ceil(chosen.length / 2)),
        rng
      );
      const items: QuestionItem[] = chosen.map((v, idx) => {
        // Câu sai: nói về một thứ khác cùng chủ đề, mỗi câu sai một từ khác nhau,
        // và câu không được nhắc tới thứ có trong tranh
        const wrongFor = (pool: VocabItem[]) =>
          shuffleWithRng(pool, rng).find(
            (o) =>
              !couldBothFit(o, v) &&
              !shownWords.has(o.word.toLowerCase()) &&
              !used.has(sentenceOf(o)) &&
              !containsWord(sentenceOf(o), v.word) &&
              !containsWord(sentenceOf(o), v.word.replace(/s$/i, ""))
          );
        const alt = ticks[idx]
          ? undefined
          : wrongFor(poolVocab.filter((o) => o.category === v.category)) ||
            wrongFor(poolVocab) ||
            wrongFor(extra.filter((o) => o.category === v.category)) ||
            wrongFor(extra);
        const shown = alt || v;
        const prompt = sentenceOf(shown);
        used.add(prompt);
        return {
          id: uid(),
          number: idx + 1,
          prompt,
          visualKey: v.visualKey,
          imagePrompt: v.imagePrompt || v.word,
          answer: shown === v ? "✓" : "✗",
          explanation:
            shown === v ? undefined : `Tranh là "${v.word}", câu nói về "${shown.word}".`,
          level: "nhan-biet",
        };
      });

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "look-tick-cross",
        badgeColor: color,
        title: "Look, read and tick (✓) or cross (✗).",
        instruction: "(Put a tick ✓ if the sentence matches the picture, or a cross ✗ if not.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "dialogue-complete": {
      const cA = chars[0]?.name || "Nam";
      const cB = chars[1]?.name || "Mai";
      const pats = variedPatterns(poolPatterns, poolVocab, pickCount(5, 8, 10));
      const missingWords: string[] = [];
      const items: QuestionItem[] = pats.map((p, idx) => {
        const tokens = p.answer.replace(/[\.\!\?]$/, "").split(/\s+/);
        const target =
          poolVocab.find((v) =>
            p.answer.toLowerCase().includes(v.word.toLowerCase())
          )?.word || tokens[tokens.length - 1];
        missingWords.push(target);
        const blankedAns = replaceWordIgnoreCase(p.answer, target, `(${idx + 1}) __________`);
        return {
          id: uid(),
          number: idx + 1,
          prompt: `${cA}: ${p.question}`,
          subPrompt: `${cB}: ${blankedAns}`,
          answer: target,
          level: "thong-hieu",
        };
      });

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "dialogue-complete",
        badgeColor: color,
        title: "Complete the dialogue.",
        instruction: "(Fill in the blanks using the words from the box.)",
        pointsPerItem: 0.5,
        dialogueSpeakerA: cA,
        dialogueSpeakerB: cB,
        wordBank: shuffleWithRng(missingWords, rng),
        items,
      };
    }

    case "reading-cloze": {
      if (stories.cloze) {
        const answers: string[] = [];
        const readingPassage = stories.cloze.gapText.replace(/\[([^\]]+)\]/g, (_, word: string) => {
          answers.push(word);
          return `(${answers.length}) __________`;
        });
        return {
          id: `ex-${exNum}`,
          part: "READING_WRITING",
          exerciseNumber: exNum,
          type: "reading-cloze",
          badgeColor: color,
          title: "Read and complete the passage.",
          instruction: `(Use the words in the box to fill in blanks 1–${answers.length}.)`,
          pointsPerItem: 0.5,
          wordBank: shuffleWithRng(answers.map(bankWord(poolVocab)), rng),
          readingPassage,
          items: answers.map((answer, idx) => ({
            id: uid(),
            number: idx + 1,
            prompt: `Blank (${idx + 1})`,
            answer,
            level: "thong-hieu",
          })),
        };
      }
      const mainChar = chars[0]?.name || "Mai";
      const friendChar = chars[1]?.name || "Nam";
      // Chủ đề tự nhập: bỏ các câu chỉ khác nhau ở chỗ trống, vì điền từ nào cũng đúng
      const frames = new Set<string>();
      const distinct = storyVocab.filter((v) => {
        const full = makeNarrativeSentenceForVocab(v, mainChar, friendChar, grade);
        const frame = replaceWordIgnoreCase(full, v.word, "_").replace(/\ban _/, "a _");
        return !frames.has(frame) && frames.add(frame);
      });
      const chosen =
        distinct.length >= 3
          ? distinct.slice(0, pickCount(5, 7, 9))
          : storyVocab.slice(0, pickCount(5, 7, 9));
      const age = grade + 5;

      const sentences = chosen.map((v, idx) => {
        const full = makeNarrativeSentenceForVocab(v, mainChar, friendChar, grade);
        return replaceWordIgnoreCase(full, v.word, `(${idx + 1}) __________`);
      });

      const passage = `${mainChar} is ${age} years old and is in Grade ${grade}. ${sentences.join(
        " "
      )} ${mainChar} loves learning English with friends!`;

      const items: QuestionItem[] = chosen.map((v, idx) => ({
        id: uid(),
        number: idx + 1,
        prompt: `Blank (${idx + 1})`,
        answer: v.word,
        level: "thong-hieu",
      }));

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "reading-cloze",
        badgeColor: color,
        title: "Read and complete the passage.",
        instruction: `(Use the words in the box to fill in blanks 1–${chosen.length}.)`,
        pointsPerItem: 0.5,
        wordBank: shuffleWithRng(
          chosen.map((v) => v.word),
          rng
        ),
        readingPassage: passage,
        items,
      };
    }

    case "reading-tf": {
      if (stories.trueFalse.length > 0) {
        const picked = stories.trueFalse;
        return {
          id: `ex-${exNum}`,
          part: "READING_WRITING",
          exerciseNumber: exNum,
          type: "reading-tf",
          badgeColor: color,
          title: "Read and tick or circle True or False.",
          instruction: "(Read the text carefully and decide if each statement is True or False.)",
          pointsPerItem: 0.5,
          readingPassage: picked.map((s, i) => textLabel(picked, i) + dialogueLines(s.tfText)).join("\n"),
          items: picked
            .flatMap((s, i) =>
              shuffleWithRng(s.statements, rng).map((x) => ({
                prompt: textLabel(picked, i) + x.text,
                answer: x.isTrue ? "True" : "False",
              }))
            )
            .map((x, idx) => ({ ...x, id: uid(), number: idx + 1, level: "thong-hieu" })),
        };
      }
      const mainChar = chars[0]?.name || "Mai";
      const friendChar = chars[1]?.name || "Ben";
      const age = grade + 5;
      const chosen = pickCycle(storyVocab, pickCount(4, 7, 9));
      const factSentences = chosen.map((v) =>
        makeNarrativeSentenceForVocab(v, mainChar, friendChar, grade)
      );
      const passage = `${mainChar} is ${age} years old. ${factSentences.join(
        " "
      )} At school, ${mainChar} and ${friendChar} always study and play together.`;
      const notInPassage = storyVocab.filter(
        (o) =>
          !passage.includes(makeNarrativeSentenceForVocab(o, mainChar, friendChar, grade))
      );

      const items: QuestionItem[] = [
        {
          id: uid(),
          number: 1,
          prompt: `${mainChar} is ${age} years old.`,
          answer: "True",
          level: "nhan-biet",
        },
        ...chosen.map((v, idx) => {
          const isTrue = idx % 2 === 0;
          // Câu sai phải lấy từ không xuất hiện trong bài đọc
          const wrongVocab = notInPassage[Math.floor(idx / 2) % Math.max(1, notInPassage.length)] || v;
          const usedVocab = isTrue ? v : wrongVocab;
          const actualTrue = usedVocab.word === v.word;
          return {
            id: uid(),
            number: idx + 2,
            prompt: makeNarrativeSentenceForVocab(
              usedVocab,
              mainChar,
              friendChar,
              grade
            ),
            answer: actualTrue ? "True" : "False",
            level: "thong-hieu" as const,
          };
        }),
      ];

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "reading-tf",
        badgeColor: color,
        title: "Read and tick or circle True or False.",
        instruction: "(Read the text carefully and decide if each statement is True or False.)",
        pointsPerItem: 0.5,
        readingPassage: passage,
        items,
      };
    }

    case "reading-mcq": {
      if (stories.choice.length > 0) {
        const picked = stories.choice;
        return {
          id: `ex-${exNum}`,
          part: "READING_WRITING",
          exerciseNumber: exNum,
          type: "reading-mcq",
          badgeColor: color,
          title: "Read the passage and circle the correct answer.",
          instruction: "(Read and circle A, B or C.)",
          pointsPerItem: 0.5,
          readingPassage: picked.map((s, i) => textLabel(picked, i) + fullText(s)).join("\n"),
          items: picked
            .flatMap((s, i) =>
              s.questions.map((q) => {
                const options = shuffleWithRng(q.options, rng);
                return {
                  prompt: textLabel(picked, i) + q.question,
                  options,
                  answer: `${"ABC"[options.indexOf(q.options[0])]}. ${q.options[0]}`,
                };
              })
            )
            .map((x, idx) => ({ ...x, id: uid(), number: idx + 1, level: "thong-hieu" })),
        };
      }
      const mainChar = chars[1]?.name || "Nam";
      const friendChar = chars[0]?.name || "Lucy";
      const age = grade + 5;
      const chosenCount = pickCount(4, 6, 8);
      const chosen = pickCycle(storyVocab, chosenCount);
      const sents = chosen.map((v) =>
        makeNarrativeSentenceForVocab(v, mainChar, friendChar, grade)
      );
      const passage = `${mainChar} is ${age} years old. ${sents.join(
        " "
      )} On Sundays, ${mainChar} has a great time with a friend, ${friendChar}.`;

      const middleItems = chosen.slice(0, chosenCount - 1).map((v, idx) => {
        // Lựa chọn sai không được có mặt trong bài đọc
        const others = [
          ...new Set([
            ...storyVocab.map((o) => o.word),
            "notebook",
            "umbrella",
            "bicycle",
          ]),
        ].filter((word) => !passage.toLowerCase().includes(word.toLowerCase()));
        const distractors = [0, 1, 2].map((k) => others[(idx + k) % others.length]);
        const opts = shuffleWithRng([v.word, ...distractors.slice(0, 3)], rng);
        const letter = ["A", "B", "C", "D"][opts.indexOf(v.word)];
        return {
          id: uid(),
          number: idx + 2,
          prompt: `Which item/activity is mentioned in the passage?`,
          options: opts,
          answer: `${letter}. ${v.word}`,
          level: "thong-hieu" as const,
        };
      });

      const items: QuestionItem[] = [
        {
          id: uid(),
          number: 1,
          prompt: `How old is ${mainChar}?`,
          options: [`${age} years old`, `${age + 1} years old`, `${age - 1} years old`, "12 years old"],
          answer: `A. ${age} years old`,
          level: "nhan-biet",
        },
        ...middleItems,
        {
          id: uid(),
          number: middleItems.length + 2,
          prompt: `Who is ${mainChar}'s friend?`,
          options: [friendChar, "Mr Brown", "Grandpa", "Tony"],
          answer: `A. ${friendChar}`,
          level: "nhan-biet",
        },
      ];

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "reading-mcq",
        badgeColor: color,
        title: "Read the passage and circle the correct answer.",
        instruction: "(Read and circle A, B, C or D.)",
        pointsPerItem: 0.5,
        readingPassage: passage,
        items,
      };
    }

    case "reorder-words": {
      const reorderCount = pickCount(5, 8, 12);
      const candidates: string[] = [];
      for (const p of poolPatterns) {
        if (p.answer.split(/\s+/).length >= 3) candidates.push(p.answer);
        if (p.question.split(/\s+/).length >= 3) candidates.push(p.question);
      }
      for (const v of poolVocab.slice(0, reorderCount)) {
        candidates.push(makeSimpleSentenceForVocab(v, grade));
      }

      const uniqueSents = Array.from(new Set(candidates)).slice(0, reorderCount);
      const items: QuestionItem[] = uniqueSents.map((sent, idx) => {
        const tokens = sent.trim().split(/\s+/);
        let scrambled = shuffleWithRng(tokens, rng);
        if (scrambled.join(" ") === tokens.join(" ") && tokens.length > 1) {
          scrambled = [scrambled[scrambled.length - 1], ...scrambled.slice(0, -1)];
        }
        return {
          id: uid(),
          number: idx + 1,
          prompt: `${scrambled.join(" / ")} /`,
          answer: sent,
          level: "van-dung",
        };
      });

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "reorder-words",
        badgeColor: color,
        title: "Reorder the words to make correct sentences.",
        instruction: "(Put the words in the right order and write complete sentences.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "error-correction": {
      const things = poolVocab.filter(isSingularThing);
      const chosen = pickCycle(
        things.length >= 3
          ? things
          : [...things, ...["book", "ball", "bag", "pencil", "cat"].map((word) => ({ ...poolVocab[0], word }))],
        pickCount(5, 8, 12)
      );
      const templates: ((v: VocabItem, charName: string) => {
        buggy: string;
        fixed: string;
        rule: string;
      })[] = [
        (v) => ({
          buggy: `What [are] this? — It's ${withArticle(v.word)}.`,
          fixed: `What is this? — It's ${withArticle(v.word)}.`,
          rule: "Đổi 'are' → 'is' cho danh từ số ít 'this'.",
        }),
        (v) => ({
          buggy: `I [likes] my ${v.word} very much.`,
          fixed: `I like my ${v.word} very much.`,
          rule: "Chủ ngữ 'I' đi với động từ nguyên mẫu 'like'.",
        }),
        (v, c) => ({
          buggy: `${c} [have] ${withArticle(v.word)}.`,
          fixed: `${c} has ${withArticle(v.word)}.`,
          rule: "Chủ ngữ ngôi thứ 3 số ít đi với 'has'.",
        }),
        (v) => ({
          buggy: `Do you [likes] this ${v.word}?`,
          fixed: `Do you like this ${v.word}?`,
          rule: "Sau trợ động từ 'Do' dùng động từ nguyên thể 'like'.",
        }),
        (v, c) => ({
          buggy: `She [am] talking with ${c} about my ${v.word}.`,
          fixed: `She is talking with ${c} about my ${v.word}.`,
          rule: "Chủ ngữ 'She' đi với 'is'.",
        }),
      ];

      const items: QuestionItem[] = chosen.map((v, idx) => {
        const c = chars[idx % chars.length]?.name || "Nam";
        const t = templates[idx % templates.length](v, c);
        return {
          id: uid(),
          number: idx + 1,
          prompt: t.buggy,
          answer: t.fixed,
          explanation: t.rule,
          level: "van-dung",
        };
      });

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "error-correction",
        badgeColor: color,
        title: "Find the mistake and rewrite the correct sentence.",
        instruction: "(Correct the bracketed/underlined mistake in each sentence.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "translate-vi-en": {
      const items: QuestionItem[] = [];
      const targetTransCount = pickCount(6, 8, 12);
      // Câu trả lời "Yes, I do." hay "Đúng vậy." phải có câu hỏi mới dịch được: bỏ qua
      const standsAlone = (vi: string, en: string) =>
        !/^(yes|no|ok|okay|sure|great)\b/i.test(en.trim()) &&
        !/^(đúng|không|vâng|ừ|được|có)\b/i.test(vi.trim()) &&
        vi.trim().split(/\s+/).length >= 4 &&
        // "I can see six." thiếu danh từ, phải xem câu hỏi mới biết sáu cái gì
        !/\b(one|two|three|four|five|six|seven|eight|nine|ten|it|them|one)\.$/i.test(en.trim());
      const viOfPattern = (p: SentencePattern) => {
        const parts = p.exampleVi.split(/\s+[-–]\s+/);
        return parts.length > 1
          ? { vi: parts[1], en: p.answer }
          : { vi: p.exampleVi, en: `${p.question} ${p.answer}` };
      };
      const pictureFor = (en: string) =>
        [...poolVocab]
          .sort((a, b) => b.word.length - a.word.length)
          .find((v) => containsWord(en, v.word));
      const add = (vi: string, en: string, visualKey?: string, imagePrompt?: string) => {
        if (items.some((e) => e.prompt === vi || e.answer === en)) return;
        items.push({
          id: uid(),
          number: items.length + 1,
          prompt: vi,
          visualKey,
          imagePrompt,
          answer: en,
          level: "van-dung",
        });
      };

      // Vài câu từ mẫu câu trong bài, chỉ câu tự đứng được và có tranh đúng từ trong câu
      for (const p of poolPatterns) {
        if (items.length >= Math.min(3, targetTransCount)) break;
        const { vi, en } = viOfPattern(p);
        const pic = pictureFor(en);
        if (standsAlone(vi, en) && pic) add(vi, en, pic.visualKey, pic.imagePrompt);
      }

      // Phần còn lại: mỗi câu một từ vựng, tranh đúng từ đó
      const taken = new Set(poolVocab.map((v) => shortMeaningVi(v).toLowerCase()));
      for (const v of poolVocab) {
        if (items.length >= targetTransCount) break;
        taken.delete(shortMeaningVi(v).toLowerCase());
        const pair = makeAlignedViEnPair(v, grade, taken);
        taken.add(shortMeaningVi(v).toLowerCase());
        if (pair) add(pair.vi, pair.en, v.visualKey, v.imagePrompt || v.word);
      }

      // Unit toàn từ trừu tượng (lời chào, trạng từ...): bù bằng mẫu câu tự đứng được
      for (const p of poolPatterns) {
        if (items.length >= targetTransCount) break;
        const { vi, en } = viOfPattern(p);
        if (standsAlone(vi, en)) {
          add(vi, en, pictureFor(en)?.visualKey || p.visualKey);
        } else {
          // Câu trả lời cần ngữ cảnh: dịch cả câu hỏi lẫn câu trả lời
          const full = `${p.question} ${p.answer}`;
          add(p.exampleVi.replace(/\s+[-–]\s+/, " "), full, pictureFor(full)?.visualKey || p.visualKey);
        }
      }

      return {
        id: `ex-${exNum}`,
        part: "READING_WRITING",
        exerciseNumber: exNum,
        type: "translate-vi-en",
        badgeColor: color,
        title: "Translate into English.",
        instruction: "(Look at the pictures and translate the Vietnamese sentences into English.)",
        pointsPerItem: 0.5,
        items,
      };
    }

    case "speaking-cues": {
      const totalCues = pickCount(grade <= 2 ? 6 : 8, 10, 12);
      const chosenVocab = pickDistinctVisualVocab(poolVocab, totalCues);
      const items: QuestionItem[] = chosenVocab.map((v, idx) => {
        const qa = makeAlignedSpeakingPromptForVocab(v, grade);
        return {
          id: uid(),
          number: idx + 1,
          prompt: qa.question,
          visualKey: v.visualKey,
          imagePrompt: v.imagePrompt || v.word,
          answer: qa.answer,
          level: "van-dung",
        };
      });

      return {
        id: `ex-${exNum}`,
        part: "SPEAKING",
        exerciseNumber: exNum,
        type: "speaking-cues",
        badgeColor: color,
        title: `SPEAKING (${totalCues} questions) — The teacher asks, the student answers.`,
        instruction: "(Point to each picture cue and ask the student.)",
        pointsPerItem: 0.25,
        items,
      };
    }

    default:
      return null;
  }
}

function inferDialogueVisualKey(sentence: string): string | null {
  const s = sentence.toLowerCase();
  if (/\b(how old|years old)\b/.test(s)) return "birthday_candles";
  if (/\b(how are you|fine|thank you)\b/.test(s)) return "fine_thumbs_up";
  if (/\b(what's your name|my name|i'm )\b/.test(s)) return "name_badge";
  if (/\b(hello|hi|goodbye|bye|nice to meet)\b/.test(s)) return "hello_wave";
  if (/\b(what time|o'clock)\b/.test(s)) return "clock_seven";
  if (/\b(weather|sunny|rainy|cloudy|windy)\b/.test(s)) return "weather_sunny";
  if (/\b(viet nam|vietnam|vietnamese)\b/.test(s)) return "flag_vietnam";
  if (/\b(australia|australian)\b/.test(s)) return "flag_australia";
  if (/\b(america|american|usa)\b/.test(s)) return "flag_america";
  if (/\b(britain|uk|english)\b/.test(s)) return "flag_britain";
  if (/\b(japan|japanese)\b/.test(s)) return "flag_japan";
  return null;
}

function makeAlignedSpeakingPromptForVocab(
  v: VocabItem,
  grade: GradeLevel
): { question: string; answer: string } {
  const w = v.word;
  if (w.toLowerCase() === "years old") {
    return { question: "How old are you?", answer: `I'm ${grade + 5} years old.` };
  }
  if (w === "kilometre" || w === "thousand dong") {
    return {
      question: w === "kilometre" ? "How far is it from here?" : "How much is it?",
      answer: makeSimpleSentenceForVocab(v, grade),
    };
  }
  switch (v.category) {
    case "animals":
      return {
        question: grade <= 2 ? "What animal is this?" : `What animal is this? Do you like it?`,
        answer:
          grade <= 2
            ? `It's ${withArticle(w)}.`
            : `It's ${withArticle(w)}. Yes, I do.`,
      };
    case "food_drink":
      return {
        question: grade <= 2 ? "What food/drink is this?" : `Would you like some ${w}?`,
        answer: grade <= 2 ? `It's ${w}.` : `Yes, please. I like ${w}.`,
      };
    case "hobbies_sports":
    case "actions":
    case "daily_routines":
      return {
        question: "What activity is this? / Do you do this every week?",
        answer: makeSimpleSentenceForVocab(v, grade),
      };
    case "jobs":
      return {
        question: "What is his/her job?",
        answer: `He/She is ${withArticle(w)}.`,
      };
    case "weather":
      return {
        question: "What's the weather like in this picture?",
        answer: `It's ${w}.`,
      };
    case "places":
    case "rooms_house":
      return {
        question: "What place / room / thing is this?",
        answer: /^[A-Z]/.test(w) ? `It's ${w}.` : `It's ${withArticle(w)}.`,
      };
    case "colours":
      return {
        question: "What colour is this?",
        answer: `It's ${w}.`,
      };
    case "numbers":
      return {
        question: "What number is this?",
        answer: `It's number ${w}.`,
      };
    case "countries":
      return {
        question: "Which country / nationality is this?",
        answer: `It's ${w}.`,
      };
    case "health":
      return {
        question: "What's the matter with him/her?",
        answer: makeSimpleSentenceForVocab(v, grade),
      };
    default:
      return {
        question: grade <= 2 ? "What's this?" : "What is this in the picture?",
        answer: isSingularThing(v)
          ? `It's ${withArticle(w)}.`
          : makeSimpleSentenceForVocab(v, grade),
      };
  }
}

function maskOneLetter(word: string, forcedIdx?: number): { masked: string; missing: string } {
  const chars = word.split("");
  const letterPositions = chars
    .map((ch, idx) => ({ ch, idx }))
    .filter(({ ch }) => /[a-zA-Z]/.test(ch));

  if (letterPositions.length === 0) {
    return { masked: "_ " + word, missing: "?" };
  }

  const chosen =
    forcedIdx !== undefined
      ? letterPositions[0]
      : letterPositions[Math.floor(letterPositions.length / 2)];

  const copy = [...chars];
  copy[chosen.idx] = " _ ";
  return {
    masked: copy.join(""),
    missing: chosen.ch,
  };
}

function replaceWordIgnoreCase(sentence: string, target: string, replacement: string): string {
  const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(?<!\\w)${escaped}(?!\\w)`, "i");
  if (regex.test(sentence)) {
    return sentence.replace(regex, replacement);
  }
  return sentence;
}

async function tryEnhanceReadingWithLlm(
  exercises: ExamExercise[],
  grade: GradeLevel,
  vocab: VocabItem[],
  patterns: SentencePattern[],
  chars: BookSeriesMeta["characters"],
  settings: ReturnType<typeof clientGetSettings>
) {
  const tfEx = exercises.find((e) => e.type === "reading-tf");
  if (!tfEx) return;

  try {
    const allowedWords = vocab.slice(0, 25).map((v) => v.word).join(", ");
    const allowedPats = patterns.slice(0, 8).map((p) => p.pattern).join(" | ");
    const charNames = chars.slice(0, 4).map((c) => c.name).join(", ");

    const baseUrl =
      settings.llmProvider === "gemini"
        ? "https://generativelanguage.googleapis.com/v1beta/openai"
        : settings.llmBaseUrl.replace(/\/$/, "");

    const prompt = `Write a short, cheerful Grade ${grade} Vietnamese primary school English reading passage (45-65 words) strictly using ONLY simple A1 words and these textbook words: [${allowedWords}], patterns: [${allowedPats}], characters: [${charNames}]. Also create 5 True/False statements based on the passage. Return pure JSON: {"passage": "...", "items": [{"statement": "...", "answer": "True"|"False"}]}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${settings.llmApiKey}`,
      },
      body: JSON.stringify({
        model: settings.llmModel || "gemini-2.5-flash",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You are a Vietnamese MOET Primary English (Grades 1-5) exam author. Never exceed the student's grade vocabulary.",
          },
          { role: "user", content: prompt },
        ],
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return;
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) return;
    const parsed = JSON.parse(raw) as {
      passage?: string;
      items?: { statement: string; answer: "True" | "False" }[];
    };
    if (parsed.passage && Array.isArray(parsed.items) && parsed.items.length >= 4) {
      tfEx.readingPassage = parsed.passage;
      tfEx.items = parsed.items.slice(0, 5).map((it, idx) => ({
        id: `llm-tf-${idx + 1}`,
        number: idx + 1,
        prompt: it.statement,
        answer: it.answer === "False" ? "False" : "True",
        level: "thong-hieu",
      }));
    }
  } catch {
    // Keep deterministic textbook-accurate passage on network/LLM error
  }
}
