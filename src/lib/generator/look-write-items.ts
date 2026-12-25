import { hasWord, isSingularThing, makeSimpleSentenceForVocab, withArticle } from "@/lib/generator/vocab-sentence";
import { VISUAL_KEY_RECIPES } from "@/lib/media/illustration-bank.generated";
import type { CurriculumUnit, GradeLevel, QuestionItem, VocabItem } from "@/types/exam";

interface Candidate {
  sentence: string;
  /** Từ học sinh nhìn tranh mà đoán ra, không ghi trong gợi ý */
  word: string;
  v: VocabItem;
}

/** Nhóm từ mà tranh không nói rõ nghĩa. */
const NO_PICTURE = new Set<VocabItem["category"]>(["greetings", "time_days", "adjectives", "phonics", "numbers"]);
/** Mẫu câu thay được bằng mọi đồ vật, con vật đếm được của Unit. */
const OPEN_FRAME = /^(I have an?|This is an?|That's an?|There's an?|I can see an?|It's an?|This is my) ___[.!]$/;
const VOCATIVE = /,\s*(?:(?:Mr|Ms|Mrs|Miss) [A-Z][a-z]+|[A-Z][a-z]+)(?=[.!])/g;
const MAX_LENGTH = 48;

const picturable = (v: VocabItem) => !NO_PICTURE.has(v.category);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function formIn(line: string, word: string): string | null {
  for (const form of [word, `${word}s`]) {
    const exact = /^[A-Z]{2,}$/.test(word);
    if (exact ? new RegExp(`\\b${form}\\b`).test(line) : hasWord(line, form)) return form;
  }
  return null;
}

/** Câu dùng được: từ cần đoán không đứng đầu câu và chỉ thiếu một ý so với gợi ý. */
const usable = (sentence: string, word: string) =>
  !sentence.toLowerCase().startsWith(word.toLowerCase()) &&
  (!/\band\b/.test(sentence) || /\band\b/.test(word));

/** Các câu kể gọn trong lời đáp mẫu, bỏ câu hỏi, câu trả lời Yes/No và tên người được gọi. */
function statements(text: string): string[] {
  return (text.replace(VOCATIVE, "").match(/[^.!?]+[.!?]/g) || [])
    .map((s) => s.trim())
    .filter(
      (s) =>
        /[.!]$/.test(s) &&
        s.length <= MAX_LENGTH &&
        s.split(/\s+/).length >= 3 &&
        !/^(Yes|No|OK|Okay|Oh|Wow|Hi|Hello|Look!|Here|Let's|Don't|One,|And |Because |Lots )/.test(s) &&
        !/["\d]| '|,.*,/.test(s)
    )
    .map((s) => s.replace(/!$/, "."));
}

function candidatesOf(unit: CurriculumUnit): Candidate[] {
  const vocab = unit.vocabulary.filter(picturable);
  const out: Candidate[] = [];
  for (const p of unit.patterns) {
    for (const sentence of statements(p.answer)) {
      const hit = vocab
        .map((v) => ({ v, word: formIn(sentence, v.word) }))
        .filter((h): h is { v: VocabItem; word: string } => h.word !== null)
        .sort((a, b) => b.word.length - a.word.length)[0];
      if (!hit || !usable(sentence, hit.word)) continue;
      out.push({ sentence, word: hit.word, v: hit.v });

      const frame = sentence.replace(new RegExp(`(?<!\\w)${escapeRe(hit.word)}(?!\\w)`, "i"), "___");
      if (!OPEN_FRAME.test(frame)) continue;
      for (const v of vocab) {
        if (v === hit.v || !isSingularThing(v)) continue;
        out.push({
          sentence: frame
            .replace(/\ban? ___/, withArticle(v.word))
            .replace("___", v.word),
          word: v.word,
          v,
        });
      }
    }
    // "Touch your hair.": câu mệnh lệnh nằm ở lời nói trước
    const order = p.question.match(/\b(?:Touch|Point to) your [a-z]+(?=[.!])/i)?.[0];
    const part = order && vocab.find((v) => hasWord(order, v.word));
    if (order && part) {
      const say = order[0].toUpperCase() + order.slice(1);
      for (const v of vocab.filter((x) => x.category === part.category)) {
        out.push({ sentence: `${say.replace(part.word, v.word)}.`, word: v.word, v });
      }
    }
  }
  return out;
}

const graphicOf = (v: VocabItem) =>
  (VISUAL_KEY_RECIPES[v.visualKey] || v.visualKey).split("|").slice(1).join("|") || v.visualKey;

/** Từ gợi ý: các từ trong câu trừ từ đã có tranh. Lớp 3 trở lên tự thêm a / an / the. */
function cueOf({ sentence, word }: Candidate, grade: GradeLevel): string {
  return sentence
    .replace(new RegExp(`(?<!\\w)${escapeRe(word)}(?!\\w)`, "i"), " ")
    .replace(/[.!,]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !(grade >= 3 && /^(a|an|the)$/i.test(w)))
    .join(" / ");
}

/** Bài "Look and write": nhìn tranh và từ gợi ý, viết một câu theo mẫu câu của Unit. */
export function buildLookWriteItems(opts: {
  units: CurriculumUnit[];
  grade: GradeLevel;
  count: number;
  shuffle: <T>(arr: T[]) => T[];
  uid: () => string;
}): QuestionItem[] {
  const { units, grade, count, shuffle, uid } = opts;
  // Mỗi Unit một hàng đợi, lấy xoay vòng để đề trải đều các Unit
  const queues = shuffle(units).map((u) => {
    const own = shuffle(candidatesOf(u));
    const extra = shuffle(u.vocabulary.filter(picturable))
      .map((v) => ({ sentence: makeSimpleSentenceForVocab(v, grade), v, word: v.word }))
      .filter(
        (c) =>
          hasWord(c.sentence, c.word) &&
          usable(c.sentence, c.word) &&
          statements(c.sentence).length === 1 &&
          c.sentence.split(/\s+/).length >= 3
      );
    return { own, extra };
  });
  const picked: Candidate[] = [];
  const graphics = new Set<string>();
  const words = new Set<string>();
  for (const kind of ["own", "extra"] as const) {
    for (let more = true; more && picked.length < count; ) {
      more = false;
      for (const q of queues) {
        if (picked.length >= count) break;
        const list = q[kind];
        let c = list.shift();
        while (c && (graphics.has(graphicOf(c.v)) || words.has(c.v.word.toLowerCase()))) c = list.shift();
        if (!c) continue;
        more = true;
        graphics.add(graphicOf(c.v));
        words.add(c.v.word.toLowerCase());
        picked.push(c);
      }
    }
  }
  // Unit về lời chào, số đếm, tính từ… ít từ vẽ được: cho đủ từ của câu, học sinh sắp lại thành câu
  const scrambled: { prompt: string; answer: string }[] = [];
  const minimum = Math.min(5, count);
  if (picked.length < minimum) {
    const done = new Set(picked.map((c) => c.sentence));
    const patterns = shuffle(units.flatMap((u) => u.patterns));
    const questions = (text: string) =>
      (text.replace(/,\s*[A-Z][a-z]+(?=\?)/g, "").match(/[^.!?]+\?/g) || []).map((q) => q.trim());
    const lines = [
      ...patterns.flatMap((p) => [...statements(p.answer), ...statements(p.question)]),
      ...patterns.flatMap((p) => [...questions(p.question), ...questions(p.answer)]),
    ];
    for (const answer of lines) {
      if (picked.length + scrambled.length >= minimum) break;
      const parts = answer.replace(/[.?]$/, "").replace(/,/g, "").split(/\s+/);
      if (done.has(answer) || parts.length < 3 || parts.length > 8 || /[:"]/.test(answer)) continue;
      let mixed = shuffle(parts);
      if (mixed.join(" ") === parts.join(" ")) mixed = [...parts.slice(1), parts[0]];
      done.add(answer);
      scrambled.push({ prompt: mixed.join(" / ") + (answer.endsWith("?") ? " (?)" : ""), answer });
    }
  }
  const items: QuestionItem[] = picked.map((c, i) => ({
    id: uid(),
    number: i + 1,
    prompt: cueOf(c, grade),
    visualKey: c.v.visualKey,
    answer: c.sentence,
    level: "van-dung",
  }));
  scrambled.forEach((q) =>
    items.push({ id: uid(), number: items.length + 1, ...q, level: "van-dung" })
  );
  return items;
}
