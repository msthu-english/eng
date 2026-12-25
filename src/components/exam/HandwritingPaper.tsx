"use client";

import React from "react";
import { BookOpen, Pencil, Star } from "lucide-react";
import { ExamIllustration } from "@/components/exam/ExamIllustration";
import { getExamTheme } from "@/lib/exam-themes";
import { handwritingCopies } from "@/lib/export/docx-exporter";
import { canDrawSingleLine, singleLineGlyphs, singleLineWidth } from "@/lib/handwriting-glyphs";
import type { ExamExercise, GeneratedExam } from "@/types/exam";


/** Dòng kẻ 4 vạch kiểu vở tập viết: đỉnh, giữa (nét đứt), chân chữ, dưới chân. */
function GuideLines() {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-x-0 top-[4px] border-t-[1.5px] border-ink/25" />
      <div className="absolute inset-x-0 top-[21px] border-t-[1.5px] border-dashed border-ink/30" />
      <div className="absolute inset-x-0 top-[38px] border-t-2 border-ink/45" />
      <div className="absolute inset-x-0 top-[54px] border-t-[1.5px] border-dotted border-ink/25" />
    </div>
  );
}

// Khoảng cách các vạch kẻ (px): chữ thường cao đúng một khoảng, chân chữ ở vạch thứ ba
const UNIT = 17;
const BASELINE = 38;
const ROW_WIDTH = 540;
const COPY_GAP = 26;

/**
 * Một lần viết từ bằng nét đơn. Chữ mẫu: nét liền đậm, chấm đỏ chỗ đặt bút.
 * Chữ để tô: chấm bi dọc theo nét.
 */
// Chấm bi đặt đều dọc mỗi nét, luôn có chấm ở hai đầu nét để chữ đủ hình
const DOT_SPACING = 0.25;
const beadCache = new Map<string, [number, number][]>();

function beadsAlong(d: string): [number, number][] {
  const cached = beadCache.get(d);
  if (cached) return cached;
  if (typeof document === "undefined") return [];
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("style", "position:absolute;width:0;height:0;visibility:hidden");
  document.body.appendChild(svg);
  const points: [number, number][] = [];
  // Mỗi nét bắt đầu bằng M là một nét bút riêng
  for (const stroke of d.split(/(?=M)/).filter((x) => x.trim())) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", stroke);
    svg.appendChild(path);
    const length = path.getTotalLength();
    const n = Math.max(1, Math.round(length / DOT_SPACING));
    for (let i = 0; i <= n; i++) {
      const p = path.getPointAtLength((length * i) / n);
      // Nét khép kín (chữ o) hay hai nét chạm nhau: bỏ chấm trùng
      if (!points.some(([x, y]) => Math.hypot(x - p.x, y - p.y) < DOT_SPACING * 0.55)) {
        points.push([p.x, p.y]);
      }
    }
  }
  svg.remove();
  beadCache.set(d, points);
  return points;
}

function SingleLineWord({ word, dotted }: { word: string; dotted: boolean }) {
  const { glyphs, dots } = singleLineGlyphs(word);
  const width = singleLineWidth(word) * UNIT + 6;
  const color = dotted ? "#7b8798" : "#1f2a44";
  return (
    <svg width={width} height="60" overflow="visible" className="block shrink-0" aria-label={word}>
      <g transform={`translate(3 ${BASELINE}) scale(${UNIT})`}>
        {glyphs.map((g, i) =>
          dotted ? (
            <g key={i} transform={`translate(${g.x} 0)`} fill={color}>
              {beadsAlong(g.d).map(([x, y], k) => (
                <circle key={k} cx={x} cy={y} r={0.085} />
              ))}
            </g>
          ) : (
            <path
              key={i}
              d={g.d}
              transform={`translate(${g.x} 0)`}
              fill="none"
              stroke={color}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          )
        )}
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={dotted ? 0.08 : 0.09} fill={color} />
        ))}
        {!dotted && glyphs[0] && <circle cx={-0.2} cy={-1} r={0.16} fill="#d93a26" />}
      </g>
    </svg>
  );
}

/** Từ có chữ hoa hay ký tự lạ thì vẽ viền chữ chấm thay cho nét đơn. */
function OutlineWord({ word, dotted }: { word: string; dotted: boolean }) {
  return (
    <svg width={`${word.length * 0.56 + 0.2}em`} height="1.25em" overflow="visible" className="block text-[35px]">
      <text
        x="0"
        y="0.98em"
        fill={dotted ? "none" : "#1f2a44"}
        stroke={dotted ? "#7b8798" : "none"}
        strokeWidth="1.5"
        strokeDasharray="0.01 3"
        strokeLinecap="round"
        style={{ fontFamily: "var(--font-andika), 'Comic Sans MS', sans-serif" }}
      >
        {word}
      </text>
    </svg>
  );
}

function copiesThatFit(word: string): number {
  if (!canDrawSingleLine(word)) return handwritingCopies(word);
  const w = singleLineWidth(word) * UNIT + 6;
  return Math.max(2, Math.min(6, Math.floor((ROW_WIDTH + COPY_GAP) / (w + COPY_GAP))));
}

