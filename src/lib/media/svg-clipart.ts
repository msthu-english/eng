import { COMFY_WEBP_ALIASES, COMFY_WEBP_KEYS } from "@/lib/media/comfy-pack-manifest.generated";
import {
  FLUENT_SPRITE_BODIES,
  VISUAL_KEY_RECIPES,
} from "@/lib/media/illustration-bank.generated";
import type { SpeechBubbleVisual } from "@/types/exam";

/**
 * Returns the static URL to a pre-rendered ComfyUI 2D textbook cartoon .webp
 * if available in public/illustrations/, automatically handling GitHub Pages /eng basePath.
 */
const WEBP_SYNONYM_MAP: Record<string, string> = {
  country_vietnam: "flag_vietnam",
  country_usa: "flag_america",
  country_uk: "flag_britain",
  country_australia: "flag_australia",
  country_singapore: "flag_singapore",
  hobby_ride_bike: "ride_bike",
  ride_my_bike: "ride_bike",
  cycling: "ride_bike",
  by_bicycle: "ride_bike",
  routine_breakfast: "have_breakfast",
  routine_get_up: "get_up",
  routine_wake_up: "get_up",
  routine_go_school: "go_to_school",
  walk_to_school: "go_to_school",
  routine_go_bed: "go_to_bed",
  action_sleeping: "go_to_bed",
  have_a_rest: "go_to_bed",
  hobby_read_books: "reading_book",
  beach_read: "reading_book",
  read_quietly: "reading_book",
  hobby_listen_music: "listen_music",
  watch_films: "watch_tv",
  tv_cartoon: "watch_tv",
  sport_badminton: "play_badminton",
  badminton: "play_badminton",
  football: "play_football",
  sport_soccer: "play_football",
  fly_a_kite: "fly_kite",
  kite: "fly_kite",
  toy_kite: "fly_kite",
  colorful_kite: "fly_kite",
  action_swim: "swimming",
  skill_play_guitar: "play_guitar",
  wooden_guitar: "play_guitar",
  skill_play_keyboard: "play_piano",
  action_cooking: "cooking",
  action_cook: "cooking",
  help_cooking: "cooking",
  action_sing: "singing",
  sing_merrily: "singing",
  sing_beautifully: "singing",
  action_sing_songs: "singing",
  dance_campfire: "dancing",
  chore_water_plants: "water_flowers",
  grow_flowers: "water_flowers",
  past_plant_flowers: "water_flowers",
  routine_clean_room: "clean_floor",
  action_cleaning: "clean_floor",
};

export interface CharacterPortraitInfo {
  url: string;
  facesRightByDefault: boolean;
}

export function resolveCharacterPortrait(speakerName: string): CharacterPortraitInfo {
  const s = (speakerName || "Ben").trim();
  const prefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/eng")
      ? "/eng"
      : "";

  let charId = "boy_ben";
  let facesRight = true;

  if (/\b(ms|miss|mrs|mom|mother)\b/i.test(s)) {
    charId = "teacher_ms";
    facesRight = true;
  } else if (/\b(mr|dad|father)\b/i.test(s)) {
    charId = "teacher_mr";
    facesRight = false;
  } else if (/^(mai|mary)$/i.test(s)) {
    charId = "girl_mai";
    facesRight = true;
  } else if (/^(lucy|amy|jill)$/i.test(s)) {
    charId = "girl_lucy";
    facesRight = true;
  } else if (/^(linh|holly)$/i.test(s)) {
    charId = "girl_linh";
    facesRight = true;
  } else if (/^(rosy)$/i.test(s)) {
    charId = "girl_rosy";
    facesRight = true;
  } else if (/girl|she|grandma|sister|aunt/i.test(s)) {
    const girls = ["girl_mai", "girl_lucy", "girl_linh", "girl_rosy"];
    charId = girls[s.length % girls.length];
    facesRight = true;
  } else if (/^(nam|nick|max)$/i.test(s)) {
    charId = "boy_nam";
    facesRight = true;
  } else if (/^(minh|leo|alfie)$/i.test(s)) {
    charId = "boy_minh";
    facesRight = true;
  } else if (/^(tom|tim)$/i.test(s)) {
    charId = "boy_tom";
    facesRight = true;
  } else if (/^(ben|bill|billy)$/i.test(s)) {
    charId = "boy_ben";
    facesRight = true;
  } else {
    const boys = ["boy_ben", "boy_nam", "boy_minh", "boy_tom"];
    charId = boys[s.length % boys.length];
    facesRight = true;
  }

  return {
    url: `${prefix}/illustrations/chars/${charId}.webp`,
    facesRightByDefault: facesRight,
  };
}

export function resolveStaticCartoonWebpUrl(visualKey?: string): string | null {
  if (!visualKey) return null;
  const clean = visualKey
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  const mapped = COMFY_WEBP_KEYS.has(clean)
    ? clean
    : COMFY_WEBP_ALIASES[clean]
    ? COMFY_WEBP_ALIASES[clean]
    : WEBP_SYNONYM_MAP[clean] && COMFY_WEBP_KEYS.has(WEBP_SYNONYM_MAP[clean])
    ? WEBP_SYNONYM_MAP[clean]
    : null;
  if (!mapped) return null;
  const prefix =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/eng")
      ? "/eng"
      : "";
  return `${prefix}/illustrations/${mapped}.webp`;
}

