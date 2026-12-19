// Giọng đọc Kokoro-82M (Apache-2.0) chạy trong Web Worker để giao diện không bị đứng.
// kokoro.web.js là bản dist của kokoro-js@1.2.1.
import { KokoroTTS } from "./kokoro.web.js";

let ttsPromise = null;

function load() {
  ttsPromise ??= KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
    dtype: "fp32",
    device: "webgpu",
    progress_callback: (p) => {
      if (p.status === "progress" && p.file?.endsWith(".onnx")) {
        self.postMessage({ type: "progress", percent: Math.round(p.progress) });
      }
    },
  }).catch((err) => {
    ttsPromise = null; // cho phép thử tải lại lần sau
    throw err;
  });
  return ttsPromise;
}

// Xử lý tuần tự: mỗi lần chỉ chạy một câu.
let queue = Promise.resolve();
self.onmessage = ({ data: { id, text, voice, speed } }) => {
  queue = queue.then(async () => {
    try {
      const tts = await load();
      const { audio } = await tts.generate(text, { voice, speed });
      self.postMessage({ type: "result", id, pcm: audio }, [audio.buffer]);
    } catch (err) {
      self.postMessage({ type: "error", id, message: String(err?.message || err) });
    }
  });
};
