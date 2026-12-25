"use client";

import React from "react";
import { Clock } from "lucide-react";
import { badgeStyle, getExamTheme, themeColor, type PaperLayout } from "@/lib/exam-themes";

/** Các mảnh đã dựng sẵn (có thể sửa trực tiếp); mỗi bố cục chỉ sắp xếp lại. */
export interface PaperHeaderParts {
  layout: PaperLayout;
  title: React.ReactNode;
  /** Tựa đề dạng chữ, không có khi đang sửa đề */
  titleText?: string;
  subtitle: React.ReactNode;
  school: React.ReactNode;
  credit: React.ReactNode;
  showCorner: boolean;
  /** Đề cương: không mã đề, thời gian, ô tên, ô điểm */
  isOutline: boolean;
  variant: string;
  minutes: number;
  showScore: boolean;
  total: number;
  qr: string;
}

function Line({ className = "" }: { className?: string }) {
  return <span className={`block border-b-[1.5px] border-ink/40 h-6 ${className}`} />;
}

function Fields({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div className={`flex items-end gap-5 font-semibold ${className}`}>
      {(
        [
          ["Name", "flex-[3]"],
          ["Class", "flex-1"],
          ["Date", "flex-1"],
        ] as const
      ).map(([label, width]) => (
        <div key={label} className={`${width} flex items-end gap-2`}>
          {label}
          <Line className="flex-1" />
        </div>
      ))}
      {children}
    </div>
  );
}

function Qr({ src }: { src: string }) {
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="Mã QR file nghe" className="w-16 h-16 rounded-lg shrink-0" />;
}

