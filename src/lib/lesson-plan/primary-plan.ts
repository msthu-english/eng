import { buildLookWriteItems } from "@/lib/generator/look-write-items";
import { hasWord, makeSimpleSentenceForVocab, shortMeaningVi } from "@/lib/generator/vocab-sentence";
import { getBookMeta } from "@/lib/curriculum";
import type { CurriculumUnit, SentencePattern, VocabItem } from "@/types/exam";
import type { LessonPlan, PlanBlock, PlanInfo } from "@/types/lesson-plan";
import { bullets, lines, numbered, planHeader, seededShuffle, splitMinutes, vocabTable } from "./shared";

/*
 * Giáo án lớp 1–5 theo khung Phụ lục 3, Công văn 2345/BGDĐT-GDTH:
 * yêu cầu cần đạt, đồ dùng, các hoạt động chủ yếu, điều chỉnh sau bài dạy.
 */

/** Một bước lên lớp: việc của giáo viên, việc của học sinh. */
type Step = [teacher: string, pupils: string];
interface Activity {
  name: string;
  weight: number;
  goal: string;
  before?: PlanBlock[];
  steps: Step[];
}
interface Lesson {
  name: string;
  outcomes: string[];
  materials?: string[];
  activities: Activity[];
  homework: string;
}

const wordList = (words: VocabItem[]) => words.map((v) => v.word).join(", ");
const dialogue = (p: SentencePattern) => bullets([p.question, p.answer].filter(Boolean));

/** Bỏ một hoặc hai chữ cái ở giữa từ, học sinh điền lại. */
function gapped(word: string, seed: string): string {
  const spots = [...word].map((c, i) => (i > 0 && /[a-z]/i.test(c) ? i : -1)).filter((i) => i > 0);
  const hide = new Set(seededShuffle(spots, seed).slice(0, word.length > 5 ? 2 : 1));
  return [...word].map((c, i) => (hide.has(i) ? "_" : c)).join(" ");
}

