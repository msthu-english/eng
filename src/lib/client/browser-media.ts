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
import type { ExamExercise, GeneratedExam } from "@/types/exam";

export async function probeLocalService(url: string): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1600);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    return res.status < 500;
  } catch {
    return false;
  }
}

/**
 * Connects directly from the browser to local ComfyUI (http://127.0.0.1:8188 --enable-cors-header)
 * sequentially one image at a time, caching PNG data URLs in browser storage.
 */
export async function renderIllustrationViaBrowserComfy(
  visualKey: string,
  rawPrompt: string
): Promise<string | null> {
  const settings = clientGetSettings();
  const baseUrl = settings.comfyUrl.replace(/\/$/, "");
  const seed = Math.floor(Math.random() * 1_000_000_000);
  const fullPrompt = `Cute primary school English textbook clipart illustration of ${rawPrompt}, cheerful flat 2D vector cartoon style, clean bold outlines, bright pastel colors, isolated on a pure solid white background, strictly NO text, NO letters, NO words`;

  const workflow = {
    "1": {
      class_type: "CheckpointLoaderSimple",
      inputs: { ckpt_name: "flux1-dev-fp8.safetensors" },
    },
    "2": {
      class_type: "CLIPTextEncode",
      inputs: { text: fullPrompt, clip: ["1", 1] },
    },
    "3": {
      class_type: "CLIPTextEncode",
      inputs: { text: "", clip: ["1", 1] },
    },
    "4": {
      class_type: "EmptyLatentImage",
      inputs: { width: 512, height: 512, batch_size: 1 },
    },
    "5": {
      class_type: "KSampler",
      inputs: {
        seed,
        steps: 18,
        cfg: 1.0,
        sampler_name: "euler",
        scheduler: "simple",
        denoise: 1.0,
        model: ["1", 0],
        positive: ["2", 0],
        negative: ["3", 0],
        latent_image: ["4", 0],
      },
    },
    "6": {
      class_type: "VAEDecode",
      inputs: { samples: ["5", 0], vae: ["1", 2] },
    },
    "7": {
      class_type: "SaveImage",
      inputs: { filename_prefix: "msthu_web", images: ["6", 0] },
    },
  };

  const qRes = await fetch(`${baseUrl}/prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: workflow }),
  });
  if (!qRes.ok) return null;
  const { prompt_id: promptId } = (await qRes.json()) as { prompt_id: string };

  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    const hRes = await fetch(`${baseUrl}/history/${promptId}`);
    if (!hRes.ok) continue;
    const hJson = (await hRes.json()) as Record<
      string,
      {
        outputs?: Record<
          string,
          { images?: { filename: string; subfolder: string; type: string }[] }
        >;
      }
    >;
    const imgInfo = hJson[promptId]?.outputs?.["7"]?.images?.[0];
    if (imgInfo) {
      const viewUrl = `${baseUrl}/view?filename=${encodeURIComponent(
        imgInfo.filename
      )}&subfolder=${encodeURIComponent(
        imgInfo.subfolder || ""
      )}&type=${encodeURIComponent(imgInfo.type || "output")}`;
      const imgRes = await fetch(viewUrl);
      if (!imgRes.ok) return null;
      const blob = await imgRes.blob();
      const dataUrl = await blobToDataUrl(blob);
      clientSaveCachedAsset(visualKey, dataUrl);
      return dataUrl;
    }
  }
  return null;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Tries synthesizing a downloadable double-read WAV track via local VoiceStudio (port 3900)
 * using Web Audio API to decode & concatenate Chime + Pass 1 + Pauses + "Now listen again" + Pass 2.
 */
export async function tryBuildVoiceStudioWavUrl(
  exercise: ExamExercise
): Promise<string | null> {
  const settings = clientGetSettings();
  if (!settings.voiceStudioEnabled) return null;

  const endpoint = `${settings.voiceStudioUrl.replace(/\/$/, "")}/v1/audio/speech`;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  try {
    const fetchSegment = async (text: string): Promise<Float32Array | null> => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: settings.voiceStudioModel || "omnivoice",
          input: text,
          voice: settings.voiceStudioVoiceNarrator || "default",
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) return null;
      const arr = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr);
      return resampleTo24kMono(decoded);
    };

    const introPcm = await fetchSegment(
      `Exercise ${exercise.exerciseNumber}. ${exercise.title} You will listen twice.`
    );
    if (!introPcm) return null;

    const itemPcms: Float32Array[] = [];
    for (let i = 0; i < exercise.items.length; i++) {
      const it = exercise.items[i];
      const line =
        it.listeningScriptLine ||
        it.prompt.replace(/_{2,}/g, it.answer);
      const seg = await fetchSegment(`Number ${it.number}. ${line}`);
      if (seg) itemPcms.push(seg);
    }

    const againPcm =
      (await fetchSegment("Now, listen again.")) || makeSilence24k(1.0);
    const chimePcm = makeChime24k();
    const shortPause = makeSilence24k(1.2);
    const thinkPause = makeSilence24k(2.8);

    const blocks: Float32Array[] = [chimePcm, shortPause, introPcm, shortPause];
    for (const p of itemPcms) blocks.push(p, thinkPause);
    blocks.push(chimePcm, againPcm, shortPause);
    for (const p of itemPcms) blocks.push(p, thinkPause);
    blocks.push(chimePcm);

    const wavBlob = encodeWav24kMono(blocks);
    return URL.createObjectURL(wavBlob);
  } catch {
    return null;
  } finally {
    void ctx.close();
  }
}

/**
 * 100% Free Universal Browser Classroom Exam Speaker (works on GitHub Pages across EVERY PC, iPad, Phone!)
 * Plays classroom chime bell + speaks English listening script TWICE with realistic pauses.
 */
let activeSpeechAbort = false;

export function stopClassroomListeningSpeech() {
  activeSpeechAbort = true;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export async function playClassroomDoubleReadSpeech(
  exam: GeneratedExam,
  onProgress?: (statusText: string) => void
): Promise<void> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    throw new Error("Trình duyệt này không hỗ trợ Web Speech API.");
  }

  stopClassroomListeningSpeech();
  activeSpeechAbort = false;

  const listeningExs = exam.exercises.filter((e) => e.part === "LISTENING");
  if (listeningExs.length === 0) return;

  const speakUtterance = (text: string, pitch = 1.0) =>
    new Promise<void>((resolve) => {
      if (activeSpeechAbort) {
        resolve();
        return;
      }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = exam.grade <= 2 ? 0.8 : 0.88;
      u.pitch = pitch;
      const voices = window.speechSynthesis.getVoices();
      const engVoice =
        voices.find((v) => /en-GB|en-US/i.test(v.lang) && /female|zira|sonia|google/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (engVoice) u.voice = engVoice;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    });

  const waitMs = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));

  for (const ex of listeningExs) {
    if (activeSpeechAbort) break;
    await playBellChimeLive();
    onProgress?.(`Đang phát Bài ${ex.exerciseNumber} (Lần nghe 1/2)...`);
    await speakUtterance(
      `Exercise ${ex.exerciseNumber}. ${ex.title} Listen carefully. You will hear each item twice.`
    );
    await waitMs(900);

    for (let pass = 1; pass <= 2; pass++) {
      if (activeSpeechAbort) break;
      if (pass === 2) {
        await playBellChimeLive();
        onProgress?.(`Đang phát Bài ${ex.exerciseNumber} (Lần nghe 2/2 - Now listen again)...`);
        await speakUtterance("Now, listen again.");
        await waitMs(900);
      }

      for (let idx = 0; idx < ex.items.length; idx++) {
        if (activeSpeechAbort) break;
        const it = ex.items[idx];
        const spoken =
          it.listeningScriptLine || it.prompt.replace(/_{2,}/g, it.answer);
        await speakUtterance(
          `Number ${it.number}. ${spoken}`,
          idx % 2 === 0 ? 1.08 : 0.95
        );
        await waitMs(2200);
      }
    }
  }

  if (!activeSpeechAbort) {
    await playBellChimeLive();
    onProgress?.("Đã phát hoàn tất bài nghe 2 lần!");
  }
}

async function playBellChimeLive(): Promise<void> {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const playTone = (freq: number, start: number, dur: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.22, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur);
    };
    playTone(659.25, 0, 0.32);
    playTone(880.0, 0.32, 0.45);
    await new Promise((r) => setTimeout(r, 800));
    await ctx.close();
  } catch {
    // ignore audio chime error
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
export async function buildBrowserExamZipBlob(exam: GeneratedExam): Promise<Blob> {
  const zip = new JSZip();
  const [studentBlob, keyBlob] = await Promise.all([
    buildStudentExamDocx(exam),
    buildTeacherKeyDocx(exam),
  ]);

  const slug = `${exam.bookId}_Grade${exam.grade}_${exam.branding.variantLabel}`.replace(
    /[^a-zA-Z0-9_-]+/g,
    "_"
  );

  zip.file(`01_De_Thi_${slug}_MsThu.docx`, studentBlob);
  zip.file(`02_Dap_An_Va_Listening_Script_${slug}_MsThu.docx`, keyBlob);

  for (const ex of exam.exercises) {
    if (ex.part === "LISTENING" && ex.listeningAudioUrl) {
      try {
        const res = await fetch(ex.listeningAudioUrl);
        if (res.ok) {
          zip.file(
            `Audio/Listening_Exercise_${ex.exerciseNumber}.wav`,
            await res.blob()
          );
        }
      } catch {
        // skip unreachable blob url
      }
    }
  }

  const txtLines: string[] = [
    `============================================================`,
    `${exam.branding.examTitle} (${exam.branding.variantLabel})`,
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
