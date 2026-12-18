import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import ts from "typescript";

const COMFY_ROOT = "D:/AI/HeThong/Tools/ComfyUI_windows_portable";
const COMFY_HOST = "http://127.0.0.1:8188";
const OUT_DIR = path.resolve("public/illustrations");
const MANIFEST_PATH = path.resolve("src/lib/media/comfy-pack-manifest.generated.ts");
const PID_FILE = path.resolve(".comfy_pack_server.pid");

const args = process.argv.slice(2);
const opts = {};
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith("--")) {
    const k = args[i].slice(2);
    const next = args[i + 1];
    if (!next || next.startsWith("--")) {
      opts[k] = true;
    } else {
      opts[k] = next;
      i++;
    }
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function isServerUp() {
  try {
    const res = await fetch(`${COMFY_HOST}/system_stats`);
    return res.ok;
  } catch {
    return false;
  }
}

let startedByUs = false;

async function ensureComfyServer() {
  if (await isServerUp()) {
    console.log("ComfyUI server already running at", COMFY_HOST);
    return;
  }
  console.log("Starting ComfyUI server (RTX 4070 --reserve-vram 1.5)...");
  const pyExe = path.join(COMFY_ROOT, "python_embeded", "python.exe");
  const child = spawn(
    pyExe,
    [
      "-s",
      "ComfyUI/main.py",
      "--windows-standalone-build",
      "--disable-auto-launch",
      "--reserve-vram",
      "1.5",
    ],
    {
      cwd: COMFY_ROOT,
      detached: true,
      stdio: "ignore",
      env: { ...process.env, PIP_USER: "0" },
    }
  );
  child.unref();
  fs.writeFileSync(PID_FILE, String(child.pid));
  startedByUs = true;

  for (let i = 0; i < 90; i++) {
    await sleep(2000);
    if (await isServerUp()) {
      console.log("ComfyUI server ready!");
      return;
    }
  }
  throw new Error("ComfyUI server failed to start within 180s");
}

function stopComfyIfStarted() {
  if (!startedByUs && !opts.stop) return;
  if (fs.existsSync(PID_FILE)) {
    const pid = fs.readFileSync(PID_FILE, "utf8").trim();
    try {
      spawn("taskkill", ["/PID", pid, "/T", "/F"], { stdio: "ignore" });
    } catch {
      // ignore
    }
    try {
      fs.unlinkSync(PID_FILE);
    } catch {
      // ignore
    }
  }
}

function loadAllVocabMap() {
  const loadTs = (rel) => {
    const src = fs.readFileSync(path.resolve(rel), "utf8");
    const js = ts.transpileModule(src, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    }).outputText;
    const mod = { exports: {} };
    new Function("exports", "require", "module", js)(mod.exports, () => ({}), mod);
    return mod.exports;
  };
  const gs = loadTs("src/lib/curriculum/global-success.ts");
  const ss = loadTs("src/lib/curriculum/smart-start.ts");
  const ff = loadTs("src/lib/curriculum/family-and-friends.ts");
  const units = [
    ...gs.GLOBAL_SUCCESS_UNITS,
    ...ss.SMART_START_UNITS,
    ...ff.FAMILY_AND_FRIENDS_UNITS,
  ];

  const map = new Map();
  for (const u of units) {
    if (opts.grade && u.grade !== Number(opts.grade)) continue;
    for (const v of u.vocabulary) {
      if (!map.has(v.visualKey)) {
        map.set(v.visualKey, {
          visualKey: v.visualKey,
          word: v.word,
          meaningVi: v.meaningVi,
          category: v.category,
          imagePrompt: v.imagePrompt || "",
          grade: u.grade,
        });
      }
    }
  }
  return map;
}

