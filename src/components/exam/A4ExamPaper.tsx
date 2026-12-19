"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Clock, Star, Volume2 } from "lucide-react";
import { ExamIllustration } from "@/components/exam/ExamIllustration";
import {
  buildVocabSvg,
  resolveCharacterPortrait,
  resolveStaticCartoonWebpUrl,
  svgToDataUri,
} from "@/lib/media/svg-clipart";
import type {
  ExamExercise,
  GeneratedExam,
  QuestionItem,
} from "@/types/exam";

interface A4ExamPaperProps {
  exam: GeneratedExam;
  editMode: boolean;
  showAnswerKeySheet: boolean;
  isTrialWatermark?: boolean;
  synthesizingExId?: string | null;
  onUpdateExam: (updated: GeneratedExam) => void;
  onRequestComfyRender?: (item: QuestionItem) => void;
  onRequestExerciseAudio?: (exercise: ExamExercise) => void;
}

export function A4ExamPaper({
  exam,
  editMode,
  showAnswerKeySheet,
  isTrialWatermark = false,
  synthesizingExId = null,
  onUpdateExam,
  onRequestComfyRender,
  onRequestExerciseAudio,
}: A4ExamPaperProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    const url = exam.branding.audioQrUrl?.trim();
    if (!url) {
      setQrDataUrl("");
      return;
    }
    QRCode.toDataURL(url, { width: 84, margin: 1 })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [exam.branding.audioQrUrl]);

  const credit = exam.branding.authorCredit || "Ms Thư - English";
  const theme = exam.theme;

  const updateBranding = (patch: Partial<GeneratedExam["branding"]>) => {
    onUpdateExam({
      ...exam,
      branding: { ...exam.branding, ...patch },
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

  const updateExercise = (exerciseId: string, patch: Partial<ExamExercise>) => {
    onUpdateExam({
      ...exam,
      exercises: exam.exercises.map((ex) =>
        ex.id !== exerciseId ? ex : { ...ex, ...patch }
      ),
    });
  };

  const isWideExercise = (ex: ExamExercise): boolean => {
    if (theme !== "vibrant-cards") return true;
    return (
      ex.type === "unit-theory" ||
      ex.type === "listen-number" ||
      ex.type === "listen-tick-cross" ||
      ex.type === "missing-letter" ||
      ex.type === "unscramble-letters" ||
      ex.type === "look-write-word" ||
      ex.type === "word-categorize" ||
      ex.type === "speaking-cues" ||
      Boolean(ex.readingPassage && ex.readingPassage.length > 180)
    );
  };

  const pageOuterClass =
    theme === "pastel-frame"
      ? "a4-page shadow-xl rounded-2xl p-5 bg-white"
      : theme === "navy-academic"
      ? "a4-page shadow-xl rounded-sm p-8 bg-white font-academic"
      : "a4-page shadow-xl rounded-lg p-6 bg-white";

  return (
    <div className="space-y-8">
      {/* MAIN STUDENT EXAM A4 SHEET */}
      <div className={pageOuterClass}>
        {isTrialWatermark && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-20">
            <span className="-rotate-35 text-6xl font-black text-slate-900/7 tracking-widest uppercase select-none">
              {credit} • DEMO
            </span>
          </div>
        )}

        {/* Inner Pastel Frame wrapper when theme === 'pastel-frame' */}
        <div
          className={
            theme === "pastel-frame"
              ? "border-4 border-purple-300 rounded-3xl p-5 relative ring-2 ring-purple-200 ring-offset-2 min-h-[275mm] flex flex-col justify-between"
              : "min-h-[275mm] flex flex-col justify-between relative"
          }
        >
          <div>
            {/* TOP CORNER SOURCE ATTRIBUTION ("Ms Thư - English") */}
            {exam.branding.showCornerCredit && (
              <div className="flex justify-between items-center mb-1.5 text-[11px]">
                <span className="text-slate-500 font-medium">
                  {exam.branding.schoolName ? (
                    editMode ? (
                      <input
                        value={exam.branding.schoolName}
                        onChange={(e) =>
                          updateBranding({ schoolName: e.target.value })
                        }
                        placeholder="Tên trường..."
                        className="border-b border-dashed border-indigo-400 bg-indigo-50/40 px-1 font-bold text-slate-700"
                      />
                    ) : (
                      <strong className="uppercase text-slate-700">
                        {exam.branding.schoolName}
                      </strong>
                    )
                  ) : (
                    <span>{exam.branding.academicYear}</span>
                  )}
                </span>

                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold tracking-tight ${
                    theme === "pastel-frame"
                      ? "bg-purple-100 text-purple-800 border border-purple-300"
                      : theme === "periodic-peach"
                      ? "bg-orange-100 text-orange-900 border border-orange-300"
                      : theme === "navy-academic"
                      ? "bg-slate-100 text-blue-950 border border-blue-900/30"
                      : "bg-amber-100 text-amber-900 border border-amber-300"
                  }`}
                >
                  <Star className="w-3 h-3 fill-current" />
                  {editMode ? (
                    <input
                      value={exam.branding.authorCredit}
                      onChange={(e) =>
                        updateBranding({ authorCredit: e.target.value })
                      }
                      className="bg-transparent border-b border-dashed border-amber-600 w-32 text-right font-bold focus:outline-none"
                    />
                  ) : (
                    <span>{credit}</span>
                  )}
                </div>
              </div>
            )}

            {/* THEME-SPECIFIC HEADER */}
            {renderExamHeader(exam, editMode, updateBranding, qrDataUrl)}

            {/* EXERCISES BODY */}
            <div
              className={
                theme === "vibrant-cards"
                  ? "grid grid-cols-2 gap-3.5 mt-3 items-start"
                  : "space-y-4 mt-4"
              }
            >
              {exam.exercises.map((ex, idx) => {
                const prevPart = idx > 0 ? exam.exercises[idx - 1].part : "";
                const showPartBanner =
                  theme === "periodic-peach" && ex.part !== prevPart;

                return (
                  <React.Fragment key={ex.id}>
                    {showPartBanner && (
                      <div className="col-span-2 mt-2 mb-1">
                        <div className="inline-block bg-[#FBD4A4] text-orange-950 font-extrabold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full border border-orange-300 shadow-2xs">
                          {ex.part === "LISTENING"
                            ? "PART I — LISTENING"
                            : ex.part === "READING_WRITING"
                            ? "PART II — READING AND WRITING"
                            : ex.part === "SPEAKING"
                            ? "PART III — SPEAKING"
                            : "PART 0 — VOCABULARY & SENTENCE PATTERNS"}
                        </div>
                      </div>
                    )}

                    <div
                      className={`${
                        isWideExercise(ex) ? "col-span-2" : "col-span-1"
                      } avoid-break`}
                    >
                      {renderExerciseCard(
                        exam,
                        ex,
                        editMode,
                        synthesizingExId === ex.id,
                        updateExercise,
                        updateItem,
                        onRequestComfyRender,
                        onRequestExerciseAudio
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* BOTTOM FOOTER + CORNER SOURCE CREDIT ("Ms Thư - English") */}
          <div className="mt-5 pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-amber-500 font-bold">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span className="text-slate-600">
                {exam.bookName} • Grade {exam.grade}
              </span>
            </div>

            {exam.branding.showScoreBox && theme === "vibrant-cards" && (
              <div className="px-4 py-1 rounded-full border-2 border-indigo-200 bg-indigo-50/70 font-extrabold text-indigo-950 text-xs">
                Total score: _________ / {exam.branding.totalScore}
              </div>
            )}

            <div className="flex items-center gap-3">
              <span className="font-extrabold text-rose-600 italic">
                Good luck!
              </span>
              {exam.branding.showCornerCredit && (
                <span className="font-bold text-slate-700 bg-slate-100 border border-slate-300 px-2.5 py-0.5 rounded-md">
                  {credit}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* OPTIONAL PAGE 2+: LISTENING TAPESCRIPT & TEACHER ANSWER KEY */}
      {showAnswerKeySheet && (
        <div className="a4-page page-break-before shadow-xl rounded-lg p-7 bg-white">
          <div className="flex items-center justify-between border-b-2 border-orange-300 pb-3 mb-4">
            <div>
              <span className="inline-block bg-orange-100 border border-orange-400 text-orange-900 font-bold text-xs px-3 py-0.5 rounded-full mb-1">
                {exam.branding.variantLabel} / Teacher Key
              </span>
              <h2 className="text-lg font-black text-orange-800 uppercase">
                LISTENING SCRIPT &amp; ANSWER KEY — {exam.branding.examTitle}
              </h2>
              <p className="text-xs text-slate-600 font-medium">
                {exam.branding.examSubtitle}
              </p>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-300 text-xs font-extrabold">
                <Star className="w-3.5 h-3.5 fill-current" />
                {credit}
              </span>
            </div>
          </div>

          {exam.exercises.some((e) => e.part === "LISTENING") && (
            <div className="mb-5 rounded-xl border-2 border-orange-200 bg-orange-50/40 p-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-orange-900 mb-2.5">
                PART I. LISTENING TAPESCRIPT (Read each part twice, slowly and clearly)
              </h3>
              <div className="space-y-3 text-xs">
                {exam.exercises
                  .filter((e) => e.part === "LISTENING")
                  .map((ex) => (
                    <div
                      key={ex.id}
                      className="grid grid-cols-12 gap-2 border-t border-orange-200/70 pt-2"
                    >
                      <div className="col-span-3 font-bold text-slate-800">
                        Exercise {ex.exerciseNumber}
                        <div className="text-[11px] font-normal text-slate-500">
                          {ex.title}
                        </div>
                      </div>
                      <div className="col-span-9 whitespace-pre-line text-slate-700 leading-relaxed">
                        {ex.listeningFullScript}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/30 p-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-emerald-900 mb-3">
              PART II. DETAILED ANSWER KEY
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              {exam.exercises
                .filter((e) => e.type !== "unit-theory")
                .map((ex) => (
                  <div
                    key={ex.id}
                    className="bg-white rounded-lg border border-emerald-200 p-3 avoid-break"
                  >
                    <div className="font-extrabold text-slate-800 mb-1.5">
                      Exercise {ex.exerciseNumber}. {ex.title}
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-slate-700">
                      {ex.items.map((it) => (
                        <div key={it.id} className="flex items-baseline gap-1.5">
                          <span className="font-bold text-slate-500">
                            {it.number}.
                          </span>
                          {editMode ? (
                            <input
                              value={it.answer}
                              onChange={(e) =>
                                updateItem(ex.id, it.id, {
                                  answer: e.target.value,
                                })
                              }
                              className="border-b border-dashed border-emerald-500 bg-emerald-50 px-1 font-bold text-emerald-900 w-full"
                            />
                          ) : (
                            <span className="font-bold text-emerald-800">
                              {it.answer}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="mt-6 pt-2 border-t border-slate-200 flex justify-between text-[11px] text-slate-500 font-semibold">
            <span>Tài liệu kiểm tra đánh giá Tiếng Anh Tiểu học (Lớp 1–5)</span>
            <span>Nguồn: {credit}</span>
          </div>
        </div>
      )}
    </div>
  );
}

function renderExamHeader(
  exam: GeneratedExam,
  editMode: boolean,
  updateBranding: (patch: Partial<GeneratedExam["branding"]>) => void,
  qrDataUrl: string
) {
  const { branding, theme } = exam;

  if (theme === "vibrant-cards") {
    return (
      <div className="grid grid-cols-12 gap-2 items-center pb-2.5 border-b-2 border-indigo-100">
        {/* Cute 2D Cartoon Student Mascot + Title */}
        <div className="col-span-6 flex items-center gap-2.5">
          <div className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveCharacterPortrait("Ben").url}
              alt="mascot"
              className="w-16 h-16 object-contain mix-blend-multiply"
            />
            <span className="absolute -top-1 -right-2 bg-white border border-slate-700 text-slate-900 font-black text-[9px] px-1.5 py-0.2 rounded-full shadow-2xs">
              Hello!
            </span>
          </div>
          <div>
            {editMode ? (
              <input
                value={branding.examTitle}
                onChange={(e) => updateBranding({ examTitle: e.target.value })}
                className="text-lg font-black text-blue-900 uppercase border-b border-dashed border-blue-400 w-full"
              />
            ) : (
              <h1 className="text-lg font-black text-blue-950 tracking-tight uppercase leading-tight">
                {branding.examTitle}
              </h1>
            )}
            {editMode ? (
              <input
                value={branding.examSubtitle}
                onChange={(e) =>
                  updateBranding({ examSubtitle: e.target.value })
                }
                className="text-xs font-extrabold text-rose-600 border-b border-dashed border-rose-400 w-full mt-0.5"
              />
            ) : (
              <div className="text-xs font-extrabold text-rose-600 mt-0.5">
                {branding.examSubtitle}
              </div>
            )}
            <span className="inline-block mt-1 bg-blue-900 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              {branding.variantLabel} • Grade {exam.grade} – {exam.bookName}
            </span>
          </div>
        </div>

        {/* Stopwatch Duration + Optional Audio QR */}
        <div className="col-span-2 flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-1 text-blue-900">
            <Clock className="w-5 h-5 text-blue-700" />
            <span className="text-xl font-black text-rose-600">
              {branding.durationMinutes}
            </span>
          </div>
          <span className="text-[10px] font-bold text-slate-600 -mt-1">
            minutes
          </span>
          {qrDataUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qrDataUrl} alt="Audio QR" className="w-11 h-11 mt-1" />
          )}
        </div>

        {/* Rounded Double-Bordered Student Info Box */}
        <div className="col-span-4 border-2 border-slate-300 rounded-xl p-2 bg-slate-50/60 text-[11px] space-y-1">
          <div className="flex items-center gap-1">
            <strong className="text-slate-700">Name:</strong>
            <span className="flex-1 border-b border-slate-400 h-3.5" />
          </div>
          <div className="flex items-center gap-1">
            <strong className="text-slate-700">Class:</strong>
            <span className="flex-1 border-b border-slate-400 h-3.5" />
          </div>
          <div className="flex items-center gap-1">
            <strong className="text-slate-700">Date:</strong>
            <span className="flex-1 border-b border-slate-400 h-3.5" />
          </div>
        </div>
      </div>
    );
  }

  if (theme === "pastel-frame") {
    return (
      <div className="text-center pb-3 border-b-2 border-purple-200">
        <div className="inline-block bg-purple-200/90 border-2 border-purple-300 px-7 py-1.5 rounded-full shadow-2xs">
          {editMode ? (
            <input
              value={branding.examTitle}
              onChange={(e) => updateBranding({ examTitle: e.target.value })}
              className="text-lg font-black text-purple-950 uppercase text-center bg-transparent border-b border-purple-500"
            />
          ) : (
            <h1 className="text-lg font-black text-purple-950 tracking-wide uppercase">
              {branding.examTitle} ({branding.variantLabel})
            </h1>
          )}
        </div>
        <div className="text-xs font-bold text-purple-700 mt-1">
          {branding.examSubtitle} • {branding.durationMinutes} minutes
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-6 text-xs text-purple-950 font-bold">
          <span>Name: __________________________________</span>
          <span>Class: _____________</span>
          {branding.showScoreBox && (
            <span>Score: ______ / {branding.totalScore}</span>
          )}
        </div>
      </div>
    );
  }

  if (theme === "periodic-peach") {
    return (
      <div className="pb-3 border-b border-orange-200">
        <div className="flex items-start justify-between gap-3">
          <div className="w-16 h-16 rounded-full bg-[#FBD4A4] border-2 border-slate-800 flex flex-col items-center justify-center shrink-0 shadow-2xs">
            <span className="text-xs font-black text-slate-900">
              {branding.variantLabel}
            </span>
            <span className="text-[10px] font-bold text-slate-700">
              {branding.durationMinutes}m
            </span>
          </div>
          <div className="flex-1 text-center">
            {editMode ? (
              <input
                value={branding.examTitle}
                onChange={(e) => updateBranding({ examTitle: e.target.value })}
                className="text-lg font-black text-orange-800 uppercase text-center border-b border-orange-400 w-full"
              />
            ) : (
              <h1 className="text-lg font-black text-orange-800 uppercase tracking-tight">
                {branding.examTitle} — {branding.variantLabel}
              </h1>
            )}
            <p className="text-xs font-bold text-slate-700 mt-0.5">
              {branding.examSubtitle}
            </p>
            <p className="text-[11px] italic font-semibold text-slate-500 text-right mt-0.5">
              Created by {branding.authorCredit || "Ms Thư - English"}
            </p>
          </div>
          {qrDataUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qrDataUrl} alt="Audio QR" className="w-14 h-14 shrink-0" />
          )}
        </div>

        <div className="mt-2.5 pt-2 border-t border-dashed border-slate-300 flex items-center justify-between text-xs font-semibold text-slate-800">
          <span>Name: ......................................................</span>
          <span>Class: .................</span>
          <span>Date: ....................</span>
          <span>Mark: ........... / {branding.totalScore}</span>
        </div>
      </div>
    );
  }

  // navy-academic
  return (
    <div className="pb-3 border-b-2 border-blue-900">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold text-blue-950 uppercase tracking-wide">
            {branding.examTitle} ({branding.variantLabel})
          </h1>
          <p className="text-xs font-semibold text-blue-800 mt-0.5">
            {branding.examSubtitle} — Time allowed: {branding.durationMinutes} minutes
          </p>
        </div>
        {branding.showScoreBox && (
          <div className="border border-blue-900 px-3 py-1.5 text-xs font-bold text-blue-950 bg-[#E8F0FA]">
            Mark: _______ / {branding.totalScore}
          </div>
        )}
      </div>
      <div className="mt-2.5 flex justify-between text-xs text-slate-800">
        <span>Full name: ...............................................................</span>
        <span>Class: .......................</span>
        <span>Date: ........................</span>
      </div>
    </div>
  );
}

function renderExerciseCard(
  exam: GeneratedExam,
  ex: ExamExercise,
  editMode: boolean,
  isSynthesizingThis: boolean,
  updateExercise: (exerciseId: string, patch: Partial<ExamExercise>) => void,
  updateItem: (
    exerciseId: string,
    itemId: string,
    patch: Partial<QuestionItem>
  ) => void,
  onRequestComfyRender?: (item: QuestionItem) => void,
  onRequestExerciseAudio?: (exercise: ExamExercise) => void
) {
  const { theme } = exam;

  const containerClass =
    theme === "vibrant-cards"
      ? "rounded-2xl border-2 border-slate-200/90 bg-white p-3 shadow-2xs"
      : theme === "pastel-frame"
      ? "rounded-2xl border border-purple-200 bg-purple-50/20 p-3"
      : theme === "navy-academic"
      ? "pt-1 pb-2 border-b border-blue-100"
      : "pt-1 pb-2";

  return (
    <div className={containerClass}>
      {/* EXERCISE TITLE HEADER */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          {theme === "vibrant-cards" && (
            <span
              style={{ backgroundColor: ex.badgeColor }}
              className="w-6 h-6 rounded-lg text-white font-black text-xs flex items-center justify-center shrink-0 shadow-2xs"
            >
              {ex.exerciseNumber}
            </span>
          )}

          {theme === "pastel-frame" && (
            <span className="w-7 h-7 rounded-full bg-purple-700 text-white font-black text-xs flex items-center justify-center shrink-0">
              {ex.exerciseNumber}
            </span>
          )}

          <div
            className={
              theme === "pastel-frame"
                ? "bg-purple-200/75 px-3.5 py-1 rounded-full"
                : ""
            }
          >
            <div className="text-xs font-extrabold text-slate-900 leading-snug">
              {theme === "periodic-peach" || theme === "navy-academic" ? (
                <span className="text-blue-950">
                  Exercise {ex.exerciseNumber}.{" "}
                </span>
              ) : null}
              {editMode ? (
                <input
                  value={ex.title}
                  onChange={(e) =>
                    updateExercise(ex.id, { title: e.target.value })
                  }
                  className="border-b border-dashed border-indigo-400 font-extrabold bg-transparent"
                />
              ) : (
                <span
                  style={
                    theme === "vibrant-cards" ? { color: ex.badgeColor } : undefined
                  }
                >
                  {ex.title}
                </span>
              )}{" "}
              <span className="font-normal italic text-[11px] text-slate-600">
                {ex.instruction}
              </span>
            </div>
          </div>
        </div>

        {/* Audio Player / Generate Audio Button on Web Screen (hidden on paper print) */}
        {ex.type !== "unit-theory" && (
          <div className="no-print flex items-center gap-1.5 shrink-0">
            {ex.listeningAudioUrl ? (
              <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-300 px-2 py-0.5 rounded-full">
                <Volume2 className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                <audio
                  controls
                  src={ex.listeningAudioUrl}
                  className="h-6 w-40"
                />
                <a
                  href={ex.listeningAudioUrl}
                  download={`Audio_Bai_${ex.exerciseNumber}_MsThu.wav`}
                  className="text-[10px] font-extrabold text-orange-700 hover:underline px-1"
                  title="Tải file nghe .wav về máy"
                >
                  Tải .wav
                </a>
              </div>
            ) : (
              onRequestExerciseAudio && (
                <button
                  type="button"
                  disabled={isSynthesizingThis}
                  onClick={() => onRequestExerciseAudio(ex)}
                  className="px-2 py-0.5 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-800 border border-orange-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <Volume2 className="w-3 h-3" />
                  {isSynthesizingThis ? "Đang tạo..." : "Nghe 2 lần"}
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* OPTIONAL WORKED EXAMPLE ROW (Academic Navy Style) */}
      {exam.branding.showExampleRow &&
        ex.items.length > 0 &&
        ex.type !== "unit-theory" &&
        ex.type !== "speaking-cues" && (
          <div className="mb-2 px-2.5 py-1 rounded bg-[#E8F0FA] border border-blue-200 text-[11px] text-blue-950">
            <strong>Example (0):</strong> {ex.items[0].prompt} &rarr;{" "}
            <strong className="underline">{ex.items[0].answer}</strong>
          </div>
        )}

      {/* WORD BANK BOX */}
      {ex.wordBank && ex.wordBank.length > 0 && (
        <div
          className={`mb-2.5 px-3 py-1.5 rounded-xl border text-center text-xs font-bold flex flex-wrap items-center justify-center gap-2 ${
            theme === "pastel-frame"
              ? "bg-purple-100/70 border-purple-300 text-purple-950"
              : theme === "navy-academic"
              ? "bg-[#E8F0FA] border-blue-300 text-blue-950"
              : "bg-amber-50 border-amber-300 text-slate-900"
          }`}
        >
          {ex.wordBank.map((w, idx) => (
            <span
              key={`${w}-${idx}`}
              className="bg-white px-2.5 py-0.5 rounded-full border border-slate-200 shadow-2xs"
            >
              {w}
            </span>
          ))}
        </div>
      )}

      {/* READING PASSAGE BOX */}
      {ex.readingPassage && (
        <div
          className={`mb-2.5 p-3 rounded-xl border text-xs leading-relaxed text-slate-800 ${
            theme === "navy-academic"
              ? "bg-[#E8F0FA] border-blue-200"
              : "bg-sky-50/60 border-sky-200"
          }`}
        >
          {editMode ? (
            <textarea
              value={ex.readingPassage}
              onChange={(e) =>
                updateExercise(ex.id, { readingPassage: e.target.value })
              }
              rows={3}
              className="w-full bg-white/80 p-1.5 rounded border border-sky-300 text-xs"
            />
          ) : (
            ex.readingPassage
          )}
        </div>
      )}

      {/* EXERCISE TYPE SPECIFIC RENDERERS */}
      {renderExerciseItemsBody(
        ex,
        theme,
        editMode,
        updateItem,
        onRequestComfyRender
      )}
    </div>
  );
}

function renderExerciseItemsBody(
  ex: ExamExercise,
  theme: GeneratedExam["theme"],
  editMode: boolean,
  updateItem: (
    exerciseId: string,
    itemId: string,
    patch: Partial<QuestionItem>
  ) => void,
  onRequestComfyRender?: (item: QuestionItem) => void
) {
  // 1. UNIT THEORY TABLES (Vocab & Patterns)
  if (ex.type === "unit-theory") {
    return (
      <div className="space-y-3 text-xs">
        {ex.theoryVocab && ex.theoryVocab.length > 0 && (
          <div>
            <div className="font-bold text-slate-800 mb-1">
              A. Vocabulary ({ex.theoryUnitTitle})
            </div>
            <div className="grid grid-cols-4 gap-2">
              {ex.theoryVocab.map((v) => (
                <div
                  key={v.stt}
                  className="border border-slate-200 rounded-xl p-2 flex items-center gap-2 bg-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      resolveStaticCartoonWebpUrl(v.visualKey) ||
                      svgToDataUri(buildVocabSvg(v.visualKey || v.word))
                    }
                    alt={v.word}
                    className="w-11 h-11 shrink-0 rounded-lg object-contain"
                  />
                  <div className="min-w-0">
                    <div className="font-extrabold text-blue-950 truncate">
                      {v.word}
                    </div>
                    <div className="text-[11px] text-slate-600 truncate">
                      {v.meaningVi}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {ex.theoryPatterns && ex.theoryPatterns.length > 0 && (
          <div>
            <div className="font-bold text-slate-800 mb-1">
              B. Sentence Patterns (Mẫu câu trọng tâm)
            </div>
            <table className="w-full border-collapse border border-slate-300 text-[11px]">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 px-2 py-1 text-left">
                    Mẫu câu
                  </th>
                  <th className="border border-slate-300 px-2 py-1 text-left">
                    Cách dùng
                  </th>
                  <th className="border border-slate-300 px-2 py-1 text-left">
                    Ví dụ
                  </th>
                </tr>
              </thead>
              <tbody>
                {ex.theoryPatterns.map((p, i) => (
                  <tr key={i}>
                    <td className="border border-slate-300 px-2 py-1 font-bold text-blue-950">
                      {p.pattern}
                    </td>
                    <td className="border border-slate-300 px-2 py-1 text-slate-700">
                      {p.usageVi}
                    </td>
                    <td className="border border-slate-300 px-2 py-1 text-slate-700">
                      <div>{p.exampleEn}</div>
                      <div className="italic text-slate-500">{p.exampleVi}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  // 2. HORIZONTAL PICTURE GRIDS (Listen & Number, Listen & Tick/Cross, Missing Letter, Unscramble, Look & Write)
  if (
    ex.type === "listen-number" ||
    ex.type === "listen-tick-cross" ||
    ex.type === "missing-letter" ||
    ex.type === "unscramble-letters" ||
    ex.type === "look-write-word"
  ) {
    const cols = ex.items.length === 6 ? "grid-cols-6" : "grid-cols-5";
    return (
      <div className={`grid ${cols} gap-2`}>
        {ex.items.map((it) => (
          <div
            key={it.id}
            className="border border-slate-300 rounded-xl p-2 flex flex-col items-center justify-between bg-white text-center"
          >
            <span className="text-[11px] font-bold text-slate-700 self-start">
              {ex.type === "listen-number" ? it.prompt : `${it.number}.`}
            </span>
            <ExamIllustration
              item={it}
              sizeClass="w-16 h-16 my-1"
              editMode={editMode}
              onRequestComfyRender={onRequestComfyRender}
            />
            {ex.type === "listen-number" || ex.type === "listen-tick-cross" ? (
              <div className="w-8 h-6 border-2 border-slate-600 rounded bg-slate-50 mt-1" />
            ) : ex.type === "missing-letter" ? (
              <div className="text-xs font-extrabold tracking-wider text-slate-900 mt-1">
                {editMode ? (
                  <input
                    value={it.prompt}
                    onChange={(e) =>
                      updateItem(ex.id, it.id, { prompt: e.target.value })
                    }
                    className="w-full text-center border-b border-indigo-400"
                  />
                ) : (
                  it.prompt
                )}
              </div>
            ) : (
              <div className="w-full mt-1">
                {ex.type === "unscramble-letters" && (
                  <div className="text-[11px] font-bold text-indigo-800 mb-1">
                    {it.prompt}
                  </div>
                )}
                <div className="border-b border-dashed border-slate-500 h-4 w-full" />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // 3. CATEGORIZATION TABLE
  if (ex.type === "word-categorize" && ex.categorizeColumns) {
    return (
      <table className="w-full border-collapse border border-slate-300 text-xs">
        <thead>
          <tr className="bg-indigo-50">
            {ex.categorizeColumns.map((c) => (
              <th
                key={c.title}
                className="border border-slate-300 px-2.5 py-1.5 text-center font-extrabold text-indigo-950"
              >
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {ex.categorizeColumns.map((c) => (
              <td
                key={c.title}
                className="border border-slate-300 p-2.5 space-y-2.5 align-top"
              >
                {Array.from({ length: Math.max(3, c.expectedWords.length) }).map(
                  (_, lineIdx) => (
                    <div
                      key={lineIdx}
                      className="border-b border-dashed border-slate-400 h-4"
                    />
                  )
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    );
  }

  // 4. TWO-COLUMN MATCHING
  if (ex.type === "picture-word-match") {
    return (
      <div className="space-y-1.5 text-xs">
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className="col-span-6 space-y-1.5">
            {ex.items.map((it) => (
              <div
                key={it.id}
                className="border border-slate-200 rounded-lg px-2.5 py-1.5 bg-slate-50/70 flex items-center gap-2"
              >
                <span className="font-extrabold text-indigo-800">
                  {it.number}.
                </span>
                {it.visualKey && (
                  <ExamIllustration
                    item={it}
                    sizeClass="w-8 h-8 shrink-0"
                    editMode={editMode}
                    onRequestComfyRender={onRequestComfyRender}
                  />
                )}
                <span className="text-slate-800 font-medium">{it.prompt}</span>
              </div>
            ))}
          </div>
          <div className="col-span-6 space-y-1.5">
            {ex.items.map((it) => (
              <div
                key={it.id}
                className="border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-800 font-medium"
              >
                {it.matchRight}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 pt-1.5 border-t border-dashed border-slate-300 flex flex-wrap gap-3 text-[11px] font-bold text-slate-700">
          {ex.items.map((it) => (
            <span key={it.id}>
              {it.number} &rarr; _____
            </span>
          ))}
        </div>
      </div>
    );
  }

  // 5. SPEAKING 3-COLUMN PICTURE CUE TABLE
  if (ex.type === "speaking-cues") {
    return (
      <table className="w-full border-collapse border border-slate-400 text-xs">
        <thead>
          <tr className="bg-[#FBD4A4]/70 text-slate-900">
            <th className="border border-slate-400 px-2 py-1.5 w-12 text-center">
              No.
            </th>
            <th className="border border-slate-400 px-2 py-1.5 w-32 text-center">
              Picture Cue
            </th>
            <th className="border border-slate-400 px-3 py-1.5 text-left">
              Teacher&apos;s Question
            </th>
          </tr>
        </thead>
        <tbody>
          {ex.items.map((it) => (
            <tr key={it.id}>
              <td className="border border-slate-400 px-2 py-1.5 text-center font-bold">
                {it.number}.
              </td>
              <td className="border border-slate-400 p-1.5 text-center">
                <ExamIllustration
                  item={it}
                  sizeClass="w-14 h-14 mx-auto"
                  editMode={editMode}
                  onRequestComfyRender={onRequestComfyRender}
                />
              </td>
              <td className="border border-slate-400 px-3 py-1.5 font-semibold text-slate-800">
                {editMode ? (
                  <input
                    value={it.prompt}
                    onChange={(e) =>
                      updateItem(ex.id, it.id, { prompt: e.target.value })
                    }
                    className="w-full border-b border-dashed border-indigo-400"
                  />
                ) : (
                  it.prompt
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  // 6. SPEECH BUBBLE ITEMS (Ms Jenny Unit Test Ex 2 style!)
  if (ex.type === "speech-bubble") {
    return (
      <div className="divide-y divide-slate-100 text-xs">
        {ex.items.map((it) => (
          <div key={it.id} className="py-1.5 flex items-center gap-2.5">
            <span className="font-extrabold text-slate-700 w-4 shrink-0">
              {it.number}.
            </span>
            <ExamIllustration
              item={it}
              editMode={editMode}
              onRequestComfyRender={onRequestComfyRender}
            />
            <div className="flex-1 text-[11.5px] font-semibold text-slate-800">
              {editMode ? (
                <input
                  value={it.prompt}
                  onChange={(e) =>
                    updateItem(ex.id, it.id, { prompt: e.target.value })
                  }
                  className="w-full border-b border-indigo-400"
                />
              ) : (
                it.prompt
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 7. TRANSLATE VIETNAMESE -> ENGLISH WITH CUTE CLIPART (2-Column Grid like GS3 Review p.12!)
  if (ex.type === "translate-vi-en") {
    return (
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        {ex.items.map((it) => (
          <div
            key={it.id}
            className="border border-slate-200 rounded-xl p-2 flex items-center gap-2.5 bg-white"
          >
            <ExamIllustration
              item={it}
              sizeClass="w-14 h-14 shrink-0"
              editMode={editMode}
              onRequestComfyRender={onRequestComfyRender}
            />
            <div className="flex-1 min-w-0">
              <div className="font-bold text-slate-800 mb-2">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-purple-100 text-purple-900 text-[10px] mr-1">
                  {it.number}
                </span>
                {editMode ? (
                  <input
                    value={it.prompt}
                    onChange={(e) =>
                      updateItem(ex.id, it.id, { prompt: e.target.value })
                    }
                    className="border-b border-indigo-400 w-full"
                  />
                ) : (
                  it.prompt
                )}
              </div>
              <div className="border-b border-slate-400 h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 8. DEFAULT LIST RENDERER (MCQ, Odd One Out, Look Tick/Cross, Dialogue Complete, Reading TF/MCQ/Cloze, Reorder, Error Correction)
  return (
    <div className="divide-y divide-slate-100 text-xs">
      {ex.items.map((it) => {
        const letters = ["A", "B", "C", "D"];
        return (
          <div key={it.id} className="py-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-extrabold text-slate-800 shrink-0">
                  {it.number}.
                </span>
                {ex.type === "look-tick-cross" && (
                  <ExamIllustration
                    item={it}
                    sizeClass="w-12 h-12 shrink-0"
                    editMode={editMode}
                    onRequestComfyRender={onRequestComfyRender}
                  />
                )}
                <div className="whitespace-pre-line text-slate-800 font-medium flex-1">
                  {editMode ? (
                    <input
                      value={it.prompt}
                      onChange={(e) =>
                        updateItem(ex.id, it.id, { prompt: e.target.value })
                      }
                      className="w-full border-b border-dashed border-indigo-400 bg-indigo-50/30 px-1"
                    />
                  ) : (
                    it.prompt
                  )}
                  {it.subPrompt && (
                    <div className="mt-0.5 text-slate-700">{it.subPrompt}</div>
                  )}
                </div>
              </div>

              {ex.type === "look-tick-cross" && (
                <div className="w-7 h-6 border-2 border-slate-600 rounded shrink-0 bg-slate-50" />
              )}

              {ex.type === "reading-tf" && (
                <div className="flex items-center gap-1.5 shrink-0 font-bold text-[11px]">
                  <span className="px-2 py-0.5 rounded border border-slate-300 text-slate-700">
                    True
                  </span>
                  <span className="px-2 py-0.5 rounded border border-slate-300 text-slate-700">
                    False
                  </span>
                </div>
              )}

              {ex.type === "reading-cloze" && (
                <div className="w-36 border-b border-dashed border-slate-500 h-4 shrink-0" />
              )}
            </div>

            {/* MCQ / Odd-One-Out Options */}
            {it.options && it.options.length > 0 && (
              <div
                className={`mt-1.5 pl-4 grid ${
                  it.options.length === 3 ? "grid-cols-3" : "grid-cols-4"
                } gap-1.5`}
              >
                {it.options.map((opt, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-1.5 text-[11.5px] ${
                      theme === "pastel-frame"
                        ? "bg-purple-100/60 border border-purple-200 rounded-full px-2 py-0.5"
                        : ""
                    }`}
                  >
                    <span className="inline-flex items-center justify-center w-4.5 h-4.5 rounded-full border border-slate-400 bg-slate-50 text-[10px] font-extrabold text-slate-700 shrink-0">
                      {letters[idx]}
                    </span>
                    <span className="text-slate-800 truncate">{opt}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Ruled Writing Line for Reorder / Error Correction */}
            {(ex.type === "reorder-words" || ex.type === "error-correction") && (
              <div className="mt-2 ml-4 border-b border-slate-400 h-4" />
            )}
          </div>
        );
      })}
    </div>
  );
}
