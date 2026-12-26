"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Edit3, FileDown, Loader2, Printer, RotateCcw } from "lucide-react";
import { HEADER_BLOCKS, LessonPlanPaper } from "@/components/studio/LessonPlanPaper";
import { fieldClass, Segmented, ToolButton } from "@/components/studio/ui";
import { loadPlanEdits, savePlanEdit } from "@/lib/client/plan-store";
import { BOOK_SERIES_LIST, getUnitsByFilter } from "@/lib/curriculum";
import { buildPlanDocx } from "@/lib/export/plan-docx";
import { buildUnitLessons } from "@/lib/lesson-plan";
import type { AppUser, BookSeriesId, GradeLevel, Semester } from "@/types/exam";
import type { LessonPlan, PlanBlock, PlanInfo } from "@/types/lesson-plan";

const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as GradeLevel[];
const BOOKS = BOOK_SERIES_LIST.filter((b) => b.id !== "custom");
const STATE_KEY = "msthu_lesson_plan_v1";

interface Choice {
  bookId: BookSeriesId;
  grade: GradeLevel;
  semester: Semester;
  unitId: string;
  /** Tiết đang xem, 0 là cả Unit */
  lesson: number;
}
type Info = Omit<PlanInfo, "minutes">;

/** Thời lượng theo cấp học: tiểu học 35 phút, trung học 45 phút. */
const defaultMinutes = (grade: GradeLevel) => (grade <= 5 ? 35 : 45);