function buildRich2dCartoonPrompt(entry) {
  const rawDesc = entry.word || entry.visualKey.replace(/_/g, " ");
  // Tailor lively human action scenes so nothing looks "symbolic"!
  const isHumanAction =
    entry.category === "actions" ||
    entry.category === "daily_routines" ||
    entry.category === "hobbies_sports" ||
    /^(ride|play|go|do|have|get|brush|wash|clean|water|read|watch|listen|fly|roller|swim|sing|dance|cook|run|jump|climb|eat|drink)/i.test(
      rawDesc
    );

  const subjectDesc = isHumanAction
    ? `a cheerful cute primary school child happily doing the activity "${rawDesc}" with clear expressive action and props`
    : entry.category === "jobs"
    ? `a friendly smiling "${rawDesc}" wearing recognizable uniform and holding tools of their profession`
    : `a cute, clear, unmistakable "${rawDesc}"`;

  return `2D children's English textbook cartoon illustration of ${subjectDesc}, Macmillan Global Success primary workbook illustration style, warm vibrant colors, clean smooth cel-shaded anime-cartoon lineart, simple clean soft pastel background vignette with white border, centered full subject, strictly NO text, NO letters, NO words, NO numbers, NO speech bubbles, NO watermark`;
}

function buildQimgWorkflow(promptText, seed) {
  return {
    "1": {
      class_type: "UNETLoader",
      inputs: {
        unet_name: "qwen_image_2512_fp8_e4m3fn.safetensors",
        weight_dtype: "default",
      },
    },
    "2": {
      class_type: "LoraLoaderModelOnly",
      inputs: {
        model: ["1", 0],
        lora_name: "Qwen-Image-Lightning-8steps-V2.0-bf16.safetensors",
        strength_model: 1,
      },
    },
    "3": {
      class_type: "ModelSamplingAuraFlow",
      inputs: { model: ["2", 0], shift: 3.1 },
    },
    "4": {
      class_type: "CLIPLoader",
      inputs: {
        clip_name: "qwen_2.5_vl_7b_fp8_scaled.safetensors",
        type: "qwen_image",
        device: "default",
      },
    },
    "5": {
      class_type: "VAELoader",
      inputs: { vae_name: "qwen_image_vae.safetensors" },
    },
    "6": {
      class_type: "CLIPTextEncode",
      inputs: { clip: ["4", 0], text: promptText },
    },
    "7": {
      class_type: "CLIPTextEncode",
      inputs: {
        clip: ["4", 0],
        text: "text, letters, words, alphabet, typography, watermark, signature, extra fingers, deformed hands, blurry, ugly, photorealistic, dark, scary",
      },
    },
    "8": {
      class_type: "EmptySD3LatentImage",
      inputs: { width: 512, height: 512, batch_size: 1 },
    },
    "9": {
      class_type: "KSampler",
      inputs: {
        model: ["3", 0],
        positive: ["6", 0],
        negative: ["7", 0],
        latent_image: ["8", 0],
        seed,
        steps: 8,
        cfg: 1,
        sampler_name: "euler",
        scheduler: "simple",
        denoise: 1,
      },
    },
    "10": {
      class_type: "VAEDecode",
      inputs: { samples: ["9", 0], vae: ["5", 0] },
    },
    "11": {
      class_type: "SaveImage",
      inputs: { images: ["10", 0], filename_prefix: "msthu_pack/card" },
    },
  };
}

