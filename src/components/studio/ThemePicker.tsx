"use client";

import React, { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { EXAM_THEMES, getExamTheme, type ExamTheme } from "@/lib/exam-themes";
import type { ExamThemeId } from "@/types/exam";

/** Hình thu nhỏ của tờ đề: vẽ đúng cách sắp đầu đề và khung bài của mẫu. */
function ThemeThumb({ theme: t }: { theme: ExamTheme }) {
  const c = (i: number) => t.badges[i % t.badges.length];
  const band = `#${t.word.band}`;
  const brand = `#${t.word.brand}`;
  const accent = `#${t.word.accent}`;
  const ink = "#16204a";
  const bar = (x: number, y: number, w: number, h: number, fill: string, r = 0) => (
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
  );
  const text = (x: number, y: number, w: number) => (
    <g fill="#c3c9d6">
      <rect x={x} y={y} width={w} height="2" />
      <rect x={x} y={y + 5} width={w * 0.8} height="2" />
      <rect x={x} y={y + 10} width={w * 0.92} height="2" />
    </g>
  );
  const rows = [42, 69];

  let head: React.ReactNode;
  let body: (y: number, i: number) => React.ReactNode;
  switch (t.layout) {
    case "official":
      head = (
        <>
          {bar(9, 8, 20, 2.5, ink)}
          {bar(12, 13, 14, 2, ink)}
          {bar(37, 8, 34, 3.5, ink)}
          {bar(42, 14, 24, 2, ink)}
          <path d="M8 21.5H72V36.5H8ZM28 21.5V36.5M8 26.5H72" fill="none" stroke={ink} />
        </>
      );
      body = (y) => (
        <>
          {bar(8, y, 32, 3, ink)}
          {text(8, y + 7, 62)}
        </>
      );
      break;
    case "international":
      head = (
        <>
          {bar(8, 7, 64, 3, brand)}
          {bar(8, 14, 34, 5, ink)}
          {bar(58, 14, 14, 4, brand)}
          <path d="M8 25H72V36H8ZM40 25V36M51 25V36M62 25V36" fill="none" stroke={ink} />
        </>
      );
      body = (y) => (
        <>
          {bar(8, y - 1, 64, 1, ink)}
          {bar(32, y + 2, 16, 3.5, brand)}
          {text(8, y + 9, 62)}
        </>
      );
      break;
    case "storybook":
      head = (
        <>
          {bar(8, 7, 64, 22, "#cfeaf8", 5)}
          <path d="M8 24C22 18 36 22 48 25S66 24 72 20V25Q72 29 67 29H13Q8 29 8 25Z" fill="#8bc97c" />
          <circle cx="16" cy="19" r="4" fill="#f0a04b" />
          <circle cx="64" cy="19" r="4" fill="#a9724a" />
          {bar(26, 12, 28, 4, ink, 1)}
          <rect x="8" y="32" width="64" height="5" rx="2.5" fill="none" stroke={brand} strokeDasharray="2 1.5" />
        </>
      );
      body = (y, i) => (
        <>
          <rect x="8" y={y + 1} width="64" height="22" rx="4" fill="none" stroke={c(i)} strokeWidth="1.3" strokeDasharray="3 2" />
          <circle cx="14" cy={y + 2} r="4" fill={c(i)} />
          {bar(21, y + 4, 26, 3, c(i))}
          {text(13, y + 10, 54)}
        </>
      );
      break;
    case "tabs":
      head = (
        <>
          {bar(8, 7, 44, 21, brand, 3)}
          {bar(13, 13, 30, 4, "#fff")}
          {bar(13, 20, 20, 2, "#fff")}
          {bar(54, 7, 18, 12, band, 3)}
          <rect x="54.7" y="21.7" width="16.6" height="5.6" rx="2" fill="none" stroke={brand} strokeWidth="1.3" />
          {bar(8, 34, 64, 1, "#9aa5c4")}
        </>
      );
      body = (y, i) => (
        <>
          <path d={`M8 ${y + 6}V${y + 1}Q8 ${y - 1} 10 ${y - 1}H40Q42 ${y - 1} 42 ${y + 1}V${y + 6}Z`} fill={c(i)} />
          {bar(12, y + 1.5, 24, 2, "#fff")}
          <rect x="8.7" y={y + 6} width="62.6" height="17" fill="none" stroke={c(i)} strokeWidth="1.4" />
          {text(13, y + 9, 54)}
        </>
      );
      break;
    case "chalkboard":
      head = (
        <>
          {bar(8, 7, 64, 23, "#b47a3c", 2)}
          {bar(10.5, 9.5, 59, 18, "#1f4a3d")}
          <path d="M15 17Q22 12 28 16T44 15" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          {bar(15, 21.5, 20, 1.8, "#ffe08a")}
          <rect x="55" y="12" width="11" height="11" fill="#fff" transform="rotate(6 60 17)" />
          {bar(8, 35, 64, 1, "#9aa5c4")}
        </>
      );
      body = (y) => (
        <>
          {bar(8, y - 1, 38, 6, "#1f4a3d", 1)}
          {bar(8, y + 5, 38, 1.5, "#b47a3c")}
          {bar(11, y + 1, 3, 2.5, "#ffe08a")}
          {bar(17, y + 1, 24, 2.2, "#fff")}
          {text(8, y + 10, 62)}
        </>
      );
      break;
    case "toeic":
      head = (
        <>
          {bar(8, 7, 20, 13, "#111")}
          {bar(12, 12, 12, 3, "#fff")}
          {bar(32, 9.5, 36, 4, "#111")}
          {bar(32, 16, 22, 2, "#111")}
          <path d="M8 6.5H72M8 20.5H72" stroke="#111" />
          {bar(8, 26, 64, 1, "#9a9a9a")}
          {bar(24, 31, 32, 4, "#111")}
          {bar(8, 37.5, 64, 1, "#111")}
        </>
      );
      body = (y) => (
        <>
          {bar(8, y, 16, 4, "#111")}
          {bar(27, y + 1, 26, 2, "#111")}
          {text(8, y + 8, 28)}
          {text(44, y + 8, 28)}
          {bar(39.7, y + 7, 0.8, 14, "#8a8a8a")}
        </>
      );
      break;
    case "ielts":
      head = (
        <>
          <path d="M22 7H47V12H22ZM52 7H60V12H52ZM64 7H72V12H64Z" fill="none" stroke={ink} strokeWidth=".8" />
          {bar(8, 9, 11, 2, ink)}
          {bar(8, 17, 42, 5, ink)}
          {bar(58, 18, 14, 3, brand)}
          {bar(8, 25, 64, 1.8, brand)}
          {text(8, 30, 40)}
          <rect x="58.5" y="30" width="13" height="9" fill="none" stroke={ink} strokeWidth=".8" />
        </>
      );
      body = (y) => (
        <>
          {bar(8, y + 1, 64, 6, band)}
          {bar(8, y + 1, 1.8, 6, brand)}
          {bar(13, y + 3, 14, 2.2, ink)}
          {bar(30, y + 3, 18, 2.2, "#8b8b8b")}
          {text(8, y + 11, 62)}
        </>
      );
      break;
    default:
      head = (
        <>
          <rect
            x="8.5"
            y="7.5"
            width="63"
            height="19"
            rx="4"
            fill={band}
          />
          {bar(14, 12, 32, 4.5, ink)}
          {bar(14, 20, 22, 2, ink)}
          {bar(8, 34, 64, 1, "#9aa5c4")}
        </>
      );
      body = (y, i) => (
        <>
          <rect
            x="8.5"
            y={y - 0.5}
            width="7"
            height="7"
            rx="1.8"
            fill={c(i)}
            stroke={c(i)}
          />
          {bar(19, y + 1.5, 28, 3, ink)}
          {text(8, y + 10, 62)}
        </>
      );
  }

  return (
    <svg viewBox="0 0 80 98" className="block w-full rounded-md border border-ink/15 bg-white" aria-hidden>
      {head}
      {rows.map((y, i) => (
        <g key={y}>{body(y, i)}</g>
      ))}
    </svg>
  );
}

export function ThemePicker({
  value,
  defaultId,
  onChange,
  onSetDefault,
}: {
  value: ExamThemeId;
  /** Mẫu dùng sẵn cho đề mới mỗi lần mở app */
  defaultId: ExamThemeId;
  onChange: (id: ExamThemeId) => void;
  onSetDefault: (id: ExamThemeId) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = getExamTheme(value);
  const isDefault = current.id === defaultId;
  return (
    <div className="space-y-1.5">
      <div className="font-semibold">Mẫu đề</div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="theme-options"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-2 rounded-2xl border border-line bg-white text-left hover:border-brand transition cursor-pointer"
      >
        <span className="w-9 shrink-0">
          <ThemeThumb theme={current} />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-semibold leading-tight">
            {current.label}
            {isDefault && <span className="font-normal text-ink/65"> (mặc định)</span>}
          </span>
          <span className="block text-[13px] text-ink/65 leading-snug">{current.hint}</span>
        </span>
        <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div id="theme-options" className="space-y-2">
          <div role="radiogroup" aria-label="Mẫu đề" className="grid grid-cols-4 gap-1.5">
            {EXAM_THEMES.map((t) => {
              const on = current.id === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  title={t.hint}
                  onClick={() => onChange(t.id)}
                  className={`p-1 rounded-xl border-2 transition cursor-pointer flex flex-col ${
                    on ? "border-brand bg-brand-soft" : "border-transparent hover:border-ink/25"
                  }`}
                >
                  <ThemeThumb theme={t} />
                  <span className="mt-1 w-full text-center font-semibold text-[12px] leading-tight">
                    {t.label}
                  </span>
                  {t.id === defaultId && (
                    <span className="w-full text-center text-[11px] leading-tight text-ink/65">Mặc định</span>
                  )}
                </button>
              );
            })}
          </div>
          {isDefault ? (
            <p className="flex items-center gap-1.5 text-[13px] text-ink/65">
              <Check className="w-4 h-4 shrink-0" />
              Đề mới sẽ dùng sẵn mẫu {current.label}.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => onSetDefault(current.id)}
              className="w-full px-4 min-h-11 rounded-full border border-brand text-brand font-semibold hover:bg-brand-soft transition cursor-pointer"
            >
              Đặt {current.label} làm mặc định
            </button>
          )}
        </div>
      )}
    </div>
  );
}
