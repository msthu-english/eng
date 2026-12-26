import type { CurriculumUnit, SecondaryBank, SecondaryPassage } from "@/types/exam";
import type { LessonPlan, PlanBlock, PlanInfo } from "@/types/lesson-plan";
import {
  bullets,
  choiceTask,
  lines,
  numbered,
  planHeader,
  scramble,
  seededShuffle,
  splitMinutes,
  vocabTable,
} from "./shared";

/*
 * Giáo án lớp 6–12 theo khung Phụ lục IV, Công văn 5512/BGDĐT-GDTrH:
 * mục tiêu, thiết bị, bốn hoạt động, mỗi hoạt động đủ a) b) c) d).
 */

interface Task {
  title: string;
  /** Chuyển giao, thực hiện, báo cáo, kết luận */
  steps: [string, string, string, string];
  content: string;
}
interface Activity {
  weight: number;
  goal: string;
  content: string;
  product: string;
  before?: PlanBlock[];
  tasks: Task[];
}
interface Lesson {
  name: string;
  knowledge: string[];
  skills: string[];
  quality: string[];
  materials?: string[];
  /** Mở đầu, hình thành kiến thức, luyện tập, vận dụng */
  activities: [Activity, Activity, Activity, Activity];
  homework: string[];
  /** Bài làm thêm in cuối tiết */
  extra?: { title: string; text: string };
}

const ACTIVITY_NAMES = ["Mở đầu", "Hình thành kiến thức mới", "Luyện tập", "Vận dụng"];
const STEP_NAMES = ["Chuyển giao nhiệm vụ", "Thực hiện nhiệm vụ", "Báo cáo, thảo luận", "Kết luận, nhận định"];

const QUALITY = {
  hard: "Chăm chỉ: tích cực tham gia hoạt động, hoàn thành nhiệm vụ học tập ở lớp và ở nhà.",
  duty: "Trách nhiệm: làm tròn phần việc được giao khi làm việc cặp, nhóm.",
  kind: "Nhân ái: lắng nghe, tôn trọng ý kiến và sự khác biệt của bạn.",
  honest: "Trung thực: tự làm bài, tự đánh giá đúng kết quả của mình và của bạn.",
};

const sourceOf = (talk: { turns: { speaker?: string; text: string }[] }) =>
  talk.turns.map((t) => (t.speaker ? `**${t.speaker}:** ${t.text}` : t.text)).join("\n");

const passageText = (p: SecondaryPassage) => `**${p.title}**\n${p.text}`;

