/** Tìm câu trong bài đọc hoặc bài nghe chứa thông tin của đáp án. */
const STOP = new Set(
  "a an the is are was were be been am do does did has have had to of in on at for with and or but so that this it its he she they we you i his her their my our your him them from by as not no what who where when why how which will would can could should most main does because about there one according passage text writer speaker true sentence statement following mean means word say says said mentioned think".split(" ")
);
const stem = (w: string) => {
  const s = w.replace(/'s?$/, "");
  return s.length > 4 ? s.replace(/(ies|ied|ing|ed|es|s|ly|er|est)$/, "").slice(0, 7) : s.replace(/s$/, "");
};
const words = (text: string) =>
  (text.toLowerCase().match(/[a-z0-9']+/g) ?? []).filter((w) => !STOP.has(w)).map(stem).filter(Boolean);

export function splitSentences(text: string): string[] {
  return text
    .replace(/\b(Mr|Mrs|Ms|Dr|St)\./g, "$1\u0001")
    .replace(/\b([ap])\.m\./g, "$1\u0001m\u0001")
    .split(/(?<=[.!?]["'”]?)\s+|\n+/)
    .map((s) => s.replace(/\u0001/g, ".").trim())
    .filter(Boolean);
}

/** Các câu khớp nhất, câu đầu tiên đáng tin nhất. sure = đủ chắc để chỉ cho học sinh. */
export function rankEvidence(passage: string, question: string, answer: string, minimum = 0.5): { text: string; sure: boolean }[] {
  const sentences = splitSentences(passage);
  const answerWords = [...new Set(words(answer))];
  const questionWords = [...new Set(words(question))].filter((w) => !answerWords.includes(w));
  const share = (list: string[], own: Set<string>) => (list.length ? list.filter((w) => own.has(w)).length / list.length : 0);
  return sentences
    .map((text, i) => {
      const own = new Set(words(text));
      const before = new Set(words(sentences[i - 1] ?? ""));
      const hit = share(answerWords, own);
      const asked = share(questionWords, own) + share(questionWords.filter((w) => !own.has(w)), before) / 2;
      return { text, score: hit * 2 + asked, sure: hit > minimum || (hit === minimum && asked >= 0.5) };
    })
    .sort((a, b) => b.score - a.score);
}

/** Trích dẫn chọn tay: "12=ghi chú", "12" hoặc "=ghi chú". */
export function chosenEvidence(passage: string, code: string, label: string): string {
  const [index, ...note] = code.split("=");
  const quote = index ? splitSentences(passage)[Number(index)] : undefined;
  return [quote && `${label}: “${quote}”`, note.join("=")].filter(Boolean).join(" ");
}
