import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import {
  buildSpeechBubbleSvg,
  buildVocabSvg,
  resolveCharacterPortrait,
  resolveStaticCartoonWebpUrl,
} from "@/lib/media/svg-clipart";
import type {
  ExamExercise,
  GeneratedExam,
  QuestionItem,
  SpeechBubbleVisual,
} from "@/types/exam";
import { getExamTheme } from "@/lib/exam-themes";
import { explainKey } from "@/lib/explain/key";

/** Màu của mẫu đề đang xuất; đặt ở đầu mỗi lần xuất file. */
let W = getExamTheme().word;

function base64ToBytes(b64: string): Uint8Array {
  if (typeof atob === "function") {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  return new Uint8Array(Buffer.from(b64, "base64"));
}

const FALLBACK_PNG_1X1 = base64ToBytes(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X2ZkAAAAASUVORK5CYII="
);

async function fetchWebpAsPngBytes(webpUrl: string): Promise<Uint8Array | null> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || 256;
        canvas.height = img.naturalHeight || 256;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL("image/png");
        const b64 = dataUrl.slice("data:image/png;base64,".length);
        resolve(base64ToBytes(b64));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = webpUrl;
  });
}

function loadImageEl(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function renderSpeechBubbleCartoonPng(
  bubble: SpeechBubbleVisual
): Promise<Uint8Array | null> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }
  const leftInfo = resolveCharacterPortrait(bubble.speakerLeft);
  const rightInfo = bubble.speakerRight
    ? resolveCharacterPortrait(bubble.speakerRight)
    : null;

  const [leftImg, rightImg] = await Promise.all([
    loadImageEl(leftInfo.url),
    rightInfo ? loadImageEl(rightInfo.url) : Promise.resolve(null),
  ]);
  if (!leftImg) return null;

  const W = 440;
  const H = 240;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  const drawChar = (
    img: HTMLImageElement,
    cx: number,
    flip: boolean,
    name: string,
    tagBg: string
  ) => {
    ctx.save();
    ctx.translate(cx, 152);
    if (flip) ctx.scale(-1, 1);
    ctx.drawImage(img, -62, -62, 124, 124);
    ctx.restore();

    ctx.fillStyle = tagBg;
    ctx.fillRect(cx - 38, 212, 76, 22);
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 14px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(name, cx, 228);
  };

  drawChar(
    leftImg,
    110,
    !leftInfo.facesRightByDefault,
    bubble.speakerLeft,
    "#eef2ff"
  );
  if (rightImg && rightInfo && bubble.speakerRight) {
    drawChar(
      rightImg,
      330,
      rightInfo.facesRightByDefault,
      bubble.speakerRight,
      "#fdf2f8"
    );
  }

  const drawBubbleBox = (
    bx: number,
    by: number,
    bw: number,
    bh: number,
    rawText: string,
    isBlank: boolean
  ) => {
    ctx.save();
    ctx.fillStyle = isBlank ? "#eff6ff" : "#ffffff";
    ctx.strokeStyle = isBlank ? "#2563eb" : "#334155";
    ctx.lineWidth = 3;
    if (isBlank) ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 16);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isBlank ? "#2563eb" : "#0f172a";
    ctx.font = isBlank ? "bold 20px Arial, sans-serif" : "bold 16px Arial, sans-serif";
    ctx.textAlign = "center";
    const display = isBlank
      ? rawText.trim().endsWith("?")
        ? "_______ ?"
        : "_________"
      : rawText;

    if (display.length <= 18) {
      ctx.fillText(display, bx + bw / 2, by + bh / 2 + 6);
    } else {
      const words = display.split(/\s+/);
      let l1 = "";
      let idx = 0;
      while (idx < words.length && (l1 + " " + words[idx]).trim().length <= 18) {
        l1 = (l1 + " " + words[idx]).trim();
        idx++;
      }
      const l2 = words.slice(idx).join(" ");
      ctx.fillText(l1, bx + bw / 2, by + 26);
      ctx.fillText(l2, bx + bw / 2, by + 48);
    }
    ctx.restore();
  };

  drawBubbleBox(
    14,
    12,
    194,
    64,
    bubble.bubbleLeft || "",
    bubble.blankSide === "left"
  );
  if (rightInfo) {
    drawBubbleBox(
      232,
      12,
      194,
      64,
      bubble.bubbleRight || "",
      bubble.blankSide === "right"
    );
  }

  const dataUrl = canvas.toDataURL("image/png");
  return base64ToBytes(dataUrl.slice("data:image/png;base64,".length));
}

