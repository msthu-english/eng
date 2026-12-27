"use client";

import JSZip from "jszip";
import {
  clientGetSettings,
  clientSaveCachedAsset,
} from "@/lib/client/saas-store";
import {
  buildStudentExamDocx,
  buildTeacherKeyDocx,
} from "@/lib/export/docx-exporter";
import { speakAsRole } from "@/lib/client/kokoro-voice";
import {
  buildListeningScript,
  type ScriptItem,
  splitSentences,
  type VoiceRole,
} from "@/lib/media/voice-lines";
import type { ExamExercise, GeneratedExam } from "@/types/exam";

export async function probeLocalService(url: string): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1200);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    return res.status < 500;
  } catch {
    return false;
  }
}

export async function checkLocalComfyBridge(): Promise<{
  bridgeOnline: boolean;
  comfyOnline: boolean;
}> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1100);
    const res = await fetch("http://127.0.0.1:8189/health", {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = (await res.json()) as {
        online?: boolean;
        comfyOnline?: boolean;
      };
      return {
        bridgeOnline: Boolean(data.online),
        comfyOnline: Boolean(data.comfyOnline),
      };
    }
  } catch {
    // bridge not running on visitor machine
  }
  return { bridgeOnline: false, comfyOnline: false };
}

const LS_CLOUD_IMAGE_KEY = "msthu_cloud_image_api_key_v1";

export type AiIllustrationEngine =
  | "local-comfy"
  | "pollinations-flux-key"
  | "pollinations-free";

export interface RenderIllustrationResult {
  ok: boolean;
  dataUrl: string | null;
  engine: AiIllustrationEngine | null;
  retryAfterSeconds?: number;
  error?: string;
}

export function getSavedCloudImageApiKey(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(LS_CLOUD_IMAGE_KEY)?.trim() || "";
  } catch {
    return "";
  }
}

