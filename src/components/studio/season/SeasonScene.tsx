"use client";

import React from "react";
import {
  Flower2, Ghost, GraduationCap, MoonStar, School, Snowflake, Sparkles, Sun, type LucideIcon,
} from "lucide-react";
import { NoelGarland, NoelTree, rnd } from "@/components/studio/season/noel-art";
import { BAT, SEASON_ART } from "@/components/studio/season/season-art";
import type { SeasonId } from "@/lib/seasons";

export const SEASON_ICON: Record<SeasonId, LucideIcon> = {
  tet: Sparkles,
  women: Flower2,
  summer: Sun,
  school: School,
  midautumn: MoonStar,
  halloween: Ghost,
  teachers: GraduationCap,
  noel: Snowflake,
};

const petal = (fill: string) => <path d="M0 -10C7 -6 7 5 0 10C-7 5 -7 -6 0 -10Z" fill={fill} />;
const dot = (fill: string) => <circle r="5" fill={fill} />;
const letter = (text: string) => (
  <text textAnchor="middle" y="7" fontSize="21" fontWeight="700" fill="#fff" opacity="0.7">{text}</text>
);
const crystal = (
  <g fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round">
    {[0, 60, 120].map((a) => (
      <path key={a} d="M0-11V11M-3-9L0-6 3-9M-3 9L0 6 3 9" transform={`rotate(${a})`} />
    ))}
  </g>
);

/** Vật rơi trong nền: [hình, cỡ nhỏ nhất, cỡ lớn nhất]. */
const FALLING: Record<SeasonId, { count: number; up?: boolean; shapes: [React.ReactNode, number, number][] }> = {
  tet: { count: 34, shapes: [[petal("#ffd21f"), 9, 16], [petal("#ff9fbd"), 9, 15], [dot("#ffd257"), 4, 8]] },
  women: { count: 34, shapes: [[petal("#ec7ba0"), 10, 18], [petal("#ffffff"), 9, 16], [petal("#f7a8bf"), 9, 15]] },
  summer: {
    count: 26,
    up: true,
    shapes: [[<circle key="b" r="9" fill="#fff" fillOpacity="0.25" stroke="#fff" strokeWidth="1.8" />, 9, 24]],
  },
  school: { count: 26, shapes: ["A", "b", "C", "1", "2", "+"].map((t) => [letter(t), 16, 30]) },
  midautumn: {
    count: 42,
    shapes: [[<path key="s" d="M0 -11Q1.500 -1.500 11 0Q1.500 1.500 0 11Q-1.500 1.500 -11 0Q-1.500 -1.500 0 -11Z" fill="#ffe28a" />, 6, 15], [dot("#fff0c0"), 3, 6]],
  },
  halloween: { count: 26, shapes: [[<path key="b" d={BAT} fill="#8f6bb8" />, 14, 28], [dot("#ff9a3c"), 4, 7]] },
  teachers: { count: 30, shapes: [[petal("#f8c04a"), 9, 16], [petal("#f3835f"), 9, 15], [petal("#fff1dc"), 8, 14]] },
  noel: {
    count: 70,
    shapes: [[crystal, 14, 26], ...Array.from({ length: 5 }, (): [React.ReactNode, number, number] => [dot("#fff"), 7, 17])],
  },
};

const GROUND: Record<SeasonId, [string, string]> = {
  tet: ["#8e1a12", "#6b100b"],
  women: ["#f4b9c6", "#fff3f1"],
  summer: ["#2ba4cc", "#f7dfa6"],
  school: ["#2f6b58", "#c08a50"],
  midautumn: ["#2b3470", "#161c47"],
  halloween: ["#3d1f5c", "#1d0e30"],
  teachers: ["#1f7280", "#0d4450"],
  noel: ["#8fb4bb", "#f1f8f9"],
};

/**
 * Cảnh nền theo mùa: đặt trong khung cha có position, không nhận chuột và không in ra giấy.
 * studio: màn tạo đề, chừa thanh đầu trang và cột chọn bên trái.
 */
export function SeasonScene({ id, className = "", studio = false }: { id: SeasonId; className?: string; studio?: boolean }) {
  const { Hero, Garland } = SEASON_ART[id] ?? { Hero: NoelTree, Garland: NoelGarland };
  const { count, up, shapes } = FALLING[id];
  return (
    <div aria-hidden className={`no-print season-sky pointer-events-none overflow-hidden ${className}`}>
      <svg viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-28">
        <path d="M0 70Q320 0 660 60T1200 34V160H0Z" fill={GROUND[id][0]} />
        <path d="M0 104Q280 50 620 98T1200 74V160H0Z" fill={GROUND[id][1]} />
      </svg>
      {Array.from({ length: count }, (_, i) => {
        const [shape, min, max] = shapes[i % shapes.length];
        const size = min + rnd(i + 200) * (max - min);
        return (
          <svg
            key={i}
            viewBox="-12 -12 24 24"
            className="season-fall"
            style={
              {
                left: `${rnd(i) * 100}%`,
                top: `${(i * 23) % 97}%`,
                width: size,
                height: size,
                opacity: 0.45 + rnd(i + 900) * 0.45,
                animationDirection: up ? "reverse" : undefined,
                "--fall": `${12 + rnd(i + 400) * 14}s`,
                "--wait": `${-rnd(i + 600) * 26}s`,
                "--drift": `${(rnd(i + 800) - 0.5) * 120}px`,
              } as React.CSSProperties
            }
          >
            {shape}
          </svg>
        );
      })}
      <Garland className={studio ? "mt-16 lg:left-[400px]" : ""} />
      <Hero
        className={
          studio
            ? "hidden lg:block absolute -right-10 bottom-2 h-[340px]"
            : "absolute right-0 lg:right-6 bottom-2 h-40 lg:h-[54%] lg:max-h-[540px]"
        }
      />
    </div>
  );
}
