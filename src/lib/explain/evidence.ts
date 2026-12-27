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

/**
 * Đoạn văn ngắn của tiểu học hay dùng he, she, it và lời hỏi đáp: một câu khớp trọn thì trích câu đó,
 * không thì trích hai câu liền nhau khớp nhất.
 */
export function storyEvidence(text: string, question: string, answer: string): string {
  const sentences = splitSentences(text);
  const wanted = [...new Set([...words(answer), ...words(answer), ...words(question)])];
  const answerWords = new Set(words(answer));
  const weight = (w: string) => (answerWords.has(w) ? 2 : 1);
  const total = wanted.reduce((n, w) => n + weight(w), 0);
  const score = (part: string) => {
    const own = new Set(words(part));
    return total ? wanted.reduce((n, w) => n + (own.has(w) ? weight(w) : 0), 0) / total : 0;
  };
  const isQuestion = (x: string) => /\?["”]?$/.test(x);
  const best = (parts: string[]) =>
    parts.map((part) => ({ part, score: score(part) })).sort((a, b) => b.score - a.score)[0];
  const one = best(sentences.filter((x) => !isQuestion(x)));
  if (one?.score === 1) return one.part;
  const two = best(
    sentences.slice(0, -1).map((x, i) =>
      // Câu hỏi đứng cuối thì lời đáp nằm ở câu sau nữa
      [x, sentences[i + 1], isQuestion(sentences[i + 1]) ? sentences[i + 2] : ""].filter(Boolean).join(" ")
    )
  );
  if (!two || Math.max(two.score, one?.score ?? 0) < 0.34) return "";
  return one && one.score >= two.score ? one.part : two.part;
}