export function setSavedCloudImageApiKey(key: string): void {
  if (typeof window === "undefined") return;
  try {
    const trimmed = key.trim();
    if (trimmed) {
      window.localStorage.setItem(LS_CLOUD_IMAGE_KEY, trimmed);
    } else {
      window.localStorage.removeItem(LS_CLOUD_IMAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function buildTextbookPrompt(cleanPrompt: string): string {
  return `Cute 2D children English textbook cartoon illustration of ${cleanPrompt}, Macmillan Global Success primary school workbook style, cheerful anime-cartoon cel shading, bright warm colors, isolated on clean pure white background, no text, no letters, no watermark`;
}

function parseRetryAfterSeconds(
  headerVal: string | null,
  bodyText: string
): number | undefined {
  if (headerVal) {
    const parsed = Number.parseInt(headerVal, 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  const match = bodyText.match(/retry after\s+(\d+)\s*s/i);
  if (match) {
    const parsed = Number.parseInt(match[1], 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return undefined;
}

/**
 * Multi-Tier AI Textbook Cartoon Renderer:
 * Tier 1: Local RTX 4070 ComfyUI Web Bridge (http://127.0.0.1:8189/render -> Qwen-Image 8-step) when running on host PC.
 * Tier 2A: Pollinations Flux.1 Schnell (gen.pollinations.ai) if user enters an optional free API key (zero wait, zero watermark).
 * Tier 2B: Free Zero-Key HTTPS Cloud AI (image.pollinations.ai) — works 24/7 on GitHub Pages across all devices,
 *          with automatic watermark-strip crop and HTTP 402 Retry-After reporting.
 */
export async function renderAiIllustrationDetailed(
  visualKey: string,
  rawPrompt: string,
  options?: { preferCloudOnly?: boolean; apiKey?: string }
): Promise<RenderIllustrationResult> {
  const cleanPrompt = (rawPrompt || visualKey.replace(/_/g, " ")).trim();
  const fullPrompt = buildTextbookPrompt(cleanPrompt);

  // Tier 1: Local RTX 4070 ComfyUI Bridge (port 8189 with Private Network Access CORS)
  if (!options?.preferCloudOnly) {
    const bridge = await checkLocalComfyBridge();
    if (bridge.bridgeOnline) {
      try {
        const res = await fetch("http://127.0.0.1:8189/render", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            visualKey,
            prompt: cleanPrompt,
          }),
        });
        if (res.ok) {
          const json = (await res.json()) as { ok?: boolean; dataUrl?: string };
          if (json.ok && json.dataUrl) {
            clientSaveCachedAsset(visualKey, json.dataUrl);
            return {
              ok: true,
              dataUrl: json.dataUrl,
              engine: "local-comfy",
            };
          }
        }
      } catch {
        // Fall through to Tier 2 Cloud AI
      }
    }
  }

  const seed = Math.floor(Math.random() * 1_000_000);
  const apiKey = (options?.apiKey ?? getSavedCloudImageApiKey()).trim();

  // Tier 2A: Authenticated Pollinations Flux.1 Schnell (optional free key -> fast, true Flux, no watermark, no 45s cap)
  if (apiKey) {
    try {
      const fluxUrl = `https://gen.pollinations.ai/image/${encodeURIComponent(
        fullPrompt
      )}?model=black-forest-labs/flux.1-schnell&width=512&height=512&nologo=true&seed=${seed}`;
      const res = await fetch(fluxUrl, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      if (res.ok && res.headers.get("content-type")?.startsWith("image/")) {
        const blob = await res.blob();
        const pngDataUrl = await rasterizeBlobToPngDataUrl(blob, 256, 0);
        if (pngDataUrl) {
          clientSaveCachedAsset(visualKey, pngDataUrl);
          return {
            ok: true,
            dataUrl: pngDataUrl,
            engine: "pollinations-flux-key",
          };
        }
      }
      const errText = await res.text().catch(() => "");
      if (res.status === 401 || res.status === 403) {
        return {
          ok: false,
          dataUrl: null,
          engine: "pollinations-flux-key",
          error:
            "API Key Pollinations không hợp lệ hoặc hết quyền. Hãy kiểm tra lại tại enter.pollinations.ai hoặc xoá key để dùng chế độ miễn phí.",
        };
      }
      if (res.status === 402 || res.status === 429) {
        return {
          ok: false,
          dataUrl: null,
          engine: "pollinations-flux-key",
          retryAfterSeconds: parseRetryAfterSeconds(
            res.headers.get("Retry-After"),
            errText
          ),
          error:
            "API Key Pollinations đã chạm giới hạn/tín dụng tạm thời. Vui lòng chờ ít giây hoặc xoá key để dùng chế độ miễn phí.",
        };
      }
      return {
        ok: false,
        dataUrl: null,
        engine: "pollinations-flux-key",
        error: `Cloud Flux AI trả về lỗi HTTP ${res.status}. Vui lòng thử lại.`,
      };
    } catch {
      return {
        ok: false,
        dataUrl: null,
        engine: "pollinations-flux-key",
        error:
          "Không thể kết nối Cloud Flux AI (kiểm tra mạng Internet hoặc thử tắt trình chặn quảng cáo).",
      };
    }
  }

  // Tier 2B: Free Zero-Key HTTPS Cloud AI (works 24/7 on every browser/phone with zero setup!)
  try {
    const cloudUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      fullPrompt
    )}?width=384&height=384&nologo=true&seed=${seed}`;

    const res = await fetch(cloudUrl);
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      if (res.status === 402 || res.status === 429) {
        const waitSec =
          parseRetryAfterSeconds(res.headers.get("Retry-After"), errText) ?? 45;
        return {
          ok: false,
          dataUrl: null,
          engine: "pollinations-free",
          retryAfterSeconds: waitSec,
          error: `Máy chủ AI miễn phí giới hạn 1 tranh / 45 giây mỗi mạng. Vui lòng chờ ${waitSec}s rồi thử lại (hoặc dán API Key miễn phí để vẽ liên tục không chờ).`,
        };
      }
      return {
        ok: false,
        dataUrl: null,
        engine: "pollinations-free",
        error: `Máy chủ Cloud AI miễn phí tạm thời lỗi (HTTP ${res.status}). Vui lòng thử lại sau ít giây.`,
      };
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) {
      return {
        ok: false,
        dataUrl: null,
        engine: "pollinations-free",
        error:
          "Máy chủ Cloud AI không trả về dữ liệu hình ảnh hợp lệ. Vui lòng thử lại.",
      };
    }

    const blob = await res.blob();
    // Crop bottom ~9.5% to strip the pollinations.ai free-tier logo bar cleanly onto a white square
    const pngDataUrl = await rasterizeBlobToPngDataUrl(blob, 256, 0.095);
    if (pngDataUrl) {
      clientSaveCachedAsset(visualKey, pngDataUrl);
      return {
        ok: true,
        dataUrl: pngDataUrl,
        engine: "pollinations-free",
      };
    }
    return {
      ok: false,
      dataUrl: null,
      engine: "pollinations-free",
      error: "Không thể xử lý ảnh AI tải về trên trình duyệt.",
    };
  } catch {
    return {
      ok: false,
      dataUrl: null,
      engine: "pollinations-free",
      error:
        "Không thể kết nối Cloud AI (kiểm tra kết nối Internet trên thiết bị).",
    };
  }
}

export async function renderIllustrationViaBrowserComfy(
  visualKey: string,
  rawPrompt: string
): Promise<string | null> {
  const result = await renderAiIllustrationDetailed(visualKey, rawPrompt);
  return result.dataUrl;
}

function rasterizeBlobToPngDataUrl(
  blob: Blob,
  targetSize = 256,
  cropBottomRatio = 0
): Promise<string | null> {
  return new Promise((resolve) => {
    const objUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objUrl);
          resolve(null);
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetSize, targetSize);

        const safeCrop = Math.max(0, Math.min(0.25, cropBottomRatio));
        const srcW = img.naturalWidth || img.width;
        const srcH = Math.max(1, Math.round((img.naturalHeight || img.height) * (1 - safeCrop)));

        // Contain-fit cropped source cleanly onto a white square without distorting or cutting off edges
        const scale = Math.min(targetSize / srcW, targetSize / srcH);
        const drawW = srcW * scale;
        const drawH = srcH * scale;
        const dx = (targetSize - drawW) / 2;
        const dy = (targetSize - drawH) / 2;
        ctx.drawImage(img, 0, 0, srcW, srcH, dx, dy, drawW, drawH);

        const pngUrl = canvas.toDataURL("image/png");
        URL.revokeObjectURL(objUrl);
        resolve(pngUrl);
      } catch {
        URL.revokeObjectURL(objUrl);
        resolve(null);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      resolve(null);
    };
    img.src = objUrl;
  });
}

// Singleton cached Piper Neural VITS session in browser WASM
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedPiperSession: any = null;

async function getOrInitPiperSession(
  onProgress?: (statusText: string) => void
) {
  if (cachedPiperSession) return cachedPiperSession;

  // Ensure single-thread WASM on hosts without COOP/COEP SharedArrayBuffer (like GitHub Pages)
  const ortModule = await import("onnxruntime-web/wasm");
  const ort = ortModule.default || ortModule;
  if (ort?.env?.wasm) {
    if (typeof SharedArrayBuffer === "undefined" || !window.crossOriginIsolated) {
      ort.env.wasm.numThreads = 1;
    }
  }

  const piper = await import("@mintplex-labs/piper-tts-web");
  onProgress?.("Đang khởi tạo giọng đọc AI Neural tiếng Anh trên trình duyệt...");

  const session = await piper.TtsSession.create({
    voiceId: "en_US-amy-low",
    progress: (prog: { url: string; loaded: number; total: number }) => {
      if (prog.total > 0 && prog.url.endsWith(".onnx")) {
        const pct = Math.min(100, Math.round((prog.loaded * 100) / prog.total));
        onProgress?.(
          `Đang tải gói giọng đọc AI bản ngữ lần đầu (${pct}% — lưu cache vĩnh viễn trên trình duyệt)...`
        );
      }
    },
  });

  // Re-enforce single thread if needed after Piper's init()
  if (ort?.env?.wasm) {
    if (typeof SharedArrayBuffer === "undefined" || !window.crossOriginIsolated) {
      ort.env.wasm.numThreads = 1;
    }
  }

  cachedPiperSession = session;
  return session;
}

/**
 * Generates a REAL playable & downloadable 24kHz WAV Blob URL for an exercise
 * (Chime Bell -> Instruction -> Pass 1 -> Thinking Pauses -> Chime -> "Now listen again" -> Pass 2 -> Chime).
 * Tier 1: Local VoiceStudio (if running on localhost & reachable).
 * Tier 2: In-browser Kokoro-82M, one natural voice per role (free, works on GitHub Pages).
 * Tier 3: In-browser Piper VITS, only when Kokoro cannot load.
 */
export async function synthesizeDoubleReadExerciseWav(
  exercise: ExamExercise,
  onProgress?: (statusText: string) => void
): Promise<{ wavUrl: string; engine: "voicestudio" | "kokoro" | "piper-neural" }> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const ctx = new AudioCtx();

  try {
    const script = buildListeningScript(exercise);
    const linesToSpeak = script.map(
      (it) => `${it.number ? `Number ${it.number}. ` : ""}${it.turns.map((t) => t.text).join(" ")}`
    );

    // Quick Tier 1 check: only attempt VoiceStudio if running locally or fast reachable
    const settings = clientGetSettings();
    const isLocalPage =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    // VoiceStudio chỉ đọc một giọng, bài hội thoại cả đoạn cần mỗi người một giọng
    if (isLocalPage && settings.voiceStudioEnabled && !exercise.listeningTurns) {
      const vsOnline = await probeLocalService(settings.voiceStudioUrl);
      if (vsOnline) {
        const vsResult = await trySynthesizeWithVoiceStudio(
          ctx,
          exercise,
          linesToSpeak,
          settings.voiceStudioUrl,
          settings.voiceStudioModel,
          settings.voiceStudioVoiceNarrator
        );
        if (vsResult) {
          return { wavUrl: vsResult, engine: "voicestudio" };
        }
      }
    }

    // Tier 2: Kokoro, mỗi nhân vật một giọng
    try {
      return {
        wavUrl: await synthesizeWithKokoro(exercise, script, onProgress),
        engine: "kokoro",
      };
    } catch (err) {
      console.warn("Kokoro không chạy được, chuyển sang Piper:", err);
    }

    // Tier 3: Piper (WASM ONNX), giọng dự phòng
    const session = await getOrInitPiperSession(onProgress);

    const decodeBlobTo24k = async (b: Blob): Promise<Float32Array> => {
      const ab = await b.arrayBuffer();
      const audioBuf = await ctx.decodeAudioData(ab);
      return resampleTo24kMono(audioBuf);
    };

    onProgress?.(`Đang tạo giọng đọc Bài ${exercise.exerciseNumber}: Lời dẫn...`);
    const introBlob: Blob = await session.predict(
      `Exercise ${exercise.exerciseNumber}. ${exercise.title} Listen carefully. You will listen twice.`
    );
    const introPcm = await decodeBlobTo24k(introBlob);

    const itemPcms: Float32Array[] = [];
    for (let i = 0; i < linesToSpeak.length; i++) {
      onProgress?.(
        `Đang tổng hợp giọng đọc Bài ${exercise.exerciseNumber} (Câu ${i + 1}/${
          linesToSpeak.length
        })...`
      );
      const b: Blob = await session.predict(linesToSpeak[i]);
      itemPcms.push(await decodeBlobTo24k(b));
    }

    const againBlob: Blob = await session.predict("Now, listen again.");
    const againPcm = await decodeBlobTo24k(againBlob);

    const chime = makeChime24k();
    const shortPause = makeSilence24k(1.0);
    const thinkPause = makeSilence24k(2.3);

    const blocks: Float32Array[] = [chime, shortPause, introPcm, shortPause];
    for (const p of itemPcms) blocks.push(p, thinkPause);
    blocks.push(chime, againPcm, shortPause);
    for (const p of itemPcms) blocks.push(p, thinkPause);
    blocks.push(chime);

    const finalWav = encodeWav24kMono(blocks);
    return {
      wavUrl: URL.createObjectURL(finalWav),
      engine: "piper-neural",
    };
  } finally {
    void ctx.close();
  }
}

async function synthesizeWithKokoro(
  exercise: ExamExercise,
  script: ScriptItem[],
  onProgress?: (statusText: string) => void
): Promise<string> {
  const label = `Đang thu giọng đọc Bài ${exercise.exerciseNumber}`;
  const say = (text: string, role: VoiceRole) =>
    speakAsRole(text, role, (pct) =>
      onProgress?.(
        `Đang tải gói giọng đọc tự nhiên (${pct}%, khoảng 330MB, chỉ tải lần đầu)...`
      )
    );

  // Bỏ ký hiệu (✓) (✗) và phần trong ngoặc, máy đọc thành tiếng lạ
  const title = exercise.title
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+([.,!?])/g, "$1")
    .trim();
  onProgress?.(`${label}: Lời dẫn...`);
  const intro = [
    await say(`Exercise ${exercise.exerciseNumber}.`, "narrator"),
    makeSilence24k(0.5),
    await say(title, "narrator"),
    makeSilence24k(0.5),
    await say("Listen carefully.", "narrator"),
    makeSilence24k(0.35),
    await say("You will listen twice.", "narrator"),
  ];

  // Nghỉ giữa các câu trong một lượt, giữa hai người nói, và giữa hai câu hỏi
  const body: Float32Array[] = [];
  for (let i = 0; i < script.length; i++) {
    onProgress?.(`${label} (Câu ${i + 1}/${script.length})...`);
    if (script[i].number) {
      body.push(await say(`Number ${script[i].number}.`, "narrator"), makeSilence24k(0.7));
    }
    for (let t = 0; t < script[i].turns.length; t++) {
      const { role, text } = script[i].turns[t];
      const sentences = splitSentences(text);
      for (let k = 0; k < sentences.length; k++) {
        body.push(await say(sentences[k], role));
        if (k < sentences.length - 1) body.push(makeSilence24k(0.55));
      }
      if (t < script[i].turns.length - 1) body.push(makeSilence24k(0.9));
    }
    body.push(makeSilence24k(2.8));
  }

  const again = await say("Now, listen again.", "narrator");
  const chime = makeChime24k();
  const pause = makeSilence24k(1);
  // Bài nghe cả đoạn: chừa thời gian đọc câu hỏi trước khi nghe
  if (exercise.listeningTurns) intro.push(makeSilence24k(10));
  return URL.createObjectURL(
    encodeWav24kMono([
      chime, pause, ...intro, pause, ...body,
      chime, again, pause, ...body,
      chime,
    ])
  );
}

async function trySynthesizeWithVoiceStudio(
  ctx: AudioContext,
  exercise: ExamExercise,
  linesToSpeak: string[],
  baseUrl: string,
  model: string,
  voice: string
): Promise<string | null> {
  try {
    const endpoint = `${baseUrl.replace(/\/$/, "")}/v1/audio/speech`;
    const fetchLine = async (text: string): Promise<Float32Array | null> => {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: model || "omnivoice",
          input: text,
          voice: voice || "default",
        }),
      });
      if (!res.ok) return null;
      const decoded = await ctx.decodeAudioData(await res.arrayBuffer());
      return resampleTo24kMono(decoded);
    };

    const intro = await fetchLine(
      `Exercise ${exercise.exerciseNumber}. ${exercise.title} You will listen twice.`
    );
    if (!intro) return null;

    const pcms: Float32Array[] = [];
    for (const l of linesToSpeak) {
      const p = await fetchLine(l);
      if (p) pcms.push(p);
    }
    const again = (await fetchLine("Now, listen again.")) || makeSilence24k(1.0);
    const chime = makeChime24k();
    const shortPause = makeSilence24k(1.0);
    const thinkPause = makeSilence24k(2.4);

    const blocks: Float32Array[] = [chime, shortPause, intro, shortPause];
    for (const p of pcms) blocks.push(p, thinkPause);
    blocks.push(chime, again, shortPause);
    for (const p of pcms) blocks.push(p, thinkPause);
    blocks.push(chime);

    return URL.createObjectURL(encodeWav24kMono(blocks));
  } catch {
    return null;
  }
}

function resampleTo24kMono(audioBuf: AudioBuffer): Float32Array {
  const src = audioBuf.getChannelData(0);
  const ratio = audioBuf.sampleRate / 24000;
  const outLen = Math.floor(src.length / ratio);
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    out[i] = src[Math.min(src.length - 1, Math.floor(i * ratio))];
  }
  return out;
}

function makeSilence24k(seconds: number): Float32Array {
  return new Float32Array(Math.floor(24000 * seconds));
}

function makeChime24k(): Float32Array {
  const sr = 24000;
  const len = Math.floor(sr * 0.75);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const freq = t < 0.35 ? 659.25 : 880.0;
    const lt = t < 0.35 ? t : t - 0.35;
    out[i] = Math.sin(2 * Math.PI * freq * lt) * Math.exp(-lt * 6.5) * 0.35;
  }
  return out;
}

function encodeWav24kMono(chunks: Float32Array[]): Blob {
  const sr = 24000;
  const totalSamples = chunks.reduce((acc, c) => acc + c.length, 0);
  const buffer = new ArrayBuffer(44 + totalSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + totalSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, totalSamples * 2, true);

  let offset = 44;
  for (const chunk of chunks) {
    for (let i = 0; i < chunk.length; i++) {
      const sample = Math.max(-1, Math.min(1, chunk[i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([buffer], { type: "audio/wav" });
}

/**
 * Pure browser 1-click ZIP packager bundling Student .docx + Teacher Key .docx + Audio WAVs + Text Script!
 */
export async function buildBrowserExamZipBlob(
  exam: GeneratedExam,
  onProgress?: (statusText: string) => void,
  explanations?: Map<string, string> | null
): Promise<Blob> {
  const zip = new JSZip();
  const [studentBlob, keyBlob] = await Promise.all([
    buildStudentExamDocx(exam),
    buildTeacherKeyDocx(exam, explanations),
  ]);

  const slug = `${exam.bookId}_Grade${exam.grade}_${exam.branding.variantLabel}`.replace(
    /[^a-zA-Z0-9_-]+/g,
    "_"
  );

  zip.file(`01_De_Thi_${slug}_MsThu.docx`, studentBlob);
  zip.file(`02_Dap_An_Va_Listening_Script_${slug}_MsThu.docx`, keyBlob);

  for (const ex of exam.exercises) {
    if (ex.part === "LISTENING") {
      let audioUrl = ex.listeningAudioUrl;
      if (!audioUrl) {
        const built = await synthesizeDoubleReadExerciseWav(ex, onProgress);
        audioUrl = built.wavUrl;
        ex.listeningAudioUrl = audioUrl;
      }
      if (audioUrl) {
        try {
          const res = await fetch(audioUrl);
          if (res.ok) {
            zip.file(
              `Audio/Listening_Exercise_${ex.exerciseNumber}.wav`,
              await res.blob()
            );
          }
        } catch {
          // skip expired blob url
        }
      }
    }
  }

  const txtLines: string[] = [
    `============================================================`,
    exam.examType === "review-outline"
      ? exam.branding.examTitle
      : `${exam.branding.examTitle} (${exam.branding.variantLabel})`,
    `${exam.branding.examSubtitle}`,
    `Nguồn biên soạn: ${exam.branding.authorCredit || "Ms Thư - English"}`,
    `============================================================`,
    ``,
  ];
  for (const ex of exam.exercises) {
    if (ex.type === "unit-theory") continue;
    txtLines.push(`Exercise ${ex.exerciseNumber}: ${ex.title}`);
    if (ex.listeningFullScript) {
      txtLines.push(`[Listening Script - Read twice]:\n${ex.listeningFullScript}`);
    }
    txtLines.push(
      `[Answer Key]: ${ex.items.map((i) => `${i.number}. ${i.answer}`).join(" | ")}`
    );
    txtLines.push(``);
  }
  zip.file(`03_Tom_Tat_Dap_An_Script_${slug}.txt`, txtLines.join("\r\n"));

  return zip.generateAsync({ type: "blob", compression: "DEFLATE" });
}