export function buildSecondaryLessons(unit: CurriculumUnit, info: PlanInfo): LessonPlan[] {
  const bank = unit.secondary as SecondaryBank;
  const topicEn = unit.title.replace(/^Unit \d+: /, "");
  const topic = `"${topicEn}" (${unit.topicVi.toLowerCase()})`;
  const upper = unit.grade >= 10;
  const seed = unit.id;
  const vocab = unit.vocabulary;
  const mcq = (kind: SecondaryBank["mcq"][number]["kind"]) =>
    bank.mcq.filter((q) => q.kind === kind).map((q) => ({ question: q.prompt, options: q.options }));
  const grammar = mcq("grammar");
  const grammarA = grammar.slice(0, 8);
  const grammarB = grammar.slice(8);
  const [talk] = bank.talks;
  const [mono] = bank.monologues;
  const [speaking] = bank.speaking;
  const [writing] = bank.writing;
  /** Câu đầu giới thiệu chủ đề, các câu sau hay dùng "it" nên luôn đi kèm câu đầu. */
  const askAbout = (k: number) => [speaking.questions[0], speaking.questions[k]].filter(Boolean);
  const structures = unit.patterns.map((p) => p.pattern);

  // ---- Các nhiệm vụ dùng lại ở nhiều tiết ----

  const talkAbout = (questions: string[], title = "Trò chuyện mở đầu"): Task => ({
    title,
    steps: [
      "GV viết câu hỏi lên bảng, yêu cầu HS trao đổi theo cặp trong 2 phút.",
      "HS lần lượt hỏi và trả lời. GV đi quanh lớp, gợi từ khi HS bí ý.",
      "2–3 cặp trình bày trước lớp, các bạn khác bổ sung.",
      `GV ghi nhanh các ý hay lên bảng rồi dẫn vào bài: "Today we are going to learn more about ${topicEn}."`,
    ],
    content: lines("**Câu hỏi:**", numbered(questions), "**Dự kiến:** HS trả lời theo trải nghiệm của mình, 1–2 câu mỗi ý."),
  });

  const wordGame = (words: typeof vocab, title: string): Task => {
    const shown = seededShuffle(words, `${seed}-${title}`).slice(0, 5);
    return {
      title,
      steps: [
        "GV chia lớp thành hai đội. Một bạn của mỗi đội quay lưng lại bảng, GV viết một từ đã học lên bảng.",
        "Cả đội diễn tả từ bằng tiếng Anh hoặc cử chỉ, không được nói từ đó. Bạn quay lưng đoán từ.",
        "Đội đoán đúng trước được 1 điểm, sau đó đổi người.",
        "GV công bố kết quả, cho cả lớp đọc lại các từ và chỉnh phát âm.",
      ],
      content: lines("**Từ dùng trong trò chơi:**", bullets(shown.map((v) => `${v.word} ${v.phonics}: ${v.meaningVi}`))),
    };
  };

  const teachWords = (words: typeof vocab): { before: PlanBlock[]; task: Task } => ({
    before: [vocabTable(words)],
    task: {
      title: "Từ vựng",
      steps: [
        "GV giới thiệu từng từ bằng hình ảnh, ví dụ hoặc định nghĩa ngắn, hỏi HS đoán nghĩa trước khi chốt.",
        "HS nghe GV đọc mẫu, đọc đồng thanh, đọc cá nhân rồi ghi từ, trọng âm và nghĩa vào vở.",
        "GV xoá dần từ tiếng Anh trên bảng, gọi HS nhìn nghĩa đọc lại từ.",
        "GV sửa lỗi phát âm chung của lớp, nhấn trọng âm các từ từ hai âm tiết trở lên.",
      ],
      content: lines(
        "**Ngữ liệu:** bảng từ phía trên.",
        "**Hỏi kiểm tra hiểu từ:**",
        bullets(words.slice(0, 3).map((v) => `Từ tiếng Anh nào có nghĩa là "${v.meaningVi}"? (${v.word})`)),
        "**Ghi vở:** từ, từ loại, phiên âm, nghĩa."
      ),
    },
  });

  const exercise = (title: string, order: string, content: string, note: string, pair = "cá nhân rồi so đáp án với bạn bên cạnh"): Task => ({
    title,
    steps: [
      `GV nêu yêu cầu: ${order} Làm mẫu câu đầu nếu cần.`,
      `HS làm bài ${pair}. GV hỗ trợ HS còn chậm.`,
      "GV gọi HS đọc hoặc lên bảng ghi đáp án và giải thích lí do chọn.",
      note,
    ],
    content,
  });

  const choices = (title: string, order: string, questions: Parameters<typeof choiceTask>[0], note: string): Task => {
    const t = choiceTask(questions, `${seed}-${title}`);
    return exercise(title, order, `${t.text}\n${t.key}`, note);
  };

  const wordFormTask = () =>
    exercise(
      "Dạng đúng của từ",
      "viết dạng đúng của từ trong ngoặc.",
      lines(
        numbered(bank.wordForms.map((w) => `${w.sentence} (${w.base})`)),
        `**Đáp án:** ${bank.wordForms.map((w, i) => `${i + 1}. ${w.answer}`).join("; ")}`
      ),
      "GV chốt cách nhận biết từ loại dựa vào vị trí trong câu và cách thêm tiền tố, hậu tố."
    );

  const pronunciationTask = (): Task => {
    const underline = (w: string) => w.replace(/\[([^\]]+)\]/g, "~$1~");
    const kinds = new Set(bank.pronunciation.map((p) => p.kind));
    const order =
      kinds.size > 1
        ? "tìm từ có phần gạch chân phát âm khác, hoặc từ có trọng âm khác ba từ còn lại (dòng không gạch chân)."
        : kinds.has("sound")
        ? "tìm từ có phần gạch chân phát âm khác ba từ còn lại."
        : "tìm từ có trọng âm khác ba từ còn lại.";
    return {
      title: "Phát âm",
      steps: [
        `GV đọc mẫu từng nhóm từ hai lần và nêu yêu cầu: ${order}`,
        "HS nghe, đọc thầm, chọn từ khác biệt rồi so với bạn bên cạnh.",
        "Từng cặp đọc to nhóm từ và nêu lựa chọn, lớp nhận xét.",
        "GV chốt đáp án, cho lớp đọc đồng thanh, sửa âm HS hay nhầm.",
      ],
      content: lines(
        numbered(bank.pronunciation.map((p) => p.words.map(underline).join(", "))),
        `**Đáp án:** ${bank.pronunciation.map((p, i) => `${i + 1}. ${underline(p.answer)}`).join("; ")}`
      ),
    };
  };

  const grammarTable: PlanBlock = {
    k: "table",
    head: ["Cấu trúc", "Cách dùng", "Ví dụ"],
    widths: [34, 28, 38],
    rows: unit.patterns.map((p) => [`**${p.pattern}**`, p.usageVi, `${p.question}\n${p.exampleVi}`]),
  };
  const grammarTask: Task = {
    title: "Ngữ pháp",
    steps: [
      "GV viết các câu ví dụ lên bảng, yêu cầu HS gạch chân phần giống nhau và đoán cách dùng.",
      "HS thảo luận theo cặp, nêu cấu trúc và khi nào dùng cấu trúc đó.",
      "Đại diện 2–3 cặp nêu nhận xét, đặt thêm một ví dụ của mình.",
      "GV chốt cấu trúc, cách dùng và lỗi hay gặp, HS ghi vở.",
    ],
    content: lines(
      "**Ngữ liệu:** bảng cấu trúc phía trên.",
      "**Câu hỏi dẫn dắt:**",
      numbered([
        "Câu này nói về điều gì, khi nào?",
        "Dạng của động từ hoặc từ được gạch chân là gì?",
        "Nếu đổi chủ ngữ thì câu thay đổi thế nào?",
      ])
    ),
  };

  const reading = (p: SecondaryPassage): Task => ({
    ...choices(`Đọc hiểu: ${p.title}`, "đọc lướt lấy ý chính, sau đó đọc kĩ và chọn đáp án đúng.", p.questions, "GV chốt đáp án, chỉ ra câu chứa thông tin trong bài và cách tìm từ khoá."),
  });

  const phrases = upper
    ? ["In my opinion, ... / As far as I'm concerned, ...", "One reason is that ... / For example, ...", "I see your point, but ... / I couldn't agree more.", "What do you think about ...?"]
    : ["I think ... because ...", "What about you? / How about you?", "I agree with you. / I'm not sure about that.", "That's interesting! Can you tell me more?"];

  const speakingTask = (): Task => ({
    title: `Nói: ${speaking.topic}`,
    steps: [
      "GV cho HS đọc các câu hỏi gợi ý và mẫu câu, chuẩn bị ý trong 2 phút (ghi từ khoá, không viết thành bài).",
      "HS hỏi và trả lời theo cặp, sau đó đổi bạn và nói lại. GV ghi lại lỗi chung.",
      "2–3 cặp hoặc cá nhân trình bày trước lớp, các bạn nghe và đặt một câu hỏi thêm.",
      "GV nhận xét theo tiêu chí: đủ ý, dùng đúng từ và cấu trúc của bài, phát âm rõ, có tương tác.",
    ],
    content: lines("**Câu hỏi gợi ý:**", numbered(speaking.questions), "**Mẫu câu hữu ích:**", bullets(phrases)),
  });

  const listeningTask = (): Task => {
    const key = mono.statements.map((s, i) => `${i + 1}${s.isTrue ? "T" : "F"}`).join(", ");
    return {
      title: "Nghe và chọn Đúng / Sai (T / F)",
      steps: [
        "GV cho HS đọc các câu nhận định, gạch chân từ khoá và đoán câu trả lời.",
        "HS nghe lần 1 lấy ý chính, nghe lần 2 đánh dấu T hoặc F, so đáp án với bạn.",
        "HS nêu đáp án và sửa câu sai cho đúng. GV cho nghe lại đoạn chứa thông tin.",
        "GV chốt đáp án, phát lời nghe để HS đọc soát và ghi từ mới.",
      ],
      content: lines(
        `**${mono.intro}**`,
        numbered(mono.statements.map((s) => s.text)),
        `**Đáp án:** ${key}`,
        "**Lời nghe:**",
        sourceOf(mono)
      ),
    };
  };

  const planTask = (): Task => ({
    title: "Tìm ý và lập dàn ý",
    steps: [
      "GV nêu đề bài, cùng HS gạch chân yêu cầu chính của đề.",
      "HS làm nhóm 4, mỗi nhóm tìm ý cho các gợi ý, ghi từ khoá ra giấy.",
      "Đại diện nhóm trình bày dàn ý, nhóm khác góp ý.",
      "GV chốt bố cục: câu mở đầu, các ý chính kèm lí do hoặc ví dụ, câu kết.",
    ],
    content: lines(`**Đề bài:** ${writing.prompt}`, "**Gợi ý:**", bullets(writing.hints)),
  });
  const writeTask = (): Task => ({
    title: "Viết bài",
    steps: [
      "GV yêu cầu HS viết bài cá nhân dựa trên dàn ý, nhắc độ dài và thời gian.",
      "HS viết, sau đó đổi bài với bạn và soát theo bảng kiểm.",
      "GV chiếu hoặc đọc 1–2 bài của HS (được HS đồng ý), lớp nhận xét điểm hay và điểm cần sửa.",
      "GV sửa lỗi chung về từ vựng, ngữ pháp, liên kết câu. HS hoàn thiện bài ở nhà.",
    ],
    content: lines(
      "**Bảng kiểm:** đủ ý theo gợi ý; đúng độ dài; có từ nối; đúng thì và chính tả.",
      "**Bài tham khảo:**",
      writing.model
    ),
  });

  const project = (): Task => ({
    title: "Dự án (Project)",
    steps: [
      `GV chia nhóm 4–5 HS, giao mỗi nhóm làm áp phích hoặc bài trình chiếu ngắn về chủ đề ${topic}.`,
      "Các nhóm phân công: tìm thông tin, viết nội dung, trang trí, thuyết trình. Phần chưa xong hoàn thiện ở nhà.",
      "Mỗi nhóm trình bày 2–3 phút, nhóm khác đặt câu hỏi và chấm theo tiêu chí.",
      "GV nhận xét sản phẩm, cách làm việc nhóm và tuyên dương.",
    ],
    content: lines(
      "**Nội dung sản phẩm cần trả lời được:**",
      numbered(speaking.questions),
      "**Tiêu chí:** đúng chủ đề, tiếng Anh rõ và đúng, trình bày đẹp, mọi thành viên đều tham gia."
    ),
  });

  const useStructures: Task = {
    title: "Viết câu về bản thân",
    steps: [
      "GV yêu cầu mỗi HS viết 3–4 câu thật về mình hoặc người quen, dùng cấu trúc vừa học.",
      "HS viết câu, đổi vở với bạn để soát lỗi.",
      "3–4 HS đọc câu của mình, lớp nghe và nhận xét.",
      "GV sửa lỗi tiêu biểu, khen câu hay.",
    ],
    content: lines("**Cấu trúc cần dùng:**", bullets(structures), "**Câu mẫu:**", bullets(unit.patterns.slice(0, 2).map((p) => p.question))),
  };

  const review: Task = {
    title: "Nhắc lại kiến thức",
    steps: [
      "GV viết tên Unit giữa bảng, yêu cầu các nhóm vẽ sơ đồ tư duy gồm hai nhánh: từ vựng và ngữ pháp.",
      "HS làm nhóm 4 trong 4 phút, không mở sách.",
      "Các nhóm treo sơ đồ, đi xem và bổ sung cho nhau.",
      "GV hệ thống lại kiến thức trọng tâm của Unit.",
    ],
    content: lines(
      `**Từ vựng trọng tâm:** ${vocab.slice(0, 12).map((v) => v.word).join(", ")}`,
      "**Cấu trúc:**",
      bullets(structures)
    ),
  };

  const cloze = bank.clozes[0];
  const clozeTask = (): Task => {
    const t = choiceTask(cloze.questions, `${seed}-cloze`);
    return exercise("Điền từ vào đoạn văn", "đọc đoạn văn và chọn từ đúng cho mỗi chỗ trống.", lines(passageText(cloze), t.text, t.key), "GV chốt đáp án, chỉ ra dấu hiệu ngữ pháp hoặc nghĩa quanh chỗ trống.");
  };
  const reorderTask = () =>
    exercise(
      "Sắp xếp thành câu",
      "sắp xếp các từ thành câu hoàn chỉnh.",
      lines(numbered(bank.reorder.map((s, i) => scramble(s, `${seed}-re${i}`))), "**Đáp án:**", numbered(bank.reorder)),
      "GV chốt trật tự từ trong câu, lưu ý viết hoa và dấu câu."
    );
  const rewriteTask = () =>
    exercise(
      "Viết lại câu",
      "viết lại câu bắt đầu bằng từ cho sẵn, nghĩa không đổi.",
      lines(
        numbered(bank.rewrites.map((r) => `${r.sentence}\n→ ${r.start} ...`)),
        "**Đáp án:**",
        numbered(bank.rewrites.map((r) => r.answer))
      ),
      "GV chốt đáp án và phân tích phần thay đổi giữa hai câu."
    );

  const notice = bank.notices[0];
  const noticeTask = (): Task => {
    const t = choiceTask(notice.questions, `${seed}-notice`);
    return exercise("Đọc thông báo", "đọc thông báo và chọn từ đúng cho mỗi chỗ trống.", lines(passageText(notice), t.text, t.key), "GV chốt đáp án, lưu ý cách trình bày ngắn gọn của thông báo.");
  };
  const arrangeTask = (): Task => {
    const item = bank.arranges[0];
    const mixed = seededShuffle(item.lines, `${seed}-arr`);
    const order = item.lines.map((l) => "abcdefgh"[mixed.indexOf(l)]).join(" - ");
    return exercise(
      "Sắp xếp thành bài hoàn chỉnh",
      "sắp xếp các câu theo đúng thứ tự.",
      lines(mixed.map((l, i) => `${"abcdefgh"[i]}. ${l}`).join("\n"), `**Đáp án:** ${order}`),
      "GV chốt thứ tự, chỉ ra từ giúp nhận biết câu trước, câu sau. HS đọc lại bài đã sắp xếp."
    );
  };

  // ---- Các tiết ----

  const newWords = (words: typeof vocab, weight: number, extra: Task[] = [], extraBlocks: PlanBlock[] = [], more = ""): Activity => {
    const t = teachWords(words);
    return {
      weight,
      goal: `HS hiểu nghĩa và phát âm đúng ${words.length} từ mới về chủ đề ${topic}${more}.`,
      content: `HS học từ mới qua hình ảnh, ví dụ${more ? " và làm các nhiệm vụ trong bảng" : ""}.`,
      product: "HS đọc đúng, nêu được nghĩa và ghi đủ kiến thức vào vở.",
      before: [...t.before, ...extraBlocks],
      tasks: [t.task, ...extra],
    };
  };
  const warm = (weight: number, task: Task, goal = "Tạo không khí vui vẻ, gợi lại kiến thức đã biết và dẫn vào bài mới."): Activity => ({
    weight,
    goal,
    content: "HS tham gia hoạt động mở đầu theo hướng dẫn của GV.",
    product: "Câu trả lời của HS, từ và ý tưởng liên quan đến chủ đề.",
    tasks: [task],
  });
  const lower1 = (t: string) => t[0].toLowerCase() + t.slice(1);
  const practise = (weight: number, goal: string, tasks: Task[], product = "Câu trả lời đúng của HS theo đáp án ở cột bên phải."): Activity => ({
    weight,
    goal,
    content: `HS hoàn thành ${tasks.length > 1 ? `${tasks.length} nhiệm vụ` : "nhiệm vụ"}: ${tasks.map((t) => lower1(t.title)).join("; ")}.`,
    product,
    tasks,
  });
  const apply = (weight: number, goal: string, task: Task, product: string): Activity => ({
    weight,
    goal,
    content: `HS thực hiện nhiệm vụ: ${lower1(task.title)}.`,
    product,
    tasks: [task],
  });

  const wordsA = vocab.slice(0, 7);
  const wordsB = upper ? vocab.slice(7, 14) : vocab.slice(7);
  const wordsC = vocab.slice(14);
  const extraQs = choiceTask(bank.readings[1].questions, `${seed}-extra`);
  const talkQs = choiceTask(talk.questions, `${seed}-talk`);

  const gettingStarted: Lesson = {
    name: "Getting Started",
    knowledge: [
      `Từ vựng: ${wordsA.map((v) => v.word).join(", ")}.`,
      `Hội thoại mở đầu về chủ đề ${topic}.`,
    ],
    skills: ["Nghe và đọc hiểu ý chính, ý chi tiết của đoạn hội thoại.", "Đóng vai hội thoại với ngữ điệu phù hợp."],
    quality: [QUALITY.hard, QUALITY.kind],
    materials: ["File nghe hoặc GV đọc lời hội thoại."],
    activities: [
      warm(5, talkAbout(speaking.questions.slice(0, 2))),
      newWords(wordsA, 12),
      practise(18, "HS nghe hiểu hội thoại và trả lời được các câu hỏi về nội dung.", [
        {
          title: "Nghe, đọc hội thoại và trả lời câu hỏi",
          steps: [
            "GV giới thiệu tình huống, cho HS đọc trước câu hỏi rồi mở file nghe hai lần.",
            "HS nghe và chọn đáp án, sau đó đọc lời thoại để kiểm tra lại.",
            "HS nêu đáp án và chỉ ra câu chứa thông tin. Hai cặp đọc phân vai trước lớp.",
            "GV chốt đáp án, giải thích các câu khó và chỉnh ngữ điệu.",
          ],
          content: lines(`**${talk.intro}**`, sourceOf(talk), "**Câu hỏi:**", talkQs.text, talkQs.key),
        },
      ]),
      apply(
        10,
        "HS dùng từ và mẫu câu trong hội thoại để nói về bản thân.",
        {
          title: "Đóng vai và thay thông tin",
          steps: [
            "GV yêu cầu HS làm theo cặp, thay tên và thông tin trong hội thoại thành của mình.",
            "HS luyện nói 4 phút, dùng ít nhất 3 từ mới. GV hỗ trợ.",
            "2–3 cặp diễn trước lớp, lớp bình chọn cặp tự nhiên nhất.",
            "GV nhận xét về từ vựng, phát âm và sự tương tác.",
          ],
          content: lines("**Câu hỏi gợi ý:**", numbered(speaking.questions.slice(0, 3)), `**Từ nên dùng:** ${wordsA.map((v) => v.word).join(", ")}`),
        },
        "Đoạn hội thoại ngắn 6–8 lượt lời của mỗi cặp."
      ),
    ],
    homework: ["Học thuộc từ mới, đặt câu với 5 từ.", "Đọc lại hội thoại và chuẩn bị bài tiếp theo."],
  };

  const grammarLesson: Lesson = {
    name: "A Closer Look 2",
    knowledge: [`Ngữ pháp: ${structures.join("; ")}.`],
    skills: ["Nhận biết và dùng đúng cấu trúc trong câu, trong tình huống giao tiếp."],
    quality: [QUALITY.hard, QUALITY.honest],
    activities: [
      warm(5, wordGame(vocab, "Trò chơi: Hot seat")),
      {
        weight: 14,
        goal: "HS nắm được hình thức và cách dùng của các cấu trúc trong bài.",
        content: "HS quan sát ví dụ, rút ra cấu trúc và cách dùng.",
        product: "Phần ghi vở về cấu trúc, cách dùng và ví dụ.",
        before: [grammarTable],
        tasks: [grammarTask],
      },
      practise(18, "HS dùng đúng cấu trúc vừa học trong bài tập.", [
        choices("Chọn đáp án đúng", "chọn A, B, C hoặc D để hoàn thành câu.", grammarA, "GV chốt đáp án, nhắc lại dấu hiệu nhận biết của từng cấu trúc."),
        rewriteTask(),
      ]),
      apply(8, "HS dùng cấu trúc để viết câu thật về bản thân.", useStructures, "3–4 câu đúng ngữ pháp của mỗi HS."),
    ],
    homework: ["Học thuộc các cấu trúc, viết thêm 5 câu.", "Chuẩn bị bài tiếp theo."],
  };

  const readSkill = (p: SecondaryPassage) =>
    practise(20, "HS đọc lấy ý chính và tìm được thông tin chi tiết trong bài.", [
      { ...reading(p), content: lines(passageText(p), reading(p).content) },
    ]);
  const preRead = (p: SecondaryPassage): Task => ({
    title: "Trước khi đọc",
    steps: [
      "GV viết tên bài đọc lên bảng, yêu cầu HS đoán nội dung và nêu từ có thể gặp.",
      "HS trao đổi theo cặp, ghi 3–5 từ dự đoán.",
      "Một số HS nêu dự đoán, GV ghi lên bảng.",
      "GV giải thích các từ khó trong bài, dặn HS đọc để kiểm tra dự đoán của mình.",
    ],
    content: lines(`**Tên bài đọc:** ${p.title}`, "**Câu hỏi:**", numbered(["What do you think the text is about?", "What words do you expect to see in the text?"])),
  });
  const retell: Task = {
    title: "Tóm tắt và nêu ý kiến",
    steps: [
      "GV yêu cầu HS gấp sách, dùng 4–5 từ khoá trên bảng kể lại nội dung bài đọc.",
      "HS kể theo cặp, sau đó nêu một điều mình thích hoặc đồng ý trong bài.",
      "2–3 HS trình bày trước lớp.",
      "GV nhận xét nội dung và cách diễn đạt.",
    ],
    content: lines("**Khung nói:**", bullets(["The text is about ...", "First, ... Then, ... Finally, ...", "I like the part about ... because ..."])),
  };

  const lower: Lesson[] = upper
    ? []
    : [
        gettingStarted,
        {
          name: "A Closer Look 1",
          knowledge: [`Từ vựng: ${wordsB.map((v) => v.word).join(", ")}.`, "Phát âm: phân biệt các âm hoặc trọng âm trong bài."],
          skills: ["Dùng từ mới trong câu và đoạn hội thoại ngắn.", "Phát âm đúng các từ trong bài."],
          quality: [QUALITY.hard, QUALITY.duty],
          activities: [
            warm(5, wordGame(wordsA, "Trò chơi: Hot seat")),
            newWords(wordsB, 16, [pronunciationTask()], [], " và phát âm đúng các âm trong bài"),
            practise(17, "HS dùng đúng từ vựng trong câu.", [
              choices("Chọn từ đúng", "chọn A, B, C hoặc D để hoàn thành câu.", mcq("vocabulary"), "GV chốt đáp án, giải thích nghĩa các phương án còn lại."),
              wordFormTask(),
            ]),
            apply(
              7,
              "HS dùng từ mới để nói câu có nghĩa.",
              {
                title: "Chuỗi câu nối tiếp",
                steps: [
                  "GV chia nhóm 4, mỗi nhóm nhận 6 từ mới.",
                  "Mỗi HS lần lượt đặt một câu với một từ, câu sau nối ý câu trước.",
                  "Hai nhóm đọc chuỗi câu của mình trước lớp.",
                  "GV nhận xét cách dùng từ, sửa phát âm.",
                ],
                content: `**Từ gợi ý:** ${seededShuffle(wordsB, `${seed}-chain`).slice(0, 6).map((v) => v.word).join(", ")}`,
              },
              "Chuỗi 6 câu của mỗi nhóm."
            ),
          ],
          homework: ["Học thuộc từ mới, làm lại bài dạng đúng của từ vào vở.", "Tìm thêm 5 từ có âm đã học."],
        },
        grammarLesson,
        {
          name: "Communication",
          knowledge: ["Mẫu câu giao tiếp hằng ngày trong chủ đề của Unit.", "Cách đọc một thông báo ngắn."],
          skills: ["Đáp lại lời nói của người khác cho phù hợp tình huống.", `Trao đổi thông tin về chủ đề ${topic}.`],
          quality: [QUALITY.kind, QUALITY.duty],
          activities: [
            warm(5, talkAbout(askAbout(3))),
            {
              weight: 12,
              goal: "HS chọn được lời đáp phù hợp trong tình huống giao tiếp.",
              content: "HS đọc tình huống, chọn lời đáp và luyện nói theo cặp.",
              product: "Lời đáp đúng và phần luyện nói của các cặp.",
              tasks: [choices("Chọn lời đáp phù hợp", "đọc tình huống và chọn lời đáp đúng.", mcq("communication"), "GV chốt đáp án, giải thích khi nào dùng mỗi câu đáp. HS đọc lại theo cặp.")],
            },
            practise(16, "HS hiểu văn bản ngắn và trật tự của một bài hoàn chỉnh.", [noticeTask(), arrangeTask()]),
            apply(12, "HS hỏi đáp tự nhiên về chủ đề.", { ...speakingTask(), title: "Phỏng vấn bạn bè", steps: [
              "GV yêu cầu HS kẻ bảng, đi phỏng vấn 3 bạn theo các câu hỏi gợi ý.",
              "HS hỏi, ghi từ khoá câu trả lời của bạn. GV nhắc HS chỉ dùng tiếng Anh.",
              "3–4 HS báo cáo kết quả: \"I talked to Lan. She ...\"",
              "GV nhận xét, tổng hợp điều thú vị của lớp.",
            ] }, "Bảng kết quả phỏng vấn và phần báo cáo miệng."),
          ],
          homework: ["Viết 4–5 câu về kết quả phỏng vấn.", "Chuẩn bị bài Skills 1."],
        },
        {
          name: "Skills 1: Reading and Speaking",
          knowledge: [`Bài đọc: ${bank.readings[0].title}.`, "Từ vựng trong bài đọc."],
          skills: ["Đọc lướt lấy ý chính, đọc kĩ tìm thông tin.", `Nói về chủ đề ${topic} bằng câu hoàn chỉnh.`],
          quality: [QUALITY.hard, QUALITY.kind],
          activities: [
            warm(4, wordGame(vocab, "Trò chơi: Đoán từ")),
            { weight: 6, goal: "HS đoán được nội dung và hiểu từ khó trước khi đọc.", content: "HS dự đoán nội dung bài đọc qua tên bài.", product: "Các dự đoán và danh sách từ khó.", tasks: [preRead(bank.readings[0])] },
            readSkill(bank.readings[0]),
            apply(15, "HS nói được về chủ đề dựa trên ý trong bài đọc và trải nghiệm.", speakingTask(), "Bài nói của các cặp, đủ ý và rõ ràng."),
          ],
          homework: [`Đọc bài "${bank.readings[1].title}" ở phần bài đọc thêm và trả lời câu hỏi.`, "Chuẩn bị bài Skills 2."],
          extra: { title: `Bài đọc thêm: ${bank.readings[1].title}`, text: lines(bank.readings[1].text, extraQs.text, extraQs.key) },
        },
        {
          name: "Skills 2: Listening and Writing",
          knowledge: ["Từ khoá trong bài nghe.", "Bố cục bài viết theo đề."],
          skills: ["Nghe hiểu ý chính và thông tin chi tiết.", "Viết bài theo gợi ý, có bố cục rõ."],
          quality: [QUALITY.hard, QUALITY.honest],
          materials: ["File nghe hoặc GV đọc lời nghe."],
          activities: [
            warm(4, talkAbout(askAbout(2))),
            { weight: 12, goal: "HS nghe hiểu và xác định được thông tin đúng, sai.", content: "HS nghe hai lần và làm bài T/F.", product: "Đáp án của HS và phần sửa câu sai.", tasks: [listeningTask()] },
            practise(9, "HS lập được dàn ý cho bài viết.", [planTask()], "Dàn ý của các nhóm."),
            apply(20, "HS viết được bài hoàn chỉnh theo dàn ý.", writeTask(), "Bài viết của HS, đã được bạn soát lỗi."),
          ],
          homework: ["Viết lại bài sau khi được góp ý.", "Ôn từ vựng và ngữ pháp của Unit."],
        },
        {
          name: "Looking Back and Project",
          knowledge: ["Ôn lại từ vựng và ngữ pháp của cả Unit."],
          skills: ["Vận dụng kiến thức làm bài tổng hợp.", "Làm việc nhóm và thuyết trình."],
          quality: [QUALITY.duty, QUALITY.honest],
          materials: ["Giấy khổ lớn, bút màu cho dự án."],
          activities: [
            warm(4, wordGame(vocab, "Trò chơi: Hot seat"), "Gợi lại từ vựng của cả Unit."),
            { weight: 7, goal: "HS hệ thống lại được kiến thức trọng tâm của Unit.", content: "HS vẽ sơ đồ tư duy theo nhóm.", product: "Sơ đồ tư duy của các nhóm.", tasks: [review] },
            practise(19, "HS làm đúng các bài tập tổng hợp.", [
              choices("Chọn đáp án đúng", "chọn A, B, C hoặc D để hoàn thành câu.", grammarB, "GV chốt đáp án, ghi lại phần HS còn sai nhiều để ôn thêm."),
              clozeTask(),
              reorderTask(),
            ]),
            apply(15, "HS dùng kiến thức cả Unit để làm sản phẩm nhóm.", project(), "Áp phích hoặc bài trình chiếu của nhóm."),
          ],
          homework: ["Hoàn thiện dự án.", "Chuẩn bị Unit tiếp theo."],
        },
      ];

  const lessons: Lesson[] = !upper
    ? lower
    : [
        gettingStarted,
        {
          ...grammarLesson,
          name: "Language",
          knowledge: [`Từ vựng: ${wordsB.map((v) => v.word).join(", ")}.`, "Phát âm: phân biệt các âm hoặc trọng âm trong bài.", ...grammarLesson.knowledge],
          activities: [
            warm(4, wordGame(wordsA, "Trò chơi: Hot seat")),
            newWords(wordsB, 18, [pronunciationTask(), grammarTask], [grammarTable], ", phát âm đúng và nắm được cấu trúc ngữ pháp"),
            practise(16, "HS dùng đúng từ vựng và cấu trúc vừa học.", [
              choices("Chọn từ đúng", "chọn A, B, C hoặc D để hoàn thành câu.", mcq("vocabulary"), "GV chốt đáp án, giải thích nghĩa các phương án còn lại."),
              choices("Chọn đáp án đúng", "chọn A, B, C hoặc D để hoàn thành câu.", grammarA, "GV chốt đáp án, nhắc lại dấu hiệu nhận biết của từng cấu trúc."),
            ]),
            apply(7, "HS dùng cấu trúc để viết câu thật về bản thân.", useStructures, "3–4 câu đúng ngữ pháp của mỗi HS."),
          ],
          homework: ["Học thuộc từ mới và cấu trúc.", "Chuẩn bị bài Reading."],
        },
        {
          name: "Reading",
          knowledge: [`Bài đọc: ${bank.readings[0].title}.`, `Từ vựng: ${wordsC.map((v) => v.word).join(", ")}.`],
          skills: ["Đọc lướt lấy ý chính, đọc kĩ tìm thông tin, đoán nghĩa từ trong ngữ cảnh.", "Tóm tắt và nêu ý kiến về bài đọc."],
          quality: [QUALITY.hard, QUALITY.kind],
          activities: [
            warm(5, preRead(bank.readings[0]), "Gợi trí tò mò và giúp HS đoán nội dung bài đọc."),
            newWords(wordsC, 9),
            readSkill(bank.readings[0]),
            apply(11, "HS tóm tắt được bài đọc và nêu ý kiến riêng.", retell, "Bài nói ngắn 4–5 câu của HS."),
          ],
          homework: ["Viết tóm tắt bài đọc trong 60–80 từ.", "Chuẩn bị bài Speaking."],
        },
        {
          name: "Speaking",
          knowledge: ["Mẫu câu nêu ý kiến, đồng ý, không đồng ý và hỏi thêm.", "Lời đáp phù hợp trong tình huống giao tiếp."],
          skills: [`Trình bày và bảo vệ ý kiến về chủ đề ${topic}.`, "Tương tác tự nhiên với bạn."],
          quality: [QUALITY.kind, QUALITY.duty],
          activities: [
            warm(4, wordGame(vocab, "Trò chơi: Đoán từ")),
            { weight: 11, goal: "HS chọn được lời đáp phù hợp trong tình huống giao tiếp.", content: "HS đọc tình huống, chọn lời đáp và luyện nói theo cặp.", product: "Lời đáp đúng và phần luyện nói của các cặp.", tasks: [choices("Chọn lời đáp phù hợp", "đọc tình huống và chọn lời đáp đúng.", mcq("communication"), "GV chốt đáp án, giải thích khi nào dùng mỗi câu đáp.")] },
            practise(16, "HS trao đổi được ý kiến về chủ đề theo câu hỏi gợi ý.", [speakingTask()], "Phần hỏi đáp của các cặp, đủ ý và có tương tác."),
            apply(14, "HS trình bày ý kiến của nhóm trước lớp.", {
              title: "Thảo luận nhóm và báo cáo",
              steps: [
                "GV chia nhóm 4, mỗi nhóm chọn một câu hỏi, thống nhất ý kiến chung và hai lí do.",
                "HS thảo luận bằng tiếng Anh, cử một bạn ghi chép, một bạn báo cáo.",
                "Đại diện nhóm báo cáo 1–2 phút, nhóm khác phản biện một câu.",
                "GV nhận xét lập luận, từ vựng, phát âm và sự hợp tác.",
              ],
              content: lines("**Câu hỏi để chọn:**", numbered(speaking.questions), "**Khung báo cáo:**", bullets(["Our group believes that ...", "The first reason is ... The second reason is ...", "In conclusion, ..."])),
            }, "Bài báo cáo của mỗi nhóm."),
          ],
          homework: ["Ghi âm bài nói 1 phút về chủ đề và gửi cho GV.", "Chuẩn bị bài Listening."],
        },
        {
          name: "Listening",
          knowledge: ["Từ khoá và cách diễn đạt khác của cùng một ý trong bài nghe."],
          skills: ["Nghe hiểu ý chính và thông tin chi tiết.", "Kể lại nội dung đã nghe."],
          quality: [QUALITY.hard, QUALITY.honest],
          materials: ["File nghe hoặc GV đọc lời nghe."],
          activities: [
            warm(5, talkAbout(askAbout(2))),
            { weight: 8, goal: "HS đoán được nội dung bài nghe và nắm từ khoá.", content: "HS đọc lời dẫn và các câu nhận định, gạch chân từ khoá.", product: "Từ khoá và dự đoán của HS.", tasks: [{
              title: "Trước khi nghe",
              steps: [
                "GV cho HS đọc lời dẫn, đoán người nói sẽ nói những ý nào.",
                "HS gạch chân từ khoá trong các câu nhận định, nghĩ cách nói khác của các từ đó.",
                "Một số HS nêu dự đoán.",
                "GV ghi dự đoán lên bảng, giải thích từ khó.",
              ],
              content: lines(`**Lời dẫn:** ${mono.intro}`, "**Từ khoá cần chú ý:** danh từ riêng, con số, thời gian, từ phủ định."),
            }] },
            practise(18, "HS nghe và xác định được thông tin đúng, sai.", [listeningTask()]),
            apply(14, "HS kể lại nội dung và liên hệ bản thân.", retell2(), "Bài nói ngắn 4–5 câu của HS."),
          ],
          homework: ["Nghe lại bài và chép 5 câu có từ mới.", "Chuẩn bị bài Writing."],
        },
        {
          name: "Writing",
          knowledge: ["Bố cục bài viết theo đề, từ nối và cách phát triển ý.", "Cách viết lại câu không đổi nghĩa."],
          skills: ["Tìm ý, lập dàn ý và viết bài hoàn chỉnh.", "Soát lỗi bài của mình và của bạn."],
          quality: [QUALITY.hard, QUALITY.honest],
          activities: [
            warm(4, talkAbout(speaking.questions.slice(0, 2))),
            { weight: 10, goal: "HS hiểu đề và lập được dàn ý.", content: "HS phân tích đề và tìm ý theo nhóm.", product: "Dàn ý của các nhóm.", tasks: [planTask()] },
            practise(9, "HS diễn đạt được một ý bằng nhiều cách khác nhau.", [rewriteTask()]),
            apply(22, "HS viết được bài hoàn chỉnh theo dàn ý.", writeTask(), "Bài viết của HS, đã được bạn soát lỗi."),
          ],
          homework: ["Viết lại bài sau khi được góp ý.", "Chuẩn bị bài Communication and Culture / CLIL."],
        },
        {
          name: "Communication and Culture / CLIL",
          knowledge: [`Bài đọc: ${bank.readings[1].title}.`, "Cách đọc một thông báo hoặc tờ rơi ngắn."],
          skills: ["Đọc hiểu văn bản thực tế.", "So sánh, liên hệ nội dung bài với Việt Nam hoặc bản thân."],
          quality: [QUALITY.kind, QUALITY.hard],
          activities: [
            warm(4, talkAbout(askAbout(3))),
            { weight: 10, goal: "HS hiểu mục đích và nội dung của một thông báo.", content: "HS đọc thông báo và điền từ.", product: "Đáp án đúng của HS.", tasks: [noticeTask()] },
            readSkill(bank.readings[1]),
            apply(11, "HS liên hệ nội dung bài với thực tế.", {
              title: "Liên hệ và so sánh",
              steps: [
                "GV yêu cầu HS nêu điểm giống và khác giữa nội dung bài đọc với nơi mình sống.",
                "HS thảo luận nhóm 4, kẻ bảng hai cột giống và khác.",
                "Đại diện 2 nhóm trình bày, lớp bổ sung.",
                "GV tổng kết, mở rộng thêm thông tin về chủ đề.",
              ],
              content: lines("**Khung nói:**", bullets(["In the text, ... However, in my hometown, ...", "Both ... and ...", "I was surprised to learn that ..."])),
            }, "Bảng so sánh và phần trình bày của nhóm."),
          ],
          homework: ["Tìm thêm một thông tin thú vị về chủ đề và chia sẻ ở tiết sau.", "Ôn từ vựng và ngữ pháp của Unit."],
        },
        {
          name: "Looking Back and Project",
          knowledge: ["Ôn lại từ vựng và ngữ pháp của cả Unit."],
          skills: ["Vận dụng kiến thức làm bài tổng hợp.", "Làm việc nhóm và thuyết trình."],
          quality: [QUALITY.duty, QUALITY.honest],
          materials: ["Giấy khổ lớn, bút màu hoặc máy tính cho dự án."],
          activities: [
            warm(4, wordGame(vocab, "Trò chơi: Hot seat"), "Gợi lại từ vựng của cả Unit."),
            { weight: 6, goal: "HS hệ thống lại được kiến thức trọng tâm của Unit.", content: "HS vẽ sơ đồ tư duy theo nhóm.", product: "Sơ đồ tư duy của các nhóm.", tasks: [review] },
            practise(20, "HS làm đúng các bài tập tổng hợp.", [
              choices("Chọn đáp án đúng", "chọn A, B, C hoặc D để hoàn thành câu.", grammarB, "GV chốt đáp án, ghi lại phần HS còn sai nhiều để ôn thêm."),
              wordFormTask(),
              clozeTask(),
            ]),
            apply(15, "HS dùng kiến thức cả Unit để làm sản phẩm nhóm.", project(), "Áp phích hoặc bài trình chiếu của nhóm."),
          ],
          homework: ["Hoàn thiện dự án, chuẩn bị Unit tiếp theo.", "Làm bài sắp xếp thành câu ở phần bài làm thêm."],
          extra: { title: "Bài làm thêm: Sắp xếp thành câu", text: reorderTask().content },
        },
      ];

  function retell2(): Task {
    return {
      ...retell,
      title: "Kể lại và liên hệ",
      steps: [
        "GV yêu cầu HS dùng ghi chú của mình kể lại nội dung bài nghe.",
        "HS kể theo cặp, sau đó nói mình có làm hoặc nghĩ giống người nói không.",
        "2–3 HS trình bày trước lớp.",
        "GV nhận xét nội dung và cách diễn đạt.",
      ],
      content: lines("**Khung nói:**", bullets(["The speaker talks about ...", "He / She also says that ...", "I agree / disagree with the speaker because ..."])),
    };
  }

  return lessons.map((lesson, i) => {
    const minutes = splitMinutes([...lesson.activities.map((a) => a.weight), 2], info.minutes);
    const blocks: PlanBlock[] = [
      ...planHeader(info, unit.grade, "Tiếng Anh", unit.title, `Lesson ${i + 1}: ${lesson.name}`, `tiết ${i + 1}/${lessons.length}`),
      { k: "h1", text: "I. MỤC TIÊU" },
      { k: "p", text: "**1. Về kiến thức:** Sau tiết học, HS nắm được:" },
      { k: "list", items: lesson.knowledge },
      { k: "p", text: "**2. Về năng lực:**" },
      {
        k: "list",
        items: [
          ...lesson.skills.map((s) => `Năng lực đặc thù: ${s[0].toLowerCase()}${s.slice(1)}`),
          "Năng lực chung: tự học, giao tiếp và hợp tác qua hoạt động cặp, nhóm.",
          "Năng lực số: tra từ điển và tìm thông tin trên mạng khi chuẩn bị bài, biết chọn nguồn tin cậy.",
        ],
      },
      { k: "p", text: "**3. Về phẩm chất:**" },
      { k: "list", items: lesson.quality },
      { k: "h1", text: "II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU" },
      {
        k: "list",
        items: [
          `Giáo viên: SGK Tiếng Anh ${unit.grade} Global Success, kế hoạch bài dạy, máy tính, màn hình hoặc máy chiếu, loa.`,
          "Học sinh: SGK, vở ghi, bút.",
          ...(lesson.materials ?? []),
        ],
      },
      { k: "h1", text: "III. TIẾN TRÌNH DẠY HỌC" },
      ...lesson.activities.flatMap((a, n): PlanBlock[] => [
        { k: "h2", text: `Hoạt động ${n + 1}: ${ACTIVITY_NAMES[n]} (${minutes[n]} phút)` },
        { k: "p", text: `**a) Mục tiêu:** ${a.goal}` },
        { k: "p", text: `**b) Nội dung:** ${a.content}` },
        { k: "p", text: `**c) Sản phẩm:** ${a.product}` },
        { k: "p", text: "**d) Tổ chức thực hiện:**" },
        ...(a.before ?? []),
        {
          k: "table",
          head: ["Hoạt động của GV và HS", "Nội dung và sản phẩm dự kiến"],
          widths: [46, 54],
          rows: a.tasks.map((t, j) => [
            lines(
              `**${a.tasks.length > 1 ? `Nhiệm vụ ${j + 1}: ` : ""}${t.title}**`,
              ...t.steps.map((s, x) => `**${STEP_NAMES[x]}:** ${s}`)
            ),
            t.content,
          ]),
        },
      ]),
      { k: "h2", text: `Hướng dẫn học ở nhà (${minutes[4]} phút)` },
      { k: "list", items: lesson.homework },
    ];
    if (lesson.extra) {
      blocks.push({ k: "h2", text: lesson.extra.title }, { k: "p", text: lesson.extra.text });
    }
    blocks.push(
      { k: "h1", text: "IV. ĐIỀU CHỈNH SAU TIẾT DẠY" },
      { k: "p", text: `${".".repeat(110)}\n${".".repeat(110)}` }
    );
    return { id: `${unit.id}-${i + 1}`, label: `${i + 1}. ${lesson.name}`, blocks };
  });
}
