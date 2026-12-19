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

/** Hai nhân vật nói chuyện; bong bóng nét đứt là chỗ học sinh phải điền. */
function SpeechBubbleComicCard({ bubble }: { bubble: SpeechBubbleVisual }) {
  const sides = [
    {
      name: bubble.speakerLeft,
      text: bubble.bubbleLeft,
      blank: bubble.blankSide === "left",
      faceRight: true,
    },
    ...(bubble.speakerRight
      ? [
          {
            name: bubble.speakerRight,
            text: bubble.bubbleRight,
            blank: bubble.blankSide === "right",
            faceRight: false,
          },
        ]
      : []),
  ];

  return (
    <div className="flex gap-2 select-none">
      {sides.map(({ name, text, blank, faceRight }, i) => {
        const portrait = resolveCharacterPortrait(name);
        return (
          <div key={i} className="flex-1 min-w-0 flex flex-col justify-end items-center">
            <div
              className={`w-full min-h-10 px-2 py-1.5 rounded-2xl flex items-center justify-center text-center text-[12.5px] font-semibold leading-tight ${
                blank
                  ? "border-2 border-dashed border-brand text-brand"
                  : "bg-brand-soft text-ink"
              }`}
            >
              {blank ? ((text || "").trim().endsWith("?") ? "?" : "\u00a0") : text}
            </div>
            <div
              className={`w-0 h-0 border-x-[7px] border-x-transparent border-t-[8px] ${
                blank ? "border-t-brand" : "border-t-brand-soft"
              }`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portrait.url}
              alt=""
              className={`w-20 h-20 object-contain ${
                portrait.facesRightByDefault === faceRight ? "" : "-scale-x-100"
              }`}
            />
            <span className="text-[12px] font-bold">{name}</span>
          </div>
        );
      })}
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