async function preloadExamWebpPngMap(
  exam: GeneratedExam
): Promise<Map<string, Uint8Array>> {
  const map = new Map<string, Uint8Array>();
  const keys = new Set<string>();
  const bubbleTasks: Promise<void>[] = [];

  for (const ex of exam.exercises) {
    for (const it of ex.items) {
      if (it.visualKey && !it.imageUrl) keys.add(it.visualKey);
      if (it.speechBubble && !it.imageUrl) {
        const bKey = `bubble_${it.id}`;
        bubbleTasks.push(
          renderSpeechBubbleCartoonPng(it.speechBubble).then((bytes) => {
            if (bytes) map.set(bKey, bytes);
          })
        );
      }
    }
  }
  await Promise.all([
    ...bubbleTasks,
    ...Array.from(keys).map(async (vk) => {
      const url = resolveStaticCartoonWebpUrl(vk);
      if (url) {
        const bytes = await fetchWebpAsPngBytes(url);
        if (bytes) map.set(vk, bytes);
      }
    }),
  ]);
  return map;
}

function buildItemImageRun(
  item: QuestionItem,
  width = 84,
  height = 78,
  preloadedPngs?: Map<string, Uint8Array>
): ImageRun | null {
  // 1. If ComfyUI PNG data URL exists in browser cache
  if (item.imageUrl && item.imageUrl.startsWith("data:image/png;base64,")) {
    const b64 = item.imageUrl.slice("data:image/png;base64,".length);
    return new ImageRun({
      type: "png",
      data: base64ToBytes(b64),
      transformation: { width, height },
    });
  }

  // 1b. Pre-rendered static 2D textbook cartoon WebP converted to PNG
  if (item.visualKey && preloadedPngs?.has(item.visualKey)) {
    return new ImageRun({
      type: "png",
      data: preloadedPngs.get(item.visualKey)!,
      transformation: { width, height },
    });
  }

  // 2. If speech bubble dialogue visual
  if (item.speechBubble) {
    const preBubble = preloadedPngs?.get(`bubble_${item.id}`);
    if (preBubble) {
      return new ImageRun({
        type: "png",
        data: preBubble,
        transformation: { width: Math.round(width * 1.85), height: Math.round(height * 1.05) },
      });
    }
    const svgStr = buildSpeechBubbleSvg(item.speechBubble);
    return new ImageRun({
      type: "svg",
      data: new TextEncoder().encode(svgStr),
      fallback: { type: "png", data: FALLBACK_PNG_1X1 },
      transformation: { width: Math.round(width * 1.65), height: Math.round(height * 0.95) },
    });
  }

  // 3. Built-in flat vector SVG clipart
  if (item.visualKey) {
    const svgStr = buildVocabSvg(item.visualKey);
    return new ImageRun({
      type: "svg",
      data: new TextEncoder().encode(svgStr),
      fallback: { type: "png", data: FALLBACK_PNG_1X1 },
      transformation: { width, height },
    });
  }

  return null;
}

const THIN_BORDER = {
  top: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
  bottom: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
  left: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
  right: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
};

/** Đề cương không ghi mã đề. */
function titleWithVariant(exam: GeneratedExam, separator = ""): string {
  const { examTitle, variantLabel } = exam.branding;
  if (exam.examType === "review-outline") return examTitle;
  return separator ? `${examTitle}${separator}${variantLabel}` : `${examTitle} (${variantLabel})`;
}

/**
 * Exports an editable, formatted Microsoft Word (.docx) Student Exam Paper
 * with embedded illustrations, tables, writing lines, and "Ms Thư - English" corner attribution.
 */