function PracticeRow({
  ex,
  index,
  color,
  editMode,
  onWordChange,
}: {
  ex: ExamExercise;
  index: number;
  color: string;
  editMode: boolean;
  onWordChange: (word: string) => void;
}) {
  const item = ex.items[index];
  const word = item.prompt;
  return (
    <div
      className="avoid-break rounded-2xl border-2 bg-white px-4 py-2.5 grid grid-cols-[88px_1fr] gap-4 items-center"
      style={{ borderColor: color }}
    >
      <ExamIllustration item={item} sizeClass="w-[88px] h-[88px]" />
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {editMode ? (
            <input
              value={word}
              onChange={(e) => onWordChange(e.target.value)}
              aria-label={`Từ số ${index + 1}`}
              className="font-display font-extrabold text-[26px] leading-none w-48 bg-white/70 border-b border-dashed border-brand px-1"
            />
          ) : (
            <span className="font-display font-extrabold text-[26px] leading-none">{word}</span>
          )}
          {index === 0 && <Pencil className="w-5 h-5 text-coral" aria-hidden />}
        </div>
        <div className="relative h-[60px]">
          <GuideLines />
          <div
            className="relative flex justify-between items-start pr-1"
            style={{ fontFamily: "var(--font-andika), 'Comic Sans MS', sans-serif" }}
          >
            {Array.from({ length: copiesThatFit(word) }, (_, i) =>
              canDrawSingleLine(word) ? (
                <SingleLineWord key={i} word={word} dotted={i > 0} />
              ) : (
                <OutlineWord key={i} word={word} dotted={i > 0} />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Các dòng tập viết của một bài; dùng cho phiếu luyện viết và khi bài nằm trong đề thường. */
export function HandwritingRows({
  ex,
  themeId,
  editMode,
  onWordChange,
}: {
  ex: ExamExercise;
  themeId?: string;
  editMode: boolean;
  onWordChange: (index: number, word: string) => void;
}) {
  const theme = getExamTheme(themeId);
  return (
    <div className="space-y-3">
      {ex.items.map((it, i) => (
        <PracticeRow
          key={it.id}
          ex={ex}
          index={i}
          color={`${theme.badges[i % theme.badges.length]}88`}
          editMode={editMode}
          onWordChange={(w) => onWordChange(i, w)}
        />
      ))}
    </div>
  );
}

interface HandwritingPaperProps {
  exam: GeneratedExam;
  editMode: boolean;
  onUpdateExam: (updated: GeneratedExam) => void;
}

/** Phiếu luyện viết lớp 1–2: tranh, từ in đậm, dòng kẻ 4 vạch có chữ mờ để tô. */
export function HandwritingPaper({ exam, editMode, onUpdateExam }: HandwritingPaperProps) {
  const ex = exam.exercises.find((e) => e.type === "handwriting-trace");
  const credit = exam.branding.authorCredit || "Ms Thư - English";
  const assetPrefix =
    typeof window !== "undefined" && window.location.pathname.startsWith("/eng") ? "/eng" : "";

  const setWord = (index: number, word: string) => {
    if (!ex) return;
    onUpdateExam({
      ...exam,
      exercises: exam.exercises.map((e) =>
        e.id !== ex.id
          ? e
          : {
              ...e,
              items: e.items.map((it, i) =>
                i === index ? { ...it, prompt: word, answer: word } : it
              ),
            }
      ),
    });
  };

  return (
    <div className="space-y-8" data-paper-theme={getExamTheme(exam.theme).id}>
      <div className="a4-page rounded-2xl overflow-hidden text-[13px] leading-snug text-ink flex flex-col">
        <header className="bg-sun/30 px-7 pt-5 pb-4">
          <div className="flex justify-between text-[12px] font-semibold mb-2">
            <span>{exam.branding.schoolName || exam.branding.academicYear}</span>
            <span className="font-display font-bold text-brand">{credit}</span>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="font-display font-extrabold text-[30px] leading-[1.1] uppercase">
                {exam.branding.examTitle}
              </h1>
              <p className="font-semibold text-[15px] mt-1">{exam.branding.examSubtitle}</p>
            </div>
            <div className="shrink-0 w-56 space-y-2">
              <div className="rounded-2xl border-2 border-dashed border-ink/35 bg-white px-3 py-2 font-semibold space-y-1.5">
                <div className="flex items-end gap-1">
                  Full name:<span className="flex-1 border-b border-dotted border-ink/50" />
                </div>
                <div className="flex items-end gap-1">
                  Class:<span className="flex-1 border-b border-dotted border-ink/50" />
                </div>
              </div>
              <div className="flex items-end justify-end gap-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${assetPrefix}/illustrations/kitten.webp`} alt="" className="w-14 h-14 object-contain mix-blend-multiply" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${assetPrefix}/illustrations/dog.webp`} alt="" className="w-14 h-14 object-contain mix-blend-multiply" />
                <span className="mb-8 rounded-2xl rounded-bl-none border-2 border-ink/30 bg-white px-2 py-1 text-[11px] font-bold leading-tight text-center">
                  Let&apos;s practice
                  <br />
                  writing!
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 px-7 py-4">
          {ex && (
            <HandwritingRows ex={ex} themeId={exam.theme} editMode={editMode} onWordChange={setWord} />
          )}
        </div>

        <footer className="bg-sun/30 px-7 py-3 flex items-center justify-center gap-3 font-bold text-[15px]">
          <Star className="w-5 h-5 text-sun-dark fill-current" aria-hidden />
          <Pencil className="w-5 h-5 text-coral" aria-hidden />
          <BookOpen className="w-5 h-5 text-brand" aria-hidden />
          <span>Keep practicing! Bạn nhỏ chăm ngoan!</span>
          <BookOpen className="w-5 h-5 text-brand" aria-hidden />
          <Pencil className="w-5 h-5 text-coral" aria-hidden />
          <Star className="w-5 h-5 text-sun-dark fill-current" aria-hidden />
          <span className="ml-auto text-[12px] font-display text-brand">{credit}</span>
        </footer>
      </div>
    </div>
  );
}
