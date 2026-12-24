"use client";

import React, { useLayoutEffect, useState } from "react";

const NOEL_KEY = "msthu_noel_off";

/** Mùa Noel: 1/12 đến hết 5/1. Ngoài mùa app tự về giao diện thường. */
function isNoelSeason(d = new Date()) {
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 5);
}

export function useNoel() {
  const [inSeason, setInSeason] = useState(false);
  const [off, setOff] = useState(false);
  // Đặt trước khi vẽ để không nháy màu cũ lúc mở trang
  useLayoutEffect(() => {
    setInSeason(isNoelSeason());
    setOff(localStorage.getItem(NOEL_KEY) === "1");
  }, []);
  const noel = inSeason && !off;
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("noel", noel);
  }, [noel]);
  const toggleNoel = () => {
    localStorage.setItem(NOEL_KEY, off ? "0" : "1");
    setOff(!off);
  };
  return { inSeason, noel, toggleNoel };
}

// Số "ngẫu nhiên" cố định theo số thứ tự để mỗi lần vẽ lại hình không nhảy chỗ
const rnd = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const f1 = (n: number) => n.toFixed(1);

const FLAKES = Array.from({ length: 70 }, (_, i) => {
  const crystal = i % 6 === 0;
  return {
    crystal,
    left: rnd(i) * 100,
    size: crystal ? 14 + rnd(i + 200) * 12 : 3 + rnd(i + 200) * 5,
    duration: 12 + rnd(i + 400) * 14,
    delay: -rnd(i + 600) * 26,
    drift: (rnd(i + 800) - 0.5) * 120,
    opacity: crystal ? 0.55 : 0.5 + rnd(i + 900) * 0.45,
  };
});

/** Màu dùng chung cho quả châu, sao và ánh đèn. */
function NoelDefs({ id }: { id: string }) {
  const ball = (name: string, light: string, base: string, dark: string) => (
    <radialGradient id={`${id}-${name}`} cx="35%" cy="30%" r="75%">
      <stop offset="0" stopColor={light} />
      <stop offset="0.4" stopColor={base} />
      <stop offset="1" stopColor={dark} />
    </radialGradient>
  );
  return (
    <>
      {ball("red", "#ff9a8a", "#d62a20", "#7d0f0c")}
      {ball("gold", "#fff3c4", "#f0b52e", "#9a6408")}
      {ball("white", "#ffffff", "#e8eef0", "#93a7ad")}
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.95" />
        <stop offset="0.3" stopColor="#ffd56b" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ffd56b" stopOpacity="0" />
      </radialGradient>
    </>
  );
}

function Bauble({ id, x, y, r, tone }: { id: string; x: number; y: number; r: number; tone: string }) {
  return (
    <g>
      <rect x={x - r * 0.24} y={y - r * 1.28} width={r * 0.48} height={r * 0.4} rx="1" fill="#e9c15a" />
      <circle cx={x} cy={y} r={r} fill={`url(#${id}-${tone})`} />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.42} rx={r * 0.22} ry={r * 0.14} fill="#fff" opacity="0.8" />
    </g>
  );
}

const Light = ({ id, x, y, className, delay }: { id: string; x: number; y: number; className?: string; delay?: number }) => (
  <g className={className} style={delay === undefined ? undefined : { animationDelay: `${delay}s` }}>
    <circle cx={x} cy={y} r="8" fill={`url(#${id}-glow)`} />
    <circle cx={x} cy={y} r="1.8" fill="#fff8df" />
  </g>
);

