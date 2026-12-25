import type {
  ExamThemeId,
  ExamType,
  ExerciseType,
  GradeLevel,
} from "@/types/exam";

export const EXERCISE_CATALOG: {
  type: ExerciseType;
  labelVi: string;
  skill: "THEORY" | "LISTENING" | "READING_WRITING" | "SPEAKING";
  recommendedGrades: GradeLevel[];
}[] = [
  {
    type: "unit-theory",
    labelVi: "Bảng tổng hợp Từ vựng & Mẫu câu theo Unit",
    skill: "THEORY",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "listen-number",
    labelVi: "Listening 1: Listen and number (Nghe & đánh số tranh a–e)",
    skill: "LISTENING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "listen-tick-cross",
    labelVi: "Listening 2: Listen and tick (✓) or cross (✗)",
    skill: "LISTENING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "listen-write",
    labelVi: "Listening 3: Listen and write the missing word",
    skill: "LISTENING",
    recommendedGrades: [3, 4, 5],
  },
  {
    type: "missing-letter",
    labelVi: "Look and write the missing letter (Điền chữ cái thiếu + tranh)",
    skill: "READING_WRITING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "unscramble-letters",
    labelVi: "Look and put the letters in order (Sắp xếp chữ cái + tranh)",
    skill: "READING_WRITING",
    recommendedGrades: [1, 2, 3, 4],
  },
  {
    type: "look-write-word",
    labelVi: "Look at the pictures and write the words",
    skill: "READING_WRITING",
    recommendedGrades: [1, 2, 3, 4],
  },
  {
    type: "odd-one-out",
    labelVi: "Circle the odd one out (Khoanh từ khác nhóm)",
    skill: "READING_WRITING",
    recommendedGrades: [2, 3, 4, 5],
  },
  {
    type: "word-categorize",
    labelVi: "Write the words in the correct groups (Phân loại từ vào bảng)",
    skill: "READING_WRITING",
    recommendedGrades: [3, 4, 5],
  },
  {
    type: "picture-word-match",
    labelVi: "Read and match (Nối câu hỏi – câu trả lời / từ – nghĩa)",
    skill: "READING_WRITING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "mcq",
    labelVi: "Choose the correct answer A, B, C, D (Trắc nghiệm)",
    skill: "READING_WRITING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "speech-bubble",
    labelVi: "Look and write (Nhìn tranh, từ gợi ý, viết câu)",
    skill: "READING_WRITING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "look-tick-cross",
    labelVi: "Look, read and tick (✓) or cross (✗)",
    skill: "READING_WRITING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
  {
    type: "dialogue-complete",
    labelVi: "Complete the dialogue with words in the box",
    skill: "READING_WRITING",
    recommendedGrades: [3, 4, 5],
  },
  {
    type: "reading-cloze",
    labelVi: "Read and complete the text (Điền từ vào đoạn văn)",
    skill: "READING_WRITING",
    recommendedGrades: [3, 4, 5],
  },
  {
    type: "reading-tf",
    labelVi: "Read and tick/circle True or False (Đọc hiểu Đúng/Sai)",
    skill: "READING_WRITING",
    recommendedGrades: [3, 4, 5],
  },
  {
    type: "reading-mcq",
    labelVi: "Read the passage and circle A, B, C or D",
    skill: "READING_WRITING",
    recommendedGrades: [4, 5],
  },
  {
    type: "reorder-words",
    labelVi: "Reorder the words to make correct sentences (Sắp xếp câu)",
    skill: "READING_WRITING",
    recommendedGrades: [2, 3, 4, 5],
  },
  {
    type: "error-correction",
    labelVi: "Find the mistake and rewrite the correct sentence",
    skill: "READING_WRITING",
    recommendedGrades: [4, 5],
  },
  {
    type: "translate-vi-en",
    labelVi: "Translate into English (Dịch câu Việt – Anh có tranh gợi ý)",
    skill: "READING_WRITING",
    recommendedGrades: [2, 3, 4, 5],
  },
  {
    type: "speaking-cues",
    labelVi: "Speaking Test: 8–10 Picture Cues & Teacher Questions",
    skill: "SPEAKING",
    recommendedGrades: [1, 2, 3, 4, 5],
  },
];

/** Dạng bài lớp 6 trở lên. */
export const SECONDARY_CATALOG: typeof EXERCISE_CATALOG = (
  [
    ["unit-theory", "Tổng hợp từ vựng và ngữ pháp theo Unit", "THEORY"],
    ["listen-mcq", "Listening 1: Nghe hội thoại, chọn A, B, C", "LISTENING"],
    ["listen-tf", "Listening 2: Nghe đoạn nói, True / False", "LISTENING"],
    ["pronunciation", "Phát âm và trọng âm", "READING_WRITING"],
    ["mcq", "Trắc nghiệm từ vựng, ngữ pháp, giao tiếp", "READING_WRITING"],
    ["notice-cloze", "Điền từ vào thông báo", "READING_WRITING"],
    ["cloze-mcq", "Điền từ vào đoạn văn (chọn A, B, C, D)", "READING_WRITING"],
    ["reading-mcq", "Đọc hiểu, chọn A, B, C, D", "READING_WRITING"],
    ["arrange-text", "Sắp xếp câu thành hội thoại, thư, đoạn văn", "READING_WRITING"],
    ["word-form", "Viết dạng đúng của từ", "READING_WRITING"],
    ["reorder-words", "Sắp xếp từ thành câu", "READING_WRITING"],
    ["sentence-rewrite", "Viết lại câu giữ nguyên nghĩa", "READING_WRITING"],
    ["writing-paragraph", "Viết đoạn văn 40–60 từ (có bài mẫu)", "READING_WRITING"],
    ["speaking-topic", "Chủ đề nói", "SPEAKING"],
  ] as const
).map(([type, labelVi, skill]) => ({ type, labelVi, skill, recommendedGrades: [6] }));

function getSecondaryPreset(examType: ExamType): ExerciseType[] {
  if (examType === "unit-15m") return ["pronunciation", "mcq", "cloze-mcq", "sentence-rewrite"];
  if (examType === "review-outline") {
    return [
      "unit-theory",
      "pronunciation",
      "mcq",
      "word-form",
      "notice-cloze",
      "cloze-mcq",
      "reading-mcq",
      "arrange-text",
      "reorder-words",
      "sentence-rewrite",
      "writing-paragraph",
    ];
  }
  // Giữa kì, cuối kì: 40 câu, 10 điểm
  return [
    "listen-mcq",
    "listen-tf",
    "pronunciation",
    "mcq",
    "notice-cloze",
    "cloze-mcq",
    "reading-mcq",
    "word-form",
    "reorder-words",
    "sentence-rewrite",
  ];
}

export function getPresetExercises(
  grade: GradeLevel,
  examType: ExamType
): ExerciseType[] {
  if (examType === "handwriting") return ["handwriting-trace"];
  if (grade >= 6) return getSecondaryPreset(examType);
  if (examType === "unit-15m") {
    if (grade <= 2) {
      return [
        "missing-letter",
        "unscramble-letters",
        "look-tick-cross",
        "mcq",
        "speech-bubble",
        "picture-word-match",
      ];
    }
    return [
      "mcq",
      "speech-bubble",
      "missing-letter",
      "reorder-words",
      "reading-tf",
      "dialogue-complete",
    ];
  }

  if (examType === "review-outline") {
    if (grade <= 2) {
      return [
        "unit-theory",
        "missing-letter",
        "unscramble-letters",
        "look-write-word",
        "odd-one-out",
        "look-tick-cross",
        "picture-word-match",
        "speech-bubble",
        "mcq",
        "translate-vi-en",
      ];
    }
    return [
      "unit-theory",
      "missing-letter",
      "unscramble-letters",
      "look-write-word",
      "odd-one-out",
      "word-categorize",
      "picture-word-match",
      "look-tick-cross",
      "mcq",
      "dialogue-complete",
      "reading-cloze",
      "reading-tf",
      "reorder-words",
      "error-correction",
      "translate-vi-en",
    ];
  }

  if (grade <= 2) {
    return [
      "listen-number",
      "listen-tick-cross",
      "missing-letter",
      "unscramble-letters",
      "look-tick-cross",
      "mcq",
      "speaking-cues",
    ];
  }

  return [
    "listen-number",
    "listen-tick-cross",
    "listen-write",
    "missing-letter",
    "mcq",
    "look-tick-cross",
    "reading-mcq",
    "reading-tf",
    "reorder-words",
    "speaking-cues",
  ];
}

export function getRecommendedTheme(
  _examType?: ExamType,
  _grade?: GradeLevel
): ExamThemeId {
  return "pastel-frame";
}