function Minutes({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap ${className}`}>
      <Clock className="w-4 h-4" />
      {value} minutes
    </span>
  );
}

function CornerRow({ p }: { p: PaperHeaderParts }) {
  if (!p.showCorner) return null;
  return (
    <div className="flex justify-between items-baseline gap-4 mb-2">
      <span className="font-semibold">{p.school}</span>
      <span className="font-display font-bold text-brand text-[15px]">{p.credit}</span>
    </div>
  );
}

function ClassicHeader(p: PaperHeaderParts) {
  return (
    <header className="avoid-break">
      <CornerRow p={p} />
      <div className="paper-band rounded-3xl bg-sun flex items-center gap-4 px-5 py-3.5">
        <div className={`flex-1 min-w-0 ${p.isOutline ? "text-center" : ""}`}>
          <h1 className="font-display font-extrabold text-[27px] leading-[1.1]">{p.title}</h1>
          <p className="font-semibold text-[14px] mt-0.5">{p.subtitle}</p>
        </div>
        <div className="shrink-0 flex items-center gap-3">
          {!p.isOutline && (
            <div className="text-right font-semibold">
              <div className="font-display font-bold text-[17px] leading-tight">{p.variant}</div>
              <Minutes value={p.minutes} />
            </div>
          )}
          <Qr src={p.qr} />
        </div>
      </div>
      {!p.isOutline && (
        <Fields className="mt-3">
          {p.showScore && (
            <div className="flex items-center gap-2 rounded-xl border-2 border-brand px-3 py-1 text-brand">
              Score <span className="inline-block w-10" /> / {p.total}
            </div>
          )}
        </Fields>
      )}
    </header>
  );
}

/** Đề nhà trường: hai cột tên trường và tên đề, bên dưới là khung điểm và lời phê. */
function OfficialHeader(p: PaperHeaderParts) {
  return (
    <header className="avoid-break">
      <div className="grid grid-cols-[2fr_3fr] gap-6 text-center items-start">
        <div>
          <div className="font-bold text-[14px] uppercase">{p.school}</div>
          {p.showCorner && <div className="font-bold">{p.credit}</div>}
          <div className="w-20 mx-auto border-b border-ink mt-1.5" />
          {!p.isOutline && <div className="mt-1.5 font-bold">{p.variant}</div>}
        </div>
        <div>
          <h1 className="font-bold text-[21px] leading-tight uppercase">{p.title}</h1>
          <p className="font-bold text-[14px] mt-0.5">{p.subtitle}</p>
          {!p.isOutline && <p className="italic">Time allowed: {p.minutes} minutes</p>}
        </div>
      </div>
      {!p.isOutline && (
        <>
          <Fields className="mt-3" />
          <div className="flex border border-ink mt-3 text-center font-bold">
            {p.showScore && (
              <div className="w-36 border-r border-ink">
                <div className="border-b border-ink py-1">Score</div>
                <div className="h-14 flex items-end justify-end px-2 pb-1 font-normal">/ {p.total}</div>
              </div>
            )}
            <div className="flex-1">
              <div className="border-b border-ink py-1">Teacher&apos;s comments</div>
              <div className="h-14" />
            </div>
            {p.qr && (
              <div className="border-l border-ink p-1.5 flex items-center">
                <Qr src={p.qr} />
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
}

/** Đề thi quốc tế: tựa lớn bên trái, bảng thông tin thí sinh chia ô. */
function InternationalHeader(p: PaperHeaderParts) {
  const cell = "border-ink px-2.5 pt-1 pb-1.5 h-13 text-[11px] font-semibold text-ink/75";
  return (
    <header className="avoid-break">
      <CornerRow p={p} />
      <div className="flex items-end gap-5 border-t-[6px] border-brand pt-3">
        <div className="flex-1 min-w-0">
          <h1 className="font-extrabold text-[32px] leading-[1.05]">{p.title}</h1>
          <p className="font-semibold text-[15px] mt-1.5">{p.subtitle}</p>
        </div>
        {!p.isOutline && (
          <div className="shrink-0 text-right">
            <div className="font-extrabold text-[20px] text-brand leading-tight">{p.variant}</div>
            <div className="font-semibold">Time: {p.minutes} minutes</div>
          </div>
        )}
        <Qr src={p.qr} />
      </div>
      {!p.isOutline && (
        <div className="grid grid-cols-[3fr_1fr_1fr_1fr] border-2 border-ink mt-4">
          <div className={cell}>Candidate name</div>
          <div className={`${cell} border-l`}>Class</div>
          <div className={`${cell} border-l`}>Date</div>
          <div className={`${cell} border-l flex flex-col justify-between bg-brand-soft`}>
            {p.showScore && (
              <>
                Score
                <span className="self-end text-[14px] font-bold text-ink">/ {p.total}</span>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

/** Truyện tranh: hai bạn thú đứng trên đồi hai bên tựa đề. */
function StorybookHeader(p: PaperHeaderParts) {
  const prefix =
    typeof window !== "undefined" && window.location.pathname.startsWith("/eng") ? "/eng" : "";
  const pet = (name: string, side: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${prefix}/illustrations/${name}.webp`}
      alt=""
      className={`absolute bottom-1 ${side} w-24 h-24 object-contain mix-blend-multiply`}
    />
  );
  return (
    <header className="avoid-break">
      <CornerRow p={p} />
      <div className="relative overflow-hidden rounded-[28px] bg-[#cfeaf8] px-32 pt-3 pb-7 min-h-28 text-center">
        <svg
          viewBox="0 0 740 60"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-12"
          aria-hidden
        >
          <path d="M0 26C120-6 220 8 330 30S600 50 740 12V60H0Z" fill="#a9d99a" />
          <path d="M0 46C160 24 300 44 440 48S660 44 740 34V60H0Z" fill="#8bc97c" />
        </svg>
        {pet("kitten", "left-5")}
        {pet("dog", "right-5")}
        <h1 className="relative font-display font-extrabold text-[30px] leading-[1.05]">{p.title}</h1>
        <p className="relative font-semibold text-[14px] mt-1">{p.subtitle}</p>
        {!p.isOutline && (
          <p className="relative font-semibold flex justify-center gap-3 mt-0.5">
            <span className="font-display font-bold">{p.variant}</span>
            <Minutes value={p.minutes} />
          </p>
        )}
      </div>
      {(!p.isOutline || p.qr) && (
        <div className="flex items-center gap-4 mt-3">
          {!p.isOutline && (
            <div className="flex-1 rounded-2xl border-2 border-dashed border-brand/50 px-4 pt-1.5 pb-3">
              <Fields />
            </div>
          )}
          {!p.isOutline && p.showScore && (
            <div className="relative shrink-0 w-20 h-19">
              <svg viewBox="0 0 80 76" className="absolute inset-0 w-full h-full" aria-hidden>
                <path
                  d="M40 4 51 27 76 30 58 47 62 72 40 60 18 72 22 47 4 30 29 27Z"
                  fill="#fff6d6"
                  stroke="#d99a00"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute inset-x-0 bottom-4 text-center font-bold">/ {p.total}</span>
            </div>
          )}
          <Qr src={p.qr} />
        </div>
      )}
    </header>
  );
}

