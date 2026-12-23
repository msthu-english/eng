import { BOOK_SERIES_LIST } from "@/lib/curriculum";
import type { ExamExercise, QuestionItem } from "@/types/exam";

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

export interface ScriptTurn {
  role: VoiceRole;
  text: string;
}

/** Một câu của bài nghe: số câu do người dẫn đọc, rồi lượt lời của từng nhân vật. */
export interface ScriptItem {
  number: number;
  turns: ScriptTurn[];
}

const GENDER_ROLE = { boy: "boy", girl: "girl", adult_female: "woman", adult_male: "man" } as const;

/** Giọng theo tên nhân vật trong sách; người lớn đọc giọng người lớn. */
export function roleForSpeaker(name: string, fallback: VoiceRole): VoiceRole {
  if (/^(ms|mrs|miss|mother|mum|mom|grandma)\b/i.test(name)) return "woman";
  if (/^(mr|father|dad|grandpa)\b/i.test(name)) return "man";
  for (const book of BOOK_SERIES_LIST) {
    const c = book.characters.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (c) return GENDER_ROLE[c.gender];
  }
  return fallback;
}

/** Hai người trong hội thoại luôn khác giọng. */
export function dialogueRoles(nameA: string, nameB: string): [VoiceRole, VoiceRole] {
  const a = roleForSpeaker(nameA, "boy");
  let b = roleForSpeaker(nameB, a === "girl" ? "boy" : "girl");
  if (b === a) b = a === "girl" || a === "woman" ? "boy" : "girl";
  return [a, b];
}

/** Toàn bộ lời đọc của một bài: đủ mọi câu, mỗi lượt lời một giọng. */
export function buildListeningScript(exercise: ExamExercise): ScriptItem[] {
  // Bài nghe cả đoạn (cấp 2): đọc liền mạch, không đọc "Number 1"
  if (exercise.listeningTurns) {
    return [{ number: 0, turns: exercise.listeningTurns.map(({ role, text }) => ({ role, text })) }];
  }
  if (exercise.type === "dialogue-complete") {
    const [roleA, roleB] = dialogueRoles(
      exercise.dialogueSpeakerA || "Nam",
      exercise.dialogueSpeakerB || "Mai"
    );
    const speech = (line: string, answer: string) =>
      line
        .replace(/^[^:]{1,20}:\s*/, "")
        .replace(/\(\d+\)\s*_{2,}/g, answer)
        .replace(/_{2,}/g, answer)
        .trim();
    return exercise.items.map((it) => ({
      number: it.number,
      turns: [
        { role: roleA, text: speech(it.prompt, it.answer) },
        { role: roleB, text: speech(it.subPrompt || "", it.answer) },
      ].filter((t) => t.text),
    }));
  }
  return exercise.items.map((it) => {
    const line = it.listeningScriptLine || it.prompt.replace(/_{2,}/g, it.answer);
    // Lời có gạch đầu dòng là hội thoại hai người
    const parts = line.split(/\s*[—–]\s+/).map((p) => p.trim()).filter(Boolean);
    const role = it.speakerVoice || "girl";
    if (parts.length >= 2) {
      const other: VoiceRole = role === "girl" || role === "woman" ? "boy" : "girl";
      return {
        number: it.number,
        turns: parts.map((text, i) => ({ role: i % 2 ? other : role, text })),
      };
    }
    return { number: it.number, turns: [{ role, text: line }] };
  });
}
