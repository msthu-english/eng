import { ALL_CURRICULUM_UNITS } from "@/lib/curriculum";
import { SECONDARY_UNITS } from "@/lib/curriculum/secondary";
import { hasWord, shortMeaningVi } from "@/lib/generator/vocab-sentence";
import type { CurriculumUnit, ExamExercise, GeneratedExam, QuestionItem, SecondaryPassage, VocabItem } from "@/types/exam";
import { EVIDENCE_WHY } from "./bank/evidence";
import { EXTRA_WORDS } from "./bank/extra-words";
import { FORM_KIND, FORM_WHY } from "./bank/forms";
import { GAP_WHY } from "./bank/gaps";
import { GRAMMAR_WHY } from "./bank/grammar";
import { PRON_WHY } from "./bank/pron";
import { REWRITE_WHY } from "./bank/rewrites";
import { TALK_WHY } from "./bank/talk";
import { chosenEvidence, rankEvidence, splitSentences, storyEvidence } from "./evidence";
import { explainKey } from "./key";
import { expandRule } from "./rules";

/*
 * Lời giải thích tính từ đề đang mở, không lưu trong đề, nên đề cũ trong kho cũng có.
 * Câu giáo viên tự sửa lời giải thích thì dùng item.explanation.
 */

const table = (source: string) =>
  new Map(
    source
      .trim()
      .split("\n")
      .map((line) => {
        const at = line.indexOf(" ");
        return [line.slice(0, at), line.slice(at + 1).split("|")] as const;
      })
  );

interface Index {
  /** Câu hỏi trong kho cấp 2 (đề bài + đáp án) → lời giải thích */
  byQuestion: Map<string, string>;
  /** id Unit + tên bài → đoạn văn có chỗ trống */
  passages: Map<string, { passage: SecondaryPassage; why?: string[] }>;
  words: Map<string, VocabItem>;
  extraWords: Map<string, string>;
}
let cache: Index | null = null;

const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();
const questionKey = (prompt: string, answer: string) => `${norm(prompt)}|${norm(answer)}`;
/** "B. word" → "word" */
const optionText = (answer: string) => answer.replace(/^[A-D]\. /, "");
const plain = (word: string) => word.replace(/[[\]]/g, "");

function soundWhy(words: string[], answer: string, code: string): string {
  const [own, others] = code.split("/");
  const marked = answer.match(/\[([^\]]+)\]/)?.[1];
  const read = (x: string) => (x === "câm" ? "là âm câm" : `đọc là /${x.replace(" hoặc ", "/ hoặc /")}/`);
  if (!marked) {
    return `"${answer}" nhấn âm tiết thứ ${own}, ba từ còn lại nhấn âm tiết thứ ${others}.`;
  }
  return `Phần "${marked}" trong "${plain(answer)}" ${read(own)}, ba từ còn lại ${read(others)}.`;
}

