import type { QuestionItem } from "@/types/exam";

export type VoiceRole = NonNullable<QuestionItem["speakerVoice"]>;

/** Mỗi vai một giọng Kokoro riêng, tốc độ chậm vừa cho học sinh tiểu học. */
export const ROLE_VOICES: Record<VoiceRole, { voice: string; speed: number }> = {
  narrator: { voice: "bf_emma", speed: 0.9 },
  girl: { voice: "af_heart", speed: 0.85 },
  boy: { voice: "am_puck", speed: 0.85 },
  woman: { voice: "af_bella", speed: 0.85 },
  man: { voice: "am_michael", speed: 0.85 },
};

/** Tách câu để có nhịp nghỉ tự nhiên (không tách sau "P.E. today"); bỏ đoạn không có chữ. */
export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+(?![a-z])|\n+/)
    .map((s) => s.trim())
    .filter((s) => /[a-z0-9]/i.test(s));
}

/** Đường dẫn clip thu sẵn trong public/audio/voice (dùng chung cho app và scripts/build-voice-pack.mjs). */
export function voiceClipPath(role: VoiceRole, text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  return `${role}/${slug}.mp3`;
}