function escSvg(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderBackdrop(theme: string): string {
  switch (theme) {
    case "outdoor":
      return `
        <rect x="3" y="3" width="124" height="110" rx="16" fill="#e0f2fe"/>
        <circle cx="102" cy="24" r="14" fill="#fef08a" opacity="0.75"/>
        <path d="M22 30 A7 7 0 0 1 30 23 A9 9 0 0 1 46 25 A6 6 0 0 1 49 35 L20 35 Z" fill="#ffffff" opacity="0.85"/>
        <path d="M3 86 Q36 74 68 84 T127 82 L127 97 Q127 113 111 113 L19 113 Q3 113 3 97 Z" fill="#86efac"/>
        <path d="M3 95 Q45 88 85 95 T127 93 L127 97 Q127 113 111 113 L19 113 Q3 113 3 97 Z" fill="#4ade80" opacity="0.65"/>
        <rect x="3" y="3" width="124" height="110" rx="16" fill="none" stroke="#93c5fd" stroke-width="2"/>
      `;
    case "school":
      return `
        <rect x="3" y="3" width="124" height="110" rx="16" fill="#fffbeb"/>
        <rect x="12" y="12" width="106" height="58" rx="8" fill="#fef3c7" opacity="0.7"/>
        <path d="M3 90 L127 90 L127 97 Q127 113 111 113 L19 113 Q3 113 3 97 Z" fill="#fed7aa"/>
        <line x1="3" y1="90" x2="127" y2="90" stroke="#fdba74" stroke-width="2"/>
        <circle cx="65" cy="56" r="38" fill="#ffffff" opacity="0.75"/>
        <rect x="3" y="3" width="124" height="110" rx="16" fill="none" stroke="#fcd34d" stroke-width="2"/>
      `;
    case "room":
      return `
        <rect x="3" y="3" width="124" height="110" rx="16" fill="#f5f3ff"/>
        <path d="M3 90 L127 90 L127 97 Q127 113 111 113 L19 113 Q3 113 3 97 Z" fill="#e9d5ff"/>
        <line x1="3" y1="90" x2="127" y2="90" stroke="#d8b4fe" stroke-width="2"/>
        <circle cx="65" cy="54" r="37" fill="#ffffff" opacity="0.8"/>
        <rect x="3" y="3" width="124" height="110" rx="16" fill="none" stroke="#c4b5fd" stroke-width="2"/>
      `;
    case "food":
      return `
        <rect x="3" y="3" width="124" height="110" rx="16" fill="#fff1f2"/>
        <circle cx="65" cy="58" r="40" fill="#ffffff" stroke="#fecdd3" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="20" cy="22" r="3" fill="#fda4af"/>
        <circle cx="110" cy="24" r="3.5" fill="#fcd34d"/>
        <circle cx="22" cy="96" r="2.5" fill="#fcd34d"/>
        <rect x="3" y="3" width="124" height="110" rx="16" fill="none" stroke="#fda4af" stroke-width="2"/>
      `;
    default:
      return `
        <rect x="3" y="3" width="124" height="110" rx="16" fill="#f8fafc"/>
        <circle cx="65" cy="58" r="39" fill="#eff6ff"/>
        <rect x="3" y="3" width="124" height="110" rx="16" fill="none" stroke="#cbd5e1" stroke-width="2"/>
      `;
  }
}

function renderCustomVectorGraphic(customKey: string): string {
  // 1. Colour Palette Swatch
  if (customKey.startsWith("custom:color_")) {
    const hex = customKey.slice("custom:color_".length);
    const stroke = hex === "#ffffff" ? "#64748b" : "#0f172a";
    return `
      <g>
        <ellipse cx="62" cy="64" rx="38" ry="28" fill="#fde68a" stroke="#92400e" stroke-width="2.2"/>
        <circle cx="42" cy="66" r="5" fill="#ffffff" stroke="#92400e" stroke-width="1.8"/>
        <path d="M46 44 C36 52 44 74 62 72 C74 71 84 82 90 68 C96 54 82 36 64 38 C56 39 51 40 46 44 Z" fill="${hex}" stroke="${stroke}" stroke-width="2.4"/>
        <circle cx="56" cy="52" r="5" fill="#ffffff" opacity="0.45"/>
        <g transform="rotate(28 86 34)">
          <rect x="83" y="12" width="7" height="32" rx="3" fill="#b45309" stroke="#451a03" stroke-width="1.5"/>
          <path d="M82 44 L91 44 L89 55 Q86.5 59 84 55 Z" fill="${hex}" stroke="${stroke}" stroke-width="1.5"/>
        </g>
      </g>
    `;
  }

  // 2. Number Card (0 - 100)
  if (customKey.startsWith("custom:num_")) {
    const num = customKey.slice("custom:num_".length);
    const fontSize = num.length >= 3 ? 30 : num.length === 2 ? 36 : 42;
    return `
      <g>
        <rect x="25" y="20" width="80" height="76" rx="18" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <rect x="31" y="26" width="68" height="64" rx="13" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
        <text x="65" y="${num.length >= 3 ? 69 : 72}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="${fontSize}" font-weight="900" fill="#1d4ed8">${escSvg(
          num
        )}</text>
        <circle cx="22" cy="24" r="4.5" fill="#facc15"/>
        <circle cx="108" cy="92" r="5" fill="#f472b6"/>
      </g>
    `;
  }

  // 2b. Distinct Month Tear-Off Calendar (01..12 with seasonal motif, zero English spelling!)
  if (customKey.startsWith("custom:month_")) {
    const m = Number(customKey.slice("custom:month_".length)) || 1;
    const mm = m < 10 ? `0${m}` : String(m);
    const headerColor =
      m <= 3 ? "#ec4899" : m <= 6 ? "#f59e0b" : m <= 9 ? "#0284c7" : "#7c3aed";
    return `
      <g>
        <rect x="25" y="22" width="80" height="76" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2.3"/>
        <path d="M25 34 Q25 22 37 22 L93 22 Q105 22 105 34 L105 44 L25 44 Z" fill="${headerColor}"/>
        <rect x="40" y="16" width="6" height="14" rx="3" fill="#475569"/>
        <rect x="84" y="16" width="6" height="14" rx="3" fill="#475569"/>
        <text x="65" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#ffffff">MONTH</text>
        <text x="65" y="81" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="32" font-weight="900" fill="${headerColor}">${mm}</text>
      </g>
    `;
  }

  // 2c. Distinct Day-of-Week 7-Column Planner Strip (highlights active slot 2..8 / Mon..Sun!)
  if (customKey.startsWith("custom:day_")) {
    const d = Number(customKey.slice("custom:day_".length)) || 2; // 2=Mon .. 8=Sun
    const activeIdx = d - 2; // 0..6
    const labels = ["2", "3", "4", "5", "6", "7", "CN"];
    const cells = labels
      .map((lb, idx) => {
        const x = 16 + idx * 14;
        const isAct = idx === activeIdx;
        return `
          <rect x="${x}" y="52" width="12.5" height="28" rx="3" fill="${
            isAct ? "#ef4444" : "#f1f5f9"
          }" stroke="${isAct ? "#991b1b" : "#cbd5e1"}" stroke-width="1.4"/>
          <text x="${x + 6.2}" y="70" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="${
            isAct ? "#ffffff" : "#475569"
          }">${lb}</text>
        `;
      })
      .join("");
    return `
      <g>
        <rect x="11" y="26" width="108" height="66" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <rect x="11" y="26" width="108" height="19" rx="8" fill="#2563eb"/>
        <circle cx="28" cy="35" r="3" fill="#ffffff"/><circle cx="102" cy="35" r="3" fill="#ffffff"/>
        ${cells}
      </g>
    `;
  }

  // 2c-1. Mức độ thường xuyên: thanh 5 nấc và phần trăm
  if (customKey.startsWith("custom:freq_")) {
    const pct = Number(customKey.slice("custom:freq_".length)) || 0;
    const bars = [0, 1, 2, 3, 4]
      .map((i) => {
        const h = 16 + i * 10;
        return `<rect x="${19 + i * 19}" y="${100 - h}" width="15" height="${h}" rx="4" fill="${
          pct >= (i + 1) * 20 ? "#2563eb" : "#e2e8f0"
        }" stroke="${pct >= (i + 1) * 20 ? "#1e3a8a" : "#94a3b8"}" stroke-width="1.8"/>`;
      })
      .join("");
    return `
      <text x="18" y="36" font-family="Arial Black, Arial, sans-serif" font-size="25" font-weight="900" fill="#1e3a8a">${pct}%</text>
      ${bars}
    `;
  }

  // 2c-2. Số lần trong tuần: 7 ô ngày, ô có làm được đánh dấu
  if (customKey.startsWith("custom:week_")) {
    const n = Number(customKey.slice("custom:week_".length)) || 1;
    const on = n === 7 ? [0, 1, 2, 3, 4, 5, 6] : n === 3 ? [0, 2, 4] : n === 2 ? [1, 4] : [2];
    const cells = [0, 1, 2, 3, 4, 5, 6]
      .map((i) => {
        const x = i < 4 ? 19 + i * 24 : 31 + (i - 4) * 24;
        const y = i < 4 ? 44 : 69;
        const tick = on.includes(i)
          ? `<path d="M${x + 4.5} ${y + 10.5} L${x + 8.5} ${y + 15} L${x + 15.5} ${y + 5.5}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
          : "";
        return `<rect x="${x}" y="${y}" width="20" height="20" rx="5" fill="${
          on.includes(i) ? "#16a34a" : "#f1f5f9"
        }" stroke="${on.includes(i) ? "#14532d" : "#94a3b8"}" stroke-width="1.8"/>${tick}`;
      })
      .join("");
    return `
      <rect x="11" y="18" width="108" height="80" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
      <path d="M11 36 V30 Q11 18 23 18 H107 Q119 18 119 30 V36 Z" fill="#ef4444"/>
      ${cells}
    `;
  }

  // 2c-3. Tầng nhà: tô sáng đúng tầng, có mũi tên chỉ
  if (customKey.startsWith("custom:floor_")) {
    const target = Number(customKey.slice("custom:floor_".length)) || 0;
    const floors = [0, 1, 2, 3]
      .map((f) => {
        const y = 80 - f * 20;
        const act = f === target;
        const win = f === 0 ? [30, 70] : [30, 50, 70];
        return `<rect x="22" y="${y}" width="64" height="20" fill="${act ? "#facc15" : "#e2e8f0"}" stroke="#334155" stroke-width="2"/>${win
          .map((x) => `<rect x="${x}" y="${y + 5}" width="9" height="10" rx="1.5" fill="#38bdf8" stroke="#334155" stroke-width="1.2"/>`)
          .join("")}${f === 0 ? `<rect x="49" y="${y + 4}" width="12" height="16" fill="#92400e" stroke="#334155" stroke-width="1.2"/>` : ""}`;
      })
      .join("");
    const ay = 90 - target * 20;
    return `
      <rect x="18" y="13" width="72" height="7" rx="2" fill="#dc2626" stroke="#334155" stroke-width="2"/>
      ${floors}
      <path d="M118 ${ay} H100 M106 ${ay - 6} L99 ${ay} L106 ${ay + 6}" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  }

  // 2c-4. Quốc tịch: người cạnh lá cờ, để khác với tên nước
  if (customKey.startsWith("custom:nat_")) {
    return `
      <g transform="translate(34 2) scale(0.72)">${renderCustomVectorGraphic(
        `custom:flag_${customKey.slice("custom:nat_".length)}`
      )}</g>
      ${drawUnifiedStudent(42, 70, " ", "left")}
    `;
  }

  // 2d. Analog Teaching Clocks (:00, :15, :30, :45 with colored pie sector!)
  if (customKey.startsWith("custom:clock_")) {
    const mins = customKey.slice("custom:clock_".length);
    const pie =
      mins === "15"
        ? `<path d="M65 58 L65 26 A32 32 0 0 1 97 58 Z" fill="#86efac"/>`
        : mins === "30"
        ? `<path d="M65 58 L65 26 A32 32 0 0 1 65 90 Z" fill="#fde047"/>`
        : mins === "45"
        ? `<path d="M65 58 L65 26 A32 32 0 1 1 33 58 Z" fill="#f9a8d4"/>`
        : "";
    const minHand =
      mins === "15"
        ? `<line x1="65" y1="58" x2="89" y2="58" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`
        : mins === "30"
        ? `<line x1="65" y1="58" x2="65" y2="83" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`
        : mins === "45"
        ? `<line x1="65" y1="58" x2="41" y2="58" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`
        : `<line x1="65" y1="58" x2="65" y2="33" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`;
    return `
      <g>
        <circle cx="65" cy="58" r="35" fill="#ffffff" stroke="#1e3a8a" stroke-width="3.5"/>
        ${pie}
        <circle cx="65" cy="28" r="2" fill="#1e293b"/><circle cx="95" cy="58" r="2" fill="#1e293b"/>
        <circle cx="65" cy="88" r="2" fill="#1e293b"/><circle cx="35" cy="58" r="2" fill="#1e293b"/>
        <line x1="65" y1="58" x2="51" y2="70" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
        ${minHand}
        <circle cx="65" cy="58" r="3.5" fill="#1e3a8a"/>
      </g>
    `;
  }

  // 3. Preposition Spatial Diagrams (Crystal-clear wooden box/table + bright red ball + pointer arrow!)
  if (customKey.startsWith("custom:prep_")) {
    const mode = customKey.slice("custom:prep_".length);
    const box = (x: number, y: number, w = 40, h = 34) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.2"/>
      <polygon points="${x},${y} ${x + 8},${y - 8} ${x + w + 8},${y - 8} ${x + w},${y}" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
      <polygon points="${x + w},${y} ${x + w + 8},${y - 8} ${x + w + 8},${y + h - 8} ${x + w},${y + h}" fill="#b45309" stroke="#78350f" stroke-width="2"/>
    `;
    const ball = (cx: number, cy: number, r = 12) => `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <circle cx="${cx - 4}" cy="${cy - 4}" r="${r * 0.28}" fill="#fecaca"/>
    `;
    if (mode === "under") {
      return `
        <rect x="26" y="40" width="78" height="9" rx="3" fill="#b45309" stroke="#451a03" stroke-width="2"/>
        <rect x="33" y="49" width="8" height="42" fill="#92400e" stroke="#451a03" stroke-width="1.8"/>
        <rect x="89" y="49" width="8" height="42" fill="#92400e" stroke="#451a03" stroke-width="1.8"/>
        ${ball(65, 76, 13)}
        <path d="M65 53 L65 60" stroke="#1d4ed8" stroke-width="3" marker-end="url(#arr)"/>
      `;
    }
    if (mode === "above") {
      return `${box(43, 62)}${ball(65, 28, 12)}<line x1="65" y1="43" x2="65" y2="52" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="3 2"/>`;
    }
    if (mode === "behind") {
      return `${ball(74, 46, 13)}${box(40, 50)}`;
    }
    if (mode === "front") {
      return `${box(46, 38)}${ball(62, 76, 13)}`;
    }
    if (mode === "between") {
      return `${box(14, 52, 30, 28)}${ball(65, 66, 12)}${box(82, 52, 30, 28)}`;
    }
    if (mode === "opposite") {
      return `
        <rect x="55" y="20" width="20" height="76" fill="#94a3b8"/>
        <line x1="65" y1="24" x2="65" y2="92" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 4"/>
        ${box(14, 48, 30, 28)}
        ${ball(96, 62, 13)}
      `;
    }
    // beside / near / next_to
    return `${box(26, 50, 38, 32)}${ball(90, 68, 13)}`;
  }

  // 4. Official Crisp Country Flags
  if (customKey.startsWith("custom:flag_")) {
    const code = customKey.slice("custom:flag_".length);
    const frame = (inner: string) => `
      <g>
        <rect x="22" y="28" width="86" height="58" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>
        <clipPath id="fl_${code}"><rect x="23" y="29" width="84" height="56" rx="5"/></clipPath>
        <g clip-path="url(#fl_${code})">${inner}</g>
        <rect x="22" y="28" width="86" height="58" rx="6" fill="none" stroke="#334155" stroke-width="2.2"/>
      </g>
    `;
    switch (code) {
      case "vn":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#da251d"/>
           <polygon points="65,39 69,52 83,52 72,60 76,73 65,65 54,73 58,60 47,52 61,52" fill="#ffff00"/>`
        );
      case "jp":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#ffffff"/>
           <circle cx="65" cy="57" r="17" fill="#bc002d"/>`
        );
      case "uk":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#012169"/>
           <line x1="22" y1="28" x2="108" y2="86" stroke="#ffffff" stroke-width="11"/>
           <line x1="108" y1="28" x2="22" y2="86" stroke="#ffffff" stroke-width="11"/>
           <line x1="22" y1="28" x2="108" y2="86" stroke="#c8102e" stroke-width="6"/>
           <line x1="108" y1="28" x2="22" y2="86" stroke="#c8102e" stroke-width="6"/>
           <rect x="22" y="50" width="86" height="14" fill="#ffffff"/>
           <rect x="58" y="28" width="14" height="58" fill="#ffffff"/>
           <rect x="22" y="53" width="86" height="8" fill="#c8102e"/>
           <rect x="61" y="28" width="8" height="58" fill="#c8102e"/>`
        );
      case "us":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#b22234"/>
           <rect x="22" y="36" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="48" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="60" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="72" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="28" width="40" height="32" fill="#3c3b6e"/>
           <circle cx="32" cy="38" r="2.2" fill="#ffffff"/><circle cx="42" cy="38" r="2.2" fill="#ffffff"/><circle cx="52" cy="38" r="2.2" fill="#ffffff"/>
           <circle cx="37" cy="48" r="2.2" fill="#ffffff"/><circle cx="47" cy="48" r="2.2" fill="#ffffff"/>`
        );
      case "au":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#00008b"/>
           <rect x="22" y="28" width="42" height="28" fill="#012169"/>
           <line x1="22" y1="28" x2="64" y2="56" stroke="#ffffff" stroke-width="5"/>
           <line x1="64" y1="28" x2="22" y2="56" stroke="#ffffff" stroke-width="5"/>
           <rect x="22" y="39" width="42" height="6" fill="#c8102e"/>
           <rect x="40" y="28" width="6" height="28" fill="#c8102e"/>
           <circle cx="43" cy="70" r="5" fill="#ffffff"/>
           <circle cx="86" cy="44" r="3" fill="#ffffff"/><circle cx="95" cy="54" r="3" fill="#ffffff"/><circle cx="84" cy="68" r="3.5" fill="#ffffff"/><circle cx="76" cy="55" r="2.8" fill="#ffffff"/>`
        );
      case "sg":
        return frame(
          `<rect x="22" y="28" width="86" height="29" fill="#ef3340"/>
           <rect x="22" y="57" width="86" height="29" fill="#ffffff"/>
           <circle cx="40" cy="42" r="9" fill="#ffffff"/>
           <circle cx="44" cy="42" r="8" fill="#ef3340"/>
           <circle cx="48" cy="42" r="2" fill="#ffffff"/>`
        );
      case "my":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#cc0001"/>
           <rect x="22" y="36" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="48" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="60" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="72" width="86" height="6" fill="#ffffff"/>
           <rect x="22" y="28" width="44" height="32" fill="#010066"/>
           <circle cx="40" cy="44" r="9" fill="#ffcc00"/>
           <circle cx="43" cy="44" r="7.5" fill="#010066"/>
           <circle cx="49" cy="44" r="4" fill="#ffcc00"/>`
        );
      case "kr":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#ffffff"/>
           <circle cx="65" cy="57" r="15" fill="#cd2e3a"/>
           <path d="M50 57 A15 15 0 0 0 80 57 A7.5 7.5 0 0 0 65 57 A7.5 7.5 0 0 1 50 57 Z" fill="#0047a0"/>`
        );
      case "th":
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#a51931"/>
           <rect x="22" y="38" width="86" height="38" fill="#f4f5f8"/>
           <rect x="22" y="47" width="86" height="20" fill="#2d2a4a"/>`
        );
      case "fr":
        return frame(
          `<rect x="22" y="28" width="29" height="58" fill="#0055a4"/>
           <rect x="51" y="28" width="28" height="58" fill="#ffffff"/>
           <rect x="79" y="28" width="29" height="58" fill="#ef4135"/>`
        );
      case "ca":
        return frame(
          `<rect x="22" y="28" width="24" height="58" fill="#ff0000"/>
           <rect x="46" y="28" width="38" height="58" fill="#ffffff"/>
           <rect x="84" y="28" width="24" height="58" fill="#ff0000"/>
           <polygon points="65,40 71,52 78,50 73,60 76,65 65,65 54,65 57,60 52,50 59,52" fill="#ff0000"/>`
        );
      default:
        return frame(
          `<rect x="22" y="28" width="86" height="58" fill="#032ea1"/>
           <rect x="22" y="42" width="86" height="30" fill="#e00025"/>
           <polygon points="52,66 58,50 65,46 72,50 78,66" fill="#ffffff"/>`
        );
    }
  }

  // 5. Geometric Shapes
  switch (customKey) {
    case "custom:shape_circle":
      return `<circle cx="65" cy="58" r="32" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><circle cx="53" cy="46" r="7" fill="#bae6fd" opacity="0.7"/>`;
    case "custom:shape_square":
      return `<rect x="33" y="26" width="64" height="64" rx="6" fill="#f472b6" stroke="#9d174d" stroke-width="3"/>`;
    case "custom:shape_triangle":
      return `<polygon points="65,22 102,88 28,88" fill="#facc15" stroke="#a16207" stroke-width="3"/>`;
    case "custom:shape_rectangle":
      return `<rect x="21" y="34" width="88" height="48" rx="6" fill="#4ade80" stroke="#15803d" stroke-width="3"/>`;

    // 6. Detailed School Tools & Vietnam Cultural Items
    case "custom:school_eraser":
      return `
        <g transform="rotate(-14 65 58)">
          <rect x="26" y="40" width="78" height="36" rx="7" fill="#f472b6" stroke="#9d174d" stroke-width="2.4"/>
          <rect x="26" y="40" width="44" height="36" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.4"/>
          <rect x="32" y="46" width="30" height="7" rx="3" fill="#93c5fd" opacity="0.65"/>
        </g>
      `;
    case "custom:pencil_case":
      return `
        <g>
          <rect x="32" y="22" width="9" height="32" rx="2" transform="rotate(-12 32 22)" fill="#facc15" stroke="#854d0e" stroke-width="1.8"/>
          <rect x="52" y="18" width="9" height="34" rx="2" transform="rotate(6 52 18)" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
          <rect x="74" y="22" width="9" height="32" rx="2" transform="rotate(16 74 22)" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8"/>
          <rect x="22" y="46" width="86" height="42" rx="14" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2.5"/>
          <line x1="26" y1="56" x2="104" y2="56" stroke="#fde047" stroke-width="3" stroke-dasharray="4 2"/>
          <circle cx="96" cy="56" r="5" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>
        </g>
      `;
    case "custom:sharpener":
      return `
        <rect x="36" y="30" width="58" height="56" rx="12" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
        <circle cx="65" cy="58" r="14" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="61" y="44" width="8" height="28" fill="#94a3b8"/>
      `;
    case "custom:glue_stick":
      return `
        <rect x="47" y="20" width="36" height="20" rx="5" fill="#f97316" stroke="#9a3412" stroke-width="2.2"/>
        <rect x="45" y="40" width="40" height="54" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>
        <rect x="45" y="54" width="40" height="24" fill="#fb923c"/>
      `;
    case "custom:school_desk":
      return `
        <polygon points="22,48 36,34 104,34 94,48" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/>
        <rect x="22" y="48" width="72" height="12" fill="#d97706" stroke="#78350f" stroke-width="2.2"/>
        <line x1="30" y1="60" x2="30" y2="94" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
        <line x1="86" y1="60" x2="86" y2="94" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
        <line x1="99" y1="40" x2="99" y2="84" stroke="#92400e" stroke-width="4.5" stroke-linecap="round"/>
      `;
    case "custom:skirt":
      return `
        <rect x="44" y="26" width="42" height="10" rx="3" fill="#db2777" stroke="#831843" stroke-width="2.2"/>
        <polygon points="44,36 86,36 102,86 28,86" fill="#f472b6" stroke="#831843" stroke-width="2.4"/>
        <line x1="52" y1="36" x2="44" y2="86" stroke="#9d174d" stroke-width="2"/>
        <line x1="65" y1="36" x2="65" y2="86" stroke="#9d174d" stroke-width="2"/>
        <line x1="78" y1="36" x2="86" y2="86" stroke="#9d174d" stroke-width="2"/>
      `;
    case "custom:belt":
      return `
        <rect x="18" y="48" width="94" height="18" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2.2"/>
        <rect x="52" y="43" width="24" height="28" rx="4" fill="none" stroke="#facc15" stroke-width="5"/>
        <line x1="64" y1="57" x2="74" y2="57" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      `;
    case "custom:road_street":
      return `
        <polygon points="48,26 82,26 112,96 18,96" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <line x1="65" y1="30" x2="65" y2="94" stroke="#facc15" stroke-width="3.5" stroke-dasharray="8 6"/>
        <circle cx="28" cy="48" r="11" fill="#22c55e"/><rect x="26" y="58" width="4" height="10" fill="#78350f"/>
        <circle cx="102" cy="48" r="11" fill="#22c55e"/><rect x="100" y="58" width="4" height="10" fill="#78350f"/>
      `;
    case "custom:banh_chung":
      return `
        <rect x="31" y="24" width="68" height="68" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
        <rect x="37" y="30" width="56" height="56" rx="5" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
        <line x1="31" y1="47" x2="99" y2="47" stroke="#fef08a" stroke-width="3.5"/>
        <line x1="31" y1="69" x2="99" y2="69" stroke="#fef08a" stroke-width="3.5"/>
        <line x1="53" y1="24" x2="53" y2="92" stroke="#fef08a" stroke-width="3.5"/>
        <line x1="77" y1="24" x2="77" y2="92" stroke="#fef08a" stroke-width="3.5"/>
      `;
    default:
      return "";
  }
}