// Cây thông: mỗi tầng là một chùm lá kim, vẽ từ dưới lên để tầng trên phủ tầng dưới
const TIERS = Array.from({ length: 13 }, (_, k) => {
  const t = (k + 1) / 13;
  const y = 34 + k * 24;
  const w = 10 + t * 116;
  let dark = "";
  let light = "";
  let snow = "";
  const count = Math.round(16 + t * 62);
  for (let j = 0; j < count; j++) {
    const n = k * 100 + j;
    const u = (j / (count - 1)) * 2 - 1;
    const x1 = u * w * 0.72;
    const y1 = y + Math.abs(u) * 14 - rnd(n) * 8;
    const x2 = u * w + (rnd(n + 7) - 0.5) * 9;
    const y2 = y + 28 + Math.abs(u) * 10 + rnd(n + 13) * 12;
    const line = `M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`;
    if (j % 2) light += line;
    else dark += line;
    if (rnd(n + 31) > 0.72) {
      snow += `M${f1(x1 + (x2 - x1) * 0.55)} ${f1(y1 + (y2 - y1) * 0.55)}L${f1(x2)} ${f1(y2)}`;
    }
  }
  return { y, w, dark, light, snow };
}).reverse();

const TREE_BALLS = Array.from({ length: 21 }, (_, i) => {
  const t = Math.sqrt((i + 2) / 23);
  const u = Math.sin(i * 2.4) * 0.8;
  return { x: u * t * 108, y: 40 + t * 306, r: 5 + t * 4, tone: ["red", "gold", "red", "white"][i % 4] };
});
const TREE_LIGHTS = Array.from({ length: 34 }, (_, i) => {
  const t = Math.sqrt((i + 1) / 35);
  return { x: Math.sin(i * 1.7 + 1) * t * 104, y: 34 + t * 316 };
});

function Gift({ x, w, h, box, ribbon }: { x: number; w: number; h: number; box: string; ribbon: string }) {
  const y = 414 - h;
  const c = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2.500" fill={box} />
      <rect x={x} y={y} width={w} height={h * 0.24} rx="2.500" fill="#fff" opacity="0.16" />
      <rect x={c - 4} y={y} width="8" height={h} fill={ribbon} />
      <path
        d={`M${c} ${y}C${c - 18} ${y - 18} ${c - 22} ${y - 2} ${c} ${y}C${c + 22} ${y - 2} ${c + 18} ${y - 18} ${c} ${y}Z`}
        fill={ribbon}
      />
      <circle cx={c} cy={y - 1.5} r="3" fill={ribbon} />
    </g>
  );
}

function Tree({ className }: { className: string }) {
  const id = React.useId();
  return (
    <svg viewBox="-150 -14 300 440" className={className}>
      <defs>
        <NoelDefs id={id} />
      </defs>
      <ellipse cx="0" cy="412" rx="146" ry="13" fill="#04110f" opacity="0.3" />
      <rect x="-11" y="350" width="22" height="58" fill="#5a3823" />
      <path d="M0 24L106 352Q0 376 -106 352Z" fill="#0c3a29" />
      {TIERS.map((r) => (
        <g key={r.y} fill="none" strokeLinecap="round">
          <path d={r.dark} stroke="#12503a" strokeWidth="4" />
          <path d={r.light} stroke="#2a7d57" strokeWidth="2.6" />
          <path d={r.snow} stroke="#eaf5f4" strokeWidth="2.4" opacity="0.85" />
        </g>
      ))}
      {TREE_LIGHTS.map((l, i) => (
        <Light key={i} id={id} x={l.x} y={l.y} className="noel-bulb" delay={(i % 7) * -0.4} />
      ))}
      {TREE_BALLS.map((b, i) => (
        <Bauble key={i} id={id} {...b} />
      ))}
      <circle cx="0" cy="22" r="46" fill={`url(#${id}-glow)`} />
      <path
        d="M0 -4L6.500 13L25 14L10.500 25.500L15.500 43L0 33L-15.500 43L-10.500 25.500L-25 14L-6.500 13Z"
        fill="#ffd34d"
        stroke="#fff2bd"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Gift x={-128} w={56} h={44} box="#c4261d" ribbon="#ffd56b" />
      <Gift x={62} w={66} h={52} box="#f3f7f6" ribbon="#c4261d" />
      <Gift x={-66} w={44} h={32} box="#e5a92a" ribbon="#fff6dc" />
      <Gift x={20} w={38} h={28} box="#1f7a58" ribbon="#ffd56b" />
    </svg>
  );
}