export function LessonPlanStudio({ user, credit }: { user: AppUser; credit: string }) {
  const storageKey = `${STATE_KEY}_${user.id}`;
  const [saved] = useState<Partial<{ choice: Choice; info: Info; minutes: number }>>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch {
      return {};
    }
  });
  const [choice, setChoice] = useState<Choice>(
    saved.choice ?? { bookId: "global-success", grade: 1, semester: 1, unitId: "", lesson: 1 }
  );
  const [minutes, setMinutes] = useState(saved.minutes ?? defaultMinutes(choice.grade));
  const [info, setInfo] = useState<Info>(
    saved.info ?? { school: user.defaultSchoolName || "", department: "", teacher: "", className: "" }
  );
  const [edits, setEdits] = useState<Record<string, PlanBlock[]>>({});
  const [editing, setEditing] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState("");
  const [pane, setPane] = useState<"setup" | "paper">("setup");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ choice, info, minutes }));
  }, [storageKey, choice, info, minutes]);

  useEffect(() => {
    let cancelled = false;
    loadPlanEdits(user.id)
      .then((all) => !cancelled && setEdits(all))
      .catch(() => !cancelled && setMessage("Trình duyệt không mở được nơi lưu giáo án, chỗ sửa sẽ mất khi tải lại trang."));
    return () => {
      cancelled = true;
    };
  }, [user.id]);

  const { bookId, grade, semester } = choice;
  const units = useMemo(() => getUnitsByFilter({ bookId, grade, semester }), [bookId, grade, semester]);
  const unit = units.find((u) => u.id === choice.unitId) ?? units[0];

  const editKey = (lessonId: string) => `${lessonId}|${minutes}`;
  const original = useMemo(
    () => (unit ? buildUnitLessons(unit, { ...info, minutes }) : []),
    [unit, info, minutes]
  );
  const lessons: LessonPlan[] = original.map((l) => {
    const body = edits[editKey(l.id)];
    return body ? { ...l, blocks: [...l.blocks.slice(0, HEADER_BLOCKS), ...body] } : l;
  });
  const lessonNo = choice.lesson > lessons.length ? 0 : choice.lesson;
  const shown = lessonNo === 0 ? lessons : [lessons[lessonNo - 1]];
  const editedShown = shown.filter((l) => l && edits[editKey(l.id)]);

  const choose = (next: Partial<Choice>) => {
    const merged = { ...choice, ...next };
    // Lớp 6 trở lên chỉ có sách Global Success
    if (merged.grade >= 6 && merged.bookId !== "global-success") {
      if (next.bookId) merged.grade = 5;
      else merged.bookId = "global-success";
    }
    if (merged.grade !== grade && defaultMinutes(merged.grade) !== defaultMinutes(grade)) {
      setMinutes(defaultMinutes(merged.grade));
    }
    setChoice(merged);
  };

  const saveEdit = (lessonId: string, body: PlanBlock[] | null) => {
    const key = editKey(lessonId);
    setEdits((prev) => {
      const next = { ...prev };
      if (body) next[key] = body;
      else delete next[key];
      return next;
    });
    savePlanEdit(user.id, key, body).catch(() => setMessage("Không lưu được chỗ vừa sửa. Bộ nhớ trình duyệt có thể đã đầy."));
  };

  const resetShown = () => {
    if (!window.confirm("Bỏ các chỗ đã sửa và trở về bản gốc?")) return;
    editedShown.forEach((l) => saveEdit(l.id, null));
  };

  const downloadWord = async () => {
    if (!unit) return;
    setExporting(true);
    setMessage("");
    try {
      const url = URL.createObjectURL(await buildPlanDocx(shown, credit));
      const a = document.createElement("a");
      a.href = url;
      a.download = `Giao_an_Lop${grade}_${bookId}_Unit${unit.unitNumber}${lessonNo ? `_Tiet${lessonNo}` : ""}_MsThu.docx`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      setMessage(`Không tạo được file Word: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setExporting(false);
    }
  };

  const infoFields: [keyof Info, string, string][] = [
    ["school", "Trường", "VD: Tiểu học Kim Đồng"],
    ["department", "Tổ", "VD: Ngoại ngữ"],
    ["teacher", "Giáo viên", "Họ và tên"],
    ["className", "Lớp dạy", `VD: ${grade}A`],
  ];

  return (
    <>
      <div className="no-print lg:hidden sticky top-16 z-20 bg-white p-2 border-b border-ink/10">
        <Segmented
          label="Phần đang xem"
          options={[
            ["setup", "Chọn bài"],
            ["paper", "Xem giáo án"],
          ]}
          value={pane}
          onChange={setPane}
        />
      </div>

      <div className="flex-1 flex">
        <aside
          className={`no-print ${
            pane === "setup" ? "block" : "hidden"
          } lg:block w-full lg:w-[400px] shrink-0 bg-canvas lg:border-r border-line lg:h-[calc(100vh-64px)] lg:sticky lg:top-16 lg:overflow-y-auto p-4 space-y-4 text-sm text-ink`}
        >
          <section className="studio-card space-y-2">
            <label htmlFor="plan-book" className="studio-heading">
              Sách giáo khoa
            </label>
            <select
              id="plan-book"
              value={bookId}
              onChange={(e) => choose({ bookId: e.target.value as BookSeriesId, unitId: "", lesson: 1 })}
              className={`${fieldClass} font-semibold cursor-pointer`}
            >
              {BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </section>

          <section className="studio-card space-y-2">
            <h2 className="studio-heading">Lớp và học kỳ</h2>
            <div className="grid grid-cols-6 gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-label={`Lớp ${g}`}
                  aria-pressed={grade === g}
                  onClick={() => choose({ grade: g, unitId: "", lesson: 1 })}
                  className={`h-11 rounded-[14px] border font-semibold text-lg transition cursor-pointer ${
                    grade === g ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            {grade >= 6 && <p className="text-[13px] text-ink/65">Lớp 6–12 dùng sách Global Success.</p>}
            <Segmented
              label="Học kỳ"
              options={[
                [1, "Học kỳ 1"],
                [2, "Học kỳ 2"],
              ]}
              value={semester}
              onChange={(s) => choose({ semester: s, unitId: "", lesson: 1 })}
            />
          </section>

          <section className="studio-card space-y-3">
            <label htmlFor="plan-unit" className="studio-heading">
              Unit
            </label>
            <select
              id="plan-unit"
              value={unit?.id ?? ""}
              onChange={(e) => choose({ unitId: e.target.value, lesson: 1 })}
              className={`${fieldClass} font-semibold cursor-pointer`}
            >
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.title}
                </option>
              ))}
            </select>
            {unit && <p className="text-[13px] text-ink/65">{unit.topicVi}</p>}
            <div role="group" aria-label="Tiết dạy" className="space-y-1">
              {[{ id: "all", label: `Cả Unit (${lessons.length} tiết)` }, ...lessons].map((l, i) => (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={lessonNo === i}
                  onClick={() => {
                    choose({ lesson: i });
                    setPane("paper");
                  }}
                  className={`w-full min-h-10 px-3 py-2 rounded-xl text-left font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                    lessonNo === i ? "bg-brand text-white" : "hover:bg-brand-soft"
                  }`}
                >
                  <span>{i === 0 ? l.label : `Tiết ${l.label}`}</span>
                  {edits[editKey(l.id)] && <span className="text-[12px] font-medium shrink-0">Đã sửa</span>}
                </button>
              ))}
            </div>
            <p className="text-[13px] text-ink/65">
              Cách chia tiết là gợi ý. Cô đối chiếu với phân phối chương trình của trường.
            </p>
          </section>

          <section className="studio-card space-y-3">
            <h2 className="studio-heading">Thông tin in trên giáo án</h2>
            <div className="space-y-1.5">
              <div className="text-[13px] font-semibold">Thời lượng một tiết</div>
              <Segmented
                label="Thời lượng một tiết"
                options={[
                  [35, "35 phút"],
                  [40, "40 phút"],
                  [45, "45 phút"],
                  [60, "60 phút"],
                ]}
                value={minutes}
                onChange={setMinutes}
              />
            </div>
            {infoFields.map(([key, label, hint]) => (
              <div key={key}>
                <label htmlFor={`plan-${key}`} className="block text-[13px] font-semibold mb-1">
                  {label}
                </label>
                <input
                  id={`plan-${key}`}
                  value={info[key]}
                  onChange={(e) => setInfo({ ...info, [key]: e.target.value })}
                  placeholder={hint}
                  className={fieldClass}
                />
              </div>
            ))}
            <p className="text-[13px] text-ink/65">Ô để trống sẽ in dòng chấm để viết tay.</p>
          </section>
        </aside>

        <main
          className={`print-container ${pane === "paper" ? "block" : "hidden"} lg:block print:block flex-1 min-w-0 p-3 sm:p-6`}
        >
          <style>{"@page{size:A4 portrait;margin:20mm 15mm 20mm 25mm}"}</style>
          <div className="no-print lg:sticky lg:top-20 z-10 max-w-[860px] mx-auto mb-4 studio-card !p-1.5 !rounded-[26px] flex flex-wrap items-center gap-1">
            <ToolButton icon={<Edit3 className="w-4 h-4" />} pressed={editing} onClick={() => setEditing(!editing)}>
              {editing ? "Xong" : "Sửa trên trang"}
            </ToolButton>
            {editedShown.length > 0 && (
              <ToolButton icon={<RotateCcw className="w-4 h-4" />} onClick={resetShown}>
                Về bản gốc
              </ToolButton>
            )}
            <div className="flex items-center gap-1 ml-auto">
              <ToolButton icon={<Printer className="w-4 h-4" />} onClick={() => window.print()}>
                In / PDF
              </ToolButton>
              <ToolButton
                tone="brand"
                disabled={exporting}
                icon={exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />}
                onClick={() => void downloadWord()}
              >
                Tải Word
              </ToolButton>
            </div>
          </div>
          {(message || editing) && (
            <p role="status" className="no-print max-w-[860px] mx-auto mb-4 px-4 py-2.5 rounded-2xl bg-brand-soft text-sm text-ink">
              {message || "Bấm vào chữ để sửa, chỗ sửa tự lưu. Xóa hết chữ của một dòng là bỏ dòng đó."}
            </p>
          )}
          <div className="a4-fit">
            {shown.map(
              (l, i) =>
                l && (
                  <LessonPlanPaper
                    key={l.id}
                    lesson={l}
                    credit={credit}
                    editing={editing}
                    breakBefore={i > 0}
                    onChange={(blocks) => saveEdit(l.id, blocks.slice(HEADER_BLOCKS))}
                  />
                )
            )}
          </div>
        </main>
      </div>
    </>
  );
}
