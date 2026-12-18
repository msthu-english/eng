import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const COMFY_ROOT = "D:/AI/HeThong/Tools/ComfyUI_windows_portable";
const COMFY_HOST = "http://127.0.0.1:8188";
const OUT_DIR = path.resolve("public/illustrations/chars");

const CHARACTERS = [
  {
    id: "boy_ben",
    desc: "a cute 8-year-old primary school boy with neat short chestnut-brown hair, big cheerful brown eyes, rosy cheeks, wearing a crisp white short-sleeve school shirt with a blue collar and red tie, smiling warmly and waving one hand, waist-up portrait facing slightly right",
  },
  {
    id: "boy_nam",
    desc: "a cute 8-year-old Vietnamese primary school boy with short messy-neat black hair, bright friendly eyes, rosy cheeks, wearing a light-blue polo school uniform shirt, smiling happily and waving one hand, waist-up portrait facing slightly right",
  },
  {
    id: "boy_minh",
    desc: "a cute 9-year-old Vietnamese primary school boy wearing round glasses, neat black hair, big cheerful smile, wearing a green and white sporty school T-shirt, giving a friendly wave, waist-up portrait facing slightly right",
  },
  {
    id: "boy_tom",
    desc: "a cute 8-year-old schoolboy with curly golden-brown hair, bright blue eyes, rosy cheeks, wearing a yellow and navy striped T-shirt, smiling joyfully and waving hello, waist-up portrait facing slightly right",
  },
  {
    id: "girl_mai",
    desc: "a cute 8-year-old Vietnamese primary school girl with black hair tied in two adorable high pigtails with pink hair ribbons, big sparkling brown eyes, rosy cheeks, wearing a white school blouse with a pink bow and navy jumper, smiling sweetly and waving one hand, waist-up portrait facing slightly left",
  },
  {
    id: "girl_lucy",
    desc: "a cute 8-year-old schoolgirl with shoulder-length wavy golden-blonde hair and a cute red headband, bright cheerful eyes, rosy cheeks, wearing a pastel purple dress shirt with white collar, smiling happily and waving one hand, waist-up portrait facing slightly left",
  },
  {
    id: "girl_linh",
    desc: "a cute 8-year-old Vietnamese primary school girl with a neat black bob haircut and a yellow star hairclip, big warm eyes, rosy cheeks, wearing a sunny yellow cardigan over a white school shirt, smiling and waving gently, waist-up portrait facing slightly left",
  },
  {
    id: "girl_rosy",
    desc: "a cute 8-year-old schoolgirl with chestnut-brown braided pigtails, big expressive eyes, rosy cheeks, wearing a coral-pink school polo shirt, cheerful smile and waving hand, waist-up portrait facing slightly left",
  },
  {
    id: "teacher_ms",
    desc: "a young friendly female Vietnamese primary English teacher with neat dark hair in a low ponytail, gentle glasses, warm kind smile, wearing a pastel blue blouse, waving kindly, waist-up portrait facing slightly right",
  },
  {
    id: "teacher_mr",
    desc: "a friendly young male primary English teacher with neat short dark hair, warm kind smile, wearing a crisp light-blue button-up shirt and tie, waving kindly, waist-up portrait facing slightly left",
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function isUp() {
  try {
    return (await fetch(`${COMFY_HOST}/system_stats`)).ok;
  } catch {
    return false;
  }
}

async function ensureServer() {
  if (await isUp()) return;
  const py = path.join(COMFY_ROOT, "python_embeded", "python.exe");
  const p = spawn(
    py,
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
  p.unref();
  for (let i = 0; i < 90; i++) {
    await sleep(2000);
    if (await isUp()) return;
  }
  throw new Error("ComfyUI did not start");
}

function makeWorkflow(prompt, seed) {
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
      inputs: { clip: ["4", 0], text: prompt },
    },
    "7": {
      class_type: "CLIPTextEncode",
      inputs: {
        clip: ["4", 0],
        text: "background scenery, frame, border, circle frame, speech bubble, text, letters, words, watermark, extra fingers, deformed hands, 3d render, photorealistic, dark shadow",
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
      inputs: { images: ["10", 0], filename_prefix: "msthu_chars/ch" },
    },
  };
}

async function renderCharacter(ch, force = false) {
  const outWebp = path.join(OUT_DIR, `${ch.id}.webp`);
  if (!force && fs.existsSync(outWebp)) {
    console.log(`Skipping existing ${ch.id}.webp`);
    return;
  }

  const fullPrompt = `Clean 2D children's English textbook cartoon character cutout of ${ch.desc}, Macmillan Global Success primary workbook illustration style, clean smooth dark-brown lineart, soft cel shading, isolated on a completely plain pure solid #FFFFFF white background with no scenery, no frame, no border, no speech bubble, no text`;
  const seed = Math.floor(Math.random() * 1e11);

  const res = await fetch(`${COMFY_HOST}/prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: makeWorkflow(fullPrompt, seed) }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { prompt_id: pid } = await res.json();

  let pngBuf = null;
  for (let i = 0; i < 180; i++) {
    await sleep(1000);
    const hr = await fetch(`${COMFY_HOST}/history/${pid}`);
    if (!hr.ok) continue;
    const hj = await hr.json();
    const img = hj[pid]?.outputs?.["11"]?.images?.[0];
    if (img) {
      const vr = await fetch(
        `${COMFY_HOST}/view?filename=${encodeURIComponent(
          img.filename
        )}&subfolder=${encodeURIComponent(img.subfolder || "")}&type=output`
      );
      pngBuf = Buffer.from(await vr.arrayBuffer());
      break;
    }
  }
  if (!pngBuf) throw new Error("Timed out");

  const tmpPng = path.join(os.tmpdir(), `ch_${ch.id}_${Date.now()}.png`);
  fs.writeFileSync(tmpPng, pngBuf);

  // Boost pure white background cleanly & scale to crisp 256x256 WebP
  await new Promise((resolve, reject) => {
    const ff = spawn(
      "ffmpeg",
      [
        "-y",
        "-i",
        tmpPng,
        "-vf",
        "scale=256:256,colorlevels=rimax=0.96:gimax=0.96:bimax=0.96",
        "-c:v",
        "libwebp",
        "-q:v",
        "84",
        outWebp,
      ],
      { windowsHide: true }
    );
    ff.on("error", reject);
    ff.on("close", (c) => (c === 0 ? resolve() : reject(new Error(`ffmpeg ${c}`))));
  });
  try {
    fs.unlinkSync(tmpPng);
  } catch {}
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const onlyArg = process.argv.find((a) => a.startsWith("--only="));
  const force = process.argv.includes("--force");
  const list = onlyArg
    ? CHARACTERS.filter((c) => onlyArg.slice(7).split(",").includes(c.id))
    : CHARACTERS;

  await ensureServer();
  // Interrupt any stuck queue item & flush fragmented VRAM cleanly
  try {
    await fetch(`${COMFY_HOST}/interrupt`, { method: "POST" });
    await fetch(`${COMFY_HOST}/queue`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clear: true }),
    });
    await fetch(`${COMFY_HOST}/free`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ unload_models: false, free_memory: true }),
    });
    await sleep(1500);
  } catch {}

  for (let i = 0; i < list.length; i++) {
    const t0 = Date.now();
    await renderCharacter(list[i], force);
    console.log(
      `[${i + 1}/${list.length}] OK (${((Date.now() - t0) / 1000).toFixed(1)}s) ${list[i].id}`
    );
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