function namespaceSvgIds(svgBody: string, prefix: string): string {
  return svgBody
    .replace(/\bid="([^"]+)"/g, `id="${prefix}_$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}_$1)`)
    .replace(/href="#([^"]+)"/g, `href="#${prefix}_$1"`);
}

function renderFluentSprite(
  spriteName: string,
  x: number,
  y: number,
  size: number,
  nsPrefix = "m"
): string {
  const body = FLUENT_SPRITE_BODIES[spriteName];
  if (!body) return "";
  const scale = (size / 32).toFixed(4);
  const scoped = namespaceSvgIds(body, nsPrefix);
  return `<g transform="translate(${x}, ${y}) scale(${scale})">${scoped}</g>`;
}

function lookupDynamicRecipe(rawKey: string): string {
  const clean = rawKey
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");

  if (VISUAL_KEY_RECIPES[clean]) {
    return VISUAL_KEY_RECIPES[clean];
  }

  // Whole-token fallback search against pre-compiled dictionary & sprite names
  const tokens = clean.split("_").filter(Boolean);
  for (const [vk, rec] of Object.entries(VISUAL_KEY_RECIPES)) {
    const vkTokens = vk.split("_");
    if (tokens.some((t) => t.length >= 3 && vkTokens.includes(t))) {
      return rec;
    }
  }

  const hyphen = clean.replace(/_/g, "-");
  if (FLUENT_SPRITE_BODIES[hyphen]) return `studio|${hyphen}|`;
  if (FLUENT_SPRITE_BODIES[`${hyphen}-light`]) return `studio|${hyphen}-light|`;

  for (const t of tokens) {
    if (FLUENT_SPRITE_BODIES[t]) return `studio|${t}|`;
    if (FLUENT_SPRITE_BODIES[`${t}-light`]) return `studio|${t}-light|`;
  }

  return "school|books|";
}

/**
 * Generates a rich, multi-layered, full-color primary textbook illustration SVG
 * for any of the 1,066 curriculum visualKeys (and custom teacher vocabulary).
 */
export function buildVocabSvg(visualKeyOrWord: string, labelHint?: string): string {
  const recipe = lookupDynamicRecipe(visualKeyOrWord || labelHint || "books");
  const [theme, mainKey, badgeKey] = recipe.split("|");

  const backdropSvg = renderBackdrop(theme || "studio");
  const mainGraphic = mainKey.startsWith("custom:")
    ? renderCustomVectorGraphic(mainKey)
    : renderFluentSprite(mainKey, badgeKey ? 22 : 26, badgeKey ? 18 : 19, badgeKey ? 72 : 78, "main");

  const badgeGraphic =
    badgeKey && FLUENT_SPRITE_BODIES[badgeKey]
      ? `
        <circle cx="98" cy="84" r="20" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        ${renderFluentSprite(badgeKey, 83, 69, 30, "bdg")}
      `
      : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 116" width="130" height="116">
    ${backdropSvg}
    ${mainGraphic}
    ${badgeGraphic}
  </svg>`;
}

