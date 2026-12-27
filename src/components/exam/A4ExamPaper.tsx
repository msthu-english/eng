"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Volume2 } from "lucide-react";
import { ExamIllustration } from "@/components/exam/ExamIllustration";
import { HandwritingPaper, HandwritingRows } from "@/components/exam/HandwritingPaper";
import { ExerciseFrame, PaperHeader } from "@/components/exam/paper-layouts";
import { getExamTheme } from "@/lib/exam-themes";
import {
  buildVocabSvg,
  resolveStaticCartoonWebpUrl,
  svgToDataUri,
} from "@/lib/media/svg-clipart";
import { explainKey } from "@/lib/explain/key";
import type {
  ExamExercise,
  ExerciseType,
  GeneratedExam,
  QuestionItem,
} from "@/types/exam";

interface A4ExamPaperProps {
  exam: GeneratedExam;
  editMode: boolean;
  showAnswerKeySheet: boolean;
  /** Lời giải thích theo câu, có thì in cùng đáp án */
  explanations?: Map<string, string> | null;
  isTrialWatermark?: boolean;
  /** Chỉ admin được sửa tên ở góc đề và chân trang */
  canEditCredit?: boolean;
  synthesizingExId?: string | null;
  onUpdateExam: (updated: GeneratedExam) => void;
  onRequestComfyRender?: (item: QuestionItem) => void;
  onRequestExerciseAudio?: (exercise: ExamExercise) => void;
}

/** Bài có tranh hoặc bảng cần trọn bề ngang trang. */
const WIDE_TYPES = new Set<ExerciseType>([
  "unit-theory",
  "handwriting-trace",
  "listen-number",
  "listen-tick-cross",
  "missing-letter",
  "unscramble-letters",
  "look-write-word",
  "word-categorize",
  "speaking-cues",
  "speech-bubble",
  "translate-vi-en",
  "listen-mcq",
  "listen-tf",
  "pronunciation",
  "notice-cloze",
  "cloze-mcq",
  "arrange-text",
  "word-form",
  "sentence-rewrite",
  "writing-paragraph",
  "speaking-topic",
]);

/** Dạng bài mỗi câu chiếm trọn một dòng, không chia hai cột. */
const SINGLE_COLUMN_TYPES = new Set<ExerciseType>([
  "notice-cloze",
  "cloze-mcq",
  "word-form",
  "sentence-rewrite",
  "writing-paragraph",
]);

const PICTURE_GRID_TYPES = new Set<ExerciseType>([
  "listen-number",
  "listen-tick-cross",
  "missing-letter",
  "unscramble-letters",
  "look-write-word",
]);

/** Hai bài hẹp đứng cạnh nhau thì chia đôi trang; bài hẹp lẻ loi được giãn hết trang. */
function findWideExercises(exercises: ExamExercise[], fullIds?: Map<string, string>): Set<string> {
  const needsFullWidth = (ex: ExamExercise) => fullIds?.has(ex.id) || isWideExercise(ex);
  const wide = new Set<string>();
  for (let i = 0; i < exercises.length; i++) {
    const ex = exercises[i];
    const next = exercises[i + 1];
    if (needsFullWidth(ex)) {
      wide.add(ex.id);
    } else if (next && !needsFullWidth(next)) {
      i++;
    } else {
      wide.add(ex.id);
    }
  }
  return wide;
}

const PART_NAMES: Record<string, string> = {
  LISTENING: "LISTENING",
  READING_WRITING: "READING AND WRITING",
  SPEAKING: "SPEAKING",
};

/** Bài mở đầu mỗi phần thi, kèm tên phần (chỉ dùng cho mẫu kiểu TOEIC, IELTS). */
function findPartHeadings(exercises: ExamExercise[], suffix: string): Map<string, string> {
  const out = new Map<string, string>();
  exercises.forEach((ex, i) => {
    const name = PART_NAMES[ex.part];
    if (name && ex.part !== exercises[i - 1]?.part) out.set(ex.id, name + suffix);
  });
  return out;
}

function questionRange(ex: ExamExercise): string {
  return `${ex.items[0].number}–${ex.items[ex.items.length - 1].number}`;
}

function isWideExercise(ex: ExamExercise): boolean {
  return WIDE_TYPES.has(ex.type) || (ex.readingPassage?.length ?? 0) > 180;
}