function buildIndex(): Index {
  const byQuestion: Index["byQuestion"] = new Map();
  const passages: Index["passages"] = new Map();
  const words: Index["words"] = new Map();
  const chosen = new Map(
    EVIDENCE_WHY.trim().split("\n").map((l) => [l.slice(0, l.indexOf(" ")), l.slice(l.indexOf(" ") + 1)] as const)
  );
  const extraWords = new Map(
    EXTRA_WORDS.trim().split("\n").map((l) => [l.slice(0, l.indexOf(": ")), l.slice(l.indexOf(": ") + 2)] as const)
  );
  const [grammar, talk, pron, forms, rewrites, gaps] = [
    GRAMMAR_WHY, TALK_WHY, PRON_WHY, FORM_WHY, REWRITE_WHY, GAP_WHY,
  ].map(table);

  for (const u of [...SECONDARY_UNITS, ...ALL_CURRICULUM_UNITS]) {
    for (const v of u.vocabulary) if (!words.has(norm(v.word))) words.set(norm(v.word), v);
  }
  for (const u of SECONDARY_UNITS) {
    const bank = u.secondary!;
    const id = `${u.grade}.${u.unitNumber}`;
    const seen = { grammar: 0, communication: 0, vocabulary: 0 };
    for (const q of bank.mcq) {
      const i = seen[q.kind]++;
      if (q.kind === "vocabulary") continue;
      const why = (q.kind === "grammar" ? grammar : talk).get(id)?.[i];
      if (why) byQuestion.set(questionKey(q.prompt, q.options[0]), expandRule(why));
    }
    bank.pronunciation.forEach((p, i) => {
      const why = pron.get(id)?.[i];
      if (why) byQuestion.set(questionKey([...p.words].map(plain).sort().join(" "), plain(p.answer)), soundWhy(p.words, p.answer, why));
    });
    bank.wordForms.forEach((f, i) => {
      const why = forms.get(id)?.[i];
      if (!why) return;
      const [kind, ...meaning] = why.split(" ");
      byQuestion.set(
        questionKey(f.sentence.replace(/_+/g, "_"), f.answer),
        `Chỗ trống cần ${FORM_KIND[kind]}. ${f.base.toLowerCase()} → ${f.answer}: ${meaning.join(" ")}.`
      );
    });
    bank.rewrites.forEach((r, i) => {
      const why = rewrites.get(id)?.[i];
      if (why) byQuestion.set(questionKey(r.sentence, r.answer), `${why}${/[.?]$/.test(why) ? "" : "."}`);
    });
    /** Câu đọc, nghe: dẫn chứng chọn tay, không có thì tự tìm trong bài */
    const quote = (ref: string, passage: string, question: string, right: string, label: string, minimum?: number) => {
      const code = chosen.get(id + ref);
      const why = code ? chosenEvidence(passage, code, label) : evidenceWhy(passage, question, right, label, minimum);
      return why;
    };
    bank.readings.forEach((p, i) =>
      p.questions.forEach((q, j) => {
        const why = quote(`r${i}.${j}`, p.text, q.question, q.options[0], "Trong bài có câu");
        if (why) byQuestion.set(questionKey(q.question, q.options[0]), why);
      })
    );
    const spoken = (turns: { text: string }[]) => turns.map((t) => t.text).join("\n");
    bank.talks.forEach((t) =>
      t.questions.forEach((q, j) => {
        const why = quote(`t.${j}`, spoken(t.turns), q.question, q.options[0], "Nghe được câu");
        if (why) byQuestion.set(questionKey(q.question, q.options[0]), why);
      })
    );
    bank.monologues.forEach((t) =>
      t.statements.forEach((q, j) => {
        const why = quote(`m.${j}`, spoken(t.turns), "", q.text, "Nghe được câu", 0.4);
        if (why) byQuestion.set(questionKey(q.text, String(q.isTrue)), why);
      })
    );
    const codes = gaps.get(id);
    bank.notices.forEach((p) => passages.set(`${u.id}|${norm(p.title)}`, { passage: p, why: codes?.slice(0, 3) }));
    bank.clozes.forEach((p) => passages.set(`${u.id}|${norm(p.title)}`, { passage: p, why: codes?.slice(3) }));
  }
  return { byQuestion, passages, words, extraWords };
}

const meaningOf = ({ words, extraWords }: Index, word: string) => {
  const v = words.get(norm(word)) ?? words.get(norm(word).replace(/s$/, ""));
  return v ? shortMeaningVi(v) : extraWords.get(norm(word)) ?? null;
};

/** Trật tự từ của câu hoàn chỉnh. */
function orderWhy(sentence: string): string {
  if (/[.!]\s+\S/.test(sentence)) return "Sắp từng câu một: chủ ngữ + động từ + phần còn lại, chữ hoa cho biết từ đứng đầu câu.";
  if (/^(let's|don't|please)\b/i.test(sentence)) return "Câu rủ hoặc yêu cầu: động từ đứng ngay sau Let's, Don't hoặc Please.";
  if (!sentence.endsWith("?")) return "Câu kể: chủ ngữ + động từ + tân ngữ + nơi chốn hoặc thời gian.";
  return /^(what|where|when|who|whose|which|why|how)\b/i.test(sentence)
    ? "Câu hỏi có từ hỏi: từ hỏi + trợ động từ (hoặc to be) + chủ ngữ + phần còn lại."
    : "Câu hỏi Yes/No: trợ động từ (hoặc to be) + chủ ngữ + động từ + phần còn lại.";
}

function evidenceWhy(passage: string | undefined, question: string, answer: string, label: string, minimum?: number): string {
  const best = passage ? rankEvidence(passage, question, answer, minimum)[0] : undefined;
  return best?.sure ? `${label}: “${best.text}”` : "";
}

const answerIsTrue = (item: QuestionItem) => /^true$/i.test(item.answer.trim());

