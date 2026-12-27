"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Archive,
  BookOpen,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Download,
  Edit3,
  Eye,
  FileDown,
  FolderOpen,
  KeyRound,
  Lightbulb,
  Loader2,
  LogOut,
  Printer,
  Ruler,
  Settings,
  Sparkles,
  Star,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import { A4ExamPaper } from "@/components/exam/A4ExamPaper";
import { ThemePicker } from "@/components/studio/ThemePicker";
import { PageGuides } from "@/components/exam/PageGuides";
import { AdminModal } from "@/components/studio/AdminModal";
import { AiIllustrationModal } from "@/components/studio/AiIllustrationModal";
import { AuthScreen } from "@/components/studio/AuthScreen";
import { LessonPlanStudio } from "@/components/studio/LessonPlanStudio";
import { SEASON_ICON, SeasonScene } from "@/components/studio/season/SeasonScene";
import { fieldClass, Segmented, ToolButton } from "@/components/studio/ui";
import { useSeason } from "@/lib/client/use-season";
import { DEFAULT_THEME, getExamTheme } from "@/lib/exam-themes";
import {
  buildBrowserExamZipBlob,
  renderAiIllustrationDetailed,
  synthesizeDoubleReadExerciseWav,
} from "@/lib/client/browser-media";
import {
  deleteFromLibrary,
  getOpenExamId,
  type LibraryEntry,
  listLibrary,
  loadFromLibrary,
  renameInLibrary,
  saveToLibrary,
  setOpenExamId,
} from "@/lib/client/exam-library";
import {
  clientGetCurrentUser,
  clientIncrementQuota,
  clientLogout,
} from "@/lib/client/saas-store";
import {
  BOOK_SERIES_LIST,
  getBookMeta,
  getUnitsByFilter,
  getUnitsByIds,
} from "@/lib/curriculum";
import { buildStudentExamDocx, buildTeacherKeyDocx } from "@/lib/export/docx-exporter";
import {
  generateExamVariant,
  parseCustomTopicToUnit,
} from "@/lib/generator/exam-generator";
import {
  EXERCISE_CATALOG,
  SECONDARY_CATALOG,
  getPresetExercises,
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

const MODE_KEY = "msthu_studio_mode_v1";
const EXPLAIN_KEY = "msthu_show_explain_v1";
const THEME_KEY = "msthu_exam_theme_v1";
const MARGIN_KEY = "msthu_page_margin_v1";
const MARGIN_MIN = 4;
const MARGIN_MAX = 20;
const MARGIN_DEFAULT = 8;

export function ExamStudioApp() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [booting, setBooting] = useState(true);
  /** Đang soạn đề hay soạn giáo án. */
  const [mode, setMode] = useState<"exam" | "plan">("exam");
  useEffect(() => {
    if (localStorage.getItem(MODE_KEY) === "plan") setMode("plan");
  }, []);
  const chooseMode = (next: "exam" | "plan") => {
    setMode(next);
    localStorage.setItem(MODE_KEY, next);
  };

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
  const [exerciseTypes, setExerciseTypes] = useState<ExerciseType[]>(
    getPresetExercises(3, "unit-15m")
  );
  const [showMatrixPicker, setShowMatrixPicker] = useState(false);
  const { current: seasonNow, season, previewing, toggle: toggleSeason } = useSeason();
  const SeasonIcon = seasonNow && SEASON_ICON[seasonNow.id];
  const [paperTheme, setPaperTheme] = useState<ExamThemeId>(DEFAULT_THEME);
  const [defaultTheme, setDefaultTheme] = useState<ExamThemeId>(DEFAULT_THEME);
  useEffect(() => {
    const saved = getExamTheme(localStorage.getItem(THEME_KEY) || undefined).id;
    setPaperTheme(saved);
    setDefaultTheme(saved);
  }, []);
  const [variantCount, setVariantCount] = useState<number>(1);

  const [authorCredit, setAuthorCredit] = useState("Ms Thư - English");
  const [schoolName, setSchoolName] = useState("");
  const [audioQrUrl, setAudioQrUrl] = useState("");

  const [variants, setVariants] = useState<GeneratedExam[]>([]);
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [showPageGuides, setShowPageGuides] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  useEffect(() => {
    if (!showDownloadMenu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowDownloadMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showDownloadMenu]);
  const [pageMargin, setPageMargin] = useState(MARGIN_DEFAULT);
  useEffect(() => {
    const saved = Number(localStorage.getItem(MARGIN_KEY));
    if (saved >= MARGIN_MIN && saved <= MARGIN_MAX) setPageMargin(saved);
  }, []);
  const handlePageMargin = (mm: number) => {
    const v = Math.min(MARGIN_MAX, Math.max(MARGIN_MIN, Math.round(mm)));
    setPageMargin(v);
    localStorage.setItem(MARGIN_KEY, String(v));
  };
  const [showAnswerKeySheet, setShowAnswerKeySheet] = useState(true);
  const [showExplanations, setShowExplanations] = useState(false);
  useEffect(() => {
    if (localStorage.getItem(EXPLAIN_KEY) === "1") setShowExplanations(true);
  }, []);
  const toggleExplanations = () => {
    // Lời giải thích nằm trong trang đáp án nên bật kèm trang đó
    const next = !(showExplanations && showAnswerKeySheet);
    setShowExplanations(next);
    if (next) setShowAnswerKeySheet(true);
    localStorage.setItem(EXPLAIN_KEY, next ? "1" : "0");
  };
  const [explanations, setExplanations] = useState<Map<string, string> | null>(null);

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
  /** Màn hình hẹp chỉ hiện một trong hai phần. */
  const [mobilePane, setMobilePane] = useState<"setup" | "paper">("setup");
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);
  const [library, setLibrary] = useState<LibraryEntry[]>([]);
  const [renaming, setRenaming] = useState<{ id: string; name: string } | null>(
    null
  );
  const [libraryReady, setLibraryReady] = useState(false);
  /** Bản đề đã ghi vào kho gần nhất, theo id. */
  const persistedRef = useRef(new Map<string, GeneratedExam>());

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
          : grade >= 6
          ? units.slice(0, examType === "midterm" ? 3 : units.length).map((u) => u.id)
          : units.slice(0, Math.min(5, units.length)).map((u) => u.id)
      );
    } else {
      setSelectedUnitIds([]);
    }
  }, [bookId, grade, semester, examType]);

  const handleExamTypeOrGradeChange = (
    nextGrade: GradeLevel,
    requestedType: ExamType
  ) => {
    const nextType: ExamType =
      requestedType === "handwriting" && nextGrade > 2 ? "unit-15m" : requestedType;
    setGrade(nextGrade);
    if (nextGrade >= 6) setBookId("global-success");
    setExamType(nextType);
    setExerciseTypes(getPresetExercises(nextGrade, nextType));
    setReviewDensity(nextType === "review-outline" ? "extended" : "standard");
  };

  const activeExam = variants[activeVariantIdx] || null;
  useEffect(() => {
    if (!showExplanations || !activeExam || activeExam.examType === "handwriting") {
      setExplanations(null);
      return;
    }
    let cancelled = false;
    // Kho giải thích khá nặng, chỉ tải khi bật
    import("@/lib/explain")
      .then(({ explainExam }) => !cancelled && setExplanations(explainExam(activeExam)))
      .catch(() => !cancelled && setBannerMsg("Chưa tải được lời giải thích, hãy thử tải lại trang."));
    return () => {
      cancelled = true;
    };
  }, [showExplanations, activeExam]);
  const hasListening =
    activeExam?.exercises.some((e) => e.part === "LISTENING") ?? false;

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
      const mixSeed = Date.now();
      for (let v = 1; v <= variantCount; v++) {
        const built = await generateExamVariant({
          bookMeta,
          grade,
          semester,
          units,
          examType,
          reviewDensity,
          theme: paperTheme,
          exerciseTypes,
          variantIndex: v,
          mixSeed,
          brandingOverrides: {
            authorCredit: authorCredit.trim() || "Ms Thư - English",
            schoolName: schoolName.trim(),
            audioQrUrl: audioQrUrl.trim(),
            variantLabel: `Test ${v}`,
          },
        });
        generatedList.push({ ...built, ownerId: user.id });
      }

      clientIncrementQuota(user.id, variantCount);
      setVariants(generatedList);
      setActiveVariantIdx(0);
      setActiveAudioUrl("");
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
    exerciseTypes,
    variantCount,
    authorCredit,
    schoolName,
    audioQrUrl,
    customTitle,
    customVocab,
    customPatterns,
  ]);

  /** Đưa đề trong kho lên trang, kèm thanh phát file nghe đã lưu. */
  const showSavedExam = (exam: GeneratedExam) => {
    persistedRef.current.set(exam.id, exam);
    setVariants([exam]);
    setActiveVariantIdx(0);
    const withAudio = exam.exercises.find(
      (e) => e.part === "LISTENING" && e.listeningAudioUrl
    );
    setActiveAudioUrl(withAudio?.listeningAudioUrl || "");
    setActiveAudioLabel(
      withAudio ? `Bài ${withAudio.exerciseNumber}: ${withAudio.title}` : ""
    );
  };

  // Đăng nhập hoặc F5: nạp kho đề rồi mở lại đề đã lưu đang xem dở
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    void (async () => {
      try {
        const entries = await listLibrary(user.id, user.role === "ADMIN");
        const openId = getOpenExamId();
        const exam = entries.some((e) => e.exam.id === openId)
          ? await loadFromLibrary(openId!)
          : null;
        if (cancelled) return;
        setLibrary(entries);
        if (exam) {
          showSavedExam(exam);
          setMobilePane("paper");
        }
      } catch (err) {
        console.warn("Không mở được kho đề", err);
        if (!cancelled)
          setBannerMsg("Trình duyệt không mở được kho đề, đề sẽ không lưu lại được.");
      }
      if (!cancelled) setLibraryReady(true);
    })();
    return () => {
      cancelled = true;
      setLibraryReady(false);
    };
  }, [user]);

  useEffect(() => {
    if (libraryReady && variants.length === 0 && availableUnits.length > 0) {
      void handleGenerateExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [libraryReady, availableUnits.length]);

  // Đổi mã đề hoặc mở đề khác: thanh phát chỉ phát bài nghe của đề đang xem
  const activeExamId = activeExam?.id;
  const activeExamIdRef = useRef(activeExamId);
  activeExamIdRef.current = activeExamId;
  useEffect(() => {
    const exam = variants.find((v) => v.id === activeExamId);
    const withAudio = exam?.exercises.find(
      (e) => e.part === "LISTENING" && e.listeningAudioUrl
    );
    setActiveAudioUrl(withAudio?.listeningAudioUrl || "");
    setActiveAudioLabel(
      withAudio ? `Bài ${withAudio.exerciseNumber}: ${withAudio.title}` : ""
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExamId]);

  const isActiveSaved = library.some((e) => e.exam.id === activeExam?.id);

  useEffect(() => {
    if (activeExam && libraryReady) {
      setOpenExamId(isActiveSaved ? activeExam.id : null);
    }
  }, [activeExam, libraryReady, isActiveSaved]);

  const persistExam = async (exam: GeneratedExam) => {
    if (!user) return;
    const entry = await saveToLibrary(exam, user.id);
    persistedRef.current.set(exam.id, exam);
    setLibrary((prev) => [
      entry,
      ...prev.filter((e) => e.exam.id !== exam.id),
    ]);
  };

  const reportSaveError = (err: unknown) => {
    console.warn("Không lưu được đề", err);
    setBannerMsg(
      "Không lưu được đề vào kho. Bộ nhớ trình duyệt có thể đã đầy, hãy xóa bớt đề cũ."
    );
  };

  // Đề đã lưu thì mọi chỉnh sửa, tranh và file nghe mới đều tự lưu theo
  useEffect(() => {
    const changed = variants.filter(
      (v) =>
        library.some((e) => e.exam.id === v.id) &&
        persistedRef.current.get(v.id) !== v
    );
    if (changed.length === 0) return;
    const timer = setTimeout(() => {
      for (const exam of changed) persistExam(exam).catch(reportSaveError);
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variants, library]);

  const handleChooseTheme = (id: ExamThemeId) => {
    setPaperTheme(id);
    setVariants((prev) => prev.map((v) => (v.theme === id ? v : { ...v, theme: id })));
  };

  const handleUpdateActiveExam = (updated: GeneratedExam) => {
    setVariants((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));
  };

  /** Tạo file nghe cho các bài và gắn vào đề. Trả về URL theo id bài. */
  const synthesizeInto = async (examId: string, targets: ExamExercise[]) => {
    setSynthesizingAudio(true);
    try {
      const urls = new Map<string, string>();
      for (const ex of targets) {
        setSynthesizingExId(ex.id);
        const { wavUrl } = await synthesizeDoubleReadExerciseWav(ex, (msg) =>
          setBannerMsg(msg)
        );
        urls.set(ex.id, wavUrl);
      }
      setVariants((prev) =>
        prev.map((v) =>
          v.id === examId
            ? {
                ...v,
                exercises: v.exercises.map((e) =>
                  urls.has(e.id) ? { ...e, listeningAudioUrl: urls.get(e.id) } : e
                ),
              }
            : v
        )
      );
      return urls;
    } finally {
      setSynthesizingAudio(false);
      setSynthesizingExId(null);
    }
  };

  const handleToggleSaved = async () => {
    if (!activeExam || !user) return;
    if (isActiveSaved) {
      if (window.confirm("Bỏ đề này và file nghe của đề khỏi Kho đề?")) {
        await handleDeleteSaved(activeExam.id);
        setBannerMsg("Đã bỏ đề khỏi Kho đề.");
      }
      return;
    }
    try {
      // Xin trình duyệt đừng tự dọn kho đề khi máy thiếu chỗ
      void navigator.storage?.persist?.();
      await persistExam(activeExam);
    } catch (err) {
      reportSaveError(err);
      return;
    }
    const missing = activeExam.exercises.filter(
      (e) => e.part === "LISTENING" && !e.listeningAudioUrl
    );
    if (missing.length === 0 || synthesizingAudio) {
      setBannerMsg("Đã lưu đề vào Kho đề. Các chỉnh sửa sau này tự lưu theo.");
      return;
    }
    try {
      const urls = await synthesizeInto(activeExam.id, missing);
      if (activeExamIdRef.current === activeExam.id) {
        setActiveAudioUrl(urls.get(missing[0].id) || "");
        setActiveAudioLabel(`Bài ${missing[0].exerciseNumber}: ${missing[0].title}`);
      }
      setBannerMsg(
        `Đã lưu đề và ${missing.length} file nghe vào Kho đề. Các chỉnh sửa sau này tự lưu theo.`
      );
    } catch (err) {
      setBannerMsg(
        `Đã lưu đề, nhưng chưa tạo được file nghe: ${
          err instanceof Error ? err.message : String(err)
        }`
      );
    }
  };

  const playAudio = (examId: string, url: string, ex: ExamExercise) => {
    // Tạo xong mà người dùng đã chuyển sang đề khác thì không phát
    if (activeExamIdRef.current !== examId) return;
    setActiveAudioUrl(url);
    setActiveAudioLabel(`Bài ${ex.exerciseNumber}: ${ex.title}`);
    setTimeout(() => {
      audioPlayerRef.current?.play().catch(() => {});
    }, 120);
  };

  const handleSynthesizeSingleExercise = async (targetEx: ExamExercise) => {
    if (!activeExam || synthesizingAudio) return;
    try {
      const urls = await synthesizeInto(activeExam.id, [targetEx]);
      playAudio(activeExam.id, urls.get(targetEx.id)!, targetEx);
      setBannerMsg(
        `Đã tạo xong File Nghe đọc 2 lần cho Bài ${targetEx.exerciseNumber}! Đang phát tự động...`
      );
    } catch (err) {
      setBannerMsg(
        `Lỗi tạo giọng đọc: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  };

  const handleListeningAudioAction = async () => {
    if (!activeExam || synthesizingAudio) return;

    const targets = activeExam.exercises.filter((e) => e.part === "LISTENING");
    if (targets.length === 0) return;

    try {
      const urls = await synthesizeInto(activeExam.id, targets);
      playAudio(activeExam.id, urls.get(targets[0].id)!, targets[0]);
      setBannerMsg(
        `Đã tạo hoàn tất ${targets.length} file nghe đọc 2 lần chuẩn phòng thi! Đang phát bài đầu tiên...`
      );
    } catch (err) {
      setBannerMsg(
        `Lỗi tạo file nghe: ${err instanceof Error ? err.message : String(err)}`
      );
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

  const handleDownloadDocx = async (kind: "student" | "key" = "student") => {
    if (!activeExam) return;
    setExportingDocx(true);
    try {
      const blob =
        kind === "key"
          ? await buildTeacherKeyDocx(activeExam, showExplanations ? explanations : null)
          : await buildStudentExamDocx(activeExam);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${kind === "key" ? "Dap_An" : activeExam.examType === "review-outline" ? "De_Cuong" : "De_Thi"}_${activeExam.bookId}_Lop${activeExam.grade}_${activeExam.branding.variantLabel}_MsThu.docx`;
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
      const blob = await buildBrowserExamZipBlob(
        activeExam,
        (msg) => setBannerMsg(msg),
        showExplanations ? explanations : null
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

  const handleOpenSaved = async (id: string) => {
    setShowSavedDrawer(false);
    chooseMode("exam");
    setMobilePane("paper");
    if (id === activeExam?.id) return;
    try {
      const exam = await loadFromLibrary(id);
      if (exam) showSavedExam(exam);
    } catch (err) {
      console.warn("Không mở được đề", err);
      setBannerMsg("Không mở được đề này trong kho.");
    }
  };

  const handleRename = async () => {
    if (!renaming) return;
    const { id } = renaming;
    const name = renaming.name.trim();
    setRenaming(null);
    try {
      await renameInLibrary(id, name);
      setLibrary((prev) =>
        prev.map((e) =>
          e.exam.id === id ? { ...e, name: name || undefined } : e
        )
      );
    } catch (err) {
      console.warn("Không đổi được tên đề", err);
      setBannerMsg("Không đổi được tên đề.");
    }
  };

  const handleDeleteSaved = async (id: string) => {
    setLibrary((prev) => prev.filter((e) => e.exam.id !== id));
    await deleteFromLibrary(id).catch((err) => {
      console.warn("Không xóa được đề", err);
      setBannerMsg("Không xóa được đề khỏi kho.");
    });
  };

  const handleLogout = () => {
    setActiveAudioUrl("");
    clientLogout();
    setUser(null);
    setVariants([]);
  };

  if (booting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand text-white">
        <Loader2 className="w-7 h-7 animate-spin text-sun mr-2" />
        <span className="font-bold text-sm">
          Đang khởi động Ms Thư - English Exam Studio...
        </span>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthScreen
        season={season}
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
    setExerciseTypes((prev) => {
      const next = prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t];
      // Đề cấp 2 giữ thứ tự nghe, ngôn ngữ, đọc, viết
      return grade >= 6
        ? SECONDARY_CATALOG.map((c) => c.type).filter((x) => next.includes(x))
        : next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {season && <SeasonScene id={season.id} studio className="fixed inset-0 -z-10" />}
      <header className="no-print sticky top-0 z-30 h-16 bg-white/95 border-b border-line text-ink px-4 lg:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 shrink-0 rounded-2xl rounded-bl-[5px] bg-brand text-white font-bold flex items-center justify-center">
            MT
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-lg leading-tight tracking-[-0.02em] truncate">
              Ms Thư - English
            </div>
            <div className="text-[13px] text-ink/70 truncate">
              Xin chào {user.name} ({user.planName})
            </div>
          </div>
        </div>

        {season && (
          <p className="hidden lg:block px-4 py-1.5 rounded-full bg-brand-soft text-sm font-semibold text-[var(--season-accent)] whitespace-nowrap">
            {season.greeting}
          </p>
        )}
        <nav className="flex items-center gap-1 shrink-0">
          {seasonNow && SeasonIcon && (
            <button
              type="button"
              title={previewing ? "Thôi xem thử" : `${season ? "Tắt" : "Bật"} giao diện ${seasonNow.label}`}
              aria-label={`Giao diện ${seasonNow.label}`}
              aria-pressed={!!season}
              onClick={toggleSeason}
              className={`min-h-11 min-w-11 px-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-brand-soft hover:text-brand transition cursor-pointer ${
                season ? "text-brand" : ""
              }`}
            >
              <SeasonIcon className="w-5 h-5" />
              <span className="hidden md:inline">
                {previewing ? `Thôi xem thử ${seasonNow.label}` : seasonNow.label}
              </span>
            </button>
          )}
          {(
            [
              [
                mode === "exam" ? "Soạn giáo án lớp 1–12" : "Tạo đề và phiếu ôn tập",
                mode === "exam" ? "Giáo án" : "Tạo đề",
                mode === "exam" ? BookOpen : Edit3,
                () => chooseMode(mode === "exam" ? "plan" : "exam"),
              ],
              ["Kho đề đã lưu", "Kho đề", FolderOpen, () => setShowSavedDrawer(true)],
              ...(user.role === "ADMIN"
                ? ([
                    [
                      "Quản trị & Nạp Ngân hàng đề",
                      "Quản trị",
                      Settings,
                      () => setShowAdminModal(true),
                    ],
                  ] as const)
                : []),
              ["Đăng xuất", "Đăng xuất", LogOut, handleLogout],
            ] as const
          ).map(([title, text, Icon, onClick]) => (
            <button
              key={title}
              type="button"
              title={title}
              aria-label={title}
              onClick={onClick}
              className="min-h-11 min-w-11 px-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-brand-soft hover:text-brand transition cursor-pointer"
            >
              <Icon className="w-5 h-5" />
              <span className="hidden md:inline">{text}</span>
            </button>
          ))}
        </nav>
      </header>

      {mode === "plan" ? (
        <LessonPlanStudio key={user.id} user={user} credit={authorCredit.trim() || "Ms Thư - English"} />
      ) : (
      <>
      <div className="no-print lg:hidden sticky top-16 z-20 bg-white p-2 border-b border-ink/10">
        <Segmented
          label="Phần đang xem"
          options={[
            ["setup", "Chọn đề"],
            ["paper", "Xem đề"],
          ]}
          value={mobilePane}
          onChange={setMobilePane}
        />
      </div>

      {/* WORKSPACE BODY */}
      <div className="flex-1 flex">
        <aside
          className={`no-print ${
            mobilePane === "setup" ? "flex" : "hidden"
          } lg:flex flex-col w-full lg:w-[400px] shrink-0 bg-canvas lg:border-r border-line lg:h-[calc(100vh-64px)] lg:sticky lg:top-16 text-sm text-ink`}
        >
          <div className="flex-1 lg:overflow-y-auto p-4 space-y-4">
          <section className="studio-card space-y-2">
            <label htmlFor="book" className="studio-heading">
              Sách giáo khoa
            </label>
            <select
              id="book"
              value={bookId}
              onChange={(e) => {
                const next = e.target.value as BookSeriesId;
                setBookId(next);
                // Lớp 6 trở lên chỉ có sách Global Success
                if (next !== "global-success" && grade >= 6) handleExamTypeOrGradeChange(5, examType);
              }}
              className={`${fieldClass} font-semibold cursor-pointer`}
            >
              {BOOK_SERIES_LIST.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
            {BOOK_SERIES_LIST.find((b) => b.id === bookId)?.regionNote && (
              <p className="text-[13px] text-ink/65">
                {BOOK_SERIES_LIST.find((b) => b.id === bookId)?.regionNote}
              </p>
            )}
          </section>

          <section className="studio-card space-y-2">
            <h2 className="studio-heading">Lớp và học kỳ</h2>
            <div className="grid grid-cols-6 gap-2">
              {([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as GradeLevel[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-label={`Lớp ${g}`}
                  aria-pressed={grade === g}
                  onClick={() => handleExamTypeOrGradeChange(g, examType)}
                  className={`h-11 rounded-[14px] border font-semibold text-lg transition cursor-pointer ${
                    grade === g
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-ink hover:border-brand"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            {grade >= 6 && (
              <p className="text-[13px] text-ink/65">Lớp 6–12 dùng sách Global Success.</p>
            )}
            <Segmented
              label="Học kỳ"
              options={[
                [1, "Học kỳ 1"],
                [2, "Học kỳ 2"],
              ]}
              value={semester}
              onChange={setSemester}
            />
          </section>

          <section className="studio-card space-y-3">
            <h2 className="studio-heading">Loại đề</h2>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ["unit-15m", "Phiếu 15 phút", "Theo từng Unit"],
                  ["midterm", "Giữa học kỳ", grade >= 6 ? "40 câu, 60 phút" : "Đề kiểm tra"],
                  ["final", "Cuối học kỳ", grade >= 6 ? "40 câu, 60 phút" : "Đủ 4 kỹ năng"],
                  ["review-outline", "Đề cương", "Ôn tập"],
                  ...(grade <= 2
                    ? ([["handwriting", "Luyện viết", "Tô chữ, lớp 1–2"]] as const)
                    : []),
                ] as [ExamType, string, string][]
              ).map(([tId, label, note]) => (
                <button
                  key={tId}
                  type="button"
                  aria-pressed={examType === tId}
                  onClick={() => handleExamTypeOrGradeChange(grade, tId)}
                  className={`px-3.5 py-3 rounded-2xl border text-left transition cursor-pointer ${
                    examType === tId
                      ? "border-brand bg-brand-soft"
                      : "border-line bg-white hover:border-brand"
                  }`}
                >
                  <span className={`block font-semibold ${examType === tId ? "text-brand" : ""}`}>{label}</span>
                  <span className="block text-[13px] text-ink/70">
                    {note}
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold">Số câu mỗi bài</div>
              <Segmented
                label="Số câu mỗi bài"
                options={[
                  ["standard", "Vừa"],
                  ["extended", "Nhiều"],
                  ["intensive", "Chuyên sâu"],
                ]}
                value={reviewDensity}
                onChange={setReviewDensity}
              />
            </div>

            <ThemePicker
              value={activeExam?.theme ?? paperTheme}
              defaultId={defaultTheme}
              onChange={handleChooseTheme}
              onSetDefault={(id) => {
                setPaperTheme(id);
                setDefaultTheme(id);
                localStorage.setItem(THEME_KEY, id);
              }}
            />

            <div className="space-y-1.5">
              <div className="font-semibold">Số mã đề trộn</div>
              <Segmented
                label="Số mã đề trộn"
                options={[
                  [1, "1 đề"],
                  [2, "2 đề"],
                  [3, "3 đề"],
                ]}
                value={variantCount}
                onChange={setVariantCount}
              />
            </div>
          </section>

          {bookId === "custom" ? (
            <section className="studio-card space-y-2">
              <h2 className="studio-heading">Từ vựng và mẫu câu của bạn</h2>
              <input
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Tên bài kiểm tra..."
                aria-label="Tên bài kiểm tra"
                className={`${fieldClass} font-semibold`}
              />
              <textarea
                rows={4}
                value={customVocab}
                onChange={(e) => setCustomVocab(e.target.value)}
                placeholder="từ tiếng Anh : nghĩa tiếng Việt"
                className={fieldClass}
              />
              <textarea
                rows={3}
                value={customPatterns}
                onChange={(e) => setCustomPatterns(e.target.value)}
                placeholder="Question? - Answer. | Nghĩa tiếng Việt"
                className={fieldClass}
              />
            </section>
          ) : (
            <section className="studio-card space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="studio-heading">
                  Unit ({selectedUnitIds.length}/{availableUnits.length})
                </h2>
                <div className="flex gap-1 text-[13px] font-semibold text-brand">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedUnitIds(availableUnits.map((u) => u.id))
                    }
                    className="min-h-9 px-2.5 rounded-lg hover:bg-brand-soft cursor-pointer"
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
                    className="min-h-9 px-2.5 rounded-lg hover:bg-brand-soft cursor-pointer"
                  >
                    1 Unit
                  </button>
                </div>
              </div>

              <div className="max-h-64 overflow-y-auto border border-line rounded-2xl p-1.5">
                {availableUnits.map((u) => {
                  const checked = selectedUnitIds.includes(u.id);
                  return (
                    <label
                      key={u.id}
                      className={`flex items-start gap-3 px-3 py-2 rounded-xl cursor-pointer ${
                        checked ? "bg-brand-soft" : "hover:bg-brand-soft/60"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleUnit(u.id)}
                        className="mt-0.5 w-4.5 h-4.5 accent-brand"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold truncate">
                          {u.title}
                        </div>
                        <div className="text-[13px] text-ink/65 truncate">
                          {u.topicVi} ({u.vocabulary.length} từ)
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          )}

          <section
            hidden={examType === "handwriting"}
            className="studio-card !p-0 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setShowMatrixPicker(!showMatrixPicker)}
              aria-expanded={showMatrixPicker}
              className="w-full min-h-12 px-4 flex items-center justify-between font-semibold hover:bg-brand-soft cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <CheckSquare className="w-4.5 h-4.5 text-brand" />
                Dạng bài ({exerciseTypes.length} bài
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
              <div className="max-h-72 overflow-y-auto p-2 border-t border-ink/10">
                {(grade >= 6 ? SECONDARY_CATALOG : EXERCISE_CATALOG).map((item) => (
                  <label
                    key={item.type}
                    className="flex items-start gap-3 px-2 py-2 rounded-lg hover:bg-brand-soft cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={exerciseTypes.includes(item.type)}
                      onChange={() => toggleExerciseType(item.type)}
                      className="mt-0.5 w-4.5 h-4.5 shrink-0 accent-brand"
                    />
                    <span className="text-[13px]">
                      {item.labelVi}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </section>

          <section className="studio-card space-y-3">
            <h2 className="studio-heading">Thông tin in trên đề</h2>
            <div>
              <label htmlFor="credit" className="block text-[13px] font-semibold mb-1">
                Tên ở góc đề và chân trang
              </label>
              <input
                id="credit"
                value={authorCredit}
                readOnly={user.role !== "ADMIN"}
                aria-describedby={user.role !== "ADMIN" ? "credit-note" : undefined}
                onChange={(e) => {
                  if (user.role !== "ADMIN") return;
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
                className={`${fieldClass} ${user.role !== "ADMIN" ? "bg-ink/5 text-ink/60 cursor-not-allowed" : ""}`}
              />
              {user.role !== "ADMIN" && (
                <p id="credit-note" className="mt-1 text-[12px] text-ink/60">
                  Chỉ tài khoản quản trị mới sửa được tên này.
                </p>
              )}
            </div>
            <div>
              <label htmlFor="school" className="block text-[13px] font-semibold mb-1">
                Trường / lớp (tùy chọn)
              </label>
              <input
                id="school"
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
                placeholder="VD: TRƯỜNG THCS KIM ĐỒNG"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="qr" className="block text-[13px] font-semibold mb-1">
                Link file nghe để in mã QR (tùy chọn)
              </label>
              <input
                id="qr"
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
                className={fieldClass}
              />
            </div>
          </section>
          </div>

          <div className="sticky bottom-0 p-4 bg-white border-t border-line">
          <button
            type="button"
            disabled={generating}
            onClick={() => {
              setMobilePane("paper");
              void handleGenerateExam();
            }}
            className="w-full min-h-[50px] rounded-full bg-brand hover:bg-brand-dark disabled:opacity-60 text-white font-semibold text-base transition flex items-center justify-center gap-2 cursor-pointer"
          >
            {generating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {generating
              ? "Đang tạo đề..."
              : variantCount > 1
              ? `Tạo ${variantCount} mã đề mới`
              : "Tạo đề mới"}
          </button>
          </div>
        </aside>

        {/* RIGHT A4 LIVE PREVIEW CANVAS */}
        <main
          className={`print-container ${
            mobilePane === "paper" ? "block" : "hidden"
          } lg:block print:block flex-1 min-w-0 p-3 sm:p-6`}
        >
          <div className="no-print lg:sticky lg:top-20 z-10 max-w-[1000px] mx-auto mb-4 studio-card !p-1.5 !rounded-[26px] flex flex-wrap items-center gap-1">
            <div className="flex flex-wrap items-center gap-1 lg:gap-0.5">
              <ToolButton
                icon={
                  <Star
                    className={`w-4 h-4 ${isActiveSaved ? "fill-current" : ""}`}
                  />
                }
                tone={isActiveSaved ? "sun" : "plain"}
                pressed={isActiveSaved}
                disabled={!activeExam || !libraryReady}
                title={
                  isActiveSaved
                    ? "Đề đã nằm trong Kho đề. Bấm để bỏ lưu"
                    : "Lưu đề và file nghe vào Kho đề"
                }
                onClick={handleToggleSaved}
              >
                {isActiveSaved ? "Đã lưu" : "Lưu đề"}
              </ToolButton>
              <ToolButton
                icon={<Edit3 className="w-4 h-4" />}
                pressed={editMode}
                onClick={() => setEditMode(!editMode)}
              >
                {editMode ? "Đang sửa" : "Sửa đề"}
              </ToolButton>
              <ToolButton
                icon={<KeyRound className="w-4 h-4" />}
                pressed={showAnswerKeySheet}
                onClick={() => setShowAnswerKeySheet(!showAnswerKeySheet)}
              >
                Đáp án
              </ToolButton>
              {activeExam?.examType !== "handwriting" && (
                <ToolButton
                  icon={<Lightbulb className="w-4 h-4" />}
                  pressed={showExplanations && showAnswerKeySheet}
                  title="Ghi lý do dưới từng đáp án, có trong bản in và file Word đáp án"
                  onClick={toggleExplanations}
                >
                  Giải thích
                </ToolButton>
              )}
            </div>
            <span aria-hidden className="hidden sm:block w-px h-6 bg-ink/10 mx-1" />
            <div className="flex flex-wrap items-center gap-1 lg:gap-0.5">
              {hasListening && (
                <ToolButton
                  icon={
                    synthesizingAudio ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )
                  }
                  disabled={synthesizingAudio}
                  onClick={handleListeningAudioAction}
                >
                  {synthesizingAudio ? "Đang tạo..." : "File nghe"}
                </ToolButton>
              )}
              <ToolButton
                icon={
                  comfyRunningCount > 0 ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )
                }
                disabled={!activeExam}
                onClick={() => setShowAiModal(true)}
              >
                {comfyRunningCount > 0 ? `Tranh AI (${comfyRunningCount})` : "Tranh AI"}
              </ToolButton>
              <ToolButton
                icon={<Ruler className="w-4 h-4" />}
                pressed={showPageGuides}
                title="Hiện vạch chia trang A4 như khi in"
                disabled={!activeExam}
                onClick={() => setShowPageGuides((v) => !v)}
              >
                Trang A4
              </ToolButton>
            </div>
            <div className="relative flex items-center gap-1 ml-auto">
              <ToolButton
                icon={
                  exportingDocx || exportingZip ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )
                }
                pressed={showDownloadMenu}
                aria-haspopup="menu"
                aria-expanded={showDownloadMenu}
                disabled={!activeExam || exportingDocx || exportingZip}
                onClick={() => setShowDownloadMenu((v) => !v)}
              >
                Tải về
                <ChevronDown className="w-3.5 h-3.5 -ml-1" />
              </ToolButton>
              {showDownloadMenu && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setShowDownloadMenu(false)} />
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-1.5 z-30 w-64 p-1.5 rounded-2xl bg-white shadow-[0_10px_30px_rgb(22_32_74/0.18)]"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShowDownloadMenu(false);
                        handleDownloadDocx();
                      }}
                      className="w-full flex items-start gap-3 px-3 py-2 rounded-xl text-left hover:bg-brand-soft cursor-pointer"
                    >
                      <FileDown className="w-4 h-4 mt-0.5 text-brand shrink-0" />
                      <span>
                        <span className="block text-[13px] font-semibold text-ink">File Word</span>
                        <span className="block text-[12px] text-ink/60">Đề học sinh (.docx)</span>
                      </span>
                    </button>
                    {activeExam?.examType !== "handwriting" && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setShowDownloadMenu(false);
                          handleDownloadDocx("key");
                        }}
                        className="w-full flex items-start gap-3 px-3 py-2 rounded-xl text-left hover:bg-brand-soft cursor-pointer"
                      >
                        <KeyRound className="w-4 h-4 mt-0.5 text-brand shrink-0" />
                        <span>
                          <span className="block text-[13px] font-semibold text-ink">Đáp án Word</span>
                          <span className="block text-[12px] text-ink/60">
                            {showExplanations ? "Đáp án, giải thích và lời nghe" : "Đáp án và lời nghe"}
                          </span>
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShowDownloadMenu(false);
                        handleDownloadZipBundle();
                      }}
                      className="w-full flex items-start gap-3 px-3 py-2 rounded-xl text-left hover:bg-brand-soft cursor-pointer"
                    >
                      <Archive className="w-4 h-4 mt-0.5 text-brand shrink-0" />
                      <span>
                        <span className="block text-[13px] font-semibold text-ink">Trọn bộ ZIP</span>
                        <span className="block text-[12px] text-ink/60">{showExplanations ? "Đề, đáp án có giải thích và file nghe" : "Đề, đáp án và file nghe"}</span>
                      </span>
                    </button>
                  </div>
                </>
              )}
              <ToolButton
                icon={<Printer className="w-4 h-4" />}
                tone="brand"
                disabled={!activeExam}
                onClick={() => window.print()}
              >
                In / PDF
              </ToolButton>
            </div>
          </div>

          <style>{`:root{--page-margin:${pageMargin}mm}@page{size:A4 portrait;margin:${pageMargin}mm}@media screen{.a4-page{padding:${pageMargin}mm !important}}`}</style>
          <div className="no-print max-w-[210mm] mx-auto mb-4 space-y-2.5">
            {activeExam && showPageGuides && (
              <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/80 text-[13px] text-ink">
                <label htmlFor="page-margin" className="font-semibold whitespace-nowrap">
                  Lề trang
                </label>
                <input
                  id="page-margin"
                  type="range"
                  min={MARGIN_MIN}
                  max={MARGIN_MAX}
                  step={1}
                  value={pageMargin}
                  onChange={(e) => handlePageMargin(Number(e.target.value))}
                  className="flex-1 accent-[var(--color-brand)] cursor-pointer"
                />
                <span className="w-12 text-right font-bold tabular-nums">{pageMargin} mm</span>
                {pageMargin !== MARGIN_DEFAULT && (
                  <button
                    type="button"
                    onClick={() => handlePageMargin(MARGIN_DEFAULT)}
                    className="min-h-8 px-2 rounded-lg text-brand font-semibold hover:bg-brand-soft cursor-pointer"
                  >
                    Mặc định
                  </button>
                )}
              </div>
            )}
            {bannerMsg && (
              <div role="status" className="px-4 py-2 rounded-2xl bg-ink text-white text-sm flex items-center justify-between">
                <span>{bannerMsg}</span>
                <button
                  type="button"
                  onClick={() => setBannerMsg("")}
                  className="min-h-9 px-2 text-sun font-semibold hover:underline ml-4 cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            )}

            {activeAudioUrl && (
              <div className="px-4 py-3 rounded-2xl bg-white flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Volume2 className="w-5 h-5 shrink-0 text-coral" />
                  <span>{activeAudioLabel}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <audio
                    ref={audioPlayerRef}
                    controls
                    src={activeAudioUrl}
                    className="h-10 w-64 max-w-full"
                  />
                  <a
                    href={activeAudioUrl}
                    download="Listening_Audio_2x_MsThu.wav"
                    className="min-h-10 px-3 rounded-xl bg-brand hover:bg-brand-dark text-white text-[13px] font-semibold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải .wav
                  </a>
                </div>
              </div>
            )}

            {variants.length > 1 && (
              <div className="w-fit">
                <Segmented
                  label="Chuyển mã đề"
                  options={variants.map((v, idx): [number, string] => [
                    idx,
                    v.branding.variantLabel,
                  ])}
                  value={activeVariantIdx}
                  onChange={setActiveVariantIdx}
                />
              </div>
            )}
          </div>

          {activeExam ? (
            <div className="a4-fit pt-5 print:pt-0">
            <PageGuides
              enabled={showPageGuides}
              marginMm={pageMargin}
              breaks={activeExam.pageBreaks}
              onChangeBreaks={(pageBreaks) => handleUpdateActiveExam({ ...activeExam, pageBreaks })}
            >
            <A4ExamPaper
              exam={activeExam}
              editMode={editMode}
              canEditCredit={user.role === "ADMIN"}
              showAnswerKeySheet={showAnswerKeySheet}
              explanations={explanations}
              isTrialWatermark={user.role === "TRIAL"}
              synthesizingExId={synthesizingExId}
              onUpdateExam={handleUpdateActiveExam}
              onRequestComfyRender={handleRequestSingleComfy}
              onRequestExerciseAudio={handleSynthesizeSingleExercise}
            />
            </PageGuides>
            </div>
          ) : (
            <div className="studio-card no-print max-w-md mx-auto mt-28 !py-9 text-center space-y-3">
              <Eye className="w-10 h-10 mx-auto text-brand" />
              <p className="font-bold text-sm">
                Chọn sách, lớp và Unit rồi bấm &ldquo;Tạo đề mới&rdquo;
              </p>
            </div>
          )}
        </main>
      </div>
      </>
      )}

      {showSavedDrawer && (
        <div className="no-print fixed inset-0 z-40 bg-ink/60 flex justify-end">
          <div className="bg-white w-full max-w-md h-full shadow-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-semibold text-xl tracking-[-0.012em] text-ink">
                Kho đề đã lưu ({library.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowSavedDrawer(false)}
                className="min-h-10 px-3 rounded-xl text-sm font-semibold text-brand hover:bg-brand-soft cursor-pointer"
              >
                Đóng
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 mt-2">
              {library.map(({ exam: item, name, audioCount }) => {
                const isOpen = item.id === activeExam?.id;
                const displayName =
                  name ||
                  `${item.branding.examTitle} (${item.branding.variantLabel})`;
                if (renaming?.id === item.id) {
                  return (
                    <form
                      key={item.id}
                      onSubmit={(e) => {
                        e.preventDefault();
                        void handleRename();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setRenaming(null);
                      }}
                      className="py-3 pl-3 pr-1 space-y-2 border-l-4 border-l-brand bg-brand-soft"
                    >
                      <input
                        autoFocus
                        aria-label="Tên đề"
                        value={renaming.name}
                        maxLength={120}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) =>
                          setRenaming({ id: item.id, name: e.target.value })
                        }
                        className={fieldClass}
                      />
                      <div className="flex gap-1">
                        <ToolButton
                          type="submit"
                          tone="brand"
                          icon={<Check className="w-4 h-4" />}
                        >
                          Lưu tên
                        </ToolButton>
                        <ToolButton
                          icon={<X className="w-4 h-4" />}
                          onClick={() => setRenaming(null)}
                        >
                          Hủy
                        </ToolButton>
                      </div>
                    </form>
                  );
                }
                return (
                  <div
                    key={item.id}
                    className={`py-3 pl-3 pr-1 flex items-center justify-between gap-2 border-l-4 ${
                      isOpen
                        ? "border-l-coral bg-sun/25"
                        : "border-l-transparent"
                    }`}
                  >
                    <button
                      type="button"
                      aria-current={isOpen || undefined}
                      onClick={() => void handleOpenSaved(item.id)}
                      className="text-left flex-1 cursor-pointer hover:text-brand"
                    >
                      <div className="text-sm font-semibold">
                        {displayName}
                        {isOpen && (
                          <span className="ml-2 px-2 py-0.5 rounded-lg bg-ink text-white text-xs whitespace-nowrap">
                            Đang mở
                          </span>
                        )}
                      </div>
                      <div className="text-[13px] text-ink/65">
                        {item.branding.examSubtitle}
                      </div>
                      <div className="mt-0.5 text-[13px] text-ink/65 flex items-center gap-1.5">
                        {new Date(item.updatedAt).toLocaleString("vi-VN", {
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                        {audioCount > 0 && (
                          <span className="flex items-center gap-1 font-semibold text-brand">
                            <Volume2 className="w-3.5 h-3.5" />
                            {audioCount} file nghe
                          </span>
                        )}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRenaming({ id: item.id, name: displayName })
                      }
                      aria-label="Sửa tên đề"
                      title="Sửa tên đề"
                      className="p-2.5 rounded-xl text-ink/55 hover:bg-brand-soft hover:text-brand cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteSaved(item.id)}
                      aria-label="Xóa đề này"
                      className="p-2.5 rounded-xl text-ink/55 hover:bg-brand-soft hover:text-coral cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
              {library.length === 0 && (
                <div className="py-12 text-center text-sm text-ink/65">
                  Chưa có đề nào trong kho. Bấm nút sao “Lưu đề” trên trang đề để lưu.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showAiModal && activeExam && (
        <AiIllustrationModal
          exam={activeExam}
          onUpdateExam={handleUpdateActiveExam}
          onClose={() => setShowAiModal(false)}
        />
      )}

      {showAdminModal && user.role === "ADMIN" && (
        <AdminModal
          currentUser={user}
          onClose={() => setShowAdminModal(false)}
        />
      )}
    </div>
  );
}
