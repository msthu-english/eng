"use client";

import React from "react";
import { elementToMarkup, markupToHtml } from "@/lib/lesson-plan/markup";
import type { LessonPlan, PlanBlock } from "@/types/lesson-plan";

/** Số khối đầu trang lấy từ ô nhập bên trái, không sửa trực tiếp trên trang. */
export const HEADER_BLOCKS = 5;

type OnCommit = ((text: string) => void) | undefined;

function Editable({
  as: Tag,
  text,
  onCommit,
  className = "",
}: {
  as: "p" | "h2" | "h3" | "li" | "td" | "div";
  text: string;
  onCommit?: OnCommit;
  className?: string;
}) {
  return (
    <Tag
      className={`${className} ${onCommit ? "plan-editable" : ""}`}
      contentEditable={!!onCommit}
      suppressContentEditableWarning
      dangerouslySetInnerHTML={{ __html: markupToHtml(text) }}
      onPaste={(e: React.ClipboardEvent) => {
        e.preventDefault();
        document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
      }}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        const next = elementToMarkup(e.currentTarget);
        if (onCommit && next !== text) onCommit(next);
      }}
    />
  );
}

function Block({ block, onChange }: { block: PlanBlock; onChange?: (next: PlanBlock | null) => void }) {
  switch (block.k) {
    case "meta":
      return (
        <div className="grid grid-cols-2 gap-6 mb-3">
          <Editable as="div" text={block.left} />
          <Editable as="div" text={block.right} />
        </div>
      );
    case "list":
      return (
        <ul className="list-['-_'] pl-6">
          {block.items.map((item, i) => (
            <Editable
              key={i}
              as="li"
              text={item}
              onCommit={
                onChange &&
                ((t) => {
                  // Xuống dòng là thêm ý, xóa hết chữ là bỏ ý
                  const items = [...block.items];
                  items.splice(i, 1, ...t.split("\n").map((x) => x.trim()).filter(Boolean));
                  onChange(items.length ? { ...block, items } : null);
                })
              }
            />
          ))}
        </ul>
      );
    case "table":
      return (
        <table className="w-full border-collapse my-2">
          <colgroup>
            {block.widths.map((w, i) => (
              <col key={i} style={{ width: `${w}%` }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {block.head.map((h) => (
                <th key={h} className="border border-black px-2 py-1 font-bold text-center">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <Editable
                    key={c}
                    as="td"
                    text={cell}
                    className="border border-black px-2 py-1 align-top"
                    onCommit={
                      onChange &&
                      ((t) => {
                        const rows = block.rows.map((x) => [...x]);
                        rows[r][c] = t;
                        const left = rows.filter((x) => x.some((y) => y.trim()));
                        onChange(left.length ? { ...block, rows: left } : null);
                      })
                    }
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    default: {
      const look = {
        title: ["p", "text-center font-bold text-[15pt]"],
        center: ["p", "text-center"],
        h1: ["h2", "font-bold mt-4 break-after-avoid"],
        h2: ["h3", "font-bold mt-3 break-after-avoid"],
        p: ["p", ""],
      } as const;
      const [as, className] = look[block.k];
      return (
        <Editable
          as={as}
          className={`${className} my-0.5`}
          text={block.text}
          onCommit={onChange && ((t) => onChange(t.trim() ? { ...block, text: t } : null))}
        />
      );
    }
  }
}

export function LessonPlanPaper({
  lesson,
  credit,
  editing,
  breakBefore,
  onChange,
}: {
  lesson: LessonPlan;
  credit: string;
  editing: boolean;
  breakBefore: boolean;
  onChange: (blocks: PlanBlock[]) => void;
}) {
  return (
    <article
      className={`a4-page plan-page ${breakBefore ? "force-break mt-6" : ""}`}
      aria-label={lesson.label}
    >
      {lesson.blocks.map((b, i) => (
        <Block
          key={`${lesson.id}-${i}`}
          block={b}
          onChange={
            editing && i >= HEADER_BLOCKS
              ? (next) => onChange(lesson.blocks.flatMap((x, j) => (j === i ? (next ? [next] : []) : [x])))
              : undefined
          }
        />
      ))}
      <p className="mt-6 text-right text-[10pt]">{credit}</p>
    </article>
  );
}
