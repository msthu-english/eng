import type { PassageQuestion, VocabItem } from "@/types/exam";
import type { PlanBlock, PlanInfo } from "@/types/lesson-plan";

/** Xáo theo hạt giống, để mở lại cùng một Unit luôn ra cùng một giáo án. */
export function seededShuffle<T>(list: T[], seed: string): T[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const next = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5;
    h ^= h >>> 13;
    return (h >>> 0) / 4294967296;
  };
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Chia số phút của tiết theo tỉ lệ, tổng luôn đúng bằng số phút. */
export function splitMinutes(weights: number[], total: number): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  const out = weights.map((w) => Math.max(1, Math.round((w / sum) * total)));
  out[weights.indexOf(Math.max(...weights))] += total - out.reduce((a, b) => a + b, 0);
  return out;
}

export const lines = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join("\n");
export const numbered = (items: string[]) => items.map((x, i) => `${i + 1}. ${x}`).join("\n");
export const bullets = (items: string[]) => items.map((x) => `- ${x}`).join("\n");

/** Câu trắc nghiệm đã xáo phương án, kèm dòng đáp án. Đáp án đúng trong dữ liệu luôn đứng đầu. */
export function choiceTask(questions: PassageQuestion[], seed: string): { text: string; key: string } {
  const key: string[] = [];
  const text = questions.map((q, i) => {
    const options = seededShuffle(q.options, `${seed}-${i}`);
    key.push(`${i + 1}${"ABCD"[options.indexOf(q.options[0])]}`);
    const shown = options.map((o, j) => `${"ABCD"[j]}. ${o}`).join("   ");
    return q.question ? `${i + 1}. ${q.question}\n${shown}` : `(${i + 1}) ${shown}`;
  });
  return { text: text.join("\n"), key: `**Đáp án:** ${key.join(", ")}` };
}

/** Các từ của câu bị xáo, dùng cho bài sắp xếp thành câu. */
export function scramble(sentence: string, seed: string): string {
  const end = sentence.match(/[.?!]$/)?.[0] ?? "";
  const words = sentence.replace(/[.?!]$/, "").split(/\s+/);
  let mixed = seededShuffle(words, seed);
  if (mixed.join(" ") === words.join(" ")) mixed = [...words.slice(1), words[0]];
  return `${mixed.join(" / ")}${end === "?" ? " (?)" : ""}`;
}

export function vocabTable(vocab: VocabItem[]): PlanBlock {
  const withPos = vocab.some((v) => v.pos);
  return {
    k: "table",
    head: withPos ? ["Từ", "Từ loại", "Phiên âm", "Nghĩa"] : ["Từ", "Phiên âm", "Nghĩa"],
    widths: withPos ? [28, 12, 28, 32] : [34, 30, 36],
    rows: vocab.map((v) =>
      withPos
        ? [`**${v.word}**`, v.pos ?? "", v.phonics ?? "", v.meaningVi]
        : [`**${v.word}**`, v.phonics ?? "", v.meaningVi]
    ),
  };
}

const dots = (value: string, n: number) => value.trim() || ".".repeat(n);

export function planHeader(
  info: PlanInfo,
  grade: number,
  subject: string,
  unitTitle: string,
  lesson: string,
  position: string
): PlanBlock[] {
  return [
    {
      k: "meta",
      left: `Trường: ${dots(info.school, 34)}\nTổ: ${dots(info.department, 40)}`,
      right: `Giáo viên: ${dots(info.teacher, 30)}\nNgày soạn: ....../....../............`,
    },
    { k: "title", text: "KẾ HOẠCH BÀI DẠY" },
    { k: "title", text: unitTitle.toUpperCase() },
    { k: "center", text: `**${lesson}**` },
    {
      k: "center",
      text: `Môn học: ${subject}; Lớp: ${info.className.trim() || `${grade}......`}\nThời lượng: 1 tiết (${info.minutes} phút); ${position} của Unit\nNgày dạy: ....../....../............`,
    },
  ];
}