/**
 * Draws a unified, cohesive, adorable textbook-style primary school student (boy or girl)
 * with proper head, neck, school uniform collar, tie/ribbon, and waving arm — zero mismatched sprite overlays!
 */
function drawUnifiedStudent(
  cx: number,
  cy: number,
  speakerName: string,
  side: "left" | "right"
): string {
  const isGirl =
    /mai|lucy|linh|mary|rosy|holly|amy|jill|mom|mother|grandma|ms|miss|mrs|she|girl/i.test(
      speakerName
    );
  const variant =
    speakerName.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 2;

  const shirtColor = isGirl
    ? variant === 0
      ? "#f472b6"
      : "#a855f7"
    : variant === 0
    ? "#3b82f6"
    : "#10b981";
  const hairColor =
    /lucy|rosy|ben|tom|tim|bill/i.test(speakerName) ? "#78350f" : "#27160c";

  const waveDir = side === "left" ? -1 : 1;
  const armX = cx + waveDir * 24;

  const backHair = isGirl
    ? variant === 0
      ? `
        <circle cx="${cx - 22}" cy="${cy - 8}" r="7.5" fill="${hairColor}"/>
        <circle cx="${cx + 22}" cy="${cy - 8}" r="7.5" fill="${hairColor}"/>
        <circle cx="${cx - 19}" cy="${cy - 9}" r="3" fill="#fb7185"/>
        <circle cx="${cx + 19}" cy="${cy - 9}" r="3" fill="#fb7185"/>
      `
      : `
        <path d="M${cx - 21} ${cy - 6} C${cx - 25} ${cy + 14} ${cx - 18} ${cy + 20} ${cx - 13} ${cy + 18} L${cx + 13} ${cy + 18} C${cx + 18} ${cy + 20} ${cx + 25} ${cy + 14} ${cx + 21} ${cy - 6} Z" fill="${hairColor}"/>
      `
    : "";

  const frontHair = isGirl
    ? `<path d="M${cx - 19} ${cy - 5} C${cx - 20} ${cy - 25} ${cx + 20} ${cy - 25} ${cx + 19} ${cy - 5} Q${cx + 9} ${cy - 14} ${cx} ${cy - 9} Q${cx - 9} ${cy - 14} ${cx - 19} ${cy - 5} Z" fill="${hairColor}"/>`
    : `<path d="M${cx - 19} ${cy - 4} C${cx - 21} ${cy - 24} ${cx - 4} ${cy - 27} ${cx + 4} ${cy - 25} C${cx + 16} ${cy - 26} ${cx + 21} ${cy - 16} ${cx + 19} ${cy - 4} Q${cx + 10} ${cy - 13} ${cx + 2} ${cy - 10} Q${cx - 6} ${cy - 14} ${cx - 19} ${cy - 4} Z" fill="${hairColor}"/>`;

  return `
    <g>
      ${backHair}
      <!-- Waving hand -->
      <path d="M${cx + waveDir * 14} ${cy + 26} Q${armX + waveDir * 4} ${cy + 14} ${armX} ${cy + 2}" stroke="#fde68a" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <circle cx="${armX}" cy="${cy + 1}" r="4.5" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>

      <!-- Uniform Torso & Collar -->
      <path d="M${cx - 19} ${cy + 44} C${cx - 19} ${cy + 21} ${cx + 19} ${cy + 21} ${cx + 19} ${cy + 44} Z" fill="${shirtColor}" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="${cx - 4.5}" y="${cy + 14}" width="9" height="8" rx="3" fill="#fde68a"/>
      <polygon points="${cx - 9},${cy + 21} ${cx},${cy + 30} ${cx + 9},${cy + 21}" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
      <polygon points="${cx - 2.5},${cy + 24} ${cx + 2.5},${cy + 24} ${cx + 3.5},${cy + 35} ${cx},${cy + 38} ${cx - 3.5},${cy + 35}" fill="#ef4444"/>

      <!-- Ears & Face -->
      <circle cx="${cx - 18.5}" cy="${cy + 1}" r="3.8" fill="#fcd34d" stroke="#d97706" stroke-width="1.1"/>
      <circle cx="${cx + 18.5}" cy="${cy + 1}" r="3.8" fill="#fcd34d" stroke="#d97706" stroke-width="1.1"/>
      <circle cx="${cx}" cy="${cy}" r="18.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>

      <!-- Expressive Anime-Textbook Eyes, Cheeks & Smile -->
      <ellipse cx="${cx - 6.8}" cy="${cy + 0.5}" rx="2.7" ry="3.2" fill="#1e293b"/>
      <circle cx="${cx - 7.6}" cy="${cy - 0.7}" r="1" fill="#ffffff"/>
      <ellipse cx="${cx + 6.8}" cy="${cy + 0.5}" rx="2.7" ry="3.2" fill="#1e293b"/>
      <circle cx="${cx + 6}" cy="${cy - 0.7}" r="1" fill="#ffffff"/>
      <ellipse cx="${cx - 11.5}" cy="${cy + 5.5}" rx="3.4" ry="2" fill="#fda4af" opacity="0.75"/>
      <ellipse cx="${cx + 11.5}" cy="${cy + 5.5}" rx="3.4" ry="2" fill="#fda4af" opacity="0.75"/>
      <path d="M${cx - 5.5} ${cy + 7.5} Q${cx} ${cy + 13} ${cx + 5.5} ${cy + 7.5}" stroke="#dc2626" stroke-width="2" fill="none" stroke-linecap="round"/>

      <!-- Front Hair Bangs -->
      ${frontHair}
      <!-- Small Name Tag Pill beneath character -->
      <rect x="${cx - 18}" y="${cy + 34}" width="36" height="11" rx="5.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      <text x="${cx}" y="${cy + 42.2}" text-anchor="middle" font-family="Arial, sans-serif" font-size="7.8" font-weight="bold" fill="#334155">${escSvg(
        speakerName.slice(0, 8)
      )}</text>
    </g>
  `;
}