/** Thẻ màu: tựa đề một bên, cột thông tin một bên. */
function TabsHeader(p: PaperHeaderParts) {
  return (
    <header className="avoid-break">
      <CornerRow p={p} />
      <div className="flex gap-2 items-stretch">
        <div className="on-dark flex-1 min-w-0 rounded-2xl bg-brand text-white px-6 py-5 flex flex-col justify-center">
          <h1 className="font-display font-extrabold text-[30px] leading-[1.05]">{p.title}</h1>
          <p className="font-semibold text-[14px] mt-1">{p.subtitle}</p>
        </div>
        {!p.isOutline && (
          <div className="w-44 shrink-0 flex flex-col gap-2 font-semibold">
            <div className="flex-1 rounded-2xl bg-sun px-4 py-2 flex flex-col justify-center">
              <span className="font-display font-bold text-[17px] leading-tight">{p.variant}</span>
              <Minutes value={p.minutes} />
            </div>
            {p.showScore && (
              <div className="rounded-2xl border-2 border-brand text-brand px-4 py-2 flex justify-between">
                <span>Score</span>
                <span>/ {p.total}</span>
              </div>
            )}
          </div>
        )}
        {p.qr && (
          <div className="flex items-center">
            <Qr src={p.qr} />
          </div>
        )}
      </div>
      {!p.isOutline && <Fields className="mt-3" />}
    </header>
  );
}