export async function buildStudentExamDocx(exam: GeneratedExam): Promise<Blob> {
  W = getExamTheme(exam.theme).word;
  const isOutline = exam.examType === "review-outline";
  const credit = exam.branding.authorCredit || "Ms Thư - English";
  const preloadedPngs = await preloadExamWebpPngMap(exam);
  if (exam.examType === "handwriting") return buildHandwritingDocx(exam, preloadedPngs);
  const children: (Paragraph | Table)[] = [];

  // Top Header Box (School + Exam Title + Corner Credit + Student Info + Score Box)
  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: THIN_BORDER,
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: isOutline ? 100 : 66, type: WidthType.PERCENTAGE },
              margins: { top: 100, bottom: 100, left: 140, right: 140 },
              children: [
                ...(exam.branding.schoolName
                  ? [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: exam.branding.schoolName.toUpperCase(),
                            bold: true,
                            size: 20,
                            color: W.brand,
                          }),
                        ],
                      }),
                    ]
                  : []),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: titleWithVariant(exam),
                      bold: true,
                      size: 28,
                      color: W.accent,
                    }),
                  ],
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: isOutline
                        ? exam.branding.examSubtitle
                        : `${exam.branding.examSubtitle}  |  Time: ${exam.branding.durationMinutes} minutes`,
                      bold: true,
                      size: 20,
                      color: "16204A",
                    }),
                  ],
                }),
                ...(exam.branding.showCornerCredit
                  ? [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `Nguồn biên soạn: ${credit}`,
                            italics: true,
                            bold: true,
                            size: 18,
                            color: W.brand,
                          }),
                        ],
                      }),
                    ]
                  : []),
              ],
            }),
            ...(isOutline ? [] : [
            new TableCell({
              width: { size: 34, type: WidthType.PERCENTAGE },
              margins: { top: 100, bottom: 100, left: 140, right: 140 },
              shading: { type: ShadingType.CLEAR, fill: W.soft },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({ text: "Full Name: ", bold: true, size: 19 }),
                    new TextRun({ text: ".......................................", size: 19 }),
                  ],
                }),
                new Paragraph({
                  children: [
                    new TextRun({ text: "Class: ", bold: true, size: 19 }),
                    new TextRun({ text: "...............  ", size: 19 }),
                    new TextRun({ text: "Date: ", bold: true, size: 19 }),
                    new TextRun({ text: "...............", size: 19 }),
                  ],
                }),
                ...(exam.branding.showScoreBox
                  ? [
                      new Paragraph({
                        spacing: { before: 80 },
                        children: [
                          new TextRun({
                            text: `Score: ......... / ${exam.branding.totalScore}`,
                            bold: true,
                            size: 20,
                            color: W.accent,
                          }),
                        ],
                      }),
                    ]
                  : []),
              ],
            })]),
          ],
        }),
      ],
    })
  );

  children.push(new Paragraph({ text: "", spacing: { after: 120 } }));

  let currentPart = "";
  for (const ex of exam.exercises) {
    if (ex.part !== currentPart) {
      currentPart = ex.part;
      const partLabel =
        ex.part === "LISTENING"
          ? "PART I. LISTENING"
          : ex.part === "READING_WRITING"
          ? "PART II. READING AND WRITING"
          : ex.part === "SPEAKING"
          ? "PART III. SPEAKING"
          : "VOCABULARY & SENTENCE PATTERNS";
      children.push(
        new Paragraph({
          spacing: { before: 160, after: 100 },
          shading: { type: ShadingType.CLEAR, fill: W.band },
          children: [
            new TextRun({
              text: `  ${partLabel}  `,
              bold: true,
              size: 23,
              color: "16204A",
            }),
          ],
        })
      );
    }

    children.push(...renderExerciseToDocxBlocks(ex, preloadedPngs));
  }

  // Cheerful Footer Line
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 240 },
      children: [
        new TextRun({
          text: `--- THE END • GOOD LUCK! (${credit}) ---`,
          bold: true,
          italics: true,
          size: 20,
          color: "64748B",
        }),
      ],
    })
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, bottom: 720, left: 720, right: 720 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${titleWithVariant(exam, " • ")}  |  ${credit}`,
                    size: 17,
                    italics: true,
                    color: "64748B",
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${credit}  •  Page `,
                    size: 18,
                    bold: true,
                    color: "475569",
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    size: 18,
                    bold: true,
                    color: "475569",
                  }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}

/** Số lần chép trên một dòng theo độ dài từ, để chữ không dính nhau. */
export function handwritingCopies(word: string): number {
  return Math.max(2, Math.min(6, Math.floor(30 / (word.length + 1.4))));
}

