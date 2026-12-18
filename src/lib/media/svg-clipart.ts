import type { SpeechBubbleVisual } from "@/types/exam";

function escSvg(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const COLOR_MAP: Record<string, { hex: string; border: string }> = {
  red: { hex: "#ef4444", border: "#b91c1c" },
  blue: { hex: "#3b82f6", border: "#1d4ed8" },
  green: { hex: "#22c55e", border: "#15803d" },
  yellow: { hex: "#facc15", border: "#ca8a04" },
  orange: { hex: "#fb923c", border: "#c2410c" },
  pink: { hex: "#f472b6", border: "#be185d" },
  purple: { hex: "#a855f7", border: "#7e22ce" },
  brown: { hex: "#a16207", border: "#713f12" },
  black: { hex: "#1f2937", border: "#030712" },
  white: { hex: "#ffffff", border: "#94a3b8" },
  grey: { hex: "#9ca3af", border: "#4b5563" },
  gray: { hex: "#9ca3af", border: "#4b5563" },
};

const NUMBER_WORDS: Record<string, string> = {
  zero: "0",
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
  ten: "10",
  eleven: "11",
  twelve: "12",
  thirteen: "13",
  fourteen: "14",
  fifteen: "15",
  sixteen: "16",
  seventeen: "17",
  eighteen: "18",
  nineteen: "19",
  twenty: "20",
};

function drawKidFace(
  cx: number,
  cy: number,
  gender: "boy" | "girl",
  shirtColor: string,
  waving = true
): string {
  const hair =
    gender === "girl"
      ? `<path d="M${cx - 24} ${cy - 4} Q${cx - 34} ${cy + 14} ${cx - 26} ${cy + 20}" stroke="#3b2314" stroke-width="8" stroke-linecap="round" fill="none"/>
         <path d="M${cx + 24} ${cy - 4} Q${cx + 34} ${cy + 14} ${cx + 26} ${cy + 20}" stroke="#3b2314" stroke-width="8" stroke-linecap="round" fill="none"/>
         <path d="M${cx - 22} ${cy - 6} C${cx - 22} ${cy - 28} ${cx + 22} ${cy - 28} ${cx + 22} ${cy - 6} Z" fill="#3b2314"/>
         <circle cx="${cx - 23}" cy="${cy - 4}" r="4" fill="#ec4899"/>
         <circle cx="${cx + 23}" cy="${cy - 4}" r="4" fill="#ec4899"/>`
      : `<path d="M${cx - 21} ${cy - 5} C${cx - 23} ${cy - 27} ${cx + 23} ${cy - 27} ${cx + 21} ${cy - 5} Q${cx + 8} ${cy - 14} ${cx - 4} ${cy - 11} Z" fill="#451a03"/>`;

  const arm = waving
    ? `<path d="M${cx + 16} ${cy + 30} Q${cx + 34} ${cy + 14} ${cx + 30} ${cy - 2}" stroke="#fcd34d" stroke-width="7" stroke-linecap="round" fill="none"/>
       <circle cx="${cx + 30}" cy="${cy - 4}" r="5" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>`
    : "";

  return `
    ${arm}
    <path d="M${cx - 18} ${cy + 48} C${cx - 18} ${cy + 24} ${cx + 18} ${cy + 24} ${cx + 18} ${cy + 48} Z" fill="${shirtColor}" stroke="#1e293b" stroke-width="1.5"/>
    <path d="M${cx - 7} ${cy + 25} L${cx} ${cy + 33} L${cx + 7} ${cy + 25}" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="20" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
    ${hair}
    <circle cx="${cx - 7}" cy="${cy + 1}" r="2.3" fill="#1e293b"/>
    <circle cx="${cx + 7}" cy="${cy + 1}" r="2.3" fill="#1e293b"/>
    <circle cx="${cx - 12}" cy="${cy + 6}" r="3" fill="#fda4af" opacity="0.7"/>
    <circle cx="${cx + 12}" cy="${cy + 6}" r="3" fill="#fda4af" opacity="0.7"/>
    <path d="M${cx - 6} ${cy + 8} Q${cx} ${cy + 14} ${cx + 6} ${cy + 8}" stroke="#b91c1c" stroke-width="2" fill="none" stroke-linecap="round"/>
  `;
}

/**
 * Generates a crisp textbook Speech-Bubble dialogue SVG (like Ms Jenny's Unit Test!)
 * where text is 100% vector-sharp and never misspelled.
 */
export function buildSpeechBubbleSvg(bubble: SpeechBubbleVisual): string {
  const leftIsGirl = /mai|lucy|linh|mary|rosy|holly|amy|jill|mom|ms|miss|she|girl/i.test(
    bubble.speakerLeft
  );
  const rightIsGirl = bubble.speakerRight
    ? /mai|lucy|linh|mary|rosy|holly|amy|jill|mom|ms|miss|she|girl/i.test(bubble.speakerRight)
    : !leftIsGirl;

  const hasTwo = Boolean(bubble.speakerRight);
  const leftText = bubble.blankSide === "left" ? "" : bubble.bubbleLeft || "";
  const rightText = bubble.blankSide === "right" ? "" : bubble.bubbleRight || "";

  const renderBubbleBox = (
    x: number,
    y: number,
    w: number,
    text: string,
    tailX: number,
    tailY: number,
    isBlank: boolean
  ) => {
    const strokeColor = isBlank ? "#3b82f6" : "#475569";
    const dash = isBlank ? 'stroke-dasharray="4 3"' : "";
    const fill = isBlank ? "#eff6ff" : "#ffffff";
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="32" rx="10" fill="${fill}" stroke="${strokeColor}" stroke-width="1.8" ${dash}/>
        <polygon points="${x + w / 2 - 5},${y + 32} ${x + w / 2 + 5},${y + 32} ${tailX},${tailY}" fill="${fill}" stroke="${strokeColor}" stroke-width="1.6"/>
        <line x1="${x + w / 2 - 4}" y1="${y + 32}" x2="${x + w / 2 + 4}" y2="${y + 32}" stroke="${fill}" stroke-width="2.4"/>
        ${
          isBlank
            ? `<text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#2563eb">?  ___</text>`
            : `<text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a">${escSvg(
                text.length > 18 ? text.slice(0, 17) + "…" : text
              )}</text>`
        }
      </g>
    `;
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120" width="220" height="120">
    <rect x="2" y="2" width="216" height="116" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    ${
      hasTwo
        ? `
          ${drawKidFace(56, 70, leftIsGirl ? "girl" : "boy", leftIsGirl ? "#ec4899" : "#22c55e", true)}
          ${drawKidFace(164, 70, rightIsGirl ? "girl" : "boy", rightIsGirl ? "#8b5cf6" : "#3b82f6", false)}
          ${
            bubble.bubbleLeft || bubble.blankSide === "left"
              ? renderBubbleBox(10, 8, 98, leftText, 54, 48, bubble.blankSide === "left")
              : ""
          }
          ${
            bubble.bubbleRight || bubble.blankSide === "right"
              ? renderBubbleBox(112, 8, 98, rightText, 162, 48, bubble.blankSide === "right")
              : ""
          }
        `
        : `
          ${drawKidFace(68, 70, leftIsGirl ? "girl" : "boy", leftIsGirl ? "#ec4899" : "#3b82f6", true)}
          ${renderBubbleBox(96, 16, 112, leftText, 92, 54, bubble.blankSide === "left")}
        `
    }
  </svg>`;

  return svg;
}

/**
 * Generates a bright, textbook-style flat vector SVG illustration for any primary English
 * vocabulary word or visualKey. Zero external dependencies, works instantaneously in browser,
 * PDF print, and Word (.docx) export.
 */
export function buildVocabSvg(visualKeyOrWord: string, labelHint?: string): string {
  const key = (visualKeyOrWord || labelHint || "star")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  const tokens = key.split("_");

  // 1. Check direct colour swatch
  for (const t of tokens) {
    if (COLOR_MAP[t]) {
      const c = COLOR_MAP[t];
      return wrapCard(
        "#f8fafc",
        `<path d="M55 32 C38 32 28 48 34 64 C39 77 52 80 60 75 C67 70 72 78 82 76 C95 73 98 52 86 39 C77 30 65 32 55 32 Z" fill="${c.hex}" stroke="${c.border}" stroke-width="3"/>
         <circle cx="48" cy="48" r="5" fill="#ffffff" opacity="0.55"/>
         <rect x="74" y="20" width="9" height="36" rx="3" transform="rotate(32 74 20)" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/>`
      );
    }
  }

  // 2. Check number card (0-20)
  for (const t of tokens) {
    if (NUMBER_WORDS[t] || /^\d+$/.test(t)) {
      const num = NUMBER_WORDS[t] || t;
      return wrapCard(
        "#eff6ff",
        `<circle cx="60" cy="56" r="34" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
         <text x="60" y="69" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="36" font-weight="900" fill="#1d4ed8">${escSvg(
           num
         )}</text>
         <circle cx="30" cy="26" r="4" fill="#facc15"/>
         <circle cx="90" cy="28" r="5" fill="#f472b6"/>`
      );
    }
  }

  // 3. Domain-specific flat vector textbook cliparts
  if (hasAny(key, ["book", "notebook", "story", "english", "subject", "read"])) {
    return wrapCard(
      "#fef3c7",
      `<rect x="32" y="24" width="56" height="66" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>
       <rect x="38" y="24" width="6" height="66" fill="#1d4ed8"/>
       <rect x="49" y="36" width="30" height="16" rx="3" fill="#ffffff"/>
       <line x1="53" y1="42" x2="75" y2="42" stroke="#3b82f6" stroke-width="2.2"/>
       <line x1="53" y1="47" x2="69" y2="47" stroke="#93c5fd" stroke-width="2"/>`
    );
  }

  if (hasAny(key, ["pen", "pencil", "crayon", "write", "draw"])) {
    return wrapCard(
      "#fef9c3",
      `<g transform="rotate(-35 60 56)">
         <rect x="51" y="20" width="18" height="58" rx="2" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/>
         <rect x="51" y="14" width="18" height="9" rx="3" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>
         <polygon points="51,78 69,78 60,96" fill="#fde68a" stroke="#854d0e" stroke-width="2"/>
         <polygon points="57,90 63,90 60,96" fill="#1e293b"/>
       </g>`
    );
  }

  if (hasAny(key, ["ruler", "set_square"])) {
    return wrapCard(
      "#ecfeff",
      key.includes("set_square")
        ? `<polygon points="30,86 30,26 92,86" fill="#67e8f9" stroke="#0e7490" stroke-width="2.5"/>
           <polygon points="42,76 42,48 70,76" fill="#ffffff" stroke="#0e7490" stroke-width="1.8"/>`
        : `<rect x="22" y="44" width="76" height="24" rx="3" fill="#fde047" stroke="#a16207" stroke-width="2.2"/>
           <line x1="32" y1="44" x2="32" y2="54" stroke="#854d0e" stroke-width="2"/>
           <line x1="44" y1="44" x2="44" y2="51" stroke="#854d0e" stroke-width="2"/>
           <line x1="56" y1="44" x2="56" y2="54" stroke="#854d0e" stroke-width="2"/>
           <line x1="68" y1="44" x2="68" y2="51" stroke="#854d0e" stroke-width="2"/>
           <line x1="80" y1="44" x2="80" y2="54" stroke="#854d0e" stroke-width="2"/>`
    );
  }

  if (hasAny(key, ["bag", "backpack", "school_bag", "pencil_case"])) {
    return wrapCard(
      "#fce7f3",
      `<path d="M48 26 C48 16 72 16 72 26" stroke="#9d174d" stroke-width="4" fill="none"/>
       <rect x="34" y="26" width="52" height="62" rx="14" fill="#ec4899" stroke="#831843" stroke-width="2.5"/>
       <rect x="42" y="54" width="36" height="24" rx="7" fill="#fbcfe8" stroke="#831843" stroke-width="2"/>
       <circle cx="60" cy="64" r="3" fill="#831843"/>`
    );
  }

  if (hasAny(key, ["eraser", "rubber"])) {
    return wrapCard(
      "#f3e8ff",
      `<rect x="28" y="42" width="64" height="32" rx="6" fill="#f472b6" stroke="#9d174d" stroke-width="2.3"/>
       <rect x="28" y="42" width="28" height="32" rx="5" fill="#60a5fa" stroke="#1e40af" stroke-width="2.3"/>`
    );
  }

  if (hasAny(key, ["violin", "guitar", "music", "piano", "sing"])) {
    return wrapCard(
      "#fff7ed",
      `<ellipse cx="56" cy="68" rx="18" ry="15" fill="#d97706" stroke="#78350f" stroke-width="2.3"/>
       <ellipse cx="62" cy="49" rx="13" ry="11" fill="#f59e0b" stroke="#78350f" stroke-width="2.3"/>
       <rect x="65" y="18" width="6" height="28" rx="2" transform="rotate(15 65 18)" fill="#78350f"/>
       <circle cx="58" cy="66" r="4" fill="#451a03"/>
       <text x="86" y="38" font-size="18" fill="#ea580c">♪</text>`
    );
  }

  if (hasAny(key, ["football", "soccer", "ball", "badminton", "basketball", "sport", "tennis"])) {
    return wrapCard(
      "#ecfdf5",
      key.includes("badminton")
        ? `<ellipse cx="48" cy="42" rx="16" ry="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
           <line x1="48" y1="62" x2="48" y2="92" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
           <polygon points="78,56 92,42 96,58" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
           <circle cx="77" cy="57" r="4.5" fill="#ef4444"/>`
        : `<circle cx="60" cy="56" r="28" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
           <polygon points="60,44 71,52 67,65 53,65 49,52" fill="#1e293b"/>
           <line x1="60" y1="44" x2="60" y2="28" stroke="#1e293b" stroke-width="2"/>
           <line x1="71" y1="52" x2="86" y2="48" stroke="#1e293b" stroke-width="2"/>
           <line x1="49" y1="52" x2="34" y2="48" stroke="#1e293b" stroke-width="2"/>`
    );
  }

  if (hasAny(key, ["swim", "pool", "beach", "sea", "lake"])) {
    return wrapCard(
      "#e0f2fe",
      `<circle cx="78" cy="30" r="10" fill="#facc15"/>
       <circle cx="52" cy="52" r="11" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
       <path d="M41 48 C43 38 61 38 63 48 Z" fill="#ec4899"/>
       <path d="M18 70 Q34 62 50 70 T82 70 T104 70" stroke="#0284c7" stroke-width="4" fill="none"/>
       <path d="M18 82 Q34 74 50 82 T82 82 T104 82" stroke="#38bdf8" stroke-width="3.5" fill="none"/>`
    );
  }

  if (hasAny(key, ["apple", "fruit", "mango", "orange_fruit", "melon", "banana", "food", "cake", "pizza", "bread", "milk", "juice", "water", "tea", "ice_cream"])) {
    return wrapCard(
      "#fef2f2",
      key.includes("cake")
        ? `<rect x="30" y="54" width="60" height="32" rx="6" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2"/>
           <path d="M30 64 Q40 72 50 64 T70 64 T90 64" stroke="#ec4899" stroke-width="3" fill="none"/>
           <rect x="57" y="34" width="6" height="20" fill="#60a5fa"/>
           <ellipse cx="60" cy="29" rx="4" ry="6" fill="#facc15"/>`
        : key.includes("milk") || key.includes("juice") || key.includes("water") || key.includes("tea")
        ? `<rect x="40" y="32" width="40" height="54" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>
           <line x1="65" y1="18" x2="58" y2="34" stroke="#f43f5e" stroke-width="3.5" stroke-linecap="round"/>
           <circle cx="52" cy="70" r="3" fill="#0284c7"/>
           <circle cx="64" cy="64" r="3" fill="#0284c7"/>`
        : `<circle cx="60" cy="60" r="25" fill="#ef4444" stroke="#991b1b" stroke-width="2.3"/>
           <path d="M60 35 Q62 22 70 20" stroke="#78350f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
           <ellipse cx="70" cy="28" rx="9" ry="5" transform="rotate(-20 70 28)" fill="#22c55e"/>
           <circle cx="50" cy="50" r="4" fill="#fca5a5" opacity="0.8"/>`
    );
  }

  if (hasAny(key, ["cat", "dog", "pet", "rabbit", "bear", "monkey", "tiger", "lion", "elephant", "bird", "fish", "duck", "zoo", "animal"])) {
    return wrapCard(
      "#fefce8",
      key.includes("fish")
        ? `<ellipse cx="56" cy="56" rx="24" ry="15" fill="#fb923c" stroke="#c2410c" stroke-width="2.3"/>
           <polygon points="78,56 94,43 94,69" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
           <circle cx="44" cy="52" r="3" fill="#0f172a"/>`
        : `<polygon points="36,42 42,20 54,36" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
           <polygon points="84,42 78,20 66,36" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
           <circle cx="60" cy="58" r="26" fill="#fde68a" stroke="#92400e" stroke-width="2.3"/>
           <circle cx="50" cy="53" r="3" fill="#1e293b"/>
           <circle cx="70" cy="53" r="3" fill="#1e293b"/>
           <polygon points="56,61 64,61 60,66" fill="#f43f5e"/>
           <path d="M53 70 Q60 75 67 70" stroke="#92400e" stroke-width="2" fill="none"/>`
    );
  }

  if (hasAny(key, ["car", "bus", "bike", "bicycle", "train", "plane", "boat", "truck", "transport"])) {
    return wrapCard(
      "#eff6ff",
      `<rect x="26" y="48" width="68" height="24" rx="7" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.3"/>
       <path d="M38 48 L46 32 L74 32 L82 48 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.2"/>
       <circle cx="42" cy="74" r="9" fill="#1e293b"/>
       <circle cx="42" cy="74" r="4" fill="#e2e8f0"/>
       <circle cx="78" cy="74" r="9" fill="#1e293b"/>
       <circle cx="78" cy="74" r="4" fill="#e2e8f0"/>`
    );
  }

  if (hasAny(key, ["house", "home", "school", "room", "bedroom", "kitchen", "classroom", "hospital", "shop", "city"])) {
    return wrapCard(
      "#f0fdf4",
      `<polygon points="60,20 24,50 96,50" fill="#ef4444" stroke="#991b1b" stroke-width="2.3"/>
       <rect x="32" y="50" width="56" height="40" fill="#fef08a" stroke="#ca8a04" stroke-width="2.3"/>
       <rect x="52" y="64" width="16" height="26" rx="2" fill="#92400e"/>
       <rect x="37" y="57" width="11" height="11" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
       <rect x="72" y="57" width="11" height="11" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>`
    );
  }

  if (hasAny(key, ["sun", "sunny", "rain", "rainy", "cloud", "cloudy", "wind", "snow", "weather", "summer", "winter"])) {
    return wrapCard(
      "#f0f9ff",
      key.includes("rain")
        ? `<path d="M36 58 A14 14 0 0 1 48 34 A18 18 0 0 1 80 38 A12 12 0 0 1 84 60 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.2"/>
           <line x1="45" y1="68" x2="41" y2="82" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
           <line x1="60" y1="68" x2="56" y2="82" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
           <line x1="75" y1="68" x2="71" y2="82" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>`
        : `<circle cx="46" cy="42" r="16" fill="#facc15" stroke="#ca8a04" stroke-width="2.2"/>
           <path d="M44 68 A13 13 0 0 1 56 46 A16 16 0 0 1 84 50 A11 11 0 0 1 88 68 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="2.2"/>`
    );
  }

  if (hasAny(key, ["clock", "time", "morning", "wake", "get_up", "routine"])) {
    return wrapCard(
      "#eef2ff",
      `<circle cx="60" cy="56" r="28" fill="#ffffff" stroke="#4f46e5" stroke-width="3.2"/>
       <line x1="60" y1="56" x2="60" y2="38" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>
       <line x1="60" y1="56" x2="74" y2="56" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
       <circle cx="60" cy="56" r="3" fill="#4f46e5"/>`
    );
  }

  if (hasAny(key, ["firefighter", "doctor", "nurse", "teacher", "police", "farmer", "worker", "driver", "pilot", "job"])) {
    const hatColor = key.includes("firefighter")
      ? "#ef4444"
      : key.includes("doctor") || key.includes("nurse")
      ? "#ffffff"
      : key.includes("police")
      ? "#1d4ed8"
      : "#f59e0b";
    return wrapCard(
      "#fff7ed",
      `${drawKidFace(60, 58, key.includes("nurse") || key.includes("teacher") ? "girl" : "boy", hatColor === "#ffffff" ? "#38bdf8" : hatColor, true)}
       <path d="M36 42 C38 24 82 24 84 42 Z" fill="${hatColor}" stroke="#1e293b" stroke-width="2"/>
       <rect x="32" y="40" width="56" height="5" rx="2.5" fill="${hatColor}" stroke="#1e293b" stroke-width="1.8"/>`
    );
  }

  if (hasAny(key, ["hello", "hi", "goodbye", "bye", "friend", "boy", "girl", "family", "mom", "mother", "dad", "father", "sister", "brother", "teacher"])) {
    const isGirl = hasAny(key, ["girl", "mom", "mother", "sister", "mai", "lucy", "rosy"]);
    return wrapCard(
      "#fdf2f8",
      drawKidFace(60, 56, isGirl ? "girl" : "boy", isGirl ? "#ec4899" : "#3b82f6", true)
    );
  }

  // Cheerful universal flashcard icon badge (never displays answer word so it won't give away spelling answers!)
  return wrapCard(
    "#f5f3ff",
    `<circle cx="60" cy="56" r="28" fill="#ede9fe" stroke="#8b5cf6" stroke-width="2.5"/>
     <polygon points="60,33 66,47 82,48 70,58 73,73 60,65 47,73 50,58 38,48 54,47" fill="#facc15" stroke="#d97706" stroke-width="2"/>`
  );
}

function hasAny(key: string, needles: string[]): boolean {
  return needles.some((n) => key.includes(n));
}

function wrapCard(bgHex: string, innerSvg: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110" width="120" height="110">
    <rect x="3" y="3" width="114" height="104" rx="16" fill="${bgHex}" stroke="#cbd5e1" stroke-width="2"/>
    ${innerSvg}
  </svg>`;
}

export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