// Vòng lá thông: một nhịp rộng 320, hai đầu khớp nhau để lặp ngang
const SWAG = 320;
const swagY = (x: number) => 10 + 30 * Math.sin((Math.PI * (((x % SWAG) + SWAG) % SWAG)) / SWAG);
const NEEDLES = ["", "", ""];
for (let i = -24; i < 344; i++) {
  const seed = (i + 368) % 184;
  const x = (i * SWAG) / 184;
  if (x < -20 || x > SWAG + 20) continue;
  for (let k = 0; k < 3; k++) {
    const a = rnd(seed + k * 500) * Math.PI * 2;
    const len = 9 + rnd(seed + k * 700) * 8;
    const y = swagY(x);
    NEEDLES[k] += `M${f1(x)} ${f1(y)}L${f1(x + Math.cos(a) * len)} ${f1(y + Math.sin(a) * len * 0.9)}`;
  }
}

function Garland({ className = "" }: { className?: string }) {
  const id = React.useId();
  const bow = (x: number) => (
    <g key={x} transform={`translate(${x} 12)`} fill="#d62a20" stroke="#8f1512" strokeWidth="0.8">
      <path d="M-2 2L-13 34L-5 30L0 36L2 4Z" />
      <path d="M2 2L13 34L5 30L0 36L-2 4Z" />
      <path d="M0 0C-12 -16 -30 -14 -27 0C-30 14 -12 14 0 0Z" />
      <path d="M0 0C12 -16 30 -14 27 0C30 14 12 14 0 0Z" />
      <circle r="5.500" />
    </g>
  );
  return (
    <svg className={`absolute left-0 top-0 w-full h-[92px] ${className}`}>
      <defs>
        <NoelDefs id={id} />
        <pattern id={`${id}-swag`} width={SWAG} height="200" patternUnits="userSpaceOnUse">
          <g fill="none" strokeLinecap="round">
            <path d={NEEDLES[0]} stroke="#0f4a34" strokeWidth="3.4" />
            <path d={NEEDLES[1]} stroke="#1f6d4c" strokeWidth="2.4" />
            <path d={NEEDLES[2]} stroke="#3a9168" strokeWidth="1.6" />
          </g>
          {[36, 68, 104, 136, 184, 216, 252, 284].map((x, i) => (
            <Light key={x} id={id} x={x} y={swagY(x) + (i % 2 ? 6 : -3)} />
          ))}
          <Bauble id={id} x={86} y={52} r={9} tone="gold" />
          <Bauble id={id} x={160} y={64} r={13} tone="red" />
          <Bauble id={id} x={234} y={52} r={9} tone="white" />
          {[0, SWAG].map(bow)}
        </pattern>
      </defs>
      <rect width="100%" height="92" fill={`url(#${id}-swag)`} />
    </svg>
  );
}

/**
 * Đêm Noel: đặt trong khung cha có position, không nhận chuột và không in ra giấy.
 * studio: màn tạo đề, chừa thanh đầu trang và cột chọn bên trái.
 */
export function NoelScene({ className = "", studio = false }: { className?: string; studio?: boolean }) {
  return (
    <div aria-hidden className={`no-print noel-sky pointer-events-none overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-28"
      >
        <path d="M0 70Q320 0 660 60T1200 34V160H0Z" fill="#8fb4bb" />
        <path d="M0 104Q280 50 620 98T1200 74V160H0Z" fill="#f1f8f9" />
      </svg>
      <Garland className={studio ? "mt-16 lg:left-[400px]" : ""} />
      {studio ? (
        <Tree className="hidden lg:block absolute -right-10 bottom-2 h-[340px]" />
      ) : (
        <Tree className="absolute right-0 lg:right-6 bottom-2 h-40 lg:h-[54%] lg:max-h-[540px]" />
      )}
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={`noel-flake ${f.crystal ? "noel-crystal" : ""}`}
          style={
            {
              left: `${f.left}%`,
              top: `${(i * 23) % 97}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              "--fall": `${f.duration}s`,
              "--wait": `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