/**
 * Generates a vibrant, textbook-grade comic Speech-Bubble Dialogue SVG
 * featuring unified primary student characters, name badges, and crisp vector speech bubbles.
 */
export function buildSpeechBubbleSvg(bubble: SpeechBubbleVisual): string {
  const hasTwo = Boolean(bubble.speakerRight);
  const rawLeft = bubble.bubbleLeft || "";
  const rawRight = bubble.bubbleRight || "";
  const leftText = bubble.blankSide === "left" ? "" : rawLeft;
  const rightText = bubble.blankSide === "right" ? "" : rawRight;

  const leftExpectsQuestion = rawLeft.trim().endsWith("?");
  const rightExpectsQuestion = rawRight.trim().endsWith("?");

  const wrapTwoLines = (str: string): [string, string] => {
    const clean = str.trim();
    if (clean.length <= 17) return [clean, ""];
    const words = clean.split(/\s+/);
    let line1 = "";
    let i = 0;
    while (i < words.length && (line1 + " " + words[i]).trim().length <= 19) {
      line1 = (line1 + " " + words[i]).trim();
      i++;
    }
    if (!line1) {
      line1 = clean.slice(0, 18);
      const rest = clean.slice(18);
      return [line1, rest.length > 20 ? rest.slice(0, 19) + "…" : rest];
    }
    const rest = words.slice(i).join(" ");
    return [line1, rest.length > 21 ? rest.slice(0, 20) + "…" : rest];
  };

  const renderBubble = (
    x: number,
    y: number,
    w: number,
    text: string,
    tailX: number,
    tailY: number,
    isBlank: boolean,
    isQuestionBlank: boolean
  ) => {
    const stroke = isBlank ? "#2563eb" : "#334155";
    const dash = isBlank ? 'stroke-dasharray="4 3"' : "";
    const fill = isBlank ? "#eff6ff" : "#ffffff";
    const [l1, l2] = wrapTwoLines(text);
    const blankPlaceholder = isQuestionBlank ? "_______ ?" : "_________";
    const h = 34;
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.8" ${dash}/>
        <polygon points="${x + w / 2 - 5},${y + h} ${x + w / 2 + 5},${y + h} ${tailX},${tailY}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
        <line x1="${x + w / 2 - 4}" y1="${y + h}" x2="${x + w / 2 + 4}" y2="${y + h}" stroke="${fill}" stroke-width="2.5"/>
        ${
          isBlank
            ? `<text x="${x + w / 2}" y="${y + 21.5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#2563eb">${blankPlaceholder}</text>`
            : l2
            ? `<text x="${x + w / 2}" y="${y + 14.5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.3" font-weight="bold" fill="#0f172a">${escSvg(
                l1
              )}</text>
               <text x="${x + w / 2}" y="${y + 26.5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.3" font-weight="bold" fill="#0f172a">${escSvg(
                l2
              )}</text>`
            : `<text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="bold" fill="#0f172a">${escSvg(
                l1
              )}</text>`
        }
      </g>
    `;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248 128" width="248" height="128">
    <rect x="3" y="3" width="242" height="122" rx="16" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.8"/>
    <path d="M4 95 Q65 88 124 94 T244 92 L244 110 Q244 124 228 124 L20 124 Q4 124 4 110 Z" fill="#bbf7d0"/>
    ${
      hasTwo
        ? `
          ${drawUnifiedStudent(64, 79, bubble.speakerLeft, "left")}
          ${drawUnifiedStudent(184, 79, bubble.speakerRight || "Mai", "right")}
          ${
            bubble.bubbleLeft || bubble.blankSide === "left"
              ? renderBubble(
                  10,
                  9,
                  110,
                  leftText,
                  62,
                  50,
                  bubble.blankSide === "left",
                  leftExpectsQuestion
                )
              : ""
          }
          ${
            bubble.bubbleRight || bubble.blankSide === "right"
              ? renderBubble(
                  128,
                  9,
                  110,
                  rightText,
                  182,
                  50,
                  bubble.blankSide === "right",
                  rightExpectsQuestion
                )
              : ""
          }
        `
        : `
          ${drawUnifiedStudent(72, 79, bubble.speakerLeft, "left")}
          ${renderBubble(
            110,
            16,
            124,
            leftText,
            96,
            54,
            bubble.blankSide === "left",
            leftExpectsQuestion
          )}
        `
    }
  </svg>`;
}

export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
