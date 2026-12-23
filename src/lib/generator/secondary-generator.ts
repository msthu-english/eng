import type {
  CurriculumUnit,
  ExamExercise,
  ExamType,
  ExerciseType,
  PassageQuestion,
  QuestionItem,
  ReviewDensity,
  SecondaryPassage,
  SkillPart,
} from "@/types/exam";

/*
 * Ra đề cấp 2: mọi câu lấy từ kho soạn sẵn của Unit (src/lib/curriculum/secondary), không ghép câu.
 * Các mã đề của cùng một lần tạo dùng chung mixSeed và lấy những khúc nối tiếp nhau của kho,
 * nên câu hỏi chỉ trùng giữa các mã khi kho đã hết.
 */

type Rng = () => number;

function createRng(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rng: Rng): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Trộn trong từng Unit rồi lấy xoay vòng, để Unit nào cũng có câu. */
function interleave<T>(lists: T[][], rng: Rng): T[] {
  const mixed = shuffle(lists, rng).map((l) => shuffle(l, rng));
  const out: T[] = [];
  for (let i = 0; i < Math.max(0, ...mixed.map((l) => l.length)); i++) {
    for (const l of mixed) if (i < l.length) out.push(l[i]);
  }
  return out;
}

/** Số câu (dạng rời) và số bài (dạng đoạn văn) theo loại đề. */
const COUNTS: Record<"unit-15m" | "test" | "review-outline", Partial<Record<ExerciseType, number>>> = {
  "unit-15m": { pronunciation: 2, mcq: 8, "word-form": 3, "reorder-words": 3, "sentence-rewrite": 5 },
  test: { pronunciation: 2, mcq: 7, "word-form": 4, "reorder-words": 2, "sentence-rewrite": 4 },
  "review-outline": { pronunciation: 5, mcq: 20, "word-form": 6, "reorder-words": 5, "sentence-rewrite": 8 },
};
const DENSITY_FACTOR: Record<ReviewDensity, number> = { standard: 1, extended: 1.5, intensive: 2 };
const PASSAGE_COUNT: Record<ReviewDensity, number> = { standard: 1, extended: 2, intensive: 3 };

const PART: Partial<Record<ExerciseType, SkillPart>> = {
  "unit-theory": "THEORY",
  "listen-mcq": "LISTENING",
  "listen-tf": "LISTENING",
  "speaking-topic": "SPEAKING",
};

type Draft = Omit<ExamExercise, "id" | "exerciseNumber" | "badgeColor" | "part" | "pointsPerItem" | "type" | "items"> & {
  items: Omit<QuestionItem, "id" | "number">[];
  /** Đoạn văn có chỗ trống (1), (2)... cần đánh lại số theo số câu trong đề */
  numberedPassage?: boolean;
};