/** Số cột đáp án theo chữ dài nhất, để chữ không đè lên ô bên cạnh. */
function optionColumns(options: string[], narrow: boolean): string {
  const longest = Math.max(...options.map((o) => o.length));
  if (longest > 16) return "grid-cols-1";
  if (options.length <= 3) return longest <= (narrow ? 6 : 9) ? "grid-cols-3" : "grid-cols-2";
  return longest <= 5 && !narrow ? "grid-cols-4" : "grid-cols-2";
}

/** [..] trong câu phát âm là phần gạch chân. */
function withUnderline(text: string): React.ReactNode {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? <u key={i} className="underline-offset-2">{part.slice(1, -1)}</u> : part
  );
}

function OptionGrid({
  options,
  narrow = false,
  across = false,
}: {
  options: string[];
  narrow?: boolean;
  across?: boolean;
}) {
  const columns = across ? "grid-cols-4" : optionColumns(options, narrow);
  return (
    <div className={`${across ? "" : "mt-1 paper-options"} grid ${columns} gap-x-2 gap-y-1`}>
      {options.map((opt, idx) => (
        <div key={idx} className="flex items-baseline gap-1.5">
          <span className="paper-letter inline-flex items-center justify-center w-5 h-5 rounded-full border-[1.5px] border-ink/45 text-[11px] font-bold shrink-0">
            {"ABCD"[idx]}
          </span>
          <span className="min-w-0">{withUnderline(opt)}</span>
        </div>
      ))}
    </div>
  );
}

/** Chuỗi gạch dưới thành một dòng kẻ liền. */
function withBlanks(text: string): React.ReactNode {
  if (!/_{3,}/.test(text)) return text;
  // Dấu câu đi liền chỗ trống, không rớt xuống dòng một mình
  return text.split(/(_{3,}[.,!?]?)/).map((part, i) =>
    /^_{3,}/.test(part) ? (
      <span key={i} className="whitespace-nowrap">
        <span className="inline-block w-20 border-b-[1.5px] border-ink/60 align-baseline" />
        {part.replace(/_/g, "")}
      </span>
    ) : (
      part
    )
  );
}