function secondaryWhy(index: Index, unitIds: string[], ex: ExamExercise, item: QuestionItem, position: number): string {
  const answer = optionText(item.answer);
  switch (ex.type) {
    case "pronunciation":
      return index.byQuestion.get(questionKey((item.options ?? []).map(plain).sort().join(" "), answer)) ?? "";
    case "mcq": {
      const known = index.byQuestion.get(questionKey(item.prompt, answer));
      if (known) return known;
      const own = meaningOf(index, answer);
      if (!own) return "";
      const others = (item.options ?? [])
        .filter((o) => o !== answer)
        .map((o) => [o, meaningOf(index, o)])
        .filter(([, m]) => m)
        .map(([o, m]) => `${o} (${m})`);
      return `${answer} nghĩa là "${own}", hợp với ý của câu.${others.length ? ` Không chọn: ${others.join(", ")}.` : ""}`;
    }
    case "notice-cloze":
    case "cloze-mcq": {
      const title = norm(ex.passageTitle ?? "");
      const entry = unitIds.map((id) => index.passages.get(`${id}|${title}`)).find(Boolean);
      const code = entry?.why?.[position];
      // Đề đã bị sửa hoặc đổi thứ tự câu thì không ghép nhầm lời giải thích
      return code && norm(entry.passage.questions[position]?.options[0] ?? "") === norm(answer) ? expandRule(code) : "";
    }
    case "reading-mcq": {
      const word = item.prompt.match(/^the word "([^"]+)"/i)?.[1];
      const known = index.byQuestion.get(questionKey(item.prompt, answer));
      if (word) return `Đọc lại câu có từ "${word}" trong bài, thay "${answer}" vào thì nghĩa của câu không đổi.`;
      return known ?? evidenceWhy(ex.readingPassage, item.prompt, answer, "Trong bài có câu");
    }
    case "listen-mcq":
    case "listen-tf":
      return index.byQuestion.get(questionKey(item.prompt, answer)) ?? "";
    case "arrange-text": {
      const lines = new Map((item.subPrompt ?? "").split("\n").map((l) => [l[0], l.slice(3)]));
      const ordered = answer.split(" - ").map((l) => lines.get(l.trim()));
      if (ordered.some((l) => !l)) return "";
      return `Câu mở đầu là "${ordered[0]}", các câu sau nối ý theo thứ tự: ${ordered.slice(1).map((l) => `"${l}"`).join(" → ")}`;
    }
    case "word-form":
      return index.byQuestion.get(questionKey(item.prompt.replace(/_+/g, "_").replace(/ \([^()]*\)$/, ""), answer)) ?? "";
    case "sentence-rewrite":
      return index.byQuestion.get(questionKey(item.prompt, item.answer)) ?? "";
    case "reorder-words":
      return orderWhy(item.answer);
    default:
      return "";
  }
}

