import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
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

// Số, màu, cờ, đồng hồ, biển báo, vị trí, địa danh cần đúng tuyệt đối nên giữ hình vector.
const KEEP_VECTOR_CATEGORIES = new Set(["numbers", "colours", "countries", "time_days"]);
const KEEP_VECTOR_KEYS =
  /^(shape_|square_shape|sign_|prep_|flag_|country_|clock_|day_|month_|freq_|colou?r_|number_|point_|price_tag|house_address_sign|distance_km|(ground|first|second|third)_floor|near_tent|ba_na_hills|bai_dinh|hoan_kiem|suoi_tien|hanoi_opera|dragon_bridge|ngo_mon|hoi_an|ban_gioc|phu_quoc|phong_nha|huong_river|birthday_candles)/;

/** Cùng một từ trong cùng chủ điểm dùng chung một tranh. */
function groupByWord(vocabMap) {
  const groups = new Map();
  for (const entry of vocabMap.values()) {
    if (KEEP_VECTOR_CATEGORIES.has(entry.category) || KEEP_VECTOR_KEYS.test(entry.visualKey)) {
      continue;
    }
    const id = `${entry.word.toLowerCase()}|${entry.category}`;
    if (!groups.has(id)) groups.set(id, { ...entry, aliases: [] });
    else groups.get(id).aliases.push(entry.visualKey);
  }
  return [...groups.values()];
}

// Từ mà mô tả gốc vẽ ra khó hiểu
const SUBJECT_OVERRIDES = {
  weather_windy: "a child leaning into a strong wind, umbrella turned inside out, scarf and leaves blowing sideways",
};

function buildRich2dCartoonPrompt(entry) {
  const described = (entry.imagePrompt || "")
    .replace(/^.*?\b(?:clipart|illustration|icon|drawing)\b\s*(?:of|showing)?\s*/i, "")
    .replace(/,?\s*(?:isolated\s+)?(?:on|against)\s+(?:a\s+)?(?:clean\s+|pure\s+|plain\s+|solid\s+)*white background.*$/i, "")
    .trim();
  const subject = SUBJECT_OVERRIDES[entry.visualKey] || described || entry.word;
  // Không nhắc tên từ trong dấu ngoặc: model sẽ viết chữ lên tranh và lộ đáp án
  return `A wordless picture for a children's book: ${subject}. Modern clean cartoon style, smooth dark outline, soft cel shading, bright cheerful colours, simple uncluttered composition, the subject large and centered, fully visible, isolated on a plain pure white background. Plain blank clothing, blank signs.`;
}

/** Gộp nhiều tranh vào một lượt để bộ đọc chữ và bộ vẽ không phải nạp lại cho từng tranh. */
function buildQimgWorkflow(prompts) {
  const wf = {
    unet: {
      class_type: "UNETLoader",
      inputs: { unet_name: "qwen_image_2512_fp8_e4m3fn.safetensors", weight_dtype: "default" },
    },
    lora: {
      class_type: "LoraLoaderModelOnly",
      inputs: {
        model: ["unet", 0],
        lora_name: "Qwen-Image-Lightning-8steps-V2.0-bf16.safetensors",
        strength_model: 1,
      },
    },
    model: { class_type: "ModelSamplingAuraFlow", inputs: { model: ["lora", 0], shift: 3.1 } },
    clip: {
      class_type: "CLIPLoader",
      inputs: {
        clip_name: "qwen_2.5_vl_7b_fp8_scaled.safetensors",
        type: "qwen_image",
        device: "default",
      },
    },
    vae: { class_type: "VAELoader", inputs: { vae_name: "qwen_image_vae.safetensors" } },
    latent: { class_type: "EmptySD3LatentImage", inputs: { width: 512, height: 512, batch_size: 1 } },
  };
  // cfg = 1 nên phần phủ định không có tác dụng, dùng chung một câu rỗng
  wf.negative = { class_type: "CLIPTextEncode", inputs: { clip: ["clip", 0], text: "" } };
  prompts.forEach((text, i) => {
    wf[`text${i}`] = { class_type: "CLIPTextEncode", inputs: { clip: ["clip", 0], text } };
  });
  prompts.forEach((_, i) => {
    wf[`sample${i}`] = {
      class_type: "KSampler",
      inputs: {
        model: ["model", 0],
        positive: [`text${i}`, 0],
        negative: ["negative", 0],
        latent_image: ["latent", 0],
        seed: Math.floor(Math.random() * 1e11),
        steps: 8,
        cfg: 1,
        sampler_name: "euler",
        scheduler: "simple",
        denoise: 1,
      },
    };
  });
  let latents = ["sample0", 0];
  for (let i = 1; i < prompts.length; i++) {
    wf[`batch${i}`] = {
      class_type: "LatentBatch",
      inputs: { samples1: latents, samples2: [`sample${i}`, 0] },
    };
    latents = [`batch${i}`, 0];
  }
  wf.decode = { class_type: "VAEDecode", inputs: { samples: latents, vae: ["vae", 0] } };
  wf.save = {
    class_type: "SaveImage",
    inputs: { images: ["decode", 0], filename_prefix: "msthu_pack/card" },
  };
  return wf;
}

