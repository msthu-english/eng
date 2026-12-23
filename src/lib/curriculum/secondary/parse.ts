import type {
  CurriculumUnit,
  GradeLevel,
  ListeningTurn,
  PassageQuestion,
  SecondaryBank,
  SecondaryPassage,
  Semester,
} from "@/types/exam";

/*
 * Cách ghi dữ liệu một Unit (các phần tử cách nhau bằng " | "):
 *   # số | tên | chủ đề
 *   @vocab     từ | từ loại | phiên âm | nghĩa
 *   @grammar   công thức | cách dùng | ví dụ | nghĩa ví dụ
 *   @pron      4 từ cách nhau bằng dấu phẩy, * trước từ khác biệt; [..] là phần gạch chân,
 *              không có [..] thì là câu trọng âm
 *   @mcq       g/v/c: câu | đúng | sai | sai | sai      (" // " là xuống dòng)
 *   @form      câu | TỪ GỐC | đáp án
 *   @rewrite   câu gốc | phần cho sẵn | câu đáp án
 *   @reorder   mỗi dòng một câu
 *   @notice, @cloze tiêu đề, rồi đoạn văn có (1) ___, rồi "1: đúng | sai | sai | sai"
 *   @read tiêu đề, rồi đoạn văn, rồi "- câu hỏi | đúng | sai | sai | sai"
 *   @arrange loại văn bản, rồi các dòng theo đúng thứ tự
 *   @talk lời dẫn, rồi "vai Tên: lời", rồi "- câu hỏi | đúng | sai | sai"
 *   @mono lời dẫn | vai, rồi đoạn nói, rồi "T/F nhận định"
 *   @write đề | gợi ý; gợi ý | bài mẫu
 *   @speak chủ đề | câu hỏi; câu hỏi
 */

const cells = (line: string) => line.split(" | ").map((s) => s.trim());

const question = (line: string): PassageQuestion => {
  const [q, ...options] = cells(line);
  return { question: q, options };
};

function passage(title: string, lines: string[], isQuestion: RegExp): SecondaryPassage {
  return {
    title,
    text: lines.filter((l) => !isQuestion.test(l)).join("\n"),
    questions: lines
      .filter((l) => isQuestion.test(l))
      .map((l) => (/^\d+: /.test(l) ? { question: "", options: cells(l.replace(/^\d+: /, "")) } : question(l.slice(2)))),
  };
}

export function parseSecondaryUnits(source: string, grade: GradeLevel): CurriculumUnit[] {
  // Lớp 6–9 có 12 Unit, lớp 10–12 có 10 Unit, mỗi học kỳ một nửa
  const semesterOf = (unitNumber: number): Semester => (unitNumber <= (grade >= 10 ? 5 : 6) ? 1 : 2);
  return source
    .split(/^# /m)
    .slice(1)
    .map((chunk) => {
      const [head, ...sections] = chunk.split(/^@/m);
      const [no, title, topicVi] = cells(head);
      const bank: SecondaryBank = {
        pronunciation: [],
        mcq: [],
        wordForms: [],
        rewrites: [],
        reorder: [],
        notices: [],
        clozes: [],
        readings: [],
        arranges: [],
        talks: [],
        monologues: [],
        writing: [],
        speaking: [],
      };
      const unit: CurriculumUnit = {
        id: `gs${grade}-u${no}`,
        bookId: "global-success",
        grade,
        semester: semesterOf(Number(no)),
        unitNumber: Number(no),
        title: `Unit ${no}: ${title}`,
        topicVi,
        vocabulary: [],
        patterns: [],
        secondary: bank,
      };

      for (const section of sections) {
        const [first, ...rest] = section.split("\n").map((l) => l.trim());
        const name = first.split(" ")[0];
        const arg = first.slice(name.length).trim();
        const lines = rest.filter(Boolean);
        switch (name) {
          case "vocab":
            for (const l of lines) {
              const [word, pos, ipa, meaningVi] = cells(l);
              unit.vocabulary.push({
                word,
                pos,
                phonics: `/${ipa}/`,
                meaningVi,
                category: "school_things",
                visualKey: "",
              });
            }
            break;
          case "grammar":
            for (const l of lines) {
              const [pattern, usageVi, example, exampleVi] = cells(l);
              unit.patterns.push({ pattern, usageVi, question: example, answer: "", exampleVi });
            }
            break;
          case "pron":
            for (const l of lines) {
              const raw = l.split(",").map((w) => w.trim());
              bank.pronunciation.push({
                kind: l.includes("[") ? "sound" : "stress",
                words: raw.map((w) => w.replace("*", "")),
                answer: raw.find((w) => w.startsWith("*"))!.slice(1),
              });
            }
            break;
          case "mcq":
            for (const l of lines) {
              const kind = { g: "grammar", v: "vocabulary", c: "communication" } as const;
              const q = question(l.slice(3));
              bank.mcq.push({
                kind: kind[l[0] as keyof typeof kind],
                prompt: q.question.replace(/ \/\/ /g, "\n"),
                options: q.options,
              });
            }
            break;
          case "form":
            for (const l of lines) {
              const [sentence, base, answer] = cells(l);
              bank.wordForms.push({ sentence, base, answer });
            }
            break;
          case "rewrite":
            for (const l of lines) {
              const [sentence, start, answer] = cells(l);
              bank.rewrites.push({ sentence, start, answer });
            }
            break;
          case "reorder":
            bank.reorder.push(...lines);
            break;
          case "notice":
            bank.notices.push(passage(arg, lines, /^\d+: /));
            break;
          case "cloze":
            bank.clozes.push(passage(arg, lines, /^\d+: /));
            break;
          case "read":
            bank.readings.push(passage(arg, lines, /^- /));
            break;
          case "arrange":
            bank.arranges.push({ kind: arg, lines });
            break;
          case "talk":
            bank.talks.push({
              intro: arg,
              turns: lines
                .filter((l) => !l.startsWith("- "))
                .map((l) => {
                  const m = l.match(/^(\w+) ([^:]+): (.+)$/)!;
                  return { role: m[1] as ListeningTurn["role"], speaker: m[2], text: m[3] };
                }),
              questions: lines.filter((l) => l.startsWith("- ")).map((l) => question(l.slice(2))),
            });
            break;
          case "mono": {
            const [intro, role] = cells(arg);
            bank.monologues.push({
              intro,
              turns: lines
                .filter((l) => !/^[TF] /.test(l))
                .map((text) => ({ role: role as ListeningTurn["role"], text })),
              statements: lines
                .filter((l) => /^[TF] /.test(l))
                .map((l) => ({ text: l.slice(2), isTrue: l[0] === "T" })),
            });
            break;
          }
          case "write": {
            const [prompt, hints, model] = cells(arg);
            bank.writing.push({ prompt, hints: hints.split(";").map((h) => h.trim()), model });
            break;
          }
          case "speak": {
            const [topic, qs] = cells(arg);
            bank.speaking.push({ topic, questions: qs.split(";").map((h) => h.trim()) });
            break;
          }
          default:
            throw new Error(`Không hiểu phần @${name} ở Unit ${no}`);
        }
      }
      return unit;
    });
}
