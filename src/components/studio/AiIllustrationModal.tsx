"use client";

import React, { useEffect, useState } from "react";
import { Cpu, Cloud, Loader2, RefreshCw, Sparkles, X } from "lucide-react";
import { ExamIllustration } from "@/components/exam/ExamIllustration";
import {
  checkLocalComfyBridge,
  renderIllustrationViaBrowserComfy,
} from "@/lib/client/browser-media";
import type { GeneratedExam, QuestionItem } from "@/types/exam";

interface AiIllustrationModalProps {
  exam: GeneratedExam;
  onUpdateExam: (updated: GeneratedExam) => void;
  onClose: () => void;
}

export function AiIllustrationModal({
  exam,
  onUpdateExam,
  onClose,
}: AiIllustrationModalProps) {
  const [bridgeStatus, setBridgeStatus] = useState<{
    checked: boolean;
    bridgeOnline: boolean;
    comfyOnline: boolean;
  }>({ checked: false, bridgeOnline: false, comfyOnline: false });

  const [renderingKey, setRenderingKey] = useState<string | null>(null);
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchProgress, setBatchProgress] = useState("");
  const [customPrompts, setCustomPrompts] = useState<Record<string, string>>({});

  useEffect(() => {
    checkLocalComfyBridge().then((res) =>
      setBridgeStatus({ checked: true, ...res })
    );
  }, []);

  // Collect all items in the exam that either already have a visualKey or can receive an AI illustration
  const visualEntries: {
    exerciseId: string;
    exerciseNumber: number;
    exerciseTitle: string;
    item: QuestionItem;
    effectiveKey: string;
    defaultPrompt: string;
  }[] = [];

  for (const ex of exam.exercises) {
    if (ex.type === "unit-theory") continue;
    for (const it of ex.items) {
      if (it.visualKey || it.imageUrl) {
        const key = it.visualKey || `item_${ex.exerciseNumber}_${it.number}`;
        visualEntries.push({
          exerciseId: ex.id,
          exerciseNumber: ex.exerciseNumber,
          exerciseTitle: ex.title,
          item: it,
          effectiveKey: key,
          defaultPrompt:
            it.imagePrompt ||
            (it.visualKey ? it.visualKey.replace(/_/g, " ") : it.answer || it.prompt),
        });
      }
    }
  }

  const applyRenderedUrl = (
    targetExerciseId: string,
    targetItemId: string,
    effectiveKey: string,
    dataUrl: string,
    baseExam: GeneratedExam
  ): GeneratedExam => ({
    ...baseExam,
    exercises: baseExam.exercises.map((ex) => ({
      ...ex,
      items: ex.items.map((it) => {
        if (
          (ex.id === targetExerciseId && it.id === targetItemId) ||
          (it.visualKey && it.visualKey === effectiveKey)
        ) {
          return {
            ...it,
            visualKey: it.visualKey || effectiveKey,
            imageUrl: dataUrl,
          };
        }
        return it;
      }),
    })),
  });

  const handleRenderSingle = async (entry: (typeof visualEntries)[number]) => {
    if (renderingKey || batchRunning) return;
    const itemKey = `${entry.exerciseId}_${entry.item.id}`;
    setRenderingKey(itemKey);
    try {
      const promptToUse =
        customPrompts[itemKey]?.trim() || entry.defaultPrompt;
      const dataUrl = await renderIllustrationViaBrowserComfy(
        entry.effectiveKey,
        promptToUse
      );
      if (dataUrl) {
        onUpdateExam(
          applyRenderedUrl(
            entry.exerciseId,
            entry.item.id,
            entry.effectiveKey,
            dataUrl,
            exam
          )
        );
      }
    } finally {
      setRenderingKey(null);
    }
  };

  const handleRenderAll = async () => {
    if (batchRunning || visualEntries.length === 0) return;
    setBatchRunning(true);
    let currentExam = exam;
    const seenKeys = new Map<string, string>();

    try {
      for (let i = 0; i < visualEntries.length; i++) {
        const entry = visualEntries[i];
        const itemKey = `${entry.exerciseId}_${entry.item.id}`;
        setRenderingKey(itemKey);
        setBatchProgress(
          `Đang vẽ tranh AI (${i + 1}/${visualEntries.length}): "${
            entry.defaultPrompt
          }"...`
        );

        let dataUrl = seenKeys.get(entry.effectiveKey) || null;
        if (!dataUrl) {
          const promptToUse =
            customPrompts[itemKey]?.trim() || entry.defaultPrompt;
          dataUrl = await renderIllustrationViaBrowserComfy(
            entry.effectiveKey,
            promptToUse
          );
          if (dataUrl) seenKeys.set(entry.effectiveKey, dataUrl);
        }

        if (dataUrl) {
          currentExam = applyRenderedUrl(
            entry.exerciseId,
            entry.item.id,
            entry.effectiveKey,
            dataUrl,
            currentExam
          );
          onUpdateExam(currentExam);
        }
      }
      setBatchProgress("Đã vẽ mới hoàn tất toàn bộ tranh AI trong đề thi!");
    } finally {
      setRenderingKey(null);
      setBatchRunning(false);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <div>
              <h2 className="font-black text-sm">
                Studio Vẽ Tranh AI 2D (ComfyUI RTX 4070 + Cloud AI Miễn Phí)
              </h2>
              <p className="text-[11px] text-purple-200">
                Vẽ mới hoặc đổi bất kỳ tranh minh họa nào trong đề thi sang tranh hoạt hình SGK 2D
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Engine Status Bar + Batch Action */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            {bridgeStatus.bridgeOnline ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold">
                <Cpu className="w-3.5 h-3.5 text-emerald-700" />
                Đang kết nối trực tiếp ComfyUI RTX 4070 trên máy (Qwen-Image 8 bước)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-300 font-bold">
                <Cloud className="w-3.5 h-3.5 text-sky-700" />
                Chế độ Cloud Flux AI Miễn Phí 24/7 (Hoạt động ngay không cần mở ComfyUI)
              </span>
            )}
          </div>

          {visualEntries.length > 0 && (
            <button
              type="button"
              disabled={batchRunning}
              onClick={handleRenderAll}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-extrabold flex items-center gap-1.5 shadow cursor-pointer"
            >
              {batchRunning ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {batchRunning
                ? "Đang Vẽ Hàng Loạt..."
                : `Vẽ Tranh AI Mới Cho Cả ${visualEntries.length} Câu Có Hình`}
            </button>
          )}
        </div>

        {batchProgress && (
          <div className="px-6 py-2 bg-purple-50 border-b border-purple-200 text-xs font-bold text-purple-900">
            {batchProgress}
          </div>
        )}

        {/* List of Illustrated Questions */}
        <div className="p-6 overflow-y-auto flex-1">
          {visualEntries.length === 0 ? (
            <div className="py-12 text-center text-slate-600 text-xs space-y-2">
              <p className="font-extrabold text-sm text-slate-800">
                Đề hiện tại chỉ gồm các câu hỏi chữ và hội thoại bóng thoại (đã có sẵn nhân vật hoạt hình 2D).
              </p>
              <p>
                Bấm <strong>&ldquo;Tạo Đề Thi Mới Ngay&rdquo;</strong> ở thanh bên trái (hoặc chọn{" "}
                <em>Đề Giữa Kỳ / Đề Cuối Kỳ</em>) để xuất hiện các bài tập nhận diện tranh từ vựng!
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-3 text-xs">
              {visualEntries.map((entry) => {
                const itemKey = `${entry.exerciseId}_${entry.item.id}`;
                const isRenderingThis = renderingKey === itemKey;

                return (
                  <div
                    key={itemKey}
                    className="border border-slate-200 rounded-xl p-3 flex items-center gap-3 bg-white shadow-2xs"
                  >
                    <div className="w-20 h-20 shrink-0 border border-slate-200 rounded-xl flex items-center justify-center bg-slate-50 overflow-hidden">
                      <ExamIllustration item={entry.item} sizeClass="w-18 h-18" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="font-extrabold text-slate-800 truncate">
                        Bài {entry.exerciseNumber} • Câu {entry.item.number} (Đáp án:{" "}
                        <span className="text-emerald-700">{entry.item.answer}</span>)
                      </div>

                      <input
                        value={customPrompts[itemKey] ?? entry.defaultPrompt}
                        onChange={(e) =>
                          setCustomPrompts((prev) => ({
                            ...prev,
                            [itemKey]: e.target.value,
                          }))
                        }
                        placeholder="Mô tả tranh tiếng Anh..."
                        className="w-full px-2.5 py-1 border border-slate-300 rounded-lg text-[11px] bg-slate-50 focus:bg-white"
                      />

                      <button
                        type="button"
                        disabled={isRenderingThis || batchRunning}
                        onClick={() => handleRenderSingle(entry)}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isRenderingThis ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <RefreshCw className="w-3 h-3" />
                        )}
                        {isRenderingThis ? "Đang vẽ AI..." : "Vẽ Tranh AI Mới"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
