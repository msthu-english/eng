export type BookSeriesId =
  | "global-success"
  | "smart-start"
  | "family-and-friends"
  | "custom";

export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type Semester = 1 | 2;

export type ExamType =
  | "unit-15m"
  | "midterm"
  | "final"
  | "review-outline"
  | "handwriting";

export type ReviewDensity = "standard" | "extended" | "intensive";

export type ExamThemeId =
  | "pastel-frame"
  | "school-official"
  | "international"
  | "storybook"
  | "folder-tabs"
  | "chalkboard"
  | "toeic"
  | "ielts";

export type CognitiveLevel = "nhan-biet" | "thong-hieu" | "van-dung";

export type VocabCategory =
  | "greetings"
  | "numbers"
  | "colours"
  | "school_things"
  | "family"
  | "body_parts"
  | "animals"
  | "food_drink"
  | "toys"
  | "clothes"
  | "hobbies_sports"
  | "places"
  | "rooms_house"
  | "weather"
  | "jobs"
  | "transport"
  | "daily_routines"
  | "time_days"
  | "countries"
  | "health"
  | "festivals"
  | "actions"
  | "adjectives"
  | "nature"
  | "phonics";

export interface CharacterProfile {
  name: string;
  gender: "boy" | "girl" | "adult_female" | "adult_male";
  visualDesc: string;
}

export interface VocabItem {
  word: string;
  meaningVi: string;
  category: VocabCategory;
  phonics?: string;
  /** Từ loại, chỉ có ở cấp 2 */
  pos?: string;
  visualKey: string;
  imagePrompt?: string;
}

export interface SentencePattern {
  pattern: string;
  usageVi: string;
  question: string;
  answer: string;
  exampleVi: string;
  visualKey?: string;
}

export interface PassageQuestion {
  question: string;
  /** Đáp án đúng đứng đầu */
  options: string[];
}

export interface SecondaryPassage {
  title: string;
  text: string;
  questions: PassageQuestion[];
}

export interface ListeningTurn {
  role: "boy" | "girl" | "woman" | "man";
  speaker?: string;
  text: string;
}

/** Kho câu hỏi soạn sẵn của một Unit cấp 2. */
export interface SecondaryBank {
  pronunciation: { kind: "sound" | "stress"; words: string[]; answer: string }[];
  mcq: { kind: "grammar" | "vocabulary" | "communication"; prompt: string; options: string[] }[];
  wordForms: { sentence: string; base: string; answer: string }[];
  rewrites: { sentence: string; start: string; answer: string }[];
  reorder: string[];
  notices: SecondaryPassage[];
  clozes: SecondaryPassage[];
  readings: SecondaryPassage[];
  arranges: { kind: string; lines: string[] }[];
  talks: { intro: string; turns: ListeningTurn[]; questions: PassageQuestion[] }[];
  monologues: {
    intro: string;
    turns: ListeningTurn[];
    statements: { text: string; isTrue: boolean }[];
  }[];
  writing: { prompt: string; hints: string[]; model: string }[];
  speaking: { topic: string; questions: string[] }[];
}

export interface CurriculumUnit {
  id: string;
  bookId: BookSeriesId;
  grade: GradeLevel;
  semester: Semester;
  unitNumber: number;
  title: string;
  topicVi: string;
  phonicsFocus?: string[];
  vocabulary: VocabItem[];
  patterns: SentencePattern[];
  /** Chỉ có ở lớp 6 trở lên */
  secondary?: SecondaryBank;
}

export interface BookSeriesMeta {
  id: BookSeriesId;
  name: string;
  shortName: string;
  publisher: string;
  regionNote: string;
  characters: CharacterProfile[];
}

export type ExerciseType =
  | "unit-theory"
  | "handwriting-trace"
  | "listen-number"
  | "listen-tick-cross"
  | "listen-write"
  | "missing-letter"
  | "unscramble-letters"
  | "look-write-word"
  | "odd-one-out"
  | "word-categorize"
  | "picture-word-match"
  | "mcq"
  | "speech-bubble"
  | "look-tick-cross"
  | "dialogue-complete"
  | "reading-cloze"
  | "reading-tf"
  | "reading-mcq"
  | "reorder-words"
  | "error-correction"
  | "translate-vi-en"
  | "speaking-cues"
  // Dạng bài cấp 2
  | "listen-mcq"
  | "listen-tf"
  | "pronunciation"
  | "notice-cloze"
  | "cloze-mcq"
  | "arrange-text"
  | "word-form"
  | "sentence-rewrite"
  | "writing-paragraph"
  | "speaking-topic";

export type SkillPart = "THEORY" | "LISTENING" | "READING_WRITING" | "SPEAKING";