export function buildSecondaryExercises(opts: {
  units: CurriculumUnit[];
  types: ExerciseType[];
  examType: ExamType;
  density: ReviewDensity;
  variantIndex: number;
  mixSeed: number;
  totalScore: number;
  colors: string[];
}): ExamExercise[] {
  const { units, types, examType, density, variantIndex, mixSeed, totalScore, colors } = opts;
  const banks = units.flatMap((u) => (u.secondary ? [u.secondary] : []));
  const optionRng = createRng(mixSeed + variantIndex * 7919);
  const counts =
    COUNTS[examType === "unit-15m" || examType === "review-outline" ? examType : "test"];
  const countOf = (t: ExerciseType) => Math.round((counts[t] ?? 5) * DENSITY_FACTOR[density]);

  /** Khúc câu dành cho mã đề này. salt tách các dạng bài để thứ tự Unit không giống nhau. */
  const take = <T,>(lists: T[][], count: number, salt: string): T[] => {
    const seed = [...salt].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), mixSeed);
    const pool = interleave(lists, createRng(seed));
    const n = Math.min(count, pool.length);
    const start = (variantIndex - 1) * n;
    return Array.from({ length: n }, (_, i) => pool[(start + i) % pool.length]);
  };

  /** options[0] là đáp án đúng. */
  const choice = (prompt: string, options: string[]): Draft["items"][number] => {
    const mixed = shuffle(options, optionRng);
    return { prompt, options: mixed, answer: `${"ABCD"[mixed.indexOf(options[0])]}. ${options[0].replace(/[[\]]/g, "")}` };
  };
  const choices = (qs: PassageQuestion[]) => qs.map((q) => choice(q.question, q.options));
  const gapText = (p: SecondaryPassage): Draft["items"] => choices(p.questions);

  const build = (type: ExerciseType): Draft[] => {
    const passages = PASSAGE_COUNT[density];
    switch (type) {
      case "unit-theory":
        return [
          {
            title: "Vocabulary and grammar summary",
            instruction: "(Bảng tổng hợp từ vựng và ngữ pháp)",
            theoryUnitTitle: units.map((u) => u.title).join(" • "),
            theoryVocab: units
              .flatMap((u) => u.vocabulary.map((v) => ({ ...v, unitTitle: u.title })))
              .map((v, i) => ({
                stt: i + 1,
                unitTitle: v.unitTitle,
                word: v.word,
                phonics: v.phonics,
                pos: v.pos,
                meaningVi: v.meaningVi,
              })),
            theoryPatterns: units.flatMap((u) =>
              u.patterns.map((p) => ({
                unitTitle: u.title,
                pattern: p.pattern,
                usageVi: p.usageVi,
                exampleEn: p.question,
                exampleVi: p.exampleVi,
              }))
            ),
            items: [],
          },
        ];
      case "listen-mcq":
        return take(banks.map((b) => b.talks), passages, type).map((t) => ({
          title: "Listen and choose the correct answer A, B or C.",
          instruction: `(${t.intro} You will listen twice.)`,
          listeningTurns: t.turns,
          listeningFullScript: t.turns.map((x) => `${x.speaker}: ${x.text}`).join("\n"),
          items: choices(t.questions),
        }));
      case "listen-tf":
        return take(banks.map((b) => b.monologues), passages, type).map((t) => ({
          title: "Listen and decide if the statements are True or False.",
          instruction: `(${t.intro} You will listen twice.)`,
          listeningTurns: t.turns,
          listeningFullScript: t.turns.map((x) => x.text).join("\n"),
          items: t.statements.map((s) => ({
            prompt: s.text,
            answer: s.isTrue ? "True" : "False",
          })),
        }));
      case "pronunciation": {
        const picked = take(banks.map((b) => b.pronunciation), countOf(type), type);
        return [
          {
            title: "Choose the word that is different from the others.",
            instruction: "(Circle A, B, C or D.)",
            items: picked.map((p) =>
              choice(
                p.kind === "sound"
                  ? "The underlined part sounds different."
                  : "The main stress is different.",
                [p.answer, ...p.words.filter((w) => w !== p.answer)]
              )
            ),
          },
        ];
      }
      case "mcq": {
        const n = countOf(type);
        const nComm = Math.max(1, Math.round(n * 0.15));
        const nVocab = Math.max(1, Math.round(n * 0.28));
        const kinds = [
          ["grammar", n - nComm - nVocab],
          ["vocabulary", nVocab],
          ["communication", nComm],
        ] as const;
        return [
          {
            title: "Choose the best answer A, B, C or D.",
            instruction: "(Vocabulary, grammar and communication)",
            items: kinds.flatMap(([kind, count]) =>
              take(banks.map((b) => b.mcq.filter((q) => q.kind === kind)), count, type + kind).map((q) =>
                choice(q.prompt, q.options)
              )
            ),
          },
        ];
      }
      case "notice-cloze":
        return take(banks.map((b) => b.notices), passages, type).map((p) => ({
          title: "Read the notice and choose the best option for each blank.",
          instruction: "(Circle A, B, C or D.)",
          passageTitle: p.title,
          readingPassage: p.text,
          numberedPassage: true,
          items: gapText(p),
        }));
      case "cloze-mcq":
        return take(banks.map((b) => b.clozes), passages, type).map((p) => ({
          title: "Read the text and choose the best option for each blank.",
          instruction: "(Circle A, B, C or D.)",
          passageTitle: p.title,
          readingPassage: p.text,
          numberedPassage: true,
          items: gapText(p),
        }));
      case "reading-mcq":
        return take(banks.map((b) => b.readings), passages, type).map((p) => ({
          title: "Read the passage and answer the questions.",
          instruction: "(Circle A, B, C or D.)",
          passageTitle: p.title,
          readingPassage: p.text,
          items: choices(p.questions),
        }));
      case "arrange-text":
        return [
          {
            title: "Put the sentences in the correct order.",
            instruction: "(Circle A, B, C or D.)",
            items: take(banks.map((b) => b.arranges), 2 * passages, type).map((a) => {
              const letters = "abcd";
              const natural = a.lines.map((_, i) => i);
              const key = (o: number[]) => o.join("");
              let order = shuffle(natural, optionRng);
              while (key(order) === key(natural)) order = shuffle(natural, optionRng);
              // order[i] là câu gốc nằm ở dòng thứ i; đáp án là chữ cái theo thứ tự đúng
              const right = natural.map((n) => order.indexOf(n));
              const wrong: number[][] = [];
              while (wrong.length < 3) {
                const w = shuffle(right, optionRng);
                if (![right, ...wrong].some((o) => key(o) === key(w))) wrong.push(w);
              }
              const show = (o: number[]) => o.map((i) => letters[i]).join(" - ");
              return {
                ...choice(`Make ${a.kind}.`, [right, ...wrong].map(show)),
                subPrompt: order.map((n, i) => `${letters[i]}. ${a.lines[n]}`).join("\n"),
              };
            }),
          },
        ];
      case "word-form":
        return [
          {
            title: "Complete the sentences with the correct form of the words in brackets.",
            instruction: "(Write ONE word.)",
            items: take(banks.map((b) => b.wordForms), countOf(type), type).map((f) => ({
              prompt: `${f.sentence.replace("___", "________")} (${f.base})`,
              answer: f.answer,
            })),
          },
        ];
      case "reorder-words":
        return [
          {
            title: "Reorder the words to make correct sentences.",
            instruction: "(Write the full sentences.)",
            items: take(banks.map((b) => b.reorder), countOf(type), type).map((s) => {
              const end = s.slice(-1);
              const words = s.slice(0, -1).split(" ");
              let mixed = shuffle(words, optionRng);
              while (mixed.join(" ") === words.join(" ")) mixed = shuffle(words, optionRng);
              return { prompt: `${mixed.join(" / ")}${end}`, answer: s };
            }),
          },
        ];
      case "sentence-rewrite":
        return [
          {
            title: "Rewrite the sentences so that the meaning stays the same.",
            instruction: "(Use the given words.)",
            items: take(banks.map((b) => b.rewrites), countOf(type), type).map((r) => ({
              prompt: r.sentence,
              subPrompt: r.start,
              answer: r.answer,
            })),
          },
        ];
      case "writing-paragraph":
        return take(banks.map((b) => b.writing), 1, type).map((w) => ({
          title: "Writing",
          instruction: "(Viết đoạn văn, có bài mẫu trong đáp án)",
          items: [
            {
              prompt: w.prompt,
              subPrompt: w.hints.map((h) => `• ${h}`).join("\n"),
              answer: w.model,
            },
          ],
        }));
      case "speaking-topic":
        return [
          {
            title: "Speaking topics",
            instruction: "(Giáo viên hỏi, học sinh trả lời)",
            items: take(banks.map((b) => b.speaking), 2 * passages, type).map((s) => ({
              prompt: s.topic,
              subPrompt: s.questions.map((q) => `• ${q}`).join("\n"),
              answer: "Học sinh trả lời tự do",
            })),
          },
        ];
      default:
        return [];
    }
  };

  // Đề kiểm tra đánh số câu liền từ đầu đến cuối; đề cương mỗi bài đếm lại từ 1
  const continuous = examType !== "review-outline";
  let nextNumber = 1;
  const exercises = types
    .flatMap((type) => build(type).map((draft) => ({ type, draft })))
    .map(({ type, draft }, idx): ExamExercise => {
      const { items, numberedPassage, ...rest } = draft;
      const start = continuous ? nextNumber : 1;
      if (type !== "speaking-topic") nextNumber += items.length;
      return {
        ...rest,
        id: `ex-${idx + 1}`,
        part: PART[type] || "READING_WRITING",
        exerciseNumber: idx + 1,
        type,
        badgeColor: colors[idx % colors.length],
        pointsPerItem: 0,
        readingPassage:
          numberedPassage && rest.readingPassage
            ? rest.readingPassage.replace(/\((\d+)\) ___/g, (_, n) => `(${start + Number(n) - 1}) ________`)
            : rest.readingPassage,
        items: items.map((it, i) => ({
          ...it,
          id: `q-${idx + 1}-${i + 1}`,
          number: (type === "speaking-topic" ? 1 : start) + i,
        })),
      };
    });

  // Ghi điểm từng phần khi chia đều được (đề 40 câu: mỗi câu 0,25)
  const scored = exercises.filter((e) => e.part !== "SPEAKING" && e.type !== "writing-paragraph");
  const total = scored.reduce((n, e) => n + e.items.length, 0);
  const each = totalScore / total;
  if (continuous && scored.length === exercises.length && Number.isInteger(each * 100)) {
    for (const e of scored) {
      e.pointsPerItem = each;
      const pts = (each * e.items.length).toFixed(2).replace(/0$/, "");
      const text = e.instruction.slice(1, -1);
      e.instruction = `(${text}${/[.!?]$/.test(text) ? "" : "."} ${pts} ${each * e.items.length > 1 ? "points" : "point"})`;
    }
  }
  return exercises;
}