async function renderOneWithComfy(promptText, targetWebpPath) {
  const seed = Math.floor(Math.random() * 1e11);
  const wf = buildQimgWorkflow(promptText, seed);

  const res = await fetch(`${COMFY_HOST}/prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: wf }),
  });
  if (!res.ok) {
    throw new Error(`ComfyUI /prompt HTTP ${res.status}: ${await res.text()}`);
  }
  const { prompt_id: promptId } = await res.json();

  let pngBuffer = null;
  for (let i = 0; i < 180; i++) {
    await sleep(1000);
    const hRes = await fetch(`${COMFY_HOST}/history/${promptId}`);
    if (!hRes.ok) continue;
    const hJson = await hRes.json();
    const item = hJson[promptId];
    if (!item) continue;
    if (item.status?.status_str === "error") {
      throw new Error(`ComfyUI execution error: ${JSON.stringify(item.status)}`);
    }
    const img = item.outputs?.["11"]?.images?.[0];
    if (img) {
      const viewUrl = `${COMFY_HOST}/view?filename=${encodeURIComponent(
        img.filename
      )}&subfolder=${encodeURIComponent(img.subfolder || "")}&type=${encodeURIComponent(
        img.type || "output"
      )}`;
      const vRes = await fetch(viewUrl);
      pngBuffer = Buffer.from(await vRes.arrayBuffer());
      break;
    }
  }

  if (!pngBuffer) {
    throw new Error("Timed out waiting for ComfyUI output");
  }

  const tmpPng = path.join(os.tmpdir(), `msthu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.png`);
  fs.writeFileSync(tmpPng, pngBuffer);

  try {
    await new Promise((resolve, reject) => {
      const ff = spawn(
        "ffmpeg",
        [
          "-y",
          "-i",
          tmpPng,
          "-vf",
          "scale=256:256",
          "-c:v",
          "libwebp",
          "-q:v",
          "80",
          targetWebpPath,
        ],
        { windowsHide: true }
      );
      ff.on("error", reject);
      ff.on("close", (code) =>
        code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))
      );
    });
  } finally {
    try {
      fs.unlinkSync(tmpPng);
    } catch {
      // ignore
    }
  }
}

function updateManifest() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }
  const keys = fs
    .readdirSync(OUT_DIR)
    .filter((f) => f.endsWith(".webp"))
    .map((f) => f.replace(/\.webp$/, ""))
    .sort();

  const code = `// AUTO-GENERATED BY scripts/render-comfy-pack.mjs (${keys.length} real 2D cartoon illustrations)
export const COMFY_WEBP_KEYS = new Set<string>(${JSON.stringify(keys, null, 2)});
`;
  fs.writeFileSync(MANIFEST_PATH, code, "utf8");
  return keys.length;
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  if (opts["manifest-only"]) {
    const count = updateManifest();
    console.log(`Updated manifest with ${count} WebP illustrations.`);
    return;
  }

  const vocabMap = loadAllVocabMap();
  let targets = [];

  if (opts.keys) {
    const requested = String(opts.keys)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    for (const k of requested) {
      const existing = vocabMap.get(k) || {
        visualKey: k,
        word: k.replace(/_/g, " "),
        category: "actions",
      };
      if (opts.force || !fs.existsSync(path.join(OUT_DIR, `${k}.webp`))) {
        targets.push(existing);
      }
    }
  } else {
    // Prioritize concrete actions, routines, hobbies, jobs, animals, food, rooms, clothes first!
    const priorityOrder = [
      "daily_routines",
      "hobbies_sports",
      "actions",
      "jobs",
      "animals",
      "food_drink",
      "school_things",
      "rooms_house",
      "clothes",
      "transport",
      "places",
      "toys",
      "health",
      "festivals",
      "weather",
      "nature",
      "family",
      "body_parts",
    ];
    const allItems = Array.from(vocabMap.values()).filter(
      (v) => opts.force || !fs.existsSync(path.join(OUT_DIR, `${v.visualKey}.webp`))
    );
    allItems.sort((a, b) => {
      const pa = priorityOrder.indexOf(a.category);
      const pb = priorityOrder.indexOf(b.category);
      return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
    });
    const limit = opts.limit ? Number(opts.limit) : allItems.length;
    targets = allItems.slice(0, limit);
  }

  console.log(`Queued ${targets.length} 2D textbook cartoon illustrations to render...`);
  if (targets.length === 0) {
    updateManifest();
    return;
  }

  await ensureComfyServer();

  try {
    for (let i = 0; i < targets.length; i++) {
      const item = targets[i];
      const outWebp = path.join(OUT_DIR, `${item.visualKey}.webp`);
      const prompt = buildRich2dCartoonPrompt(item);
      const t0 = Date.now();
      try {
        await renderOneWithComfy(prompt, outWebp);
        const sec = ((Date.now() - t0) / 1000).toFixed(1);
        updateManifest();
        console.log(
          `[${i + 1}/${targets.length}] OK (${sec}s) ${item.visualKey} ("${item.word}")`
        );
      } catch (err) {
        console.error(
          `[${i + 1}/${targets.length}] FAILED ${item.visualKey}:`,
          err.message
        );
      }
    }
  } finally {
    stopComfyIfStarted();
  }

  const finalCount = updateManifest();
  console.log(`Done! Total 2D cartoon WebP illustrations in bank: ${finalCount}`);
}

main().catch((err) => {
  console.error(err);
  stopComfyIfStarted();
  process.exit(1);
});
