"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Cloud,
  KeyRound,
  Loader2,
  RefreshCw,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { ExamIllustration } from "@/components/exam/ExamIllustration";
import {
  checkLocalComfyBridge,
  getSavedCloudImageApiKey,
  renderAiIllustrationDetailed,
  setSavedCloudImageApiKey,
  type AiIllustrationEngine,
} from "@/lib/client/browser-media";
import type { GeneratedExam, QuestionItem } from "@/types/exam";

interface AiIllustrationModalProps {
  exam: GeneratedExam;
  onUpdateExam: (updated: GeneratedExam) => void;
  onClose: () => void;
}

const ENGINE_LABELS: Record<AiIllustrationEngine, string> = {
  "local-comfy": "ComfyUI RTX 4070",
  "pollinations-flux-key": "Cloud Flux.1",
  "pollinations-free": "Cloud AI 24/7",
};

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

  const [preferCloudOnly, setPreferCloudOnly] = useState(false);
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [cloudApiKey, setCloudApiKey] = useState("");
  const [keySavedFlash, setKeySavedFlash] = useState(false);

  const [renderingKey, setRenderingKey] = useState<string | null>(null);
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchProgress, setBatchProgress] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [cooldownSec, setCooldownSec] = useState(0);
  const [customPrompts, setCustomPrompts] = useState<Record<string, string>>({});
  const [itemEngines, setItemEngines] = useState<
    Record<string, AiIllustrationEngine>
  >({});

  const cancelBatchRef = useRef(false);

  useEffect(() => {
    setCloudApiKey(getSavedCloudImageApiKey());
    checkLocalComfyBridge().then((res) =>
      setBridgeStatus({ checked: true, ...res })
    );
  }, []);

  // Live 1-second cooldown countdown timer when free Cloud AI rate-limits
  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setTimeout(() => {
      setCooldownSec((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [cooldownSec]);

  useEffect(() => {
    return () => {
      cancelBatchRef.current = true;
    };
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

  const handleSaveCloudKey = () => {
    setSavedCloudImageApiKey(cloudApiKey);
    setKeySavedFlash(true);
    setCooldownSec(0);
    setErrorMsg(null);
    window.setTimeout(() => setKeySavedFlash(false), 2000);
  };

  const sleepWithCountdown = async (
    seconds: number,
    labelPrefix: string
  ): Promise<boolean> => {
    for (let left = seconds; left > 0; left--) {
      if (cancelBatchRef.current) return false;
      setCooldownSec(left);
      setBatchProgress(
        `${labelPrefix} — chờ giới hạn miễn phí ${left}s rồi tự vẽ tiếp...`
      );
      await new Promise((r) => window.setTimeout(r, 1000));
    }
    setCooldownSec(0);
    return !cancelBatchRef.current;
  };

  const handleRenderSingle = async (entry: (typeof visualEntries)[number]) => {
    if (renderingKey || batchRunning) return;
    const itemKey = `${entry.exerciseId}_${entry.item.id}`;
    setRenderingKey(itemKey);
    setErrorMsg(null);
    setBatchProgress("");

    try {
      const promptToUse =
        customPrompts[itemKey]?.trim() || entry.defaultPrompt;
      const result = await renderAiIllustrationDetailed(
        entry.effectiveKey,
        promptToUse,
        {
          preferCloudOnly: preferCloudOnly || !bridgeStatus.bridgeOnline,
          apiKey: cloudApiKey,
        }
      );

      if (result.ok && result.dataUrl) {
        onUpdateExam(
          applyRenderedUrl(
            entry.exerciseId,
            entry.item.id,
            entry.effectiveKey,
            result.dataUrl,
            exam
          )
        );
        if (result.engine) {
          setItemEngines((prev) => ({ ...prev, [itemKey]: result.engine! }));
        }
        setCooldownSec(0);
      } else {
        if (result.retryAfterSeconds && result.retryAfterSeconds > 0) {
          setCooldownSec(result.retryAfterSeconds);
        }
        setErrorMsg(
          result.error ||
            "Không thể vẽ tranh AI lúc này. Vui lòng thử lại sau ít giây."
        );
      }
    } finally {
      setRenderingKey(null);
    }
  };

  const handleRenderAll = async () => {
    if (batchRunning || visualEntries.length === 0) return;
    cancelBatchRef.current = false;
    setBatchRunning(true);
    setErrorMsg(null);

    let currentExam = exam;
    let successCount = 0;
    let failCount = 0;
    const seenKeys = new Map<string, { dataUrl: string; engine: AiIllustrationEngine }>();
    const useCloudOnly = preferCloudOnly || !bridgeStatus.bridgeOnline;

    try {
      for (let i = 0; i < visualEntries.length; i++) {
        if (cancelBatchRef.current) break;
        const entry = visualEntries[i];
        const itemKey = `${entry.exerciseId}_${entry.item.id}`;
        setRenderingKey(itemKey);
        setBatchProgress(
          `Đang vẽ tranh AI (${i + 1}/${visualEntries.length}): "${
            entry.defaultPrompt
          }"...`
        );

        let cached = seenKeys.get(entry.effectiveKey) || null;
        if (!cached) {
          const promptToUse =
            customPrompts[itemKey]?.trim() || entry.defaultPrompt;

          let res = await renderAiIllustrationDetailed(
            entry.effectiveKey,
            promptToUse,
            { preferCloudOnly: useCloudOnly, apiKey: cloudApiKey }
          );

          // Automatically wait out free-tier Retry-After cooldown once per item so batch completes cleanly
          if (
            !res.ok &&
            res.engine === "pollinations-free" &&
            res.retryAfterSeconds &&
            !cancelBatchRef.current
          ) {
            const waited = await sleepWithCountdown(
              Math.min(60, res.retryAfterSeconds + 1),
              `Câu ${i + 1}/${visualEntries.length}`
            );
            if (!waited) break;
            setBatchProgress(
              `Đang vẽ lại tranh AI (${i + 1}/${visualEntries.length}): "${entry.defaultPrompt}"...`
            );
            res = await renderAiIllustrationDetailed(
              entry.effectiveKey,
              promptToUse,
              { preferCloudOnly: useCloudOnly, apiKey: cloudApiKey }
            );
          }

          if (res.ok && res.dataUrl && res.engine) {
            cached = { dataUrl: res.dataUrl, engine: res.engine };
            seenKeys.set(entry.effectiveKey, cached);
          } else {
            failCount++;
            setErrorMsg(
              res.error ||
                `Không thể vẽ tranh cho Câu ${entry.item.number}.`
            );
            // Stop immediately on invalid API key
            if (res.error?.includes("API Key Pollinations không hợp lệ")) {
              break;
            }
          }
        }

        if (cached) {
          successCount++;
          currentExam = applyRenderedUrl(
            entry.exerciseId,
            entry.item.id,
            entry.effectiveKey,
            cached.dataUrl,
            currentExam
          );
          setItemEngines((prev) => ({ ...prev, [itemKey]: cached!.engine }));
          onUpdateExam(currentExam);
        }
      }

      if (cancelBatchRef.current) {
        setBatchProgress(
          `Đã dừng vẽ hàng loạt (thành công ${successCount}/${visualEntries.length} tranh).`
        );
      } else if (failCount === 0 && successCount > 0) {
        setBatchProgress(
          `Đã vẽ mới hoàn tất ${successCount}/${visualEntries.length} tranh AI trong đề thi!`
        );
      } else {
        setBatchProgress(
          `Hoàn tất ${successCount}/${visualEntries.length} tranh (${failCount} tranh chưa vẽ được — xem thông báo bên dưới).`
        );
      }
    } finally {
      setRenderingKey(null);
      setBatchRunning(false);
    }
  };

  const activeUsingLocal = bridgeStatus.bridgeOnline && !preferCloudOnly;
  const hasSavedKey = Boolean(cloudApiKey.trim());

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <div>
              <h2 className="font-black text-sm">
                Studio Vẽ Tranh AI 2D (ComfyUI RTX 4070 + Cloud AI 24/7)
              </h2>
              <p className="text-[11px] text-purple-200">
                Vẽ mới hoặc đổi bất kỳ tranh minh họa nào sang tranh hoạt hình SGK 2D — không watermark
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

        {/* Engine Status Bar + Actions */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {activeUsingLocal ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold">
                <Cpu className="w-3.5 h-3.5 text-emerald-700" />
                ComfyUI RTX 4070 trên máy (Qwen-Image 8 bước)
              </span>
            ) : hasSavedKey ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-300 font-bold">
                <Cloud className="w-3.5 h-3.5 text-indigo-700" />
                Cloud Flux.1 Schnell 24/7 (API Key riêng — không chờ)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-300 font-bold">
                <Cloud className="w-3.5 h-3.5 text-sky-700" />
                Cloud AI Miễn Phí 24/7 (không cần ComfyUI • 1 tranh / 45s)
              </span>
            )}

            {bridgeStatus.bridgeOnline && (
              <button
                type="button"
                onClick={() => setPreferCloudOnly((v) => !v)}
                className="px-2.5 py-1 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer"
              >
                {preferCloudOnly ? "Chuyển sang RTX 4070" : "Dùng thử Cloud AI"}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowKeyBox((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer"
            >
              <KeyRound className="w-3 h-3" />
              {hasSavedKey ? "Đã gắn Key Flux" : "Gắn Key Flux (tùy chọn)"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {batchRunning ? (
              <button
                type="button"
                onClick={() => {
                  cancelBatchRef.current = true;
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                Dừng vẽ
              </button>
            ) : (
              visualEntries.length > 0 && (
                <button
                  type="button"
                  disabled={Boolean(renderingKey)}
                  onClick={handleRenderAll}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-extrabold flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  {`Vẽ Tranh AI Mới Cho Cả ${visualEntries.length} Câu Có Hình`}
                </button>
              )
            )}
          </div>
        </div>

        {/* Optional Pollinations Flux API Key Panel */}
        {showKeyBox && (
          <div className="px-6 py-3 bg-indigo-50 border-b border-indigo-200 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-indigo-950 font-bold">
              Pollinations API Key (tùy chọn):
            </span>
            <input
              type="password"
              value={cloudApiKey}
              onChange={(e) => setCloudApiKey(e.target.value)}
              placeholder="sk_... (lấy tại enter.pollinations.ai)"
              className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-indigo-300 bg-white text-xs"
            />
            <button
              type="button"
              onClick={handleSaveCloudKey}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer"
            >
              {keySavedFlash ? "Đã lưu!" : "Lưu Key"}
            </button>
            {hasSavedKey && (
              <button
                type="button"
                onClick={() => {
                  setCloudApiKey("");
                  setSavedCloudImageApiKey("");
                }}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-indigo-300 text-indigo-800 font-bold cursor-pointer"
              >
                Xoá
              </button>
            )}
            <a
              href="https://enter.pollinations.ai"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-700 underline font-semibold"
            >
              Lấy key miễn phí
            </a>
            <p className="w-full text-[11px] text-indigo-800">
              Không gắn key vẫn vẽ miễn phí 24/7 bình thường (tự chờ 45s giữa các tranh và tự cắt bỏ logo đáy). Gắn key riêng sẽ gọi thẳng <strong>Flux.1 Schnell</strong> tốc độ cao không giới hạn 45s.
            </p>
          </div>
        )}

        {/* Batch Progress Banner */}
        {batchProgress && (
          <div className="px-6 py-2 bg-purple-50 border-b border-purple-200 text-xs font-bold text-purple-900 flex items-center gap-2">
            {batchRunning ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            )}
            <span>{batchProgress}</span>
          </div>
        )}

        {/* Clear Error / Rate-Limit Cooldown Banner */}
        {(errorMsg || (cooldownSec > 0 && !batchRunning)) && (
          <div className="px-6 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-950 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              {errorMsg && <p className="font-semibold">{errorMsg}</p>}
              {cooldownSec > 0 && !batchRunning && (
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Đếm ngược giới hạn miễn phí: <strong>{cooldownSec}s</strong> nữa có thể vẽ tranh kế tiếp.
                </p>
              )}
            </div>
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
                const renderedEngine = itemEngines[itemKey];
                const isCooldownBlocked =
                  cooldownSec > 0 &&
                  !activeUsingLocal &&
                  !hasSavedKey &&
                  !batchRunning;

                return (
                  <div
                    key={itemKey}
                    className="border border-slate-200 rounded-xl p-3 flex items-center gap-3 bg-white shadow-2xs"
                  >
                    <div className="w-20 h-20 shrink-0 border border-slate-200 rounded-xl flex items-center justify-center bg-slate-50 overflow-hidden">
                      <ExamIllustration item={entry.item} sizeClass="w-18 h-18" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="font-extrabold text-slate-800 truncate">
                          Bài {entry.exerciseNumber} • Câu {entry.item.number} (Đáp án:{" "}
                          <span className="text-emerald-700">{entry.item.answer}</span>)
                        </div>
                        {renderedEngine && (
                          <span className="shrink-0 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            {ENGINE_LABELS[renderedEngine]}
                          </span>
                        )}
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
                        disabled={
                          isRenderingThis ||
                          batchRunning ||
                          isCooldownBlocked ||
                          Boolean(renderingKey)
                        }
                        onClick={() => handleRenderSingle(entry)}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isRenderingThis ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <RefreshCw className="w-3 h-3" />
                        )}
                        {isRenderingThis
                          ? "Đang vẽ AI..."
                          : isCooldownBlocked
                          ? `Chờ ${cooldownSec}s...`
                          : "Vẽ Tranh AI Mới"}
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