export function buildPrimaryLessons(unit: CurriculumUnit, info: PlanInfo): LessonPlan[] {
  const { grade } = unit;
  const young = grade <= 2;
  const seed = unit.id;
  const book = getBookMeta(unit.bookId);
  const subject = "Tiếng Anh";
  const topicEn = unit.title.replace(/^(Unit \d+|Starter): /, "");
  const topicVi = unit.topicVi.replace(/\s*\([^)]*\)/g, "");
  const words = unit.vocabulary;
  const half = Math.ceil(words.length / 2);
  const wordsA = words.slice(0, half);
  const wordsB = words.slice(half);
  const [p1, p2, p3] = unit.patterns;
  const sounds = (unit.phonicsFocus ?? []).join(", ");

  /** Mẫu câu thay được từ vựng của bài; mẫu chào hỏi, giới thiệu tên thì học sinh thay thông tin của mình. */
  const takesWords = (p: SentencePattern) =>
    words.some((v) => `${p.question} ${p.answer}`.toLowerCase().includes(v.word.toLowerCase()));

  // ---- Trò chơi mở đầu, mỗi tiết một trò khác nhau ----
  const games: { name: string; steps: (review: string) => Step[] }[] = [
    {
      name: "Slap the board",
      steps: (review) => [
        [`Dán thẻ tranh các từ ${review} lên bảng, chia lớp thành hai đội.`, "Hai đội xếp hàng trước bảng."],
        ["Đọc to từng từ tiếng Anh.", "Hai bạn đầu hàng chạy lên chạm nhanh vào đúng thẻ, cả đội đọc to từ đó."],
      ],
    },
    {
      name: "What's missing?",
      steps: (review) => [
        [`Dán thẻ tranh các từ ${review} lên bảng, cho HS nhìn 10 giây.`, "Quan sát và đọc nhẩm các từ."],
        ["Yêu cầu HS nhắm mắt, cất đi một thẻ rồi hỏi \"What's missing?\".", "Mở mắt, nói tên thẻ bị thiếu bằng tiếng Anh."],
      ],
    },
    {
      name: "Pass the ball",
      steps: (review) => [
        ["Mở nhạc, đưa quả bóng cho HS bắt đầu chuyền.", "Chuyền bóng theo nhạc."],
        [`Dừng nhạc bất ngờ, giơ một thẻ trong các từ ${review}.`, "Bạn đang giữ bóng đọc từ và nói một câu với từ đó."],
      ],
    },
    {
      name: "Bingo",
      steps: (review) => [
        [`Yêu cầu HS kẻ bảng 2 × 2 và chọn 4 từ trong các từ ${review} để vẽ hoặc viết vào ô.`, "Kẻ bảng, vẽ hoặc viết 4 từ."],
        ["Đọc lần lượt các từ theo thứ tự ngẫu nhiên.", "Đánh dấu từ nghe được, đủ 4 ô thì hô \"Bingo!\" và đọc lại các từ."],
      ],
    },
    {
      name: "Lucky number",
      steps: (review) => [
        [`Viết các số từ 1 đến 6 lên bảng, sau mỗi số là một thẻ của các từ ${review}, có một số may mắn.`, "Chia hai đội, lần lượt chọn số."],
        ["Lật thẻ sau số được chọn, ghi điểm cho đội trả lời đúng.", "Đọc đúng từ để lấy điểm, trúng số may mắn thì được điểm không cần trả lời."],
      ],
    },
    {
      name: "Magic box",
      steps: (review) => [
        [`Để thẻ tranh các từ ${review} vào hộp, mời HS lên rút thẻ.`, "Một bạn rút thẻ, diễn tả bằng cử chỉ, không nói."],
        ["Hỏi cả lớp \"What is it?\", khen bạn đoán đúng.", "Cả lớp đoán và đọc to từ tiếng Anh."],
      ],
    },
  ];
  const game = (index: number, review: VocabItem[]): Activity => {
    const g = games[(unit.unitNumber + index) % games.length];
    return {
      name: "Khởi động",
      weight: 5,
      goal: `Tạo không khí vui vẻ, ôn từ đã học qua trò chơi ${g.name}.`,
      steps: [
        ...g.steps(wordList(review)),
        ["Khen cả lớp, giới thiệu bài mới và viết tên bài lên bảng.", "Đọc tên bài, ghi vào vở."],
      ],
    };
  };
  const opening: Activity = {
    name: "Khởi động",
    weight: 5,
    goal: `Tạo không khí vui vẻ, gợi chủ đề "${topicEn}".`,
    steps: [
      ["Chào lớp: \"Good morning, class! How are you today?\"", "Đáp lại: \"Good morning, teacher! I'm fine, thank you.\""],
      [`Cho HS xem tranh về chủ đề "${topicVi}", hỏi: "What can you see?"`, "Nêu những gì thấy trong tranh, có thể dùng tiếng Việt với từ chưa biết."],
      [`Giới thiệu bài mới, viết tên bài lên bảng: "${unit.title}".`, "Đọc theo GV và ghi tên bài vào vở."],
    ],
  };

  const teachWords = (list: VocabItem[], weight = 10): Activity => ({
    name: "Khám phá: Từ vựng mới",
    weight,
    goal: `HS nghe, hiểu và đọc đúng ${list.length} từ: ${wordList(list)}.`,
    before: [vocabTable(list)],
    steps: [
      ["Giơ từng thẻ tranh hoặc đồ vật thật, đọc mẫu mỗi từ 3 lần.", "Nghe, nhìn khẩu hình, đọc theo cả lớp, theo tổ, cá nhân."],
      ["Hỏi nghĩa từng từ, dùng cử chỉ hoặc tranh để HS tự đoán.", "Đoán nghĩa, nói nghĩa tiếng Việt."],
      young
        ? ["Đọc từ bất kì, yêu cầu HS làm cử chỉ hoặc chỉ vào tranh.", "Chỉ đúng tranh, đọc lại từ."]
        : ["Viết từ dưới tranh, đánh dấu trọng âm, cho HS chép vào vở.", "Chép từ và nghĩa, đọc lại theo cặp."],
      ["Sửa phát âm từng từ, nhất là âm cuối.", "Đọc lại các từ khó."],
    ],
  });

  const teachPattern = (p: SentencePattern, list: VocabItem[], weight = 9): Activity => ({
    name: "Khám phá: Mẫu câu",
    weight,
    goal: `HS hiểu và nói được mẫu câu: ${p.pattern}`,
    before: [
      {
        k: "table",
        head: ["Mẫu câu", "Cách dùng", "Ví dụ"],
        widths: [30, 28, 42],
        rows: [[`**${p.pattern}**`, p.usageVi, lines(dialogue(p), p.exampleVi && `(${p.exampleVi})`)]],
      },
    ],
    steps: [
      ["Dùng tranh hoặc hai con rối đóng vai đoạn hội thoại trong ví dụ, làm hai lần.", "Quan sát, nghe và đoán hai nhân vật nói gì."],
      ["Viết mẫu câu lên bảng, gạch chân phần thay đổi, đọc mẫu.", "Đọc theo cả lớp, chia hai dãy hỏi và đáp rồi đổi vai."],
      takesWords(p)
        ? [`Giơ thẻ tranh (${wordList(list)}), gợi HS thay từ phù hợp vào mẫu câu.`, "Nói câu với từ trên thẻ."]
        : ["Gợi HS thay tên hoặc thông tin của mình vào mẫu câu.", "Nói câu thật về mình."],
      ["Gọi 2–3 cặp nói trước lớp, sửa lỗi nhẹ nhàng.", "Nói theo cặp, các bạn khác nghe và nhận xét."],
    ],
  });

  const chants: Activity = {
    name: "Khám phá: Luyện âm",
    weight: 9,
    goal: `HS nghe và phát âm đúng: ${sounds}.`,
    steps: [
      [`Viết lên bảng: ${sounds}. Đọc mẫu, cho HS xem khẩu hình.`, "Nghe và bắt chước, đọc theo cả lớp rồi cá nhân."],
      [
        `Đọc các từ của bài: ${wordList(words)}. Yêu cầu HS vỗ tay khi nghe thấy âm vừa học.`,
        "Nghe, vỗ tay khi có âm, đọc lại từ đó.",
      ],
      ["Cho HS đọc các từ theo nhịp vỗ tay, nhanh dần.", "Đọc theo nhịp cả lớp rồi theo tổ."],
    ],
  };

  // Câu mẫu đã duyệt trong kho đề; chỉ lấy câu có chứa đúng từ của bài
  const sentences = (list: VocabItem[], n: number) =>
    seededShuffle(list, `${seed}-sent`)
      .map((v) => ({ v, text: makeSimpleSentenceForVocab(v, grade) }))
      .filter((x) => hasWord(x.text, x.v.word))
      .slice(0, n);

  const listen = (list: VocabItem[], weight: number): Activity => {
    const said = sentences(list, 4);
    return {
      name: "Luyện tập: Nghe và đánh số tranh",
      weight,
      goal: "HS nghe câu ngắn và nhận ra đúng từ trong câu.",
      steps: [
        [`Dán tranh các từ ${wordList(said.map((s) => s.v))} lên bảng, không theo thứ tự.`, "Gọi tên từng tranh."],
        [
          `Đọc mỗi câu hai lần:\n${numbered(said.map((s) => s.text))}`,
          "Nghe, ghi số thứ tự của câu dưới tranh phù hợp, so đáp án với bạn.",
        ],
        [
          `Chữa bài, đọc lại từng câu.\n**Đáp án:** ${said.map((s, i) => `${i + 1}. ${s.v.word}`).join("; ")}`,
          "Kiểm tra, đọc lại cả câu theo GV.",
        ],
      ],
    };
  };

  const speak = (pats: SentencePattern[], weight: number): Activity => ({
    name: "Luyện tập: Hỏi đáp theo cặp",
    weight,
    goal: "HS dùng mẫu câu để hỏi và trả lời bạn.",
    steps: [
      [`Mời một HS làm mẫu cùng GV:\n${pats.map(dialogue).join("\n")}`, "Quan sát, nhắc lại lời thoại."],
      pats.some(takesWords)
        ? ["Phát thẻ tranh cho các cặp, yêu cầu thay từ trên thẻ vào mẫu câu.", "Hỏi và trả lời theo cặp, đổi vai, đổi thẻ với cặp bên cạnh."]
        : ["Yêu cầu các cặp nói lại với tên hoặc thông tin của mình.", "Nói theo cặp, đổi vai, đổi bạn với cặp bên cạnh."],
      ["Đi quanh lớp hỗ trợ, ghi lại lỗi chung. Mời 3 cặp trình bày.", "Trình bày trước lớp, các bạn vỗ tay và nhận xét."],
    ],
  });

  const matchGame: Activity = {
    name: "Luyện tập: Ghép đôi",
    weight: 8,
    goal: "HS nối đúng từ tiếng Anh với nghĩa hoặc tranh.",
    steps: [
      ["Phát cho mỗi nhóm một bộ thẻ gồm thẻ chữ và thẻ tranh, đặt úp xuống bàn.", "Ngồi theo nhóm 4, xếp thẻ úp."],
      ["Nêu luật: mỗi lượt lật hai thẻ, khớp nhau và đọc đúng từ thì được giữ.", "Lần lượt lật thẻ, đọc to từ tiếng Anh."],
      ["Tuyên dương nhóm nhiều thẻ nhất, cho cả lớp đọc lại các từ.", "Đếm thẻ bằng tiếng Anh, đọc lại các từ."],
    ],
  };

  let uid = 0;
  const written = buildLookWriteItems({
    units: [unit],
    grade,
    count: young ? 3 : 5,
    shuffle: (arr) => seededShuffle(arr, `${seed}-write`),
    uid: () => `lp${uid++}`,
  });
  // Từ đơn trước, thiếu thì lấy thêm cụm từ
  const isSingle = (v: VocabItem) => /^[a-z]{3,}$/i.test(v.word);
  const spelling = [...words.filter(isSingle), ...words.filter((v) => !isSingle(v) && v.word.length >= 3)].slice(0, 5);

  const writeWords: Activity = {
    name: "Luyện tập: Viết từ",
    weight: 10,
    goal: young ? "HS tô và viết đúng các từ của bài." : "HS viết đúng chính tả các từ của bài.",
    steps: [
      [
        `Viết lên bảng, yêu cầu HS điền chữ cái còn thiếu:\n${numbered(spelling.map((v) => `${gapped(v.word, seed + v.word)}  (${shortMeaningVi(v)})`))}`,
        "Điền chữ cái vào vở hoặc bảng con, đọc to từ.",
      ],
      [`**Đáp án:** ${wordList(spelling)}`, "Đổi vở, kiểm tra bài của bạn."],
      young
        ? ["Viết mẫu từng từ, nhắc độ cao con chữ và cách cầm bút.", "Tô chữ theo mẫu rồi tự viết mỗi từ một dòng."]
        : ["Đọc 5 từ bất kì cho HS viết chính tả.", "Nghe và viết, tự soát lại."],
    ],
  };
  const writeSentences: Activity = {
    name: "Luyện tập: Viết câu",
    weight: 11,
    goal: "HS viết được câu hoàn chỉnh theo gợi ý.",
    steps: [
      [
        `Đưa tranh (nếu có) và từ gợi ý, yêu cầu HS viết thành câu:\n${numbered(
          written.map((w) => `${w.visualKey ? `[tranh: ${wordFor(w.visualKey)}] ` : ""}${w.prompt}`)
        )}`,
        "Đọc từ gợi ý, nói câu với bạn rồi viết vào vở.",
      ],
      [`Mời HS lên bảng viết, chữa bài.\n**Đáp án:**\n${numbered(written.map((w) => w.answer))}`, "Soát chữ hoa đầu câu, dấu câu và sửa bài."],
    ],
  };
  function wordFor(key: string) {
    const v = words.find((x) => x.visualKey === key);
    return v ? shortMeaningVi(v) : key.replace(/_/g, " ");
  }

  const readAloud: Activity = {
    name: "Luyện tập: Đọc câu",
    weight: 9,
    goal: "HS đọc trơn và hiểu các câu ngắn có từ của bài.",
    steps: [
      [`Viết các câu lên bảng, đọc mẫu:\n${numbered(sentences(words, 5).map((s) => s.text))}`, "Đọc thầm, gạch chân từ đã học."],
      ["Cho HS đọc nối tiếp, mỗi bạn một câu, chú ý âm cuối.", "Đọc nối tiếp theo tổ, đọc theo cặp."],
      ["Hỏi nghĩa từng câu, mời HS diễn tả câu bằng hành động.", "Nói nghĩa hoặc làm động tác, bạn khác đoán câu."],
    ],
  };

  const apply = (pats: SentencePattern[], weight = 6): Activity => ({
    name: "Vận dụng",
    weight,
    goal: "HS dùng từ và mẫu câu vừa học trong tình huống gần gũi.",
    steps: [
      [
        young
          ? "Yêu cầu HS vẽ nhanh một hình liên quan đến bài và nói với bạn."
          : "Yêu cầu HS đi quanh lớp, hỏi 3 bạn bằng mẫu câu vừa học và ghi lại câu trả lời.",
        young
          ? "Vẽ, chỉ vào hình và nói câu tiếng Anh với bạn bên cạnh."
          : "Hỏi, trả lời và ghi tên bạn cùng câu trả lời.",
      ],
      [`Mời vài HS chia sẻ trước lớp, gợi mẫu câu khi cần:\n${bullets(pats.map((p) => p.pattern))}`, "Chia sẻ, cả lớp nghe và khen bạn."],
    ],
  });
  const closing: Activity = {
    name: "Củng cố, dặn dò",
    weight: 3,
    goal: "HS nhớ lại nội dung chính của tiết học.",
    steps: [
      ["Hỏi: \"What did you learn today?\" và chốt từ, mẫu câu của bài.", "Nêu lại từ và mẫu câu đã học."],
      ["Nhận xét tiết học, khen HS tích cực, giao bài về nhà.", "Lắng nghe, tự đánh giá bằng mặt cười."],
    ],
  };
  const projectWork: Activity = {
    name: "Vận dụng: Dự án nhỏ",
    weight: 12,
    goal: `HS làm được sản phẩm nhỏ về chủ đề "${topicEn}" và giới thiệu bằng tiếng Anh.`,
    steps: [
      [
        young
          ? `Phát giấy, yêu cầu HS vẽ 3 hình trong các từ: ${wordList(words)}.`
          : `Yêu cầu nhóm 4 làm áp phích về chủ đề "${topicEn}": 4 hình có tên tiếng Anh và 3 câu theo mẫu.`,
        young ? "Vẽ, tô màu, viết tên tiếng Anh dưới hình theo mẫu." : "Phân công vẽ, viết, trang trí áp phích.",
      ],
      [
        `Treo sản phẩm quanh lớp, hướng dẫn HS giới thiệu theo mẫu:\n${bullets(unit.patterns.map((p) => p.pattern))}`,
        "Giới thiệu sản phẩm, đi xem sản phẩm của bạn.",
      ],
      ["Nhận xét, tuyên dương, cho cả lớp bình chọn sản phẩm yêu thích.", "Dán sao vào sản phẩm mình thích."],
    ],
  };
  const reviewWords: Activity = {
    name: "Khởi động: Ôn từ vựng và mẫu câu",
    weight: 10,
    goal: "HS nhớ và dùng đúng từ, mẫu câu của cả Unit.",
    before: [vocabTable(words)],
    steps: [
      ["Chỉ nhanh từng tranh, gọi HS đọc từ và đặt câu.", "Đọc từ, nói một câu với từ đó."],
      [`Viết các mẫu câu lên bảng:\n${bullets(unit.patterns.map((p) => p.pattern))}\nYêu cầu các cặp hỏi đáp nối tiếp.`, "Hỏi đáp nối tiếp theo hàng ngang, không lặp từ của cặp trước."],
      ["Ghi lại từ HS còn sai để ôn thêm.", "Đọc lại các từ khó."],
    ],
  };

  // ---- Chia tiết: lớp 1–2 Global Success 3 tiết mỗi Unit, còn lại 6 tiết ----
  const say = (p: SentencePattern) => `Nói được mẫu câu: ${p.pattern} (${p.usageVi.toLowerCase()}).`;
  const know = (list: VocabItem[]) => `Nghe, hiểu và nói được các từ: ${wordList(list)}.`;
  const soundOutcome = `Phát âm đúng: ${sounds}.`;
  const short = unit.bookId === "global-success" && young;

  const lessons: Lesson[] = short
    ? [
        {
          name: "Từ vựng và luyện âm",
          outcomes: [know(words), soundOutcome],
          activities: [opening, teachWords(words, 11), chants, { ...matchGame, weight: 7 }, closing],
          homework: "Đọc lại các từ cho bố mẹ nghe, tìm đồ vật ở nhà có tên vừa học.",
        },
        {
          name: "Mẫu câu và nghe nói",
          outcomes: [say(p1), say(p2), "Nghe hiểu câu ngắn có từ của bài."],
          activities: [game(1, words), teachPattern(p1, words, 8), teachPattern(p2, words, 8), listen(words, 7), apply([p1, p2], 5), closing],
          homework: "Nói 3 câu theo mẫu với người thân.",
        },
        {
          name: "Ôn tập, tập viết và vận dụng",
          outcomes: ["Nhớ và dùng được từ, mẫu câu của Unit.", "Tô và viết đúng các từ đã học."],
          materials: ["Giấy vẽ, bút màu."],
          activities: [game(2, words), writeWords, speak([p1, p2], 7), projectWork, closing],
          homework: "Hoàn thiện tranh và treo ở góc học tập.",
        },
      ]
    : [
        {
          name: "Từ vựng và mẫu câu 1",
          outcomes: [know(wordsA), say(p1)],
          activities: [opening, teachWords(wordsA), teachPattern(p1, wordsA), apply([p1]), closing],
          homework: "Đọc lại từ mới, nói 3 câu theo mẫu với người thân.",
        },
        {
          name: "Luyện nghe và nói 1",
          outcomes: ["Nghe hiểu câu ngắn có từ của bài.", "Hỏi và trả lời được với bạn theo mẫu câu 1."],
          activities: [game(1, wordsA), listen(wordsA, 9), speak([p1], 11), apply([p1], 7), closing],
          homework: "Luyện hỏi đáp với bạn hoặc người thân.",
        },
        {
          name: "Từ vựng và mẫu câu 2",
          outcomes: [know(wordsB), say(p2)],
          activities: [game(2, wordsA), teachWords(wordsB), teachPattern(p2, wordsB), apply([p2]), closing],
          homework: "Đọc lại từ mới, nói 3 câu theo mẫu vừa học.",
        },
        {
          name: "Luyện nghe và nói 2",
          outcomes: ["Nghe hiểu câu ngắn có từ của bài.", "Hỏi và trả lời được với bạn theo mẫu câu 2."],
          activities: [game(3, wordsB), listen(wordsB, 8), speak([p2], 10), matchGame, closing],
          homework: "Luyện hỏi đáp với bạn hoặc người thân.",
        },
        {
          name: p3 ? "Luyện âm, mẫu câu 3 và đọc" : "Luyện âm, đọc và viết",
          outcomes: [soundOutcome, ...(p3 ? [say(p3)] : ["Viết đúng các từ của bài."]), "Đọc trơn và hiểu câu ngắn có từ của bài."],
          activities: [game(4, words), chants, ...(p3 ? [teachPattern(p3, words, 9)] : [writeWords]), readAloud, closing],
          homework: "Đọc to 5 câu của bài, chép 3 câu vào vở.",
        },
        {
          name: "Ôn tập, viết câu và dự án",
          outcomes: ["Nhớ và dùng được từ, mẫu câu của cả Unit.", "Viết được câu ngắn theo gợi ý.", "Giới thiệu được sản phẩm bằng tiếng Anh."],
          materials: ["Giấy khổ lớn, bút màu cho dự án."],
          activities: [{ ...reviewWords, weight: 8 }, { ...writeSentences, weight: 10 }, projectWork, closing],
          homework: "Hoàn thiện dự án, chuẩn bị Unit tiếp theo.",
        },
      ];

  return lessons.map((lesson, i) => {
    const minutes = splitMinutes(lesson.activities.map((a) => a.weight), info.minutes);
    const blocks: PlanBlock[] = [
      ...planHeader(info, grade, subject, unit.title, `Tiết ${i + 1}: ${lesson.name}`, `tiết ${i + 1}/${lessons.length}`),
      { k: "h1", text: "I. YÊU CẦU CẦN ĐẠT" },
      { k: "p", text: "**1. Kiến thức và kĩ năng:** Sau tiết học, HS:" },
      { k: "list", items: lesson.outcomes },
      { k: "p", text: "**2. Năng lực:**" },
      {
        k: "list",
        items: [
          "Giao tiếp và hợp tác: nói tiếng Anh với bạn trong hoạt động cặp, nhóm.",
          "Tự chủ và tự học: tự luyện đọc, tự soát bài của mình.",
        ],
      },
      { k: "p", text: "**3. Phẩm chất:**" },
      { k: "list", items: ["Chăm chỉ: hăng hái phát biểu, hoàn thành bài.", "Nhân ái: lắng nghe, giúp đỡ và khen ngợi bạn."] },
      { k: "h1", text: "II. ĐỒ DÙNG DẠY HỌC" },
      {
        k: "list",
        items: [
          `Giáo viên: SGK ${book.shortName} lớp ${grade}, thẻ tranh và thẻ chữ các từ của bài, loa, bảng.`,
          "Học sinh: SGK, vở, bút chì, bút màu.",
          ...(lesson.materials ?? []),
        ],
      },
      { k: "h1", text: "III. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU" },
      ...lesson.activities.flatMap((a, n): PlanBlock[] => [
        { k: "h2", text: `${n + 1}. ${a.name} (${minutes[n]} phút)` },
        { k: "p", text: `**Mục tiêu:** ${a.goal}` },
        ...(a.before ?? []),
        { k: "table", head: ["Hoạt động của giáo viên", "Hoạt động của học sinh"], widths: [55, 45], rows: a.steps.map((s) => [...s]) },
      ]),
      { k: "p", text: `**Bài về nhà:** ${lesson.homework}` },
      { k: "h1", text: "IV. ĐIỀU CHỈNH SAU BÀI DẠY" },
      { k: "p", text: `${".".repeat(110)}\n${".".repeat(110)}` },
    ];
    return { id: `${unit.id}-${i + 1}`, label: `${i + 1}. ${lesson.name}`, blocks };
  });
}