function primaryWhy(units: CurriculumUnit[], index: Index, ex: ExamExercise, item: QuestionItem): string {
  const vocab = [...units.flatMap((u) => u.vocabulary)].sort((a, b) => b.word.length - a.word.length);
  const patterns = units.flatMap((u) => u.patterns);
  const exact = (word: string) => vocab.find((v) => norm(v.word) === norm(word)) ?? index.words.get(norm(word));
  const inText = (text: string) => vocab.find((v) => hasWord(text, v.word));
  const gloss = (v: VocabItem) => `${v.word}${v.phonics ? ` ${v.phonics}` : ""}: ${shortMeaningVi(v)}`;
  const glossOf = (word: string) => {
    const v = exact(word);
    return v ? `${gloss(v)}.` : "";
  };
  const usage = (text: string) => {
    const p = patterns.find((x) => hasSentence(text, x.answer) || hasSentence(text, x.question));
    return p ? `Mẫu câu: ${p.pattern} (${p.usageVi.toLowerCase()}).` : "";
  };
  const join = (...parts: string[]) => parts.filter(Boolean).join(" ");
  const answer = optionText(item.answer);

  switch (ex.type) {
    case "listen-number": {
      const line = (ex.listeningFullScript ?? "").split("\n").find((l) => l.startsWith(`${item.answer}. `));
      return line ? `Câu số ${item.answer} nghe được: “${line.replace(/^\d+\. /, "")}”` : "";
    }
    case "missing-letter":
      return glossOf(item.answer.replace(/ \([^()]*\)$/, ""));
    case "listen-write":
      return join(item.listeningScriptLine ? `Câu nghe được: “${item.listeningScriptLine}”` : "", glossOf(answer));
    case "unscramble-letters":
    case "look-write-word":
      return glossOf(answer);
    case "reading-cloze": {
      // Câu có chỗ trống kèm câu liền trước, nơi thường có gợi ý
      const sentences = splitSentences(ex.readingPassage ?? "");
      const at = sentences.findIndex((x) => x.includes(`(${item.number}) _`));
      const filled = (text: string) =>
        text.replace(/\((\d+)\) _+/g, (blank, n) => ex.items.find((x) => x.number === Number(n))?.answer ?? blank);
      const clue = at < 0 ? "" : sentences.slice(Math.max(0, at - 1), at + 1).map(filled).join(" ");
      return join(glossOf(answer), clue && `Gợi ý trong bài: “${clue}”`);
    }
    case "picture-word-match": {
      const left = item.prompt.replace(/^\d+\.\s*/, "");
      const word = item.matchRight && exact(item.matchRight) ? item.matchRight : left;
      const letter = item.answer.split(" - ")[1]?.trim();
      const right = ex.items[(letter ?? "").charCodeAt(0) - 65]?.matchRight;
      return glossOf(word) || (right ? `"${left}" hợp với "${right.replace(/^[A-Z]\.\s*/, "")}".` : "");
    }
    case "odd-one-out":
      return join(glossOf(answer), item.explanation ?? "");
    case "mcq":
      return join(glossOf(answer), usage(item.prompt.replace(/_+/, answer)));
    case "look-tick-cross":
    case "listen-tick-cross":
      return item.explanation ?? "Câu nói đúng với tranh.";
    case "dialogue-complete":
      return join(glossOf(answer), usage(item.prompt)) || `Điền vào thành câu: "${(item.subPrompt ?? "").replace(/^[^:]+: /, "").replace(/\(\d+\) _+/, answer)}"`;
    case "speech-bubble": {
      const v = inText(item.answer);
      return join(v ? `${gloss(v)}.` : "", usage(item.answer) || (v ? "" : orderWhy(item.answer)));
    }
    case "reading-tf": {
      const quote = storyEvidence(textOf(ex, item), "", unlabelled(item.prompt));
      if (quote) return `Trong bài có câu: “${quote}”`;
      return answerIsTrue(item) ? "Bài đọc có nói điều này." : "Bài đọc không nói điều này.";
    }
    case "reading-mcq": {
      if (/^Text \d+: /.test(item.prompt) || !/^Which item/.test(item.prompt)) {
        const quote = storyEvidence(textOf(ex, item), unlabelled(item.prompt), answer);
        return quote ? `Trong bài có câu: “${quote}”` : "Đọc lại cả đoạn văn để tìm ý trả lời.";
      }
      const direct = splitSentences(ex.readingPassage ?? "").find((x) => hasWord(x, answer));
      return direct ? `Trong bài có câu: “${direct}”` : evidenceWhy(ex.readingPassage, item.prompt, answer, "Trong bài có câu");
    }
    case "reorder-words":
      return join(orderWhy(item.answer), usage(item.answer));
    case "translate-vi-en": {
      const v = inText(item.answer);
      return join(v ? `${gloss(v)}.` : "", usage(item.answer));
    }
    case "word-categorize":
      return item.answer
        .split(", ")
        .map((w) => [w, meaningOf(index, w)])
        .filter(([, m]) => m)
        .map(([w, m]) => `${w}: ${m}`)
        .join("; ");
    default:
      return item.explanation ?? "";
  }
}

/** Bài có hai đoạn: câu "Text 2: ..." chỉ tìm trong đoạn 2. */
const unlabelled = (text: string) => text.replace(/^Text \d+: /, "");
const textOf = (ex: ExamExercise, item: QuestionItem) => {
  const label = item.prompt.match(/^Text \d+: /)?.[0];
  const text = ex.readingPassage ?? "";
  return unlabelled(label ? text.split(/\n(?=Text \d+: )/).find((x) => x.startsWith(label)) ?? text : text);
};

const hasSentence = (text: string, sentence: string) =>
  sentence.length > 3 && norm(text).includes(norm(sentence).replace(/[.!?]$/, ""));

/** Lời giải thích của mọi câu trong đề, theo id câu. Câu không giải thích được thì không có. */
export function explainExam(exam: GeneratedExam): Map<string, string> {
  cache ??= buildIndex();
  const index = cache;
  const ids = new Set(exam.unitIds);
  const units = [...SECONDARY_UNITS, ...ALL_CURRICULUM_UNITS].filter((u) => ids.has(u.id));
  const out = new Map<string, string>();
  for (const ex of exam.exercises) {
    ex.items.forEach((item, i) => {
      const why =
        item.explanationEdited ??
        (exam.grade >= 6 ? secondaryWhy(index, exam.unitIds, ex, item, i) : primaryWhy(units, index, ex, item));
      if (why) out.set(explainKey(ex.id, item.id), why);
    });
  }
  return out;
}