/** Chữ viết tay toàn chữ hoa rất khó đọc: đổi về chữ thường, hoa đầu câu. */
function handwritten(text: string): string {
  if (text !== text.toUpperCase()) return text;
  const lower = text.toLowerCase().replace(/english/g, "English").replace("tiếng anh", "tiếng Anh");
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/** Bảng đen: tựa viết phấn trên bảng, ô điểm là tờ giấy ghim. */
function ChalkboardHeader(p: PaperHeaderParts) {
  return (
    <header className="avoid-break">
      <CornerRow p={p} />
      <div className="on-dark rounded-xl border-[9px] border-[#b47a3c] bg-[#1f4a3d] text-white px-6 py-4 flex items-center gap-5">
        <div className={`flex-1 min-w-0 ${p.isOutline ? "text-center" : ""}`}>
          <h1 className="font-script font-bold text-[40px] leading-[1.1]">
            {p.titleText ? handwritten(p.titleText) : p.title}
          </h1>
          <p className="font-semibold text-[14px] mt-1">{p.subtitle}</p>
          {!p.isOutline && (
            <p className="flex gap-4 font-semibold mt-1 text-[#ffe08a]">
              <span>{p.variant}</span>
              <Minutes value={p.minutes} />
            </p>
          )}
        </div>
        {!p.isOutline && p.showScore && (
          <div className="relative shrink-0 rotate-3 w-24 h-22 bg-white text-ink font-bold px-2.5 pt-3.5 pb-1.5 flex flex-col justify-between">
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#d93a26]" />
            <span>Score</span>
            <span className="self-end">/ {p.total}</span>
          </div>
        )}
        <Qr src={p.qr} />
      </div>
      {!p.isOutline && <Fields className="mt-3" />}
    </header>
  );
}

/** Kiểu TOEIC: ô đen ghi số đề, tựa đề, dòng thông tin thí sinh và lời dặn chung. */
function ToeicHeader(p: PaperHeaderParts) {
  return (
    <header className="avoid-break">
      <CornerRow p={p} />
      <div className="flex items-stretch border-y-2 border-ink">
        {!p.isOutline && (
          <div className="shrink-0 bg-ink text-white px-6 py-3 flex items-center font-bold text-[26px] uppercase leading-none">
            {p.variant}
          </div>
        )}
        <div className={`flex-1 min-w-0 py-2.5 ${p.isOutline ? "text-center" : "px-5"}`}>
          <h1 className="font-bold text-[24px] leading-tight">{p.title}</h1>
          <p className="text-[14px]">{p.subtitle}</p>
        </div>
        {p.qr && (
          <div className="flex items-center py-1">
            <Qr src={p.qr} />
          </div>
        )}
      </div>
      {!p.isOutline && (
        <>
          <Fields className="mt-2">
            {p.showScore && (
              <div className="flex items-end gap-1.5">
                Score <Line className="w-12" /> / {p.total}
              </div>
            )}
          </Fields>
          <p className="mt-3">
            You will have {p.minutes} minutes to complete this test. Read the directions for each part
            carefully and write your answers on the test paper.
          </p>
        </>
      )}
    </header>
  );
}

/** Kiểu IELTS: ô thông tin thí sinh ở trên cùng, tựa lớn, khung dặn thí sinh. */
function IeltsHeader(p: PaperHeaderParts) {
  const box = (label: string, width: string) => (
    <div key={label} className={`${width} flex items-end gap-2`}>
      <span className="pb-1">{label}</span>
      <span className="flex-1 h-8 border border-ink bg-white" />
    </div>
  );
  return (
    <header className="avoid-break">
      <CornerRow p={p} />
      {!p.isOutline && (
        <div className="flex gap-4 font-semibold mb-4">
          {box("Candidate name", "flex-[3]")}
          {box("Class", "flex-1")}
          {box("Date", "flex-1")}
        </div>
      )}
      <div className="flex items-end gap-5 border-b-[3px] border-brand pb-2.5">
        <div className="flex-1 min-w-0">
          <h1 className="font-bold text-[30px] leading-[1.15]">{p.title}</h1>
          <p className="text-[15px]">{p.subtitle}</p>
        </div>
        {!p.isOutline && (
          <div className="shrink-0 text-right">
            <div className="font-bold text-[18px] text-brand leading-tight">{p.variant}</div>
            <div>Time: {p.minutes} minutes</div>
          </div>
        )}
        <Qr src={p.qr} />
      </div>
      {!p.isOutline && (
        <div className="flex items-start gap-6 mt-3">
          <div className="flex-1">
            <div className="font-bold">INSTRUCTIONS TO CANDIDATES</div>
            <ul className="list-disc pl-5 mt-0.5">
              <li>Write your name and class in the boxes at the top of this page.</li>
              <li>Read the instructions for each section carefully.</li>
              <li>Answer all the questions. Write your answers on this question paper.</li>
            </ul>
          </div>
          {p.showScore && (
            <div className="shrink-0 w-28 border border-ink">
              <div className="bg-brand-soft border-b border-ink text-center font-bold py-0.5">Score</div>
              <div className="h-10 flex items-end justify-end px-2 pb-1">/ {p.total}</div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export function PaperHeader(p: PaperHeaderParts) {
  switch (p.layout) {
    case "official":
      return <OfficialHeader {...p} />;
    case "international":
      return <InternationalHeader {...p} />;
    case "storybook":
      return <StorybookHeader {...p} />;
    case "tabs":
      return <TabsHeader {...p} />;
    case "chalkboard":
      return <ChalkboardHeader {...p} />;
    case "toeic":
      return <ToeicHeader {...p} />;
    case "ielts":
      return <IeltsHeader {...p} />;
    default:
      return <ClassicHeader {...p} />;
  }
}

/** Khung một bài: số bài, tên bài, hướng dẫn và nội dung, sắp theo bố cục của mẫu đề. */
export function ExerciseFrame({
  themeId,
  number,
  title,
  instruction,
  audio,
  fill,
  partHeading,
  range,
  children,
}: {
  themeId?: string;
  number: number;
  title: React.ReactNode;
  instruction: string;
  audio: React.ReactNode;
  /** Bài nửa trang: khung cao bằng bài bên cạnh */
  fill: boolean;
  /** Kiểu TOEIC, IELTS: tên phần thi, đặt trên bài đầu tiên của phần */
  partHeading?: string;
  /** Kiểu IELTS: "Questions 1–5" */
  range?: string;
  children: React.ReactNode;
}) {
  const layout = getExamTheme(themeId).layout;
  const color = themeColor(themeId, number);
  const note = <p className="text-[12px] text-ink/70">{instruction}</p>;

  switch (layout) {
    case "official":
      return (
        <>
          <div className="flex items-start gap-3 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-[15px] leading-snug">
                <span className="underline underline-offset-2">Exercise {number}</span>. {title}
              </h3>
              <p className="italic">{instruction}</p>
            </div>
            {audio}
          </div>
          {children}
        </>
      );
    case "international":
      return (
        <div className="relative border-t-2 border-ink pt-2">
          <div className={`text-center mb-2 ${audio ? "px-16" : ""}`}>
            <h3 className="font-bold text-[15px] leading-tight flex flex-wrap items-baseline justify-center gap-x-2.5">
              <span className="font-extrabold text-[20px] text-brand">Part {number}</span>
              <span className="min-w-0">{title}</span>
            </h3>
            {note}
          </div>
          {audio && <div className="absolute right-0 top-1.5 no-print">{audio}</div>}
          {children}
        </div>
      );
    case "storybook":
      // Lề trên nằm trong khung ngoài, để số tròn không bị xén khi bài mở đầu trang in
      return (
        <div className={`pt-2 ${fill ? "flex-1 flex flex-col" : ""}`}>
          <div
            className={`paper-frame relative rounded-[22px] border-[2.5px] border-dashed px-3.5 pb-2.5 pt-2 ${
              fill ? "flex-1" : ""
            }`}
            style={{ borderColor: color }}
          >
            <span
              className="absolute -top-2.5 left-3 w-10 h-10 rounded-full border-[3px] border-white text-white font-display font-extrabold text-[21px] flex items-center justify-center"
              style={{ background: color }}
            >
              {number}
            </span>
            <div className="flex items-start gap-3 mb-2 pl-12">
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-extrabold text-[18px] leading-tight" style={{ color }}>
                  {title}
                </h3>
                {note}
              </div>
              {audio}
            </div>
            {children}
          </div>
        </div>
      );
    case "tabs":
      return (
        <>
          <div className="flex items-end gap-3">
            <h3
              className="on-dark min-w-0 rounded-t-xl text-white font-display font-bold text-[17px] leading-tight pl-3 pr-5 pt-1.5 pb-1 flex gap-2.5"
              style={{ background: color }}
            >
              <span className="font-extrabold">{number}</span>
              <span className="min-w-0">{title}</span>
            </h3>
            {audio && <div className="ml-auto h-7 flex items-center no-print">{audio}</div>}
          </div>
          <div
            className={`paper-frame rounded-b-xl rounded-tr-xl border-2 px-3.5 pt-2 pb-3 ${fill ? "flex-1" : ""}`}
            style={{ borderColor: color }}
          >
            <div className="mb-2">{note}</div>
            {children}
          </div>
        </>
      );
    case "chalkboard":
      return (
        <>
          <div className="flex items-start gap-3 mb-2.5">
            <div className="min-w-0 flex-1">
              <div className="on-dark inline-flex items-center gap-2.5 rounded-md bg-[#1f4a3d] border-b-4 border-[#b47a3c] text-white pl-2.5 pr-4 py-1 max-w-full">
                <span className="font-display font-extrabold text-[20px] leading-none text-[#ffe08a]">
                  {number}
                </span>
                <h3 className="font-display font-bold text-[17px] leading-tight min-w-0">{title}</h3>
              </div>
              <div className="mt-1">{note}</div>
            </div>
            {audio}
          </div>
          {children}
        </>
      );
    case "toeic":
      return (
        <>
          {partHeading && (
            <div className="text-center font-bold text-[21px] leading-tight border-b-2 border-ink pb-1 mb-3">
              {partHeading}
            </div>
          )}
          <div className="flex items-start gap-3 mb-2.5">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-[15px] leading-tight flex flex-wrap items-baseline gap-x-3">
                <span className="text-[19px]">PART {number}</span>
                <span className="min-w-0">{title}</span>
              </h3>
              <p className="mt-1">
                <strong>Directions:</strong> {instruction}
              </p>
            </div>
            {audio}
          </div>
          {children}
        </>
      );
    case "ielts":
      return (
        <>
          {partHeading && (
            <div className="font-bold text-[23px] leading-tight text-brand mb-2.5">{partHeading}</div>
          )}
          <div className="bg-brand-soft border-l-[5px] border-brand px-3 py-1.5 flex items-center gap-3 mb-2">
            <h3 className="flex-1 min-w-0 font-bold text-[15px] leading-tight flex flex-wrap items-baseline gap-x-3">
              <span>SECTION {number}</span>
              {range && <span className="font-normal">{range}</span>}
            </h3>
            {audio && <div className="h-5 flex items-center no-print">{audio}</div>}
          </div>
          <div className="mb-2.5">
            <div className="font-bold">{title}</div>
            <p className="italic">{instruction}</p>
          </div>
          {children}
        </>
      );
    default:
      return (
        <>
          <div className="flex items-start gap-3 mb-2.5">
            <span
              style={badgeStyle(themeId, number)}
              className="w-9 h-9 rounded-xl font-display font-extrabold text-[20px] flex items-center justify-center shrink-0"
            >
              {number}
            </span>
            <div className="flex-1 min-w-0 min-h-9 flex flex-col justify-center">
              <h3 className="font-display font-bold text-[17px] leading-tight">{title}</h3>
              {note}
            </div>
            {audio}
          </div>
          {children}
        </>
      );
  }
}
