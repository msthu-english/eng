"use client";

import {
  ROLE_VOICES,
  voiceClipPath,
  type VoiceRole,
} from "@/lib/media/voice-lines";

const SAMPLE_RATE = 24000;

let worker: Worker | null = null;
let nextId = 0;
const pending = new Map<
  number,
  { resolve: (pcm: Float32Array) => void; reject: (err: Error) => void }
>();
const lineCache = new Map<string, Float32Array>();
let onDownload: ((percent: number) => void) | undefined;

function basePath(): string {
  return window.location.pathname.startsWith("/eng") ? "/eng" : "";
}

function getWorker(): Worker {
  if (worker) return worker;
  const w = new Worker(`${basePath()}/tts/kokoro-worker.js`, { type: "module" });
  w.onmessage = ({ data }) => {
    if (data.type === "progress") {
      onDownload?.(data.percent);
      return;
    }
    const job = pending.get(data.id);
    pending.delete(data.id);
    if (data.type === "result") job?.resolve(data.pcm);
    else job?.reject(new Error(data.message));
  };
  w.onerror = () => {
    for (const job of pending.values()) {
      job.reject(new Error("Không chạy được bộ đọc Kokoro"));
    }
    pending.clear();
    w.terminate();
    worker = null;
  };
  worker = w;
  return w;
}

/** Clip thu sẵn cho câu trong SGK; null nếu câu này chưa có. */
async function loadRecordedClip(
  text: string,
  role: VoiceRole
): Promise<Float32Array | null> {
  try {
    const res = await fetch(`${basePath()}/audio/voice/${voiceClipPath(role, text)}`);
    if (!res.ok) return null;
    const ctx = new OfflineAudioContext(1, 1, SAMPLE_RATE);
    return (await ctx.decodeAudioData(await res.arrayBuffer())).getChannelData(0);
  } catch {
    return null;
  }
}

async function synthesize(text: string, role: VoiceRole): Promise<Float32Array> {
  // Không có GPU thì Kokoro mất hơn 10 giây mỗi câu: báo lỗi để chuyển sang Piper
  const gpu = (navigator as { gpu?: { requestAdapter(): Promise<unknown> } }).gpu;
  if (!(await gpu?.requestAdapter())) throw new Error("Trình duyệt không có WebGPU");

  const w = getWorker();
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    w.postMessage({ id, text, ...ROLE_VOICES[role] });
  });
}

/** Đọc một câu theo vai: ưu tiên clip thu sẵn, thiếu thì tạo tại chỗ. PCM mono 24kHz. */
export async function speakAsRole(
  text: string,
  role: VoiceRole,
  onDownloadProgress?: (percent: number) => void
): Promise<Float32Array> {
  const key = `${role}|${text}`;
  const cached = lineCache.get(key);
  if (cached) return cached;

  onDownload = onDownloadProgress;
  const pcm = polish(
    (await loadRecordedClip(text, role)) ?? (await synthesize(text, role))
  );
  lineCache.set(key, pcm);
  return pcm;
}

/** Cắt lặng hai đầu, đưa các giọng về cùng độ to, vuốt mép để không có tiếng "tách". */
function polish(raw: Float32Array): Float32Array {
  const threshold = 0.004;
  let start = 0;
  let end = raw.length;
  while (start < end && Math.abs(raw[start]) < threshold) start++;
  while (end > start && Math.abs(raw[end - 1]) < threshold) end--;
  if (end === start) return raw;

  const pad = Math.floor(SAMPLE_RATE * 0.06);
  const out = raw.slice(Math.max(0, start - pad), Math.min(raw.length, end + pad));

  let sum = 0;
  let peak = 0;
  for (const s of out) {
    sum += s * s;
    peak = Math.max(peak, Math.abs(s));
  }
  const gain = Math.min(0.09 / Math.sqrt(sum / out.length), 0.95 / peak);
  const fade = Math.min(Math.floor(SAMPLE_RATE * 0.01), out.length >> 1);
  for (let i = 0; i < out.length; i++) {
    const edge = Math.min(1, i / fade, (out.length - 1 - i) / fade);
    out[i] *= gain * edge;
  }
  return out;
}