/** Phiếu luyện viết lớp 1–2 bản Word: tranh, từ in đậm, dòng chữ mờ để tô. */
async function buildHandwritingDocx(
  exam: GeneratedExam,
  preloadedPngs: Map<string, Uint8Array>
): Promise<Blob> {
  const credit = exam.branding.authorCredit || "Ms Thư - English";
  const theme = getExamTheme(exam.theme);
  const ex = exam.exercises.find((e) => e.type === "handwriting-trace");
  const font = "Comic Sans MS";
  const line = (style: (typeof BorderStyle)[keyof typeof BorderStyle], color: string) => ({
    style,
    size: 6,
    color,
    space: 1,
  });
  const children: (Paragraph | Table)[] = [
    new Paragraph({
      shading: { type: ShadingType.CLEAR, fill: W.bandSoft },
      spacing: { after: 40 },
      children: [new TextRun({ text: exam.branding.examTitle, bold: true, size: 36, color: "16204A" })],
    }),
    new Paragraph({
      shading: { type: ShadingType.CLEAR, fill: W.bandSoft },
      spacing: { after: 120 },
      children: [new TextRun({ text: exam.branding.examSubtitle, size: 22 })],
    }),
    new Paragraph({
      spacing: { after: 160 },
      children: [
        new TextRun({ text: "Full name: ....................................................    ", size: 22 }),
        new TextRun({ text: "Class: ................", size: 22 }),
      ],
    }),
  ];
  children.push(...handwritingDocxRows(ex, theme.badges, preloadedPngs));

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      shading: { type: ShadingType.CLEAR, fill: W.bandSoft },
      spacing: { before: 120 },
      children: [new TextRun({ text: "★  Keep practicing! Bạn nhỏ chăm ngoan!  ★", bold: true, size: 24 })],
    })
  );
  const doc = new Document({
    sections: [
      {
        properties: { page: { margin: { top: 600, bottom: 600, left: 720, right: 720 } } },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [new TextRun({ text: credit, bold: true, size: 18, color: W.brand })],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });
  return Packer.toBlob(doc);
}

/** Các dòng tập viết bản Word: tranh, từ in đậm, chữ mẫu đậm rồi chữ mờ để tô. */
function handwritingDocxRows(
  ex: ExamExercise | undefined,
  badges: string[],
  preloadedPngs?: Map<string, Uint8Array>
): (Paragraph | Table)[] {
  const children: (Paragraph | Table)[] = [];
  const theme = { badges };
  const font = "Comic Sans MS";
  const line = (style: (typeof BorderStyle)[keyof typeof BorderStyle], color: string) => ({
    style,
    size: 6,
    color,
    space: 1,
  });
  (ex?.items || []).forEach((it, i) => {
    const color = theme.badges[i % theme.badges.length].replace("#", "");
    const border = { style: BorderStyle.SINGLE, size: 12, color };
    const img = buildItemImageRun(it, 76, 76, preloadedPngs);
    const copies = handwritingCopies(it.prompt);
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: { top: border, bottom: border, left: border, right: border },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 17, type: WidthType.PERCENTAGE },
                margins: { top: 80, bottom: 80, left: 80, right: 80 },
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: img ? [img] : [] })],
              }),
              new TableCell({
                width: { size: 83, type: WidthType.PERCENTAGE },
                margins: { top: 80, bottom: 120, left: 160, right: 160 },
                children: [
                  new Paragraph({
                    spacing: { after: 60 },
                    children: [new TextRun({ text: it.prompt, bold: true, size: 40, font })],
                  }),
                  new Paragraph({
                    border: {
                      top: line(BorderStyle.SINGLE, "CBD5E1"),
                      bottom: line(BorderStyle.SINGLE, "64748B"),
                    },
                    children: Array.from({ length: copies }, (_, k) =>
                      new TextRun({
                        text: k ? `   ${it.prompt}` : it.prompt,
                        size: 48,
                        font,
                        color: k ? "B8BEC8" : "334155",
                      })
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      new Paragraph({ spacing: { after: 80 }, children: [] })
    );
  });
  return children;
}

/** Chữ có xuống dòng và phần gạch chân [..] của câu phát âm. */
function richRuns(text: string, size: number, bold = false): TextRun[] {
  return text.split("\n").flatMap((line, i) =>
    line.split(/(\[[a-z]+\])/).map(
      (part, k) =>
        new TextRun({
          text: /^\[[a-z]+\]$/.test(part) ? part.slice(1, -1) : part,
          size,
          bold,
          ...(/^\[[a-z]+\]$/.test(part) ? { underline: {} } : {}),
          ...(i > 0 && k === 0 ? { break: 1 } : {}),
        })
    )
  );
}

function renderExerciseToDocxBlocks(
  ex: ExamExercise,
  preloadedPngs?: Map<string, Uint8Array>
): (Paragraph | Table)[] {
  const blocks: (Paragraph | Table)[] = [];

  blocks.push(
    new Paragraph({
      spacing: { before: 160, after: 80 },
      children: [
        new TextRun({
          text: `Exercise ${ex.exerciseNumber}. ${ex.title} `,
          bold: true,
          size: 22,
          color: W.brand,
        }),
        new TextRun({
          text: ex.instruction,
          italics: true,
          size: 20,
          color: "475569",
        }),
      ],
    })
  );

  // Theory tables (Unit vocabulary & sentence patterns)
  if (ex.type === "unit-theory") {
    if (ex.theoryVocab && ex.theoryVocab.length > 0) {
      blocks.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [new TextRun({ text: "A. Từ vựng trọng tâm (Vocabulary):", bold: true, size: 20 })],
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: THIN_BORDER,
          rows: [
            new TableRow({
              children: ["STT", "Từ vựng (Word)", "Nghĩa tiếng Việt (Meaning)"].map(
                (h, idx) =>
                  new TableCell({
                    width: { size: idx === 0 ? 12 : 44, type: WidthType.PERCENTAGE },
                    shading: { type: ShadingType.CLEAR, fill: W.soft },
                    margins: { top: 60, bottom: 60, left: 100, right: 100 },
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: h, bold: true, size: 19 })],
                      }),
                    ],
                  })
              ),
            }),
            ...ex.theoryVocab.map(
              (v) =>
                new TableRow({
                  children: [
                    String(v.stt),
                    v.pos ? `${v.word} (${v.pos}) ${v.phonics}` : v.word,
                    v.meaningVi,
                  ].map(
                    (val, idx) =>
                      new TableCell({
                        margins: { top: 50, bottom: 50, left: 100, right: 100 },
                        children: [
                          new Paragraph({
                            children: [
                              new TextRun({ text: val, bold: idx === 1, size: 19 }),
                            ],
                          }),
                        ],
                      })
                  ),
                })
            ),
          ],
        })
      );
    }

    if (ex.theoryPatterns && ex.theoryPatterns.length > 0) {
      blocks.push(
        new Paragraph({
          spacing: { before: 120, after: 60 },
          children: [new TextRun({ text: ex.theoryVocab?.[0]?.pos
                ? "B. Ngữ pháp trọng tâm (Grammar):"
                : "B. Mẫu câu trọng tâm (Sentence Patterns):", bold: true, size: 20 })],
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: THIN_BORDER,
          rows: [
            new TableRow({
              children: ["Mẫu câu", "Cách dùng", "Ví dụ minh họa"].map(
                (h) =>
                  new TableCell({
                    shading: { type: ShadingType.CLEAR, fill: W.bandSoft },
                    margins: { top: 60, bottom: 60, left: 100, right: 100 },
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: h, bold: true, size: 19 })],
                      }),
                    ],
                  })
              ),
            }),
            ...ex.theoryPatterns.flatMap((p, i, all) => [
              ...(p.unitTitle &&
              new Set(all.map((x) => x.unitTitle)).size > 1 &&
              p.unitTitle !== all[i - 1]?.unitTitle
                ? [
                    new TableRow({
                      children: [
                        new TableCell({
                          columnSpan: 3,
                          margins: { top: 60, bottom: 40, left: 100, right: 100 },
                          children: [
                            new Paragraph({
                              children: [new TextRun({ text: p.unitTitle, bold: true, size: 20, color: W.brand })],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ]
                : []),
                new TableRow({
                  children: [p.pattern, p.usageVi, `${p.exampleEn}\n(${p.exampleVi})`].map(
                    (val, idx) =>
                      new TableCell({
                        margins: { top: 50, bottom: 50, left: 100, right: 100 },
                        children: [
                          new Paragraph({
                            children: [new TextRun({ text: val, bold: idx === 0, size: 19 })],
                          }),
                        ],
                      })
                  ),
                }),
            ]),
          ],
        })
      );
    }
    return blocks;
  }

  // Word Bank Box if present
  if (ex.wordBank && ex.wordBank.length > 0) {
    blocks.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: THIN_BORDER,
        rows: [
          new TableRow({
            children: [
              new TableCell({
                shading: { type: ShadingType.CLEAR, fill: W.bandSoft },
                margins: { top: 80, bottom: 80, left: 140, right: 140 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new TextRun({ text: "Word Box:  ", bold: true, size: 20, color: "16204A" }),
                      new TextRun({
                        text: ex.wordBank.join("     •     "),
                        bold: true,
                        size: 20,
                        color: "16204A",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      new Paragraph({ text: "", spacing: { after: 60 } })
    );
  }

  // Reading passage box if present
  if (ex.readingPassage) {
    blocks.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: THIN_BORDER,
        rows: [
          new TableRow({
            children: [
              new TableCell({
                shading: { type: ShadingType.CLEAR, fill: W.soft },
                margins: { top: 100, bottom: 100, left: 160, right: 160 },
                children: [
                  ...(ex.passageTitle
                    ? [
                        new Paragraph({
                          alignment: AlignmentType.CENTER,
                          children: [new TextRun({ text: ex.passageTitle, bold: true, size: 22 })],
                        }),
                      ]
                    : []),
                  ...ex.readingPassage.split("\n").map(
                    (line) =>
                      new Paragraph({
                        spacing: { line: 320 },
                        children: [new TextRun({ text: line, size: 21 })],
                      })
                  ),
                ],
              }),
            ],
          }),
        ],
      }),
      new Paragraph({ text: "", spacing: { after: 60 } })
    );
  }

  // Horizontal Picture Grid exercises (Listening 1/2, Missing Letter, Unscramble Letters, Look & Write Word)
  if (
    ex.type === "listen-number" ||
    ex.type === "listen-tick-cross" ||
    ex.type === "missing-letter" ||
    ex.type === "unscramble-letters" ||
    ex.type === "look-write-word"
  ) {
    const colsPerRow = Math.min(5, ex.items.length || 1);
    const chunks: QuestionItem[][] = [];
    for (let i = 0; i < ex.items.length; i += colsPerRow) {
      chunks.push(ex.items.slice(i, i + colsPerRow));
    }

    for (const chunk of chunks) {
      blocks.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: THIN_BORDER,
          rows: [
            new TableRow({
              children: chunk.map((it) => {
                const img = buildItemImageRun(it, 76, 70, preloadedPngs);
                const answerSlot =
                  ex.type === "listen-number" || ex.type === "listen-tick-cross"
                    ? "[       ]"
                    : ex.type === "missing-letter"
                    ? it.prompt
                    : `${it.prompt}\n_______________`;

                return new TableCell({
                  width: { size: Math.floor(100 / colsPerRow), type: WidthType.PERCENTAGE },
                  margins: { top: 80, bottom: 80, left: 60, right: 60 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [
                        new TextRun({
                          text:
                            ex.type === "listen-number"
                              ? it.prompt
                              : `${it.number}.`,
                          bold: true,
                          size: 20,
                        }),
                      ],
                    }),
                    ...(img
                      ? [
                          new Paragraph({
                            alignment: AlignmentType.CENTER,
                            children: [img],
                          }),
                        ]
                      : []),
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { before: 60 },
                      children: [
                        new TextRun({
                          text: answerSlot,
                          bold: true,
                          size: 20,
                        }),
                      ],
                    }),
                  ],
                });
              }),
            }),
          ],
        })
      );
    }
    return blocks;
  }

  // Categorization Table
  if (ex.type === "word-categorize" && ex.categorizeColumns) {
    const colCount = ex.categorizeColumns.length;
    blocks.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: THIN_BORDER,
        rows: [
          new TableRow({
            children: ex.categorizeColumns.map(
              (c) =>
                new TableCell({
                  width: { size: Math.floor(100 / colCount), type: WidthType.PERCENTAGE },
                  shading: { type: ShadingType.CLEAR, fill: W.soft },
                  margins: { top: 70, bottom: 70, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: c.title, bold: true, size: 20 })],
                    }),
                  ],
                })
            ),
          }),
          new TableRow({
            children: ex.categorizeColumns.map(
              () =>
                new TableCell({
                  margins: { top: 100, bottom: 100, left: 100, right: 100 },
                  children: [
                    new Paragraph({ text: "1. ................................." }),
                    new Paragraph({ text: "2. ................................." }),
                    new Paragraph({ text: "3. ................................." }),
                  ],
                })
            ),
          }),
        ],
      })
    );
    return blocks;
  }

  // 2-Column Matching Table
  if (ex.type === "picture-word-match") {
    blocks.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: THIN_BORDER,
        rows: ex.items.map(
          (it) =>
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 46, type: WidthType.PERCENTAGE },
                  margins: { top: 60, bottom: 60, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: `${it.number}. `, bold: true, size: 20 }),
                        new TextRun({ text: it.prompt, size: 20 }),
                      ],
                    }),
                  ],
                }),
                new TableCell({
                  width: { size: 12, type: WidthType.PERCENTAGE },
                  margins: { top: 60, bottom: 60, left: 40, right: 40 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: `${it.number} -> ____`, bold: true, size: 19 })],
                    }),
                  ],
                }),
                new TableCell({
                  width: { size: 42, type: WidthType.PERCENTAGE },
                  margins: { top: 60, bottom: 60, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: it.matchRight || "", size: 20 })],
                    }),
                  ],
                }),
              ],
            })
        ),
      })
    );
    return blocks;
  }

  // Speaking 3-Column Table (No. | Picture Cue | Teacher's Question)
  if (ex.type === "speaking-cues") {
    blocks.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: THIN_BORDER,
        rows: [
          new TableRow({
            children: [
              { title: "No.", w: 10 },
              { title: "Picture Cue", w: 30 },
              { title: "Teacher's Question", w: 60 },
            ].map(
              (col) =>
                new TableCell({
                  width: { size: col.w, type: WidthType.PERCENTAGE },
                  shading: { type: ShadingType.CLEAR, fill: W.band },
                  margins: { top: 70, bottom: 70, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: col.title, bold: true, size: 20 })],
                    }),
                  ],
                })
            ),
          }),
          ...ex.items.map((it) => {
            const img = buildItemImageRun(it, 70, 64, preloadedPngs);
            return new TableRow({
              children: [
                new TableCell({
                  margins: { top: 60, bottom: 60, left: 60, right: 60 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: `${it.number}.`, bold: true, size: 20 })],
                    }),
                  ],
                }),
                new TableCell({
                  margins: { top: 60, bottom: 60, left: 60, right: 60 },
                  children: img
                    ? [new Paragraph({ alignment: AlignmentType.CENTER, children: [img] })]
                    : [new Paragraph({ text: "" })],
                }),
                new TableCell({
                  margins: { top: 60, bottom: 60, left: 120, right: 120 },
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: it.prompt, bold: true, size: 20 })],
                    }),
                  ],
                }),
              ],
            });
          }),
        ],
      })
    );
    return blocks;
  }

  // Standard vertical / illustrated list exercises (MCQ, Speech Bubble, Odd One Out, Look Tick/Cross, Reading TF/MCQ, Reorder, Error Correction, Translate)
  // Bài điền từ: học sinh viết thẳng vào chỗ trống trong đoạn văn
  const inPassage = ex.type === "reading-cloze" && !!ex.readingPassage?.includes("(1) _");
  for (const it of inPassage ? [] : ex.items) {
    const img =
      ex.type === "speech-bubble" ||
      ex.type === "look-tick-cross" ||
      ex.type === "translate-vi-en"
        ? buildItemImageRun(it, 74, 68, preloadedPngs)
        : null;

    if (img) {
      blocks.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: THIN_BORDER,
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 28, type: WidthType.PERCENTAGE },
                  margins: { top: 60, bottom: 60, left: 60, right: 60 },
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [img] })],
                }),
                new TableCell({
                  width: { size: 72, type: WidthType.PERCENTAGE },
                  margins: { top: 80, bottom: 80, left: 120, right: 120 },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: `${it.number}. `, bold: true, size: 20 }),
                        new TextRun({ text: it.prompt, size: 20 }),
                        ...(ex.type === "look-tick-cross"
                          ? [new TextRun({ text: "    [     ]", bold: true, size: 21 })]
                          : []),
                      ],
                    }),
                    ...(ex.type === "translate-vi-en" || (ex.type === "speech-bubble" && !it.speechBubble)
                      ? [
                          new Paragraph({
                            spacing: { before: 80 },
                            children: [
                              new TextRun({
                                text: "=> .................................................................................",
                                size: 20,
                              }),
                            ],
                          }),
                        ]
                      : []),
                  ],
                }),
              ],
            }),
          ],
        })
      );
      continue;
    }

    const mcqImage =
      ex.type === "mcq" && it.visualKey
        ? buildItemImageRun(it, 48, 44, preloadedPngs)
        : null;
    const suffix =
      ex.type === "reading-tf" || ex.type === "listen-tf"
        ? "      [  True  /  False  ]"
        : "";

    // Câu điền từ vào đoạn văn không có đề riêng: số câu nằm cùng dòng đáp án
    const gapOnly = !it.prompt && !!it.options;
    if (!gapOnly) {
    blocks.push(
      new Paragraph({
        spacing: { before: 70, after: 40 },
        children: [
          new TextRun({ text: `${it.number}. `, bold: true, size: 20 }),
          ...(mcqImage ? [mcqImage, new TextRun({ text: "  ", size: 20 })] : []),
          ...richRuns(it.prompt + suffix, 20),
        ],
      })
    );
    }

    if (it.subPrompt) {
      blocks.push(
        new Paragraph({
          indent: { left: 320 },
          spacing: { after: 50 },
          children: richRuns(
            ex.type === "sentence-rewrite"
              ? `→ ${it.subPrompt} ......................................................................................`
              : it.subPrompt,
            20
          ),
        })
      );
    }

    if (it.options && it.options.length > 0) {
      const letters = ["A", "B", "C", "D"];
      blocks.push(
        new Paragraph({
          indent: { left: 320 },
          spacing: { after: 70 },
          children: it.options.flatMap((opt, idx) => [
            ...(gapOnly && idx === 0
              ? [new TextRun({ text: `${it.number}.   `, bold: true, size: 20 })]
              : []),
            new TextRun({
              text: `${letters[idx]}. `,
              bold: true,
              size: 20,
              color: W.brand,
            }),
            ...(it.options!.some((o) => o.length > 28) && idx < it.options!.length - 1
              ? [...richRuns(opt, 20), new TextRun({ text: "", break: 1 })]
              : richRuns(`${opt}        `, 20)),
          ]),
        })
      );
    }

    if (ex.type === "writing-paragraph") {
      for (let i = 0; i < 7; i++) {
        blocks.push(
          new Paragraph({
            spacing: { before: 80 },
            children: [new TextRun({ text: ".".repeat(150), size: 20, color: "475569" })],
          })
        );
      }
    }

    if (ex.type === "reorder-words" || ex.type === "error-correction") {
      blocks.push(
        new Paragraph({
          indent: { left: 320 },
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: "=> ...........................................................................................................",
              size: 20,
              color: "475569",
            }),
          ],
        })
      );
    }
  }

  return blocks;
}

