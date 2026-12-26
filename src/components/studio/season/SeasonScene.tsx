"use client";

import React from "react";
import type { StaticImageData } from "next/image";
import {
  Flower2, Ghost, GraduationCap, MoonStar, School, Snowflake, Sparkles, Sun, type LucideIcon,
} from "lucide-react";
import tetScene from "@/assets/season/tet-scene.webp";
import womenScene from "@/assets/season/women-scene.webp";
import summerScene from "@/assets/season/summer-scene.webp";
import schoolScene from "@/assets/season/school-scene.webp";
import midautumnScene from "@/assets/season/midautumn-scene.webp";
import halloweenScene from "@/assets/season/halloween-scene.webp";
import teachersScene from "@/assets/season/teachers-scene.webp";
import noelScene from "@/assets/season/noel-scene.webp";
import tetGarland from "@/assets/season/tet-garland.svg";
import womenGarland from "@/assets/season/women-garland.svg";
import summerGarland from "@/assets/season/summer-garland.svg";
import schoolGarland from "@/assets/season/school-garland.svg";
import midautumnGarland from "@/assets/season/midautumn-garland.svg";
import halloweenGarland from "@/assets/season/halloween-garland.svg";
import teachersGarland from "@/assets/season/teachers-garland.svg";
import noelGarland from "@/assets/season/noel-garland.svg";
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

/** Tranh cảnh và dây trang trí, dùng chung bộ tranh với app tự học English Every Day. */
const ART: Record<SeasonId, [scene: StaticImageData, garland: StaticImageData]> = {
  tet: [tetScene, tetGarland],
  women: [womenScene, womenGarland],
  summer: [summerScene, summerGarland],
  school: [schoolScene, schoolGarland],
  midautumn: [midautumnScene, midautumnGarland],
  halloween: [halloweenScene, halloweenGarland],
  teachers: [teachersScene, teachersGarland],
  noel: [noelScene, noelGarland],
};

const SHAPES = {
  snow: (c: string) => (
    <g stroke={c} fill="none" strokeWidth="1.5" strokeLinecap="round">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M0 0V-10M0-6L-3-9M0-6L3-9" transform={`rotate(${a})`} />
      ))}
    </g>
  ),
  petal: (c: string) => <path fill={c} d="M0-10C8-5 8 5 0 10C-8 5-8-5 0-10Z" />,
  star: (c: string) => <path fill={c} d="M0-10L2.6-2.6L10 0L2.6 2.6L0 10L-2.6 2.6L-10 0L-2.6-2.6Z" />,
  leaf: (c: string) => <path fill={c} d="M0-11C9-6 9 4 0 9C-9 4-9-6 0-11Z" />,
  dot: (c: string) => <circle r="7" fill={c} />,
};

/** Vật rơi nhẹ trong nền: hình và các màu. */
const FALLING: Record<SeasonId, [keyof typeof SHAPES, string[]]> = {
  tet: ["petal", ["#f7b7c5", "#f8d667", "#f9ccd6"]],
  women: ["petal", ["#f4b3c8", "#d8c2f1", "#f7c9d4"]],
  summer: ["dot", ["#f6b5b9", "#a9d2ef", "#f5d67c"]],
  school: ["leaf", ["#a9d6b6", "#f0c98a", "#a9cfe6"]],
  midautumn: ["star", ["#f0c866", "#c9b3ec", "#f3a996"]],
  halloween: ["leaf", ["#efa66b", "#b7a5d6", "#f2cf8f"]],
  teachers: ["petal", ["#f7bfc6", "#bfe0c9", "#fbd9a4"]],
  noel: ["snow", ["#7fa9c4"]],
};

/** Số ngẫu nhiên cố định theo thứ tự, để mỗi lần vẽ lại không nhảy chỗ. */
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Cảnh nền theo mùa: đặt trong khung cha có position, không nhận chuột và không in ra giấy.
 * studio: màn tạo đề, chừa thanh đầu trang và cột chọn bên trái.
 */
export function SeasonScene({ id, className = "", studio = false }: { id: SeasonId; className?: string; studio?: boolean }) {
  const [scene, garland] = ART[id];
  const [shape, colors] = FALLING[id];
  return (
    <div aria-hidden className={`no-print season-sky pointer-events-none overflow-hidden ${className}`}>
      <div className={`absolute inset-0 ${studio ? "top-16 lg:left-[400px]" : ""}`}>
        <div
          className="absolute inset-0"
          style={{ background: `url("${scene.src}") 50% 100% / max(100%, 900px) auto no-repeat` }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[74px]"
          style={{ background: `url("${garland.src}") 50% 0 repeat-x` }}
        />
      </div>
      {Array.from({ length: 24 }, (_, i) => {
        const size = 8 + rnd(i + 200) * (shape === "snow" ? 11 : 6);
        return (
          <svg
            key={i}
            viewBox="-12 -12 24 24"
            className="season-fall opacity-55"
            style={
              {
                left: `${rnd(i) * 98}%`,
                top: `${(i * 23) % 97}%`,
                width: size,
                height: size,
                "--fall": `${14 + rnd(i + 400) * 12}s`,
                "--wait": `${-rnd(i + 600) * 26}s`,
                "--drift": `${(rnd(i + 800) - 0.5) * 120}px`,
              } as React.CSSProperties
            }
          >
            {SHAPES[shape](colors[i % colors.length])}
          </svg>
        );
      })}
    </div>
  );
}
