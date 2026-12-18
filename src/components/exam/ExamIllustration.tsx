"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import {
  buildVocabSvg,
  resolveCharacterPortrait,
  resolveStaticCartoonWebpUrl,
  svgToDataUri,
} from "@/lib/media/svg-clipart";
import type { QuestionItem, SpeechBubbleVisual } from "@/types/exam";

interface ExamIllustrationProps {
  item: QuestionItem;
  sizeClass?: string;
  editMode?: boolean;
  onRequestComfyRender?: (item: QuestionItem) => void;
}

function SpeechBubbleComicCard({ bubble }: { bubble: SpeechBubbleVisual }) {
  const leftChar = resolveCharacterPortrait(bubble.speakerLeft);
  const rightChar = bubble.speakerRight
    ? resolveCharacterPortrait(bubble.speakerRight)
    : null;

  const flipLeft = !leftChar.facesRightByDefault;
  const flipRight = rightChar ? rightChar.facesRightByDefault : false;

  const leftIsBlank = bubble.blankSide === "left";
  const rightIsBlank = bubble.blankSide === "right";
  const leftIsQuestion = (bubble.bubbleLeft || "").trim().endsWith("?");
  const rightIsQuestion = (bubble.bubbleRight || "").trim().endsWith("?");

  return (
    <div className="w-52 bg-white border border-slate-200 rounded-2xl px-2 pt-2 pb-1.5 shadow-2xs select-none">
      {/* Top Speech Bubbles Row */}
      <div className={`grid ${rightChar ? "grid-cols-2" : "grid-cols-1"} gap-1.5 items-end mb-0.5`}>
        {/* Left Bubble */}
        <div className="relative flex flex-col items-center">
          <div
            className={`w-full min-h-[30px] px-1.5 py-1 rounded-xl flex items-center justify-center text-center leading-tight ${
              leftIsBlank
                ? "border-[1.8px] border-dashed border-blue-500 bg-blue-50/70 text-blue-600 font-black text-[10.5px]"
                : "border-[1.6px] border-slate-600 bg-white text-slate-900 font-extrabold text-[9.5px]"
            }`}
          >
            {leftIsBlank
              ? leftIsQuestion
                ? "______ ?"
                : "________"
              : bubble.bubbleLeft}
          </div>
          <div
            className={`w-2 h-2 rotate-45 -mt-1 bg-white border-r-[1.6px] border-b-[1.6px] ${
              leftIsBlank
                ? "border-blue-500 bg-blue-50"
                : "border-slate-600 bg-white"
            }`}
          />
        </div>

        {/* Right Bubble */}
        {rightChar && (
          <div className="relative flex flex-col items-center">
            <div
              className={`w-full min-h-[30px] px-1.5 py-1 rounded-xl flex items-center justify-center text-center leading-tight ${
                rightIsBlank
                  ? "border-[1.8px] border-dashed border-blue-500 bg-blue-50/70 text-blue-600 font-black text-[10.5px]"
                  : "border-[1.6px] border-slate-600 bg-white text-slate-900 font-extrabold text-[9.5px]"
              }`}
            >
              {rightIsBlank
                ? rightIsQuestion
                  ? "______ ?"
                  : "________"
                : bubble.bubbleRight}
            </div>
            <div
              className={`w-2 h-2 rotate-45 -mt-1 border-r-[1.6px] border-b-[1.6px] ${
                rightIsBlank
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-600 bg-white"
              }`}
            />
          </div>
        )}
      </div>

      {/* Bottom 2D Cartoon Characters Row */}
      <div className={`grid ${rightChar ? "grid-cols-2" : "grid-cols-1"} gap-1 items-end`}>
        <div className="flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={leftChar.url}
            alt={bubble.speakerLeft}
            className={`w-16 h-16 object-contain mix-blend-multiply ${
              flipLeft ? "-scale-x-100" : ""
            }`}
          />
          <span className="-mt-1 px-2 py-0.2 rounded-full bg-indigo-50 border border-indigo-200 text-[8.5px] font-extrabold text-indigo-900 leading-tight">
            {bubble.speakerLeft}
          </span>
        </div>

        {rightChar && (
          <div className="flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={rightChar.url}
              alt={bubble.speakerRight}
              className={`w-16 h-16 object-contain mix-blend-multiply ${
                flipRight ? "-scale-x-100" : ""
              }`}
            />
            <span className="-mt-1 px-2 py-0.2 rounded-full bg-pink-50 border border-pink-200 text-[8.5px] font-extrabold text-pink-900 leading-tight">
              {bubble.speakerRight}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function ExamIllustration({
  item,
  sizeClass = "w-20 h-20",
  editMode = false,
  onRequestComfyRender,
}: ExamIllustrationProps) {
  if (!item.imageUrl && item.speechBubble) {
    return <SpeechBubbleComicCard bubble={item.speechBubble} />;
  }

  let src = "";
  if (item.imageUrl) {
    src = item.imageUrl;
  } else if (item.visualKey) {
    const preRenderedCartoon = resolveStaticCartoonWebpUrl(item.visualKey);
    src = preRenderedCartoon || svgToDataUri(buildVocabSvg(item.visualKey));
  }

  if (!src) return null;

  return (
    <div
      className={`relative inline-flex items-center justify-center group select-none ${sizeClass}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="illustration"
        className="w-full h-full object-contain rounded-xl"
      />
      {editMode && onRequestComfyRender && item.visualKey && (
        <button
          type="button"
          onClick={() => onRequestComfyRender(item)}
          title="Vẽ lại tranh này bằng ComfyUI Local (RTX 4070)"
          className="no-print opacity-0 group-hover:opacity-100 transition-opacity absolute -top-1.5 -right-1.5 bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full shadow flex items-center gap-0.5 cursor-pointer"
        >
          <Sparkles className="w-2.5 h-2.5" />
          AI
        </button>
      )}
    </div>
  );
}
