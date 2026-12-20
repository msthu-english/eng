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
  /^(shape_|square_shape|sign_|prep_|flag_|country_|clock_|day_|month_|freq_|colou?r_|number_|point_|price_tag|distance_km|(ground|first|second|third)_floor|near_tent|birthday_candles|yoyo|toy_yoyo)/;

// Danh thắng và hình cụ thể vẫn vẽ tranh dù thuộc nhóm trên
const RENDER_ANYWAY = /^(sydney_opera|london_big_ben|tokyo_tower|bangkok_temple|country_road)$/;

/** Cùng một từ trong cùng chủ điểm dùng chung một tranh. */
function groupByWord(vocabMap) {
  const groups = new Map();
  for (const entry of vocabMap.values()) {
    if (
      !RENDER_ANYWAY.test(entry.visualKey) &&
      (KEEP_VECTOR_CATEGORIES.has(entry.category) || KEEP_VECTOR_KEYS.test(entry.visualKey))
    ) {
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
  action_finish: "a happy child runner with raised arms breaking a red ribbon at the end of a race, no banner, no signs",
  action_start: "a child crouching in a sprint start position behind a white line on a running track, ready to run, no signs",
  action_roar: "a lion with a big mane roaring with its mouth wide open showing its teeth, head raised",
  brother: "two young brothers, an older boy about ten years old with his arm around a little boy about five years old",
  sister: "a ten year old girl with pigtails hugging her little brother, both young children smiling",
  childrens_day: "three happy children holding colourful balloons and lollipops, confetti in the air, no banner, no writing",
  sports_day: "children in sports clothes running a relay race on a school field, one child holds a golden trophy, no banner, no writing",
  subject_english: "a school textbook with a red double-decker bus and a clock tower drawn on its cover, the cover has no letters",
  quiz_paper: "a sheet of paper with three green tick marks and short plain grey lines, a pencil lying beside it, no letters",
  maths_teacher: "a smiling woman teacher holding a big triangle ruler and a compass in front of a plain green board with a drawn circle and triangle",
  solve_maths: "a boy at a desk thinking with a pencil, coloured counting blocks and an abacus in front of him",
  nose: "close-up of a smiling child's face, the child points with one finger at the tip of the nose, natural human nose",
  food_ice_cream: "an ice cream cone with two round scoops, pink and cream coloured, in a waffle cone",
  glue_stick: "a lipstick-shaped paper glue stick: a short thick cylinder tube with a green base, a solid flat-topped white glue cylinder sticking out, the round green cap lying next to it",
  wall: "a plain red brick wall with a straight flat top, front view",
  office_worker: "a woman in an office suit sitting at a desk, seen from the front, talking on the phone and writing in a notebook, stacks of folders on the desk, no computer",
  subject_it: "a plain black desktop computer with a blank screen, keyboard and mouse, no brand symbols",
  bus: "a yellow school bus seen exactly from the side, with children's faces at the windows",
  family_car: "a small green cartoon family car, side view, no badge, no emblem",
  stomach_ache: "a child bending forward with both hands on the belly and a painful face, plain t-shirt",
  stairs_upstairs: "a child walking up an indoor staircase seen from the side, one hand on the handrail, stepping to a higher step",
  taxi: "a yellow taxi car with a black and white checkered stripe and a small blank light on the roof, side view, no letters",
  yellow_taxi: "a yellow taxi car with a black and white checkered stripe and a small blank light on the roof, front three-quarter view, no letters",
  zoo: "a zoo scene with an elephant, a giraffe and a monkey behind low wooden fences along a path, no gate, no signs, no letters",
  big_box: "a very big cardboard box, a small child standing beside it looks up at it",
  bus_station: "a bus stopped beside a bus stop shelter with a bench and waiting people, blank signs, no letters",
  shoes: "a pair of blue children's sneakers",
  lions: "two lions sitting side by side, one male with a mane and one female",
  supersonic_plane: "a white supersonic passenger aircraft shaped like a paper dart, very long needle nose, one big triangular delta wing, flying above the clouds with white speed lines",
  short_person: "a short boy standing next to a much taller boy, full body, both smiling",
  tall_person: "a very tall boy standing next to a much shorter boy, full body, both smiling",
  drink_warm_water: "a clear glass of plain water with gentle steam rising from it",
  crescent_moon: "a yellow crescent moon with a few small stars around it",
  house_address_sign: "a house front door with a mailbox beside it and a small plate showing only the number 25 on the wall",
  ngo_mon_square: "the Ngo Mon gate of the Imperial City in Hue Vietnam, a wide U-shaped stone gate with arched doorways and a two-storey pavilion with yellow tiled roofs on top",
  hoi_an_old_town: "Hoi An ancient town Vietnam, yellow old houses with brown tiled roofs, many colourful silk lanterns hanging over the street",
  hoan_kiem_lake: "Turtle Tower, a small old grey stone tower on a tiny green island in the middle of Hoan Kiem Lake in Hanoi, the red arched wooden The Huc bridge nearby",
  ba_na_hills: "the Golden Bridge at Ba Na Hills Vietnam, a curved golden walkway held up by two giant weathered stone hands, green mountains and clouds",
  dragon_bridge: "the Dragon Bridge in Da Nang Vietnam, a road bridge over a river with a long golden steel dragon body waving along it and a dragon head at the end",
  hanoi_opera_house: "the Hanoi Opera House, a yellow and white French colonial theatre building with columns, grey domed roofs and wide front steps",
  bai_dinh_pagoda: "Bai Dinh Pagoda in Ninh Binh Vietnam, a tall multi-storey brown pagoda tower with curved tiled roofs beside a large temple hall, green hills",
  huong_river: "the Perfume River in Hue Vietnam with a dragon-headed tourist boat, the white steel arches of Truong Tien bridge behind",
  climbing_tree: "a brown monkey climbing up a tall tree trunk with green leaves",
  go_downstairs: "front view of a smiling child coming down a staircase towards the viewer, face visible, one hand on the handrail, the steps rise up behind the child",
  watch_fish: "a boy and a girl seen from behind pointing at a large glass aquarium full of colourful fish",
  read_comics: "a smiling boy sitting on a cushion reading a thin open picture magazine, its pages show small panels with cartoon cats and dogs",
  activity_comic_book: "an open picture magazine lying flat, its pages divided into panels with a cartoon cat chasing a ball, empty speech bubbles",
  game_tag: "a girl running and reaching out to touch the shoulder of a laughing boy who runs away in a schoolyard",
  close_book: "one closed thick blue book lying flat on a desk, a smiling child behind the desk resting both palms on top of the shut cover",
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