function Editable({
  edit,
  value,
  onChange,
  className = "",
}: {
  edit: boolean;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  if (!edit) return <>{withBlanks(value)}</>;
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full min-w-0 bg-white/70 border-b border-dashed border-brand px-1 ${className}`}
    />
  );
}

/** Lời giải thích dưới đáp án; khi sửa đề thì sửa được, xóa hết chữ là bỏ lời giải thích của câu đó. */
function Explanation({ edit, text, onChange }: { edit: boolean; text: string; onChange: (text: string) => void }) {
  if (!edit) return text ? <p className="text-ink/85 whitespace-pre-line">{text}</p> : null;
  return (
    <textarea
      value={text}
      rows={2}
      aria-label="Lời giải thích"
      placeholder="Thêm lời giải thích"
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-white/70 border-b border-dashed border-brand px-1 resize-y field-sizing-content"
    />
  );
}

/** Dòng kẻ để học sinh viết. */
function WritingLine({ className = "" }: { className?: string }) {
  return <div className={`border-b-[1.5px] border-ink/35 h-6 ${className}`} />;
}

function AnswerBox() {
  return <div className="w-9 h-8 rounded-lg border-2 border-ink/60 bg-white shrink-0" />;
}

function ItemNumber({ children }: { children: React.ReactNode }) {
  return <span className="font-bold text-ink shrink-0 min-w-[1.4em]">{children}</span>;
}

export function A4ExamPaper({
  exam,
  editMode,
  showAnswerKeySheet,
  explanations = null,
  isTrialWatermark = false,
  canEditCredit = false,
  synthesizingExId = null,
  onUpdateExam,
  onRequestComfyRender,
  onRequestExerciseAudio,
}: A4ExamPaperProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const { branding } = exam;

  useEffect(() => {
    const url = branding.audioQrUrl?.trim();
    if (!url) {
      setQrDataUrl("");
      return;
    }
    QRCode.toDataURL(url, { width: 168, margin: 1 })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [branding.audioQrUrl]);

  const credit = branding.authorCredit || "Ms Thư - English";

  const updateBranding = (patch: Partial<GeneratedExam["branding"]>) => {
    onUpdateExam({ ...exam, branding: { ...branding, ...patch } });
  };

  const updateExercise = (exerciseId: string, patch: Partial<ExamExercise>) => {
    onUpdateExam({
      ...exam,
      exercises: exam.exercises.map((ex) =>
        ex.id !== exerciseId ? ex : { ...ex, ...patch }
      ),
    });
  };

  const updateItem = (
    exerciseId: string,
    itemId: string,
    patch: Partial<QuestionItem>
  ) => {
    onUpdateExam({
      ...exam,
      exercises: exam.exercises.map((ex) =>
        ex.id !== exerciseId
          ? ex
          : {
              ...ex,
              items: ex.items.map((it) =>
                it.id !== itemId ? it : { ...it, ...patch }
              ),
            }
      ),
    });
  };

  if (exam.examType === "handwriting") {
    return <HandwritingPaper exam={exam} editMode={editMode} onUpdateExam={onUpdateExam} />;
  }

  // Đề cương chỉ có tựa đề, lớp, Unit, chương trình: không mã đề, thời gian, ô điểm
  const isOutline = exam.examType === "review-outline";
  const { layout } = getExamTheme(exam.theme);
  const isToeic = layout === "toeic";
  const isIelts = layout === "ielts";
  const partHeadings =
    isToeic || isIelts ? findPartHeadings(exam.exercises, isToeic ? " TEST" : "") : undefined;
  const wideIds = findWideExercises(exam.exercises, partHeadings);
  const listeningExercises = exam.exercises.filter((e) => e.part === "LISTENING");

  return (
    <div className="space-y-8" data-paper-theme={getExamTheme(exam.theme).id}>
      <div className="a4-page rounded-2xl p-7 text-[13px] leading-snug text-ink">
        {isTrialWatermark && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-20">
            <span className="-rotate-35 text-6xl font-display font-extrabold text-ink/7 uppercase select-none">
              {credit} • DEMO
            </span>
          </div>
        )}

        <div className="min-h-[calc(291mm-2*var(--page-margin,8mm))] flex flex-col relative">
          <PaperHeader
            layout={layout}
            isOutline={isOutline}
            showCorner={branding.showCornerCredit}
            showScore={branding.showScoreBox}
            variant={branding.variantLabel}
            minutes={branding.durationMinutes}
            total={branding.totalScore}
            qr={qrDataUrl}
            school={
              branding.schoolName ? (
                <Editable
                  edit={editMode}
                  value={branding.schoolName}
                  onChange={(schoolName) => updateBranding({ schoolName })}
                />
              ) : (
                branding.academicYear
              )
            }
            credit={
              <Editable
                edit={editMode && canEditCredit}
                value={editMode && canEditCredit ? branding.authorCredit : credit}
                onChange={(authorCredit) => updateBranding({ authorCredit })}
                className="text-right"
              />
            }
            titleText={editMode ? undefined : branding.examTitle}
            title={
              <Editable
                edit={editMode}
                value={branding.examTitle}
                onChange={(examTitle) => updateBranding({ examTitle })}
              />
            }
            subtitle={
              <Editable
                edit={editMode}
                value={branding.examSubtitle}
                onChange={(examSubtitle) => updateBranding({ examSubtitle })}
              />
            }
          />

          <div className="grid grid-cols-2 gap-x-6 gap-y-5 mt-5 items-start flex-1 content-start paper-sections">
            {exam.exercises.map((ex) => (
              <section
                key={ex.id}
                data-break-id={ex.id}
                className={`min-w-0 ${ex.type === "unit-theory" ? "" : "avoid-break"} ${
                  wideIds.has(ex.id) ? "col-span-2" : "paper-half"
                } ${
                  exam.pageBreaks?.includes(ex.id) ? "force-break" : ""
                }`}
              >
                <ExerciseFrame
                  themeId={exam.theme}
                  number={ex.exerciseNumber}
                  title={
                    <Editable
                      edit={editMode}
                      value={ex.title}
                      onChange={(title) => updateExercise(ex.id, { title })}
                    />
                  }
                  instruction={ex.instruction.replace(/^\(|\)$/g, "")}
                  fill={!wideIds.has(ex.id)}
                  partHeading={partHeadings?.get(ex.id)}
                  range={ex.items.length > 1 ? `Questions ${questionRange(ex)}` : undefined}
                  audio={
                    ex.part === "LISTENING" || ex.type === "dialogue-complete" ? (
                      <ExerciseAudio
                        ex={ex}
                        isSynthesizing={synthesizingExId === ex.id}
                        onRequestAudio={onRequestExerciseAudio}
                      />
                    ) : null
                  }
                >

                {branding.showExampleRow &&
                  ex.items.length > 0 &&
                  ex.type !== "unit-theory" &&
                  ex.type !== "speaking-cues" && (
                    <div className="mb-2 px-3 py-1.5 rounded-xl bg-brand-soft">
                      <strong>Example (0):</strong> {ex.items[0].prompt} &rarr;{" "}
                      <strong className="underline">{ex.items[0].answer}</strong>
                    </div>
                  )}

                {ex.wordBank && ex.wordBank.length > 0 && (
                  <div className="paper-bank mb-3 px-4 py-2 rounded-2xl bg-sun/30 font-bold flex flex-wrap justify-center gap-x-6 gap-y-1">
                    {ex.wordBank.map((w, idx) => (
                      <span key={`${w}-${idx}`}>{w}</span>
                    ))}
                  </div>
                )}

                {(isToeic || isIelts) && ex.readingPassage && ex.items.length > 1 && (
                  <p className={isToeic ? "font-bold mb-1.5" : "mb-1.5"}>
                    {isToeic
                      ? `Questions ${questionRange(ex)} refer to the following text.`
                      : `Read the text below and answer Questions ${questionRange(ex)}.`}
                  </p>
                )}

                {ex.readingPassage && (
                  <div className="paper-passage mb-3 px-4 py-3 rounded-2xl bg-brand-soft text-[14px] leading-relaxed whitespace-pre-line">
                    {ex.passageTitle && (
                      <div className="font-display font-bold text-center text-[15px]">{ex.passageTitle}</div>
                    )}
                    {editMode ? (
                      <textarea
                        value={ex.readingPassage}
                        onChange={(e) =>
                          updateExercise(ex.id, { readingPassage: e.target.value })
                        }
                        rows={4}
                        className="w-full bg-white p-2 rounded-lg border border-brand/40"
                      />
                    ) : (
                      withBlanks(ex.readingPassage)
                    )}
                  </div>
                )}

                <ExerciseBody
                  ex={ex}
                  themeId={exam.theme}
                  wide={wideIds.has(ex.id)}
                  editMode={editMode}
                  pageBreaks={exam.pageBreaks}
                  onItemChange={(itemId, patch) => updateItem(ex.id, itemId, patch)}
                  onRequestComfyRender={onRequestComfyRender}
                />
                </ExerciseFrame>
              </section>
            ))}
          </div>

          <footer className="mt-6 pt-2.5 border-t-2 border-sun flex items-center justify-between text-[12px] font-semibold">
            <span>
              {exam.bookName}, Grade {exam.grade}
            </span>
            <span className="font-display font-bold text-[15px] text-coral">
              {partHeadings && !isOutline ? "This is the end of the test." : "Good luck!"}
            </span>
            {branding.showCornerCredit && <span>{credit}</span>}
          </footer>
        </div>
      </div>

      {showAnswerKeySheet && (
        <div className="a4-page page-break-before rounded-2xl p-7 text-[13px] leading-snug text-ink">
          <header className="rounded-3xl bg-brand text-white px-6 py-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-display font-extrabold text-[24px] leading-tight">
                {explanations ? "Đáp án, giải thích và lời bài nghe" : "Đáp án và lời bài nghe"}
              </h2>
              <p className="font-semibold text-white/90">
                {branding.examTitle}, {branding.examSubtitle}
              </p>
            </div>
            <div className="text-right shrink-0 font-semibold">
              <div className="font-display font-bold text-[17px] text-sun">
                {!isOutline && branding.variantLabel}
              </div>
              {credit}
            </div>
          </header>

          {listeningExercises.length > 0 && (
            <section className="mt-5">
              <h3 className="font-display font-bold text-[18px] mb-1">
                Listening script (read twice)
              </h3>
              {listeningExercises.map((ex) => (
                <div
                  key={ex.id}
                  className="grid grid-cols-[9rem_1fr] gap-4 py-2.5 border-t border-ink/15 avoid-break"
                >
                  <div>
                    <div className="font-bold">Exercise {ex.exerciseNumber}</div>
                    <div className="text-[12px] text-ink/70">{ex.title}</div>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed">
                    {ex.listeningFullScript}
                  </div>
                </div>
              ))}
            </section>
          )}

          <section className="mt-5">
            <h3 className="font-display font-bold text-[18px] mb-2">Answer key</h3>
            <div className={explanations ? "" : "columns-2 gap-4"}>
              {exam.exercises
                .filter((e) => e.type !== "unit-theory")
                .map((ex) => (
                  <div
                    key={ex.id}
                    className={`mb-4 rounded-2xl bg-brand-soft px-4 py-3 ${explanations ? "paper-frame" : "avoid-break"}`}
                  >
                    <div className="font-bold mb-1.5 break-after-avoid">
                      {ex.exerciseNumber}. {ex.title}
                    </div>
                    <div
                      className={
                        explanations
                          ? "space-y-2"
                          : ex.items.some((it) => it.answer.length > 18)
                          ? "space-y-1"
                          : "grid grid-cols-2 gap-x-3 gap-y-1"
                      }
                    >
                      {ex.items.map((it) => (
                        <div key={it.id} className="flex items-baseline gap-1.5 avoid-break">
                          <span className="text-ink/65 shrink-0">{it.number}.</span>
                          <div className="min-w-0 flex-1">
                            <span className="font-bold text-brand">
                              <Editable
                                edit={editMode}
                                value={it.answer}
                                onChange={(answer) => updateItem(ex.id, it.id, { answer })}
                              />
                            </span>
                            {explanations && (
                              <Explanation
                                edit={editMode}
                                text={explanations.get(explainKey(ex.id, it.id)) ?? ""}
                                onChange={(explanationEdited) => updateItem(ex.id, it.id, { explanationEdited })}
                              />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </section>

          <footer className="mt-4 pt-2 border-t-2 border-sun flex justify-between text-[12px] font-semibold">
            <span>
              Tài liệu kiểm tra đánh giá Tiếng Anh{" "}
              {exam.grade >= 10
                ? `THPT (Lớp ${exam.grade})`
                : exam.grade >= 6
                ? `THCS (Lớp ${exam.grade})`
                : "Tiểu học (Lớp 1–5)"}
            </span>
            <span>Nguồn: {credit}</span>
          </footer>
        </div>
      )}
    </div>
  );
}

function ExerciseAudio({
  ex,
  isSynthesizing,
  onRequestAudio,
}: {
  ex: ExamExercise;
  isSynthesizing: boolean;
  onRequestAudio?: (exercise: ExamExercise) => void;
}) {
  return (
    <div className="no-print shrink-0">
      {ex.listeningAudioUrl ? (
        <div className="flex items-center gap-2">
          <audio controls src={ex.listeningAudioUrl} className="h-8 w-40" />
          <a
            href={ex.listeningAudioUrl}
            download={`Audio_Bai_${ex.exerciseNumber}_MsThu.wav`}
            title="Tải file nghe .wav về máy"
            className="font-semibold text-brand hover:underline"
          >
            Tải
          </a>
        </div>
      ) : (
        onRequestAudio && (
          <button
            type="button"
            disabled={isSynthesizing}
            onClick={() => onRequestAudio(ex)}
            title="Tạo file nghe đọc 2 lần"
            className="min-h-9 px-2.5 rounded-xl text-brand hover:bg-brand-soft font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Volume2 className="w-4 h-4" />
            {isSynthesizing ? "Đang tạo..." : "Nghe"}
          </button>
        )
      )}
    </div>
  );
}

interface ExerciseBodyProps {
  pageBreaks?: string[];
  ex: ExamExercise;
  themeId?: string;
  wide: boolean;
  editMode: boolean;
  onItemChange: (itemId: string, patch: Partial<QuestionItem>) => void;
  onRequestComfyRender?: (item: QuestionItem) => void;
}

function ExerciseBody({
  ex,
  themeId,
  wide,
  editMode,
  pageBreaks,
  onItemChange,
  onRequestComfyRender,
}: ExerciseBodyProps) {
  const picture = (item: QuestionItem, sizeClass?: string) => (
    <ExamIllustration
      item={item}
      sizeClass={sizeClass}
      editMode={editMode}
      onRequestComfyRender={onRequestComfyRender}
    />
  );
  const promptOf = (item: QuestionItem, className?: string) => (
    <Editable
      edit={editMode}
      value={item.prompt}
      onChange={(prompt) => onItemChange(item.id, { prompt })}
      className={className}
    />
  );

  // Học sinh viết thẳng vào chỗ trống trong đoạn văn
  if (ex.type === "reading-cloze" && ex.readingPassage?.includes("(1) _")) return null;
  if (ex.type === "unit-theory") return <TheoryBody ex={ex} pageBreaks={pageBreaks} />;
  if (ex.type === "handwriting-trace") {
    return (
      <HandwritingRows
        ex={ex}
        themeId={themeId}
        editMode={editMode}
        onWordChange={(i, word) => onItemChange(ex.items[i].id, { prompt: word, answer: word })}
      />
    );
  }

  if (PICTURE_GRID_TYPES.has(ex.type)) {
    const listening = ex.type === "listen-number" || ex.type === "listen-tick-cross";
    const columns =
      ex.items.length % 5 === 0
        ? "grid-cols-5"
        : ex.items.length % 4 === 0
        ? "grid-cols-4"
        : "grid-cols-6";
    return (
      <div className={`grid ${columns} gap-x-3 gap-y-4`}>
        {ex.items.map((it) => (
          <div key={it.id} className="flex flex-col items-center text-center avoid-break">
            <div className="relative w-full flex justify-center">
              <span className="absolute left-0 top-0 font-bold">
                {ex.type === "listen-number" ? it.prompt : `${it.number}.`}
              </span>
              {picture(it, "w-24 h-24")}
            </div>
            {listening ? (
              <div className="mt-1.5">
                <AnswerBox />
              </div>
            ) : (
              <>
                {ex.type !== "look-write-word" && (
                  <div className="mt-1 font-bold text-[15px] w-full">
                    {promptOf(it, "text-center")}
                  </div>
                )}
                {ex.type !== "missing-letter" && <WritingLine className="w-full" />}
              </>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (ex.type === "word-categorize" && ex.categorizeColumns) {
    return (
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: `repeat(${ex.categorizeColumns.length}, minmax(0, 1fr))`,
        }}
      >
        {ex.categorizeColumns.map((c) => (
          <div key={c.title} className="rounded-2xl border-2 border-brand/25 overflow-hidden">
            <div className="bg-brand-soft text-center font-bold py-1.5">{c.title}</div>
            <div className="px-4 pb-4">
              {Array.from({ length: Math.max(3, c.expectedWords.length) }, (_, i) => (
                <WritingLine key={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ex.type === "picture-word-match") {
    return (
      <div>
        <div className="grid grid-cols-2 gap-x-10">
          {ex.items.map((it) => (
            <React.Fragment key={it.id}>
              <div className="flex items-center gap-2 py-1.5 min-h-12">
                <ItemNumber>{it.number}.</ItemNumber>
                {it.visualKey && picture(it, "w-12 h-12 shrink-0")}
                <span className="flex-1 min-w-0">{it.prompt}</span>
                <span className="w-2.5 h-2.5 rounded-full border-2 border-ink/60 shrink-0" />
              </div>
              <div className="flex items-center gap-2.5 py-1.5 min-h-12">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-ink/60 shrink-0" />
                <span className="flex-1 min-w-0">{it.matchRight}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-bold">
          {ex.items.map((it) => (
            <span key={it.id}>{it.number} &rarr; _____</span>
          ))}
        </div>
      </div>
    );
  }

  if (ex.type === "speaking-cues") {
    return (
      <div className="grid grid-cols-2 gap-x-6">
        {ex.items.map((it) => (
          <div
            key={it.id}
            className="flex items-center gap-3 py-1.5 border-b border-ink/12 avoid-break"
          >
            <ItemNumber>{it.number}.</ItemNumber>
            {picture(it, "w-16 h-16 shrink-0")}
            <span className="flex-1 min-w-0 font-semibold">{promptOf(it)}</span>
          </div>
        ))}
      </div>
    );
  }

  // Đề lưu từ trước có thể còn bài bong bóng thoại; bài mới là nhìn tranh viết câu
  const isLookWrite = ex.type === "speech-bubble" && !ex.items.some((it) => it.speechBubble);
  if (ex.type === "speech-bubble" && !isLookWrite) {
    return (
      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
        {ex.items.map((it) => (
          <div key={it.id} className="flex items-start gap-1 avoid-break">
            <ItemNumber>{it.number}.</ItemNumber>
            <div className="flex-1 min-w-0">
              {picture(it)}
              <div className="flex items-end gap-2 mt-1 font-semibold">
                <span className={editMode ? "flex-1" : "shrink-0"}>
                  {editMode ? promptOf(it) : it.prompt.replace(/\s*_{3,}\s*$/, "")}
                </span>
                <WritingLine className="flex-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ex.type === "translate-vi-en" || isLookWrite) {
    return (
      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
        {ex.items.map((it) => (
          <div key={it.id} className="flex items-center gap-3 avoid-break">
            {picture(it, "w-20 h-20 shrink-0")}
            <div className="flex-1 min-w-0">
              <div className="font-semibold">
                {it.number}. {promptOf(it)}
              </div>
              <WritingLine />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ex.type === "notice-cloze" || ex.type === "cloze-mcq") {
    return (
      <div>
        {ex.items.map((it) => (
          <div
            key={it.id}
            className="py-1.5 border-b border-ink/12 avoid-break flex items-baseline gap-2"
          >
            <ItemNumber>{it.number}.</ItemNumber>
            <div className="flex-1 min-w-0">
              <OptionGrid options={it.options || []} across />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ex.type === "sentence-rewrite") {
    return (
      <div>
        {ex.items.map((it) => (
          <div key={it.id} className="py-1.5 avoid-break">
            <div className="flex gap-2 font-semibold">
              <ItemNumber>{it.number}.</ItemNumber>
              <span className="flex-1 min-w-0">{promptOf(it)}</span>
            </div>
            <div className="flex items-end gap-2 pl-[1.9em] mt-1">
              <span className="shrink-0">&rarr; {it.subPrompt}</span>
              <WritingLine className="flex-1" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (ex.type === "writing-paragraph") {
    return (
      <div>
        {ex.items.map((it) => (
          <div key={it.id}>
            <div className="font-semibold">{promptOf(it)}</div>
            <div className="whitespace-pre-line mt-1">{it.subPrompt}</div>
            {Array.from({ length: 7 }, (_, i) => (
              <WritingLine key={i} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  const isTopic = ex.type === "arrange-text" || ex.type === "speaking-topic";
  return (
    <div className={wide && !SINGLE_COLUMN_TYPES.has(ex.type) ? "paper-cols grid grid-cols-2 gap-x-6" : ""}>
      {ex.items.map((it) => ex.type === "mcq" && it.visualKey ? (
        <div
          key={it.id}
          className="py-1.5 border-b border-ink/12 avoid-break flex items-center gap-2"
        >
          <ItemNumber>{it.number}.</ItemNumber>
          {picture(it, "w-14 h-14 shrink-0")}
          <div className="flex-1 min-w-0">
            <div className="whitespace-pre-line font-semibold">{promptOf(it)}</div>
            <OptionGrid options={it.options || []} narrow />
          </div>
        </div>
      ) : (
        <div key={it.id} className="py-2 border-b border-ink/12 avoid-break">
          <div className={`flex ${isTopic ? "items-start" : "items-center"} gap-2`}>
            <ItemNumber>{it.number}.</ItemNumber>
            {ex.type === "look-tick-cross" && picture(it, "w-16 h-16 shrink-0")}
            <div className="whitespace-pre-line flex-1 min-w-0 font-semibold">
              {promptOf(it)}
              {it.subPrompt && (
                <div className={isTopic ? "font-normal" : ""}>
                  {withBlanks(it.subPrompt)}
                </div>
              )}
            </div>
            {ex.type === "look-tick-cross" && <AnswerBox />}
            {(ex.type === "reading-tf" || ex.type === "listen-tf") && (
              <div className="flex gap-1.5 shrink-0 font-bold">
                {["True", "False"].map((label) => (
                  <span key={label} className="px-2.5 py-0.5 rounded-full border-[1.5px] border-ink/45">
                    {label}
                  </span>
                ))}
              </div>
            )}
            {ex.type === "reading-cloze" && <WritingLine className="w-32 shrink-0" />}
          </div>

          {it.options && it.options.length > 0 && (
            <div className="mt-1.5 pl-[1.9em]">
              <OptionGrid options={it.options} />
            </div>
          )}

          {(ex.type === "reorder-words" || ex.type === "error-correction") && (
            <WritingLine className="ml-[1.9em]" />
          )}
        </div>
      ))}
    </div>
  );
}

function TheoryBody({ ex, pageBreaks }: { ex: ExamExercise; pageBreaks?: string[] }) {
  const isSecondary = Boolean(ex.theoryVocab?.[0]?.pos);
  return (
    <div className="space-y-4">
      {isSecondary && (
        <div>
          <h4 className="font-bold text-[14px] mb-1">Vocabulary (từ vựng)</h4>
          {Array.from(new Set(ex.theoryVocab!.map((v) => v.unitTitle))).map((unitTitle) => (
            <div key={unitTitle} className="mb-3">
              <div className="font-display font-bold text-[13.5px] text-brand mb-1">{unitTitle}</div>
              <div className="grid grid-cols-2 gap-x-6">
                {ex.theoryVocab!
                  .filter((v) => v.unitTitle === unitTitle)
                  .map((v) => (
                    <div key={v.stt} className="py-1 border-b border-ink/12 avoid-break">
                      <strong className="text-brand">{v.word}</strong>{" "}
                      <span className="text-ink/70">
                        ({v.pos}) {v.phonics}
                      </span>{" "}
                      {v.meaningVi}
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {!isSecondary && ex.theoryVocab && ex.theoryVocab.length > 0 && (
        <div>
          <h4 className="font-bold text-[14px] mb-2">Vocabulary: {ex.theoryUnitTitle}</h4>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(165px,1fr))] gap-x-3 gap-y-3">
            {ex.theoryVocab.map((v) => (
              <div key={v.stt} className="flex items-center gap-2.5 min-w-0 avoid-break">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    resolveStaticCartoonWebpUrl(v.visualKey) ||
                    svgToDataUri(buildVocabSvg(v.visualKey || v.word))
                  }
                  alt=""
                  className="w-16 h-16 shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <div className="font-bold text-brand text-[14px] leading-tight">{v.word}</div>
                  <div className="text-[12px]">{v.meaningVi}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {ex.theoryPatterns && ex.theoryPatterns.length > 0 && (
        <div
          data-break-id={`${ex.id}:patterns`}
          className={pageBreaks?.includes(`${ex.id}:patterns`) ? "force-break" : ""}
        >
          <h4 className="font-bold text-[14px] mb-1.5">
            {isSecondary ? "Grammar (ngữ pháp trọng tâm)" : "Sentence patterns (mẫu câu trọng tâm)"}
          </h4>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-brand-soft text-left">
                {[isSecondary ? "Cấu trúc" : "Mẫu câu", "Cách dùng", "Ví dụ"].map((h) => (
                  <th key={h} className="px-3 py-1.5 font-bold first:rounded-l-xl last:rounded-r-xl">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ex.theoryPatterns.map((p, i, all) => (
                <React.Fragment key={i}>
                {p.unitTitle &&
                  new Set(all.map((x) => x.unitTitle)).size > 1 &&
                  p.unitTitle !== all[i - 1]?.unitTitle && (
                    <tr className="avoid-break break-after-avoid">
                      <td colSpan={3} className="px-3 pt-3 pb-1 font-display font-bold text-[13.5px] text-brand">
                        {p.unitTitle}
                      </td>
                    </tr>
                  )}
                <tr className="border-b border-ink/12 align-top avoid-break">
                  <td className="px-3 py-2 font-bold text-brand">{p.pattern}</td>
                  <td className="px-3 py-2">{p.usageVi}</td>
                  <td className="px-3 py-2">
                    <div className="font-semibold">{p.exampleEn}</div>
                    <div className="text-ink/70">{p.exampleVi}</div>
                  </td>
                </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
