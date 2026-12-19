"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Archive,
  BookOpen,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Download,
  Edit3,
  Eye,
  FileDown,
  FolderOpen,
  KeyRound,
  Layers,
  Loader2,
  LogOut,
  Palette,
  Printer,
  Save,
  Settings,
  Sparkles,
  Trash2,
  Volume2,
} from "lucide-react";
import { A4ExamPaper } from "@/components/exam/A4ExamPaper";
import { AdminModal } from "@/components/studio/AdminModal";
import { AiIllustrationModal } from "@/components/studio/AiIllustrationModal";
import { AuthScreen } from "@/components/studio/AuthScreen";
import {
  buildBrowserExamZipBlob,
  renderAiIllustrationDetailed,
  synthesizeDoubleReadExerciseWav,
} from "@/lib/client/browser-media";
import {
  clientDeleteExam,
  clientGetCurrentUser,
  clientIncrementQuota,
  clientListExams,
  clientLogout,
  clientSaveExam,
} from "@/lib/client/saas-store";
import {
  BOOK_SERIES_LIST,
  getBookMeta,
  getUnitsByFilter,
  getUnitsByIds,
} from "@/lib/curriculum";
import { buildStudentExamDocx } from "@/lib/export/docx-exporter";
import {
  generateExamVariant,
  parseCustomTopicToUnit,
} from "@/lib/generator/exam-generator";
import {
  EXERCISE_CATALOG,
  getPresetExercises,
  getRecommendedTheme,
} from "@/lib/generator/presets";
import type {
  AppUser,
  BookSeriesId,
  CurriculumUnit,
  ExamExercise,
  ExamThemeId,
  ExamType,
  ExerciseType,
  GeneratedExam,
  GradeLevel,
  QuestionItem,
  ReviewDensity,
  Semester,
} from "@/types/exam";

const THEME_OPTIONS: {
  id: ExamThemeId;
  name: string;
  desc: string;
  accent: string;
}[] = [
  {
    id: "vibrant-cards",
    name: "1. Thẻ Màu 2 Cột (Vibrant Cards)",
    desc: "Kiểu phiếu Unit Test 15p hiện đại, 2 cột thẻ bo góc đa sắc",
    accent: "border-rose-400 bg-rose-50 text-rose-900",
  },
  {
    id: "pastel-frame",
    name: "2. Khung Đôi Pastel (Cute Pastel)",
    desc: "Viền đôi tím pastel dễ thương, rất hợp Lớp 1–3 & Booklet ôn tập",
    accent: "border-purple-400 bg-purple-50 text-purple-900",
  },
  {
    id: "periodic-peach",
    name: "3. Đề Thi Học Kỳ Chuẩn 4 Kỹ Năng",
    desc: "Phong cách cam đào GLS chuẩn thi Giữa kỳ / Cuối kỳ + Speaking",
    accent: "border-orange-400 bg-orange-50 text-orange-900",
  },
  {
    id: "navy-academic",
    name: "4. Đề Cương Xanh Navy (Tiết Kiệm Mực)",
    desc: "Chữ có chân học thuật, rõ nét khi photo đen trắng, có câu Example",
    accent: "border-blue-500 bg-blue-50 text-blue-950",
  },
];

