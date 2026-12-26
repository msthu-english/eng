import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  type ISectionOptions,
  Packer,
  PageNumber,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import { parseMarkup } from "@/lib/lesson-plan/markup";
import type { LessonPlan, PlanBlock } from "@/types/lesson-plan";

const SIZE = 26; // 13pt
const PAGE = { width: 11906, height: 16838 };
const MARGIN = { top: 1134, bottom: 1134, left: 1417, right: 850 };
const CONTENT = PAGE.width - MARGIN.left - MARGIN.right;
const NONE = { style: BorderStyle.NONE, size: 0, color: "auto" };
const NO_BORDERS = { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE };

interface ParagraphStyle {
  size?: number;
  bold?: boolean;
  center?: boolean;
  before?: number;
  indent?: number;
  keepNext?: boolean;
}

/** Mỗi dòng một đoạn; dấu đậm kéo qua nhiều dòng vẫn giữ. */
function paragraphs(text: string, style: ParagraphStyle = {}): Paragraph[] {
  const rows: TextRun[][] = [[]];
  for (const part of parseMarkup(text)) {
    part.text.split("\n").forEach((piece, i) => {
      if (i > 0) rows.push([]);
      if (piece) {
        rows[rows.length - 1].push(
          new TextRun({
            text: piece,
            bold: style.bold || part.bold,
            underline: part.underline ? {} : undefined,
            size: style.size ?? SIZE,
          })
        );
      }
    });
  }
  return rows.map(
    (children, i) =>
      new Paragraph({
        children,
        keepNext: style.keepNext,
        alignment: style.center ? AlignmentType.CENTER : undefined,
        spacing: { before: i === 0 ? style.before ?? 40 : 0, after: 40, line: 276 },
        indent: style.indent ? { left: style.indent, hanging: 227 } : undefined,
      })
  );
}

function table(rows: { cells: string[]; head?: boolean }[], widths: number[], borderless = false): Table {
  const total = widths.reduce((a, b) => a + b, 0);
  const cols = widths.map((w) => Math.round((w / total) * CONTENT));
  return new Table({
    width: { size: CONTENT, type: WidthType.DXA },
    columnWidths: cols,
    borders: borderless ? NO_BORDERS : undefined,
    rows: rows.map(
      (r) =>
        new TableRow({
          tableHeader: r.head,
          children: r.cells.map(
            (c, i) =>
              new TableCell({
                width: { size: cols[i], type: WidthType.DXA },
                margins: borderless ? undefined : { top: 40, bottom: 40, left: 100, right: 100 },
                children: paragraphs(c, r.head ? { bold: true, center: true } : {}),
              })
          ),
        })
    ),
  });
}

function blockToDocx(b: PlanBlock): (Paragraph | Table)[] {
  switch (b.k) {
    case "meta":
      return [table([{ cells: [b.left, b.right] }], [50, 50], true), ...paragraphs("")];
    case "title":
      return paragraphs(b.text, { bold: true, center: true, size: 30 });
    case "center":
      return paragraphs(b.text, { center: true });
    case "h1":
      return paragraphs(b.text, { bold: true, before: 200, keepNext: true });
    case "h2":
      return paragraphs(b.text, { bold: true, before: 160, keepNext: true });
    case "p":
      return b.text.trim() ? paragraphs(b.text) : [];
    case "list":
      return b.items.flatMap((x) => paragraphs(`- ${x}`, { indent: 454 }));
    case "table":
      return [
        table([{ cells: b.head, head: true }, ...b.rows.map((cells) => ({ cells }))], b.widths),
        new Paragraph({ children: [], spacing: { before: 0, after: 60 } }),
      ];
  }
}

export async function buildPlanDocx(lessons: LessonPlan[], credit: string): Promise<Blob> {
  const footer = new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ size: 20, children: [`${credit}  |  Trang `, PageNumber.CURRENT] })],
      }),
    ],
  });
  const sections: ISectionOptions[] = lessons.map((l) => ({
    properties: { page: { size: PAGE, margin: MARGIN } },
    footers: { default: footer },
    children: l.blocks.flatMap(blockToDocx),
  }));
  return Packer.toBlob(
    new Document({
      styles: { default: { document: { run: { font: "Times New Roman", size: SIZE } } } },
      sections,
    })
  );
}