async function renderBatchWithComfy(prompts, targetWebpPaths) {
  const res = await fetch(`${COMFY_HOST}/prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: buildQimgWorkflow(prompts) }),
  });
  if (!res.ok) throw new Error(`ComfyUI /prompt HTTP ${res.status}: ${await res.text()}`);
  const { prompt_id: promptId } = await res.json();

  let images = null;
  for (let i = 0; i < 1200 && !images; i++) {
    await sleep(1000);
    const item = (await (await fetch(`${COMFY_HOST}/history/${promptId}`)).json())[promptId];
    if (item?.status?.status_str === "error") {
      throw new Error(`ComfyUI execution error: ${JSON.stringify(item.status).slice(0, 600)}`);
    }
    images = item?.outputs?.save?.images ?? null;
  }
  if (images?.length !== prompts.length) throw new Error("Thiếu ảnh từ ComfyUI");

  for (let i = 0; i < images.length; i++) {
    const q = new URLSearchParams({
      filename: images[i].filename,
      subfolder: images[i].subfolder || "",
      type: images[i].type || "output",
    });
    const png = Buffer.from(await (await fetch(`${COMFY_HOST}/view?${q}`)).arrayBuffer());
    // Đẩy nền gần trắng về trắng hẳn để không lộ khung khi in
    execFileSync(
      "ffmpeg",
      ["-v", "error", "-y", "-i", "pipe:0", "-vf",
        "scale=384:384:flags=lanczos,colorlevels=rimax=0.965:gimax=0.965:bimax=0.965",
        "-c:v", "libwebp", "-q:v", "82", targetWebpPaths[i]],
      { input: png, windowsHide: true }
    );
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

  const have = new Set(keys);
  const aliases = {};
  for (const g of groupByWord(loadAllVocabMap())) {
    if (have.has(g.visualKey)) for (const a of g.aliases) aliases[a] = g.visualKey;
  }

  const code = `// AUTO-GENERATED BY scripts/render-comfy-pack.mjs (${keys.length} real 2D cartoon illustrations)
export const COMFY_WEBP_KEYS = new Set<string>(${JSON.stringify(keys, null, 2)});

/** Từ trùng nghĩa dùng chung tranh. */
export const COMFY_WEBP_ALIASES: Record<string, string> = ${JSON.stringify(aliases, null, 2)};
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
    const allItems = groupByWord(vocabMap).filter(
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
    const BATCH = 8;
    for (let i = 0; i < targets.length; i += BATCH) {
      const group = targets.slice(i, i + BATCH);
      const t0 = Date.now();
      try {
        await renderBatchWithComfy(
          group.map(buildRich2dCartoonPrompt),
          group.map((g) => path.join(OUT_DIR, `${g.visualKey}.webp`))
        );
        const sec = ((Date.now() - t0) / 1000 / group.length).toFixed(1);
        console.log(`[${i + group.length}/${targets.length}] ${sec}s/tranh: ${group.map((g) => g.visualKey).join(", ")}`);
      } catch (err) {
        console.error(`[${i + group.length}/${targets.length}] LỖI ${group.map((g) => g.visualKey).join(", ")}:`, err.message);
      }
    }
  } finally {
    stopComfyIfStarted();
  }

  const finalCount = updateManifest();
  console.log(`Done! Total 2D cartoon WebP illustrations in bank: ${finalCount}`);
}

if (opts.count) { const g = groupByWord(loadAllVocabMap()); console.log(g.length, "tranh"); process.exit(0); }
main().catch((err) => {
  console.error(err);
  stopComfyIfStarted();
  process.exit(1);
});
