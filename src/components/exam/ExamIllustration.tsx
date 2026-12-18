"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import {
  buildSpeechBubbleSvg,
  buildVocabSvg,
  resolveStaticCartoonWebpUrl,
  svgToDataUri,
} from "@/lib/media/svg-clipart";
import type { QuestionItem } from "@/types/exam";

interface ExamIllustrationProps {
  item: QuestionItem;
  sizeClass?: string;
  editMode?: boolean;
  onRequestComfyRender?: (item: QuestionItem) => void;
}

export function ExamIllustration({
  item,
  sizeClass = "w-20 h-20",
  editMode = false,
  onRequestComfyRender,
}: ExamIllustrationProps) {
  let src = "";
  let isWideBubble = false;

  if (item.imageUrl) {
    src = item.imageUrl;
  } else if (item.speechBubble) {
    src = svgToDataUri(buildSpeechBubbleSvg(item.speechBubble));
    isWideBubble = true;
  } else if (item.visualKey) {
    const preRenderedCartoon = resolveStaticCartoonWebpUrl(item.visualKey);
    src = preRenderedCartoon || svgToDataUri(buildVocabSvg(item.visualKey));
  }

  if (!src) return null;

  return (
    <div
      className={`relative inline-flex items-center justify-center group select-none ${
        isWideBubble ? "w-48 h-25" : sizeClass
      }`}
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