export interface SpeechBubbleVisual {
  speakerLeft: string;
  speakerRight?: string;
  bubbleLeft?: string;
  bubbleRight?: string;
  blankSide?: "left" | "right";
}

export interface QuestionItem {
  id: string;
  number: number;
  prompt: string;
  subPrompt?: string;
  options?: string[]; // e.g., ["Hello", "Goodbye", "Fine"]
  matchRight?: string; // for 2-column matching
  visualKey?: string; // lookup key in SVG clipart / ComfyUI cache bank
  imageUrl?: string; // resolved custom or ComfyUI generated PNG URL
  imagePrompt?: string; // prompt for ComfyUI regeneration
  speechBubble?: SpeechBubbleVisual;
  listeningScriptLine?: string;
  speakerVoice?: "narrator" | "boy" | "girl" | "woman" | "man";
  answer: string;
  explanation?: string;
  /** Lời giải thích giáo viên tự sửa, thay cho lời app tự soạn */
  explanationEdited?: string;
  level?: CognitiveLevel;
  isExample?: boolean;
}

export interface CategorizeColumn {
  title: string;
  category: VocabCategory;
  expectedWords: string[];
}

export interface TheoryRowVocab {
  /** Cấp 2: chia bảng từ theo Unit */
  unitTitle?: string;
  stt: number;
  word: string;
  phonics?: string;
  /** Từ loại, chỉ có ở cấp 2 */
  pos?: string;
  meaningVi: string;
  visualKey?: string;
}

export interface TheoryRowPattern {
  /** Unit của mẫu câu, để chia bảng theo từng Unit */
  unitTitle?: string;
  pattern: string;
  usageVi: string;
  exampleEn: string;
  exampleVi: string;
}

export interface ExamExercise {
  id: string;
  part: SkillPart;
  exerciseNumber: number;
  type: ExerciseType;
  badgeColor: string; // e.g. "#ef4444", "#16a34a", "#f97316", "#8b5cf6", "#2563eb", "#0d9488"
  title: string; // e.g. "Choose the correct answer."
  instruction: string; // e.g. "(Circle A, B or C.)"
  pointsPerItem: number;
  wordBank?: string[];
  readingPassage?: string;
  passageTitle?: string;
  dialogueSpeakerA?: string;
  dialogueSpeakerB?: string;
  categorizeColumns?: CategorizeColumn[];
  theoryUnitTitle?: string;
  theoryVocab?: TheoryRowVocab[];
  theoryPatterns?: TheoryRowPattern[];
  listeningFullScript?: string;
  listeningAudioUrl?: string;
  /** Bài nghe cả đoạn (cấp 2): từng lượt lời của đoạn */
  listeningTurns?: ListeningTurn[];
  items: QuestionItem[];
}

export interface ExamBranding {
  authorCredit: string; // Defaults to "Ms Thư - English"
  schoolName: string;
  examTitle: string;
  examSubtitle: string;
  variantLabel: string; // e.g., "Test 1", "Test 2", "Mã đề 01"
  durationMinutes: number;
  totalScore: number;
  semesterLabel: string;
  academicYear: string;
  showCornerCredit: boolean;
  showScoreBox: boolean;
  showExampleRow: boolean;
  audioQrUrl?: string;
}

export interface GeneratedExam {
  id: string;
  ownerId?: string;
  createdAt: string;
  updatedAt: string;
  bookId: BookSeriesId;
  bookName: string;
  grade: GradeLevel;
  semester: Semester;
  unitIds: string[];
  examType: ExamType;
  theme: ExamThemeId;
  /** Chỗ người dùng ép sang trang mới (id bài, hoặc id bài + ":patterns") */
  pageBreaks?: string[];
  branding: ExamBranding;
  exercises: ExamExercise[];
}

export type UserRole = "ADMIN" | "TEACHER" | "TRIAL";

export interface AppUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  planName: string;
  monthlyQuota: number;
  usedThisMonth: number;
  defaultAuthorCredit: string;
  defaultSchoolName: string;
  isActive: boolean;
  createdAt: string;
}

export interface SystemSettings {
  llmProvider: "builtin" | "gemini" | "openai-compatible";
  llmBaseUrl: string;
  llmApiKey: string;
  llmModel: string;
  comfyEnabled: boolean;
  comfyUrl: string;
  comfyModelMode: "qimg" | "flux";
  voiceStudioEnabled: boolean;
  voiceStudioUrl: string;
  voiceStudioModel: string;
  voiceStudioVoiceNarrator: string;
  voiceStudioVoiceBoy: string;
  voiceStudioVoiceGirl: string;
  edgeTtsFallback: boolean;
  defaultBrandingCredit: string;
}