export function ExamStudioApp() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [booting, setBooting] = useState(true);

  const [bookId, setBookId] = useState<BookSeriesId>("global-success");
  const [grade, setGrade] = useState<GradeLevel>(3);
  const [semester, setSemester] = useState<Semester>(1);
  const [availableUnits, setAvailableUnits] = useState<CurriculumUnit[]>([]);
  const [selectedUnitIds, setSelectedUnitIds] = useState<string[]>([]);

  const [customTitle, setCustomTitle] = useState(
    "Cambridge Starters - Animals & Toys"
  );
  const [customVocab, setCustomVocab] = useState(
    "monkey : con khỉ\nelephant : con voi\ngiraffe : hươu cao cổ\nteddy bear : gấu bông\nkite : con diều\nbadminton : cầu lông"
  );
  const [customPatterns, setCustomPatterns] = useState(
    "What animal do you like? - I like monkeys. | Bạn thích con vật nào? - Mình thích khỉ.\nDo you have a kite? - Yes, I do. | Bạn có con diều không? - Có, mình có."
  );

  const [examType, setExamType] = useState<ExamType>("unit-15m");
  const [reviewDensity, setReviewDensity] = useState<ReviewDensity>("standard");
  const [theme, setTheme] = useState<ExamThemeId>("vibrant-cards");
  const [exerciseTypes, setExerciseTypes] = useState<ExerciseType[]>(
    getPresetExercises(3, "unit-15m")
  );
  const [showMatrixPicker, setShowMatrixPicker] = useState(false);
  const [variantCount, setVariantCount] = useState<number>(1);

  const [authorCredit, setAuthorCredit] = useState("Ms Thư - English");
  const [schoolName, setSchoolName] = useState("");
  const [audioQrUrl, setAudioQrUrl] = useState("");

  const [variants, setVariants] = useState<GeneratedExam[]>([]);
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [showAnswerKeySheet, setShowAnswerKeySheet] = useState(true);

  const [generating, setGenerating] = useState(false);
  const [synthesizingAudio, setSynthesizingAudio] = useState(false);
  const [synthesizingExId, setSynthesizingExId] = useState<string | null>(null);
  const [activeAudioUrl, setActiveAudioUrl] = useState<string>("");
  const [activeAudioLabel, setActiveAudioLabel] = useState<string>("");
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [exportingZip, setExportingZip] = useState(false);
  const [comfyRunningCount, setComfyRunningCount] = useState(0);
  const [bannerMsg, setBannerMsg] = useState("");
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);
  const [savedExams, setSavedExams] = useState<GeneratedExam[]>([]);

  useEffect(() => {
    const current = clientGetCurrentUser();
    if (current) {
      setUser(current);
      setAuthorCredit(current.defaultAuthorCredit || "Ms Thư - English");
      setSchoolName(current.defaultSchoolName || "");
    }
    setBooting(false);
  }, []);

  useEffect(() => {
    const units =
      bookId === "custom"
        ? []
        : getUnitsByFilter({ bookId, grade, semester });
    setAvailableUnits(units);
    if (units.length > 0) {
      setSelectedUnitIds(
        examType === "unit-15m"
          ? [units[0].id]
          : units.slice(0, Math.min(5, units.length)).map((u) => u.id)
      );
    } else {
      setSelectedUnitIds([]);
    }
  }, [bookId, grade, semester, examType]);

  const handleExamTypeOrGradeChange = (
    nextGrade: GradeLevel,
    nextType: ExamType
  ) => {
    setGrade(nextGrade);
    setExamType(nextType);
    setExerciseTypes(getPresetExercises(nextGrade, nextType));
    setTheme(getRecommendedTheme(nextType, nextGrade));
    setReviewDensity(nextType === "review-outline" ? "extended" : "standard");
  };

  const activeExam = variants[activeVariantIdx] || null;

  const handleGenerateExam = useCallback(async () => {
    if (!user) return;
    setGenerating(true);
    setBannerMsg("");
    try {
      const bookMeta = getBookMeta(bookId);
      let units =
        bookId === "custom"
          ? [
              parseCustomTopicToUnit({
                grade,
                semester,
                title: customTitle || "Custom Topic Test",
                rawVocabLines: customVocab,
                rawPatternLines: customPatterns,
              }),
            ]
          : selectedUnitIds.length > 0
          ? getUnitsByIds(bookId, selectedUnitIds)
          : getUnitsByFilter({ bookId, grade, semester });

      if (units.length === 0) {
        units = getUnitsByFilter({ bookId: "global-success", grade }).slice(0, 3);
      }

      const generatedList: GeneratedExam[] = [];
      for (let v = 1; v <= variantCount; v++) {
        const built = await generateExamVariant({
          bookMeta,
          grade,
          semester,
          units,
          examType,
          reviewDensity,
          theme,
          exerciseTypes,
          variantIndex: v,
          brandingOverrides: {
            authorCredit: authorCredit.trim() || "Ms Thư - English",
            schoolName: schoolName.trim(),
            audioQrUrl: audioQrUrl.trim(),
            variantLabel: `Test ${v}`,
          },
        });
        const saved = clientSaveExam(built, user.id);
        generatedList.push(saved);
      }

      clientIncrementQuota(user.id, variantCount);
      setVariants(generatedList);
      setActiveVariantIdx(0);
      const totalQ = generatedList[0].exercises.reduce(
        (sum, ex) => sum + ex.items.length,
        0
      );
      setBannerMsg(
        generatedList.length > 1
          ? `Đã tạo thành công ${generatedList.length} mã đề tương đương (${generatedList
              .map((v) => v.branding.variantLabel)
              .join(", ")}) • ${totalQ} câu/đề!`
          : `Đã tạo đề mới (${generatedList[0].branding.examSubtitle}) — ${generatedList[0].exercises.length} phần • ${totalQ} câu!`
      );
    } finally {
      setGenerating(false);
    }
  }, [
    user,
    bookId,
    grade,
    semester,
    selectedUnitIds,
    examType,
    reviewDensity,
    theme,
    exerciseTypes,
    variantCount,
    authorCredit,
    schoolName,
    audioQrUrl,
    customTitle,
    customVocab,
    customPatterns,
  ]);

  useEffect(() => {
    if (user && variants.length === 0 && availableUnits.length > 0) {
      void handleGenerateExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, availableUnits.length]);

  const handleUpdateActiveExam = (updated: GeneratedExam) => {
    setVariants((prev) =>
      prev.map((v, idx) => (idx === activeVariantIdx ? updated : v))
    );
  };

  const handleSaveEdits = () => {
    if (!activeExam || !user) return;
    clientSaveExam(activeExam, user.id);
    setBannerMsg("Đã lưu mọi chỉnh sửa trên trang A4 vào Kho đề!");
  };

  const handleSynthesizeSingleExercise = async (targetEx: ExamExercise) => {
    if (!activeExam) return;
    setSynthesizingAudio(true);
    setSynthesizingExId(targetEx.id);
    try {
      const { wavUrl } = await synthesizeDoubleReadExerciseWav(
        targetEx,
        (msg) => setBannerMsg(msg)
      );
      const nextExam: GeneratedExam = {
        ...activeExam,
        exercises: activeExam.exercises.map((e) =>
          e.id === targetEx.id ? { ...e, listeningAudioUrl: wavUrl } : e
        ),
      };
      handleUpdateActiveExam(nextExam);
      if (user) clientSaveExam(nextExam, user.id);

      setActiveAudioUrl(wavUrl);
      setActiveAudioLabel(`Bài ${targetEx.exerciseNumber}: ${targetEx.title}`);
      setBannerMsg(
        `Đã tạo xong File Nghe đọc 2 lần cho Bài ${targetEx.exerciseNumber}! Đang phát tự động...`
      );
      setTimeout(() => {
        audioPlayerRef.current?.play().catch(() => {});
      }, 120);
    } catch (err) {
      setBannerMsg(
        `Lỗi tạo giọng đọc: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setSynthesizingAudio(false);
      setSynthesizingExId(null);
    }
  };

  const handleListeningAudioAction = async () => {
    if (!activeExam) return;
    if (synthesizingAudio) return;

    const listeningExs = activeExam.exercises.filter(
      (e) => e.part === "LISTENING"
    );
    const targets =
      listeningExs.length > 0
        ? listeningExs
        : activeExam.exercises
            .filter((e) => e.type !== "unit-theory")
            .slice(0, 1);

    if (targets.length === 0) return;

    setSynthesizingAudio(true);
    try {
      const updatedMap = new Map<string, string>();
      let firstUrl = "";
      let firstLabel = "";

      for (const ex of targets) {
        setSynthesizingExId(ex.id);
        const { wavUrl } = await synthesizeDoubleReadExerciseWav(ex, (msg) =>
          setBannerMsg(msg)
        );
        updatedMap.set(ex.id, wavUrl);
        if (!firstUrl) {
          firstUrl = wavUrl;
          firstLabel = `Bài ${ex.exerciseNumber}: ${ex.title}`;
        }
      }

      const nextExam: GeneratedExam = {
        ...activeExam,
        exercises: activeExam.exercises.map((e) =>
          updatedMap.has(e.id)
            ? { ...e, listeningAudioUrl: updatedMap.get(e.id) }
            : e
        ),
      };
      handleUpdateActiveExam(nextExam);
      if (user) clientSaveExam(nextExam, user.id);

      if (firstUrl) {
        setActiveAudioUrl(firstUrl);
        setActiveAudioLabel(firstLabel);
        setBannerMsg(
          listeningExs.length > 0
            ? `Đã tạo hoàn tất ${targets.length} file nghe đọc 2 lần chuẩn phòng thi! Đang phát bài đầu tiên...`
            : `Đã tạo & phát file nghe đọc 2 lần cho ${firstLabel}! (Mẹo: Chọn 'Đề Giữa Kỳ / Cuối Kỳ' bên trái nếu muốn đề có đủ 3 bài Listening riêng)`
        );
        setTimeout(() => {
          audioPlayerRef.current?.play().catch(() => {});
        }, 120);
      }
    } catch (err) {
      setBannerMsg(
        `Lỗi tạo file nghe: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setSynthesizingAudio(false);
      setSynthesizingExId(null);
    }
  };

  const handleRequestSingleComfy = async (item: QuestionItem) => {
    if (!item.visualKey || !activeExam) return;
    setComfyRunningCount((c) => c + 1);
    setBannerMsg(`Đang vẽ tranh AI cho "${item.visualKey}"...`);
    try {
      const res = await renderAiIllustrationDetailed(
        item.visualKey,
        item.imagePrompt || item.visualKey.replace(/_/g, " ")
      );
      if (res.ok && res.dataUrl) {
        const nextExam: GeneratedExam = {
          ...activeExam,
          exercises: activeExam.exercises.map((ex) => ({
            ...ex,
            items: ex.items.map((it) =>
              it.visualKey === item.visualKey ? { ...it, imageUrl: res.dataUrl! } : it
            ),
          })),
        };
        handleUpdateActiveExam(nextExam);
        if (user) clientSaveExam(nextExam, user.id);
        setBannerMsg(
          `Đã vẽ xong tranh AI cho "${item.visualKey}" (${
            res.engine === "local-comfy"
              ? "ComfyUI RTX 4070"
              : res.engine === "pollinations-flux-key"
              ? "Cloud Flux.1"
              : "Cloud AI Miễn Phí 24/7"
          })!`
        );
      } else {
        setBannerMsg(
          res.error ||
            "Không thể vẽ tranh AI lúc này. Đang giữ bộ tranh chuẩn SGK!"
        );
      }
    } finally {
      setComfyRunningCount((c) => Math.max(0, c - 1));
    }
  };

  const handleBatchComfyForExam = async () => {
    if (!activeExam) return;
    const seen = new Set<string>();
    const targets: QuestionItem[] = [];
    for (const ex of activeExam.exercises) {
      for (const it of ex.items) {
        if (it.visualKey && !it.imageUrl && !seen.has(it.visualKey)) {
          seen.add(it.visualKey);
          targets.push(it);
        }
      }
    }
    if (targets.length === 0) {
      setBannerMsg("Tất cả các câu trong đề đã có sẵn tranh minh họa!");
      return;
    }

    setComfyRunningCount(targets.length);
    for (const t of targets) {
      const res = await renderAiIllustrationDetailed(
        t.visualKey!,
        t.imagePrompt || t.visualKey!.replace(/_/g, " ")
      );
      setComfyRunningCount((c) => Math.max(0, c - 1));
      if (!res.ok || !res.dataUrl) {
        setComfyRunningCount(0);
        setBannerMsg(
          res.error ||
            "Chế độ Cloud AI tạm bận — mở Studio Tranh AI để xem đếm ngược hoặc gắn Key Flux!"
        );
        return;
      }
      setVariants((prev) =>
        prev.map((exObj) => ({
          ...exObj,
          exercises: exObj.exercises.map((ex) => ({
            ...ex,
            items: ex.items.map((it) =>
              it.visualKey === t.visualKey ? { ...it, imageUrl: res.dataUrl! } : it
            ),
          })),
        }))
      );
    }
    setBannerMsg("Đã vẽ hoàn tất tranh AI cho đề thi!");
  };

  const handleDownloadDocx = async () => {
    if (!activeExam) return;
    setExportingDocx(true);
    try {
      const blob = await buildStudentExamDocx(activeExam);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `De_Thi_${activeExam.bookId}_Lop${activeExam.grade}_${activeExam.branding.variantLabel}_MsThu.docx`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExportingDocx(false);
    }
  };

  const handleDownloadZipBundle = async () => {
    if (!activeExam) return;
    setExportingZip(true);
    setBannerMsg(
      "Đang đóng gói Trọn Bộ ZIP (Đề Word .docx + Đáp án & Script .docx + Tóm tắt đáp án)..."
    );
    try {
      const blob = await buildBrowserExamZipBlob(activeExam, (msg) =>
        setBannerMsg(msg)
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Tron_Bo_De_Thi_Lop${activeExam.grade}_${activeExam.branding.variantLabel}_MsThu.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setBannerMsg("Đã tải xuống trọn gói ZIP thành công!");
    } finally {
      setExportingZip(false);
    }
  };

  const openSavedDrawer = () => {
    if (!user) return;
    setSavedExams(clientListExams(user.id, user.role === "ADMIN"));
    setShowSavedDrawer(true);
  };

  const handleDeleteSaved = (id: string) => {
    clientDeleteExam(id);
    setSavedExams((prev) => prev.filter((e) => e.id !== id));
  };

  const handleLogout = () => {
    setActiveAudioUrl("");
    clientLogout();
    setUser(null);
    setVariants([]);
  };

  if (booting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <Loader2 className="w-7 h-7 animate-spin text-indigo-400 mr-2" />
        <span className="font-bold text-sm">
          Đang khởi động Ms Thư - English Exam Studio...
        </span>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthScreen
        onAuthenticated={(loggedUser) => {
          setUser(loggedUser);
          setAuthorCredit(loggedUser.defaultAuthorCredit || "Ms Thư - English");
          setSchoolName(loggedUser.defaultSchoolName || "");
        }}
      />
    );
  }

  const toggleUnit = (id: string) => {
    setSelectedUnitIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleExerciseType = (t: ExerciseType) => {
    setExerciseTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* TOP SAAS BAR */}
      <header className="no-print sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-black text-sm shadow">
            MT
          </div>
          <div>
            <div className="font-black text-sm tracking-tight flex items-center gap-2">
              <span>Ms Thư - English</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/25 text-indigo-200 border border-indigo-400/30">
                Primary Exam Web • Lớp 1–5
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              Xin chào <strong className="text-slate-200">{user.name}</strong> ({user.planName})
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setEditMode(!editMode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              editMode
                ? "bg-amber-500 text-slate-950 shadow"
                : "bg-slate-800 hover:bg-slate-700 text-slate-200"
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            {editMode ? "Đang Sửa Trực Tiếp" : "Sửa Trên Trang A4"}
          </button>

          {editMode && (
            <button
              type="button"
              onClick={handleSaveEdits}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Lưu
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowAnswerKeySheet(!showAnswerKeySheet)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              showAnswerKeySheet
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                : "bg-slate-800 text-slate-300"
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" />
            {showAnswerKeySheet ? "Kèm Đáp Án & Script" : "Ẩn Đáp Án"}
          </button>

          <button
            type="button"
            disabled={!activeExam || synthesizingAudio}
            onClick={handleListeningAudioAction}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white flex items-center gap-1.5 cursor-pointer"
          >
            {synthesizingAudio ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
            {synthesizingAudio ? "Đang Tạo File Nghe..." : "Phát / Tạo Nghe (2 lần)"}
          </button>

          <button
            type="button"
            disabled={!activeExam}
            onClick={() => setShowAiModal(true)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white flex items-center gap-1.5 cursor-pointer"
          >
            {comfyRunningCount > 0 ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            {comfyRunningCount > 0
              ? `Tranh AI (${comfyRunningCount})`
              : "Tranh AI (ComfyUI)"}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            In / Xuất PDF Màu A4
          </button>

          <button
            type="button"
            disabled={exportingDocx || !activeExam}
            onClick={handleDownloadDocx}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white flex items-center gap-1.5 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            Word (.docx)
          </button>

          <button
            type="button"
            disabled={exportingZip || !activeExam}
            onClick={handleDownloadZipBundle}
            className="px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 shadow flex items-center gap-1.5 cursor-pointer"
          >
            {exportingZip ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Archive className="w-3.5 h-3.5" />
            )}
            Tải Trọn Bộ ZIP
          </button>

          <button
            type="button"
            onClick={openSavedDrawer}
            title="Kho đề đã lưu"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
          >
            <FolderOpen className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setShowAdminModal(true)}
            title="Quản trị & Nạp Ngân hàng đề"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleLogout}
            title="Đăng xuất"
            className="p-2 rounded-xl bg-slate-800 hover:bg-rose-700 text-slate-300 hover:text-white cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* WORKSPACE BODY */}
      <div className="flex-1 flex">
        <aside className="no-print w-96 shrink-0 bg-white border-r border-slate-200 p-4 overflow-y-auto max-h-[calc(100vh-56px)] sticky top-[56px] space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              1. Bộ Sách Giáo Khoa (Lớp 1–5)
            </label>
            <select
              value={bookId}
              onChange={(e) => setBookId(e.target.value as BookSeriesId)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-slate-900 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {BOOK_SERIES_LIST.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
            {BOOK_SERIES_LIST.find((b) => b.id === bookId)?.regionNote && (
              <p className="text-[11px] text-slate-500">
                {BOOK_SERIES_LIST.find((b) => b.id === bookId)?.regionNote}
              </p>
            )}
          </div>

          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-7">
              <label className="block font-extrabold text-slate-800 mb-1">
                2. Khối Lớp
              </label>
              <div className="grid grid-cols-5 gap-1">
                {([1, 2, 3, 4, 5] as GradeLevel[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => handleExamTypeOrGradeChange(g, examType)}
                    className={`py-1.5 rounded-lg font-extrabold border transition cursor-pointer ${
                      grade === g
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    L{g}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-5">
              <label className="block font-extrabold text-slate-800 mb-1">
                Học Kỳ
              </label>
              <div className="grid grid-cols-2 gap-1">
                {([1, 2] as Semester[]).map((sem) => (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => setSemester(sem)}
                    className={`py-1.5 rounded-lg font-extrabold border transition cursor-pointer ${
                      semester === sem
                        ? "bg-purple-600 text-white border-purple-600"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    HK{sem}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-indigo-600" />
              3. Loại Đề &amp; Số Mã Đề Tương Đương
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ["unit-15m", "Phiếu 15 Phút (Unit)"],
                  ["midterm", "Đề Giữa Học Kỳ"],
                  ["final", "Đề Cuối Kỳ (4 Kỹ Năng)"],
                  ["review-outline", "Đề Cương Ôn Tập"],
                ] as [ExamType, string][]
              ).map(([tId, label]) => (
                <button
                  key={tId}
                  type="button"
                  onClick={() => handleExamTypeOrGradeChange(grade, tId)}
                  className={`px-2.5 py-2 rounded-xl border text-left font-bold transition cursor-pointer ${
                    examType === tId
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-slate-600">
                Số câu mỗi bài:
              </span>
              <div className="flex gap-1">
                {(
                  [
                    ["standard", "Vừa"],
                    ["extended", "Nhiều"],
                    ["intensive", "Chuyên sâu"],
                  ] as [ReviewDensity, string][]
                ).map(([dId, dLabel]) => (
                  <button
                    key={dId}
                    type="button"
                    onClick={() => setReviewDensity(dId)}
                    className={`px-2 py-1 rounded-lg font-bold border cursor-pointer text-[11px] ${
                      reviewDensity === dId
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {dLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-slate-600">
                Trộn nhiều mã đề (Test 1, 2, 3):
              </span>
              <div className="flex gap-1">
                {[1, 2, 3].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setVariantCount(cnt)}
                    className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${
                      variantCount === cnt
                        ? "bg-amber-500 text-slate-950 border-amber-500"
                        : "bg-slate-50 text-slate-700 border-slate-200"
                    }`}
                  >
                    {cnt} đề
                  </button>
                ))}
              </div>
            </div>
          </div>

          {bookId === "custom" ? (
            <div className="space-y-2 p-3 rounded-xl bg-amber-50/60 border border-amber-200">
              <div className="font-extrabold text-amber-950">
                4. Nhập Từ Vựng &amp; Mẫu Câu Tùy Chỉnh
              </div>
              <input
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Tên bài kiểm tra..."
                className="w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white font-bold"
              />
              <textarea
                rows={4}
                value={customVocab}
                onChange={(e) => setCustomVocab(e.target.value)}
                placeholder="từ tiếng Anh : nghĩa tiếng Việt"
                className="w-full p-2 rounded-lg border border-amber-300 bg-white font-mono text-[11px]"
              />
              <textarea
                rows={3}
                value={customPatterns}
                onChange={(e) => setCustomPatterns(e.target.value)}
                placeholder="Question? - Answer. | Nghĩa tiếng Việt"
                className="w-full p-2 rounded-lg border border-amber-300 bg-white font-mono text-[11px]"
              />
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-extrabold text-slate-800">
                  4. Phạm vi Unit ({selectedUnitIds.length}/{availableUnits.length})
                </label>
                <div className="flex gap-2 text-[11px] font-bold text-indigo-600">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedUnitIds(availableUnits.map((u) => u.id))
                    }
                    className="hover:underline cursor-pointer"
                  >
                    Cả kỳ
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedUnitIds(
                        availableUnits[0] ? [availableUnits[0].id] : []
                      )
                    }
                    className="hover:underline cursor-pointer"
                  >
                    1 Unit
                  </button>
                </div>
              </div>

              <div className="max-h-44 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100 bg-slate-50/50">
                {availableUnits.map((u) => {
                  const checked = selectedUnitIds.includes(u.id);
                  return (
                    <label
                      key={u.id}
                      className={`flex items-start gap-2 px-2.5 py-1.5 cursor-pointer hover:bg-indigo-50/40 ${
                        checked ? "bg-indigo-50/80" : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleUnit(u.id)}
                        className="mt-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-slate-800 truncate">
                          {u.title}
                        </div>
                        <div className="text-[10.5px] text-slate-500 truncate">
                          {u.topicVi} ({u.vocabulary.length} từ)
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-indigo-600" />
              5. Giao Diện Trang Đề A4 (Đổi Tức Thì)
            </label>
            <div className="space-y-1.5">
              {THEME_OPTIONS.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => {
                    setTheme(th.id);
                    if (activeExam) {
                      handleUpdateActiveExam({ ...activeExam, theme: th.id });
                    }
                  }}
                  className={`w-full p-2 rounded-xl border text-left transition cursor-pointer ${
                    (activeExam?.theme || theme) === th.id
                      ? `${th.accent} border-2 shadow-2xs`
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="font-extrabold">{th.name}</div>
                  <div className="text-[10.5px] opacity-80">{th.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowMatrixPicker(!showMatrixPicker)}
              className="w-full px-3 py-2 bg-slate-50 flex items-center justify-between font-extrabold text-slate-800 cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <CheckSquare className="w-4 h-4 text-indigo-600" />
                6. Ma Trận Dạng Bài ({exerciseTypes.length} bài
                {activeExam
                  ? ` • ${activeExam.exercises.reduce(
                      (s, ex) => s + ex.items.length,
                      0
                    )} câu`
                  : ""}
                )
              </span>
              {showMatrixPicker ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {showMatrixPicker && (
              <div className="max-h-52 overflow-y-auto p-2 space-y-1 bg-white">
                {EXERCISE_CATALOG.map((item) => (
                  <label
                    key={item.type}
                    className="flex items-start gap-2 p-1 rounded hover:bg-slate-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={exerciseTypes.includes(item.type)}
                      onChange={() => toggleExerciseType(item.type)}
                      className="mt-0.5"
                    />
                    <span className="text-[11px] text-slate-700 font-medium">
                      {item.labelVi}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2 p-3 rounded-xl bg-purple-50/50 border border-purple-200">
            <div className="font-extrabold text-purple-950">
              7. Nguồn Góc Đề &amp; Tiêu Đề Trường
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                Nguồn hiển thị ở góc đề &amp; chân trang:
              </label>
              <input
                value={authorCredit}
                onChange={(e) => {
                  setAuthorCredit(e.target.value);
                  if (activeExam) {
                    handleUpdateActiveExam({
                      ...activeExam,
                      branding: {
                        ...activeExam.branding,
                        authorCredit: e.target.value,
                      },
                    });
                  }
                }}
                className="w-full px-2.5 py-1.5 rounded-lg border border-purple-300 bg-white font-bold text-purple-950"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                Tên trường / lớp (Tùy chọn):
              </label>
              <input
                value={schoolName}
                onChange={(e) => {
                  setSchoolName(e.target.value);
                  if (activeExam) {
                    handleUpdateActiveExam({
                      ...activeExam,
                      branding: {
                        ...activeExam.branding,
                        schoolName: e.target.value,
                      },
                    });
                  }
                }}
                placeholder="VD: TRƯỜNG TIỂU HỌC KIM ĐỒNG"
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                Link QR File Nghe in lên góc đề (Tùy chọn):
              </label>
              <input
                value={audioQrUrl}
                onChange={(e) => {
                  setAudioQrUrl(e.target.value);
                  if (activeExam) {
                    handleUpdateActiveExam({
                      ...activeExam,
                      branding: {
                        ...activeExam.branding,
                        audioQrUrl: e.target.value,
                      },
                    });
                  }
                }}
                placeholder="https://drive.google.com/..."
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={generating}
            onClick={handleGenerateExam}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 hover:opacity-95 disabled:opacity-60 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            {generating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {generating
              ? "Đang Sinh Bộ Đề Chuẩn SGK..."
              : variantCount > 1
              ? `Tạo ${variantCount} Mã Đề Mới`
              : "Tạo Đề Thi Mới Ngay"}
          </button>
        </aside>

        {/* RIGHT A4 LIVE PREVIEW CANVAS */}
        <main className="print-container flex-1 p-6 overflow-y-auto">
          <div className="no-print max-w-[210mm] mx-auto mb-4 space-y-2.5">
            {bannerMsg && (
              <div className="px-4 py-2.5 rounded-xl bg-indigo-950 text-indigo-100 text-xs font-semibold flex items-center justify-between shadow">
                <span>{bannerMsg}</span>
                <button
                  type="button"
                  onClick={() => setBannerMsg("")}
                  className="text-indigo-300 hover:text-white ml-4 cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            )}

            {activeAudioUrl && (
              <div className="px-4 py-2.5 rounded-xl bg-white border-2 border-orange-300 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-orange-900">
                  <Volume2 className="w-4 h-4 text-orange-600" />
                  <span>Trình phát bài nghe (Đọc 2 lần): {activeAudioLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <audio
                    ref={audioPlayerRef}
                    controls
                    src={activeAudioUrl}
                    className="h-8 w-64"
                  />
                  <a
                    href={activeAudioUrl}
                    download="Listening_Audio_2x_MsThu.wav"
                    className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải .wav
                  </a>
                </div>
              </div>
            )}

            {variants.length > 1 && (
              <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl shadow-xs border border-slate-200 w-fit">
                <span className="text-xs font-bold text-slate-500 px-2">
                  Chuyển mã đề:
                </span>
                {variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveVariantIdx(idx)}
                    className={`px-3.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer transition ${
                      activeVariantIdx === idx
                        ? "bg-indigo-600 text-white shadow-2xs"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {v.branding.variantLabel}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeExam ? (
            <A4ExamPaper
              exam={activeExam}
              editMode={editMode}
              showAnswerKeySheet={showAnswerKeySheet}
              isTrialWatermark={user.role === "TRIAL"}
              synthesizingExId={synthesizingExId}
              onUpdateExam={handleUpdateActiveExam}
              onRequestComfyRender={handleRequestSingleComfy}
              onRequestExerciseAudio={handleSynthesizeSingleExercise}
            />
          ) : (
            <div className="no-print max-w-md mx-auto mt-24 text-center text-slate-500 space-y-3">
              <Eye className="w-10 h-10 mx-auto text-slate-400" />
              <p className="font-bold text-sm">
                Chọn Bộ Sách, Khối Lớp &amp; Unit bên trái rồi bấm &ldquo;Tạo Đề Thi Mới Ngay&rdquo;
              </p>
            </div>
          )}
        </main>
      </div>

      {showSavedDrawer && (
        <div className="no-print fixed inset-0 z-40 bg-slate-950/50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full shadow-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-black text-sm text-slate-900">
                Kho Đề Đã Lưu ({savedExams.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowSavedDrawer(false)}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Đóng
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 mt-2">
              {savedExams.map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setVariants([item]);
                      setActiveVariantIdx(0);
                      setShowSavedDrawer(false);
                    }}
                    className="text-left flex-1 cursor-pointer hover:text-indigo-700"
                  >
                    <div className="text-xs font-extrabold text-slate-900">
                      {item.branding.examTitle} ({item.branding.variantLabel})
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {item.branding.examSubtitle}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSaved(item.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {savedExams.length === 0 && (
                <div className="py-12 text-center text-xs text-slate-400">
                  Chưa có đề nào trong kho.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showAiModal && activeExam && (
        <AiIllustrationModal
          exam={activeExam}
          onUpdateExam={(updated) => {
            handleUpdateActiveExam(updated);
            if (user) clientSaveExam(updated, user.id);
          }}
          onClose={() => setShowAiModal(false)}
        />
      )}

      {showAdminModal && (
        <AdminModal
          currentUser={user}
          onClose={() => setShowAdminModal(false)}
        />
      )}
    </div>
  );
}