/**
 * Exports Teacher's Listening Script & Complete Answer Key as an editable .docx
 */
export async function buildTeacherKeyDocx(
  exam: GeneratedExam,
  explanations?: Map<string, string> | null
): Promise<Blob> {
  W = getExamTheme(exam.theme).word;
  const credit = exam.branding.authorCredit || "Ms Thư - English";
  const children: (Paragraph | Table)[] = [
    new Paragraph({
      children: [
        new TextRun({
          text: `LISTENING SCRIPT & ANSWER KEY — ${titleWithVariant(exam)}`,
          bold: true,
          size: 26,
          color: W.accent,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 160 },
      children: [
        new TextRun({
          text: `${exam.branding.examSubtitle}   |   Biên soạn: ${credit}`,
          italics: true,
          bold: true,
          size: 20,
          color: W.brand,
        }),
      ],
    }),
  ];

  const listeningExs = exam.exercises.filter((e) => e.part === "LISTENING");
  if (listeningExs.length > 0) {
    children.push(
      new Paragraph({
        spacing: { before: 120, after: 80 },
        shading: { type: ShadingType.CLEAR, fill: W.band },
        children: [
          new TextRun({
            text: "  PART I. LISTENING TAPESCRIPT (Read each part twice, slowly and clearly)  ",
            bold: true,
            size: 22,
          }),
        ],
      })
    );

    for (const ex of listeningExs) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 40 },
          children: [
            new TextRun({
              text: `Exercise ${ex.exerciseNumber}: ${ex.title}`,
              bold: true,
              size: 20,
              color: W.brand,
            }),
          ],
        })
      );
      const lines = (ex.listeningFullScript || "")
        .split(/\r?\n/)
        .filter(Boolean);
      for (const line of lines) {
        children.push(
          new Paragraph({
            indent: { left: 280 },
            children: [new TextRun({ text: line, size: 20 })],
          })
        );
      }
    }
  }

  children.push(
    new Paragraph({
      spacing: { before: 180, after: 100 },
      shading: { type: ShadingType.CLEAR, fill: "DCFCE7" },
      children: [
        new TextRun({
          text: "  PART II. DETAILED ANSWER KEY  ",
          bold: true,
          size: 22,
          color: "14532D",
        }),
      ],
    })
  );

  for (const ex of exam.exercises) {
    if (ex.type === "unit-theory") continue;
    children.push(
      new Paragraph({
        spacing: { before: 80, after: 40 },
        children: [
          new TextRun({
            text: `Exercise ${ex.exerciseNumber} (${ex.title}):  `,
            bold: true,
            size: 20,
          }),
          ...(explanations
            ? []
            : [
                new TextRun({
                  text: ex.items.map((it) => `${it.number}. ${it.answer}`).join("   |   "),
                  size: 20,
                  color: "16204A",
                }),
              ]),
        ],
        keepNext: !!explanations,
      })
    );
    if (!explanations) continue;
    for (const it of ex.items) {
      const why = explanations.get(explainKey(ex.id, it.id));
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          indent: { left: 280, hanging: 280 },
          children: [
            new TextRun({ text: `${it.number}. ${it.answer}`, bold: true, size: 20, color: "16204A" }),
            ...(why ? [new TextRun({ text: why, break: 1, size: 20 })] : []),
          ],
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${credit} — Answer Key`,
                    italics: true,
                    bold: true,
                    size: 18,
                    color: "64748B",
                  }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}
