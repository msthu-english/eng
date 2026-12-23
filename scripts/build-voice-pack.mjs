// Thu sẵn toàn bộ câu nghe trong SGK thành public/audio/voice/<vai>/<câu>.mp3.
// Chạy lại khi sửa curriculum hoặc câu mẫu (chỉ thu câu còn thiếu):
//   npm i --no-save esbuild kokoro-js@1.2.1
//   node scripts/build-voice-pack.mjs [--list]
// Đổi giọng trong voice-lines.ts thì xóa thư mục của vai đó trước. Cần ffmpeg trong PATH.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public/audio/voice");

const bundled = await build({
  stdin: {
    contents: `
      export { ALL_CURRICULUM_UNITS, BOOK_SERIES_LIST } from "@/lib/curriculum";
      export { SECONDARY_UNITS } from "@/lib/curriculum/secondary";
      export * from "@/lib/generator/vocab-sentence";
      export { ROLE_VOICES, dialogueRoles, splitSentences, voiceClipPath } from "@/lib/media/voice-lines";`,
    resolveDir: root,
  },
  tsconfig: path.join(root, "tsconfig.json"),
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
});
const m = await import(
  "data:text/javascript;base64," + Buffer.from(bundled.outputFiles[0].contents).toString("base64")
);

const clips = new Map(); // đường dẫn -> { role, text }
const add = (role, text) => {
  for (const s of m.splitSentences(text)) clips.set(m.voiceClipPath(role, s), { role, text: s });
};

for (let n = 1; n <= 30; n++) add("narrator", `Exercise ${n}.`);
for (let n = 1; n <= 15; n++) add("narrator", `Number ${n}.`);
for (const t of [
  "Listen and number.",
  "Listen and tick or cross.",
  "Listen and write the missing word.",
  "Listen carefully. You will listen twice.",
  "Now, listen again.",
  "Complete the dialogue.",
]) add("narrator", t);

const roleOf = { girl: "girl", boy: "boy", adult_female: "woman", adult_male: "man" };
const characters = [
  ...m.BOOK_SERIES_LIST.flatMap((b) => b.characters),
  { name: "Nam", gender: "boy" }, { name: "Mai", gender: "girl" },
  { name: "Ben", gender: "boy" }, { name: "Lucy", gender: "girl" },
];
for (const c of characters) add(roleOf[c.gender], `Hi, I'm ${c.name}. Look at this!`);

for (const unit of m.ALL_CURRICULUM_UNITS) {
  for (const v of unit.vocabulary) {
    for (const role of ["girl", "boy", "woman", "man"]) {
      if (unit.grade <= 2) {
        add(role, `Look! ${m.makeNamingSentence(v, unit.grade)} ${m.capitalize(v.word)}.`);
      }
      const sentence = m.makeSimpleSentenceForVocab(v, unit.grade);
      if (!sentence.toLowerCase().includes(v.word.toLowerCase())) {
        throw new Error(`Câu mẫu thiếu từ "${v.word}": ${sentence}`);
      }
      add(role, sentence);
    }
  }
}

// Hội thoại "Complete the dialogue": người hỏi là nhân vật 1, người đáp là nhân vật 2 của sách
for (const book of m.BOOK_SERIES_LIST) {
  const [a, b] = m.dialogueRoles(book.characters[0]?.name || "Nam", book.characters[1]?.name || "Mai");
  for (const unit of m.ALL_CURRICULUM_UNITS.filter((u) => u.bookId === book.id)) {
    // Cả các câu thay từ mà bài "Complete the dialogue" dùng thêm (tối đa 15 câu mỗi bài)
    for (const p of m.variedPatterns(unit.patterns, unit.vocabulary, 15)) {
      add(a, p.question);
      add(b, p.answer);
      // Câu thay từ: thu cả giọng còn lại, vì vai hỏi/đáp tùy nhân vật của đề
      if (!unit.patterns.includes(p)) {
        add(b, p.question);
        add(a, p.answer);
      }
    }
  }
}

// Lớp 6 trở lên: hội thoại và đoạn nói soạn sẵn
add("narrator", "Listen and choose the correct answer A, B or C.");
add("narrator", "Listen and decide if the statements are True or False.");
for (const unit of m.SECONDARY_UNITS) {
  for (const t of [...unit.secondary.talks, ...unit.secondary.monologues]) {
    for (const turn of t.turns) add(turn.role, turn.text);
  }
}

// Xóa clip của những câu không còn dùng
for (const role of fs.existsSync(outDir) ? fs.readdirSync(outDir) : []) {
  for (const f of fs.readdirSync(path.join(outDir, role))) {
    if (f.endsWith(".mp3") && !clips.has(`${role}/${f}`) && !process.argv.includes("--list")) {
      fs.rmSync(path.join(outDir, role, f), { force: true });
    }
  }
}

const todo = [...clips].filter(([file]) => !fs.existsSync(path.join(outDir, file)));
console.log(`${clips.size} clip, còn thiếu ${todo.length}`);
if (process.argv.includes("--list")) {
  for (const [file, c] of todo) console.log(file, "|", c.text);
  process.exit(0);
}

const { KokoroTTS } = await import("kokoro-js");
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
  dtype: "fp32",
  device: "cpu",
});
// Thứ tự ngẫu nhiên + kiểm tra lại file để chạy được nhiều tiến trình cùng lúc
todo.sort(() => Math.random() - 0.5);
let done = 0;
for (const [file, { role, text }] of todo) {
  if (fs.existsSync(path.join(outDir, file))) continue;
  const { audio } = await tts.generate(text, m.ROLE_VOICES[role]);
  const target = path.join(outDir, file);
  const tmp = `${target}.${process.pid}.tmp`;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  execFileSync(
    "ffmpeg",
    ["-v", "error", "-y", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", "pipe:0",
      "-c:a", "libmp3lame", "-b:a", "32k", "-f", "mp3", tmp],
    { input: Buffer.from(audio.buffer, audio.byteOffset, audio.byteLength) }
  );
  fs.renameSync(tmp, target);
  if (++done % 100 === 0) console.log(`Đã thu ${done}`);
}
console.log("Xong");
