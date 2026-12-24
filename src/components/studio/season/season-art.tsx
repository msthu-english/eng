import React from "react";
import { f1, rnd } from "@/components/studio/season/noel-art";

/* Khung hình chính: rộng 300, mặt đất ở y = 414, giống cây thông Noel. */
const Hero = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <svg viewBox="-150 -14 300 440" className={`overflow-visible ${className}`}>
    <ellipse cx="0" cy="412" rx="140" ry="12" fill="#000" opacity="0.18" />
    {children}
  </svg>
);

function Flower({
  x, y, r, fill, center = "#f7b731", petals = 5, rot = 0,
}: {
  x: number; y: number; r: number; fill: string; center?: string; petals?: number; rot?: number;
}) {
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(r / 10)})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse key={i} cy="-5.800" rx={petals > 6 ? 2.7 : 4.1} ry="4.800" fill={fill} transform={`rotate(${(i * 360) / petals})`} />
      ))}
      <circle r="2.700" fill={center} />
    </g>
  );
}

/** Hoa hồng nhìn nghiêng: các lớp cánh lệch nhau. */
function Rose({ x, y, r, tones }: { x: number; y: number; r: number; tones: [string, string, string] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx="0" cy="-9" r="12" fill={tones[0]} transform={`rotate(${a})`} />
      ))}
      {[36, 108, 180, 252, 324].map((a) => (
        <circle key={a} cx="0" cy="-5.500" r="9" fill={tones[1]} transform={`rotate(${a})`} />
      ))}
      <circle r="7.500" fill={tones[2]} />
      <path d="M-4 1C-4 -5 4 -5 4 0C4 4 -1 4 -1 1C-1 -1 1.500 -1 1.500 0.500" fill="none" stroke={tones[0]} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

function Lantern({ x, y, s = 1, body = "#d92a1c", trim = "#ffd257", rib = "#a81a10" }: { x: number; y: number; s?: number; body?: string; trim?: string; rib?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -40V-15" stroke={trim} strokeWidth="1.4" />
      <ellipse rx="26" ry="24" fill={trim} opacity="0.16" />
      <ellipse rx="19" ry="15" fill={body} />
      <path d="M-10 -12.500Q-16 0 -10 12.500M10 -12.500Q16 0 10 12.500M0 -15V15" fill="none" stroke={rib} strokeWidth="1.2" />
      <ellipse cx="-7" cy="-5" rx="3" ry="5" fill="#fff" opacity="0.28" />
      <rect x="-9" y="-17" width="18" height="4" rx="1.500" fill={trim} />
      <rect x="-9" y="13" width="18" height="4" rx="1.500" fill={trim} />
      <path d="M-4 17V29M0 17V33M4 17V29" stroke={trim} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/* ---------- Tết: cây mai, bao lì xì, bánh chưng ---------- */
const MAI: { wood: [string, number][]; tips: [number, number][] } = { wood: [], tips: [] };
(function grow(x: number, y: number, angle: number, len: number, depth: number, seed: number) {
  const bend = (rnd(seed) - 0.5) * 0.5;
  const x2 = x + Math.cos(angle) * len;
  const y2 = y + Math.sin(angle) * len;
  const cx = x + Math.cos(angle + bend) * len * 0.55;
  const cy = y + Math.sin(angle + bend) * len * 0.55;
  MAI.wood.push([`M${f1(x)} ${f1(y)}Q${f1(cx)} ${f1(cy)} ${f1(x2)} ${f1(y2)}`, 1.6 + depth * depth * 0.62]);
  if (depth <= 2) MAI.tips.push([x2, y2], [cx, cy]);
  if (depth === 0) return;
  const kids = depth > 2 ? 3 : 2;
  for (let i = 0; i < kids; i++) {
    const spread = (i - (kids - 1) / 2) * 0.72 + (rnd(seed * 3 + i) - 0.5) * 0.35;
    grow(x2, y2, angle + spread, len * (0.7 + rnd(seed * 7 + i) * 0.14), depth - 1, seed * 3 + i + 1);
  }
})(0, 342, -Math.PI / 2, 88, 4, 5);

function Envelope({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M0 -14V0" stroke="#ffd257" strokeWidth="1.2" />
      <rect x="-9" width="18" height="27" rx="2" fill="#d92a1c" />
      <path d="M-9 2V0H9V2L0 9Z" fill="#a81a10" />
      <circle cy="15" r="4.500" fill="#ffd257" />
    </g>
  );
}

function BanhChung({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 -30L-20 -38H30L26 -30Z" fill="#4c9a4e" />
      <path d="M26 -30L30 -38V-8L26 0Z" fill="#23592c" />
      <rect x="-26" y="-30" width="52" height="30" rx="1.500" fill="#357a3a" />
      <path d="M-9 -30V0M9 -30V0M-26 -15H26M-9 -30L-4 -38M9 -30L14 -38" stroke="#ecd9a0" strokeWidth="2.4" fill="none" />
    </g>
  );
}

function TetHero({ className }: { className: string }) {
  return (
    <Hero className={className}>
      <g fill="none" stroke="#6b3f22" strokeLinecap="round">
        {MAI.wood.map(([d, w], i) => <path key={i} d={d} strokeWidth={f1(w)} />)}
      </g>
      {MAI.tips.map(([x, y], i) => (
        i % 5 === 2
          ? <ellipse key={i} cx={f1(x)} cy={f1(y)} rx="3" ry="7" fill="#8fc24a" transform={`rotate(${f1(rnd(i) * 360)} ${f1(x)} ${f1(y)})`} />
          : <Flower key={i} x={x + (rnd(i) - 0.5) * 12} y={y + (rnd(i + 50) - 0.5) * 12} r={8 + rnd(i + 9) * 6} fill={i % 3 ? "#ffd21f" : "#ffe25e"} center="#d9731a" rot={rnd(i + 20) * 72} />
      ))}
      <Envelope x={-62} y={196} rot={-5} />
      <Envelope x={58} y={204} rot={6} />
      <Envelope x={-20} y={222} rot={3} />
      <path d="M-46 338H46L36 408Q0 418 -36 408Z" fill="#b5261b" />
      <path d="M-40 380Q0 392 40 380" fill="none" stroke="#ffd257" strokeWidth="2.5" />
      <rect x="-51" y="330" width="102" height="13" rx="4" fill="#d9a72c" />
      <circle cy="362" r="10" fill="none" stroke="#ffd257" strokeWidth="2.5" />
      <path d="M0 355V369M-7 362H7" stroke="#ffd257" strokeWidth="2.5" />
      <BanhChung x={92} y={412} />
      <BanhChung x={-94} y={412} s={0.9} />
      <BanhChung x={-92} y={385} s={0.76} />
    </Hero>
  );
}

/* ---------- Bó hoa: dùng cho 8/3 và 20/11 ---------- */
function Bouquet({ roses, small, wrap, ribbon }: { roses: [string, string, string][]; small: string; wrap: [string, string]; ribbon: string }) {
  const spots: [number, number, number][] = [
    [-66, 196, 27], [66, 196, 27], [0, 146, 30], [-40, 158, 26], [42, 158, 26], [-24, 206, 32], [26, 208, 32], [0, 178, 26],
  ];
  return (
    <>
      {Array.from({ length: 17 }, (_, i) => {
        const a = Math.PI * (1.02 + (i / 16) * 0.96);
        const r = 96 + rnd(i) * 26;
        const x = Math.cos(a) * r;
        const y = 210 + Math.sin(a) * r;
        return i % 2 ? (
          <Flower key={i} x={x} y={y} r={11} fill={small} center="#f5b932" petals={8} rot={rnd(i + 4) * 60} />
        ) : (
          <ellipse key={i} cx={f1(x)} cy={f1(y)} rx="9" ry="25" fill={i % 4 ? "#3f8a58" : "#5cab70"} transform={`rotate(${f1((a * 180) / Math.PI + 90)} ${f1(x)} ${f1(y)})`} />
        );
      })}
      <path d="M-104 214Q0 156 104 214L22 338H-22Z" fill={wrap[1]} />
      {spots.map(([x, y, r], i) => <Rose key={i} x={x} y={y} r={r} tones={roses[i % roses.length]} />)}
      <path d="M-104 214Q-50 262 0 262Q50 262 104 214L24 336Q60 384 46 408Q0 418 -46 408Q-60 384 -24 336Z" fill={wrap[0]} />
      <path d="M-104 214Q-62 262 -4 340L-24 336Z" fill={wrap[1]} opacity="0.7" />
      <path d="M104 214Q62 262 4 340L24 336Z" fill={wrap[1]} opacity="0.45" />
      <g fill={ribbon}>
        <path d="M0 338C-22 316 -48 320 -42 340C-48 360 -22 360 0 338Z" />
        <path d="M0 338C22 316 48 320 42 340C48 360 22 360 0 338Z" />
        <path d="M-3 340L-20 388L-9 383L-2 392L4 342ZM3 340L20 388L9 383L2 392L-4 342Z" />
        <circle cy="338" r="8" />
      </g>
    </>
  );
}

const WomenHero = ({ className }: { className: string }) => (
  <Hero className={className}>
    <Bouquet
      roses={[["#d9487a", "#ec6f99", "#f9a3bf"], ["#f28aa9", "#f8adc4", "#ffd3df"], ["#c22f5c", "#dd4f7c", "#f07fa3"]]}
      small="#ffffff"
      wrap={["#fff4ee", "#f6d3cf"]}
      ribbon="#c22f5c"
    />
  </Hero>
);

function Books({ x, y }: { x: number; y: number }) {
  const row = (dx: number, dy: number, w: number, color: string, band: string) => (
    <g transform={`translate(${dx} ${dy})`}>
      <rect width={w} height="19" rx="3" fill={color} />
      <rect x={w - 10} y="3" width="10" height="13" fill="#fbf4e2" />
      <path d={`M${w - 10} 7H${w}M${w - 10} 11H${w}`} stroke="#d9cba8" strokeWidth="1" />
      <rect x="10" width="6" height="19" fill={band} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      {row(0, -19, 84, "#1f6fae", "#ffd257")}
      {row(6, -38, 72, "#e0533d", "#fff1cf")}
      {row(2, -57, 76, "#2c8d6b", "#ffd257")}
    </g>
  );
}

const Apple = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 -27C-8 -34 -21 -29 -20 -16C-19 -4 -10 2 0 -2C10 2 19 -4 20 -16C21 -29 8 -34 0 -27Z" fill="#dc3a2c" />
    <path d="M0 -27Q0 -36 5 -40" stroke="#6b3f22" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M3 -34Q14 -44 20 -36Q12 -29 3 -34Z" fill="#4c9a4e" />
    <ellipse cx="-10" cy="-19" rx="3" ry="5.500" fill="#fff" opacity="0.45" />
  </g>
);

const TeachersHero = ({ className }: { className: string }) => (
  <Hero className={className}>
    <g transform="translate(-28 0)">
      <Bouquet
        roses={[["#e2603f", "#f3835f", "#ffb394"], ["#e9a11f", "#f8c04a", "#ffdf90"], ["#f4e3c8", "#fff1dc", "#ffffff"]]}
        small="#ffffff"
        wrap={["#f7e7c9", "#dcbf8c"]}
        ribbon="#d5432f"
      />
    </g>
    <Books x={48} y={412} />
    <Apple x={88} y={355} />
  </Hero>
);

/* ---------- Hè: dừa, dù và bóng bãi biển ---------- */
function SummerHero({ className }: { className: string }) {
  const frond = (rot: number, tone: string, flip = 1) => {
    let d = "M0 0Q46 -34 108 6Q52 -14 0 6Z";
    for (let i = 1; i < 11; i++) {
      const t = i / 11;
      const x = 92 * t * (1 - t) + 108 * t * t;
      const y = -68 * t * (1 - t) + 6 * t * t;
      d += `M${f1(x - 9)} ${f1(y - 1)}L${f1(x + 5)} ${f1(y + 34 - t * 18)}L${f1(x + 9)} ${f1(y - 1)}Z`;
    }
    return <path d={d} fill={tone} transform={`translate(-30 116) scale(${flip} 1) rotate(${rot})`} />;
  };
  return (
    <Hero className={className}>
      <circle cx="78" cy="66" r="52" fill="#ffe27a" opacity="0.4" />
      <circle cx="78" cy="66" r="36" fill="#ffd23f" />
      <path d="M16 412Q-2 262 -36 116L-22 114Q22 250 46 412Z" fill="#b57a45" />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M${f1(-34 + i * 5.6)} ${112 + i * 33}q10 7 ${14 + i} -2`} stroke="#8d5a2e" strokeWidth="2.6" fill="none" />
      ))}
      {frond(-46, "#2c8a55")}
      {frond(-46, "#2c8a55", -1)}
      {frond(-8, "#3aa565")}
      {frond(-8, "#3aa565", -1)}
      {frond(32, "#2c8a55")}
      {frond(32, "#2c8a55", -1)}
      <circle cx="-34" cy="124" r="9" fill="#7a4a26" />
      <circle cx="-19" cy="128" r="9" fill="#8d5a2e" />
      <g transform="translate(88 412) rotate(9)">
        <rect x="-2.500" y="-150" width="5" height="150" fill="#f4efe4" />
        <path d="M-66 -104Q-56 -164 0 -164Q56 -164 66 -104Z" fill="#fff7ea" />
        <path d="M-66 -104Q-56 -164 0 -164Q-36 -150 -40 -104ZM-14 -104Q-14 -150 0 -164Q14 -150 14 -104ZM40 -104Q36 -150 0 -164Q56 -164 66 -104Z" fill="#ef5b45" />
      </g>
      <g transform="translate(-72 390)">
        <circle r="23" fill="#fffaf0" />
        <path d="M0 -23Q-20 -10 0 0Q20 -10 0 -23Z" fill="#ef5b45" />
        <path d="M22 7Q0 14 0 0Q18 -14 22 7Z" fill="#2b9fd0" />
        <path d="M-22 7Q-18 -14 0 0Q0 14 -22 7Z" fill="#ffc93c" />
      </g>
    </Hero>
  );
}

/* ---------- Khai giảng: trống trường, sách, bút chì ---------- */
function SchoolHero({ className }: { className: string }) {
  return (
    <Hero className={className}>
      <path d="M-98 410L-72 220M72 410L46 220M-90 356H64" stroke="#8a5a30" strokeWidth="11" strokeLinecap="round" />
      <path d="M-92 146Q-116 214 -92 282H66Q90 214 66 146Z" fill="#c9281c" />
      <path d="M-92 146Q-116 214 -92 282H-66Q-88 214 -66 146ZM40 146Q62 214 40 282H66Q90 214 66 146Z" fill="#9d1a11" />
      <path d="M-50 146Q-64 214 -50 282M-13 146V282M24 146Q38 214 24 282" stroke="#9d1a11" strokeWidth="2.6" fill="none" />
      <ellipse cx="-13" cy="282" rx="79" ry="17" fill="#7c4a22" />
      <ellipse cx="-13" cy="146" rx="80" ry="22" fill="#a8743c" />
      <ellipse cx="-13" cy="143" rx="72" ry="17.500" fill="#f6e3bd" />
      <ellipse cx="-13" cy="143" rx="30" ry="7" fill="none" stroke="#d9bb84" strokeWidth="2.5" />
      {Array.from({ length: 11 }, (_, i) => {
        const u = -0.94 + (i / 10) * 1.88;
        return <circle key={i} cx={f1(-13 + u * 80)} cy={f1(152 + Math.sqrt(1 - u * u) * 21)} r="3.200" fill="#ffd257" />;
      })}
      <circle cx="-13" cy="222" r="25" fill="#ffd257" />
      <path d="M-13 203L-7.500 216L6 217L-4.500 226L-1 240L-13 232L-25 240L-21.500 226L-32 217L-18.500 216Z" fill="#c9281c" />
      <path d="M12 118L74 62M-34 118L-88 70" stroke="#c99255" strokeWidth="7" strokeLinecap="round" />
      <circle cx="10" cy="120" r="9" fill="#e9c08a" />
      <circle cx="-32" cy="120" r="9" fill="#e9c08a" />
      <Books x={46} y={412} />
      <Apple x={84} y={355} />
      <g transform="translate(-118 412)">
        <g transform="rotate(-9)"><rect x="-10" y="-88" width="9" height="60" fill="#ffc93c" /><path d="M-10 -88L-5.500 -102L-1 -88Z" fill="#f6e3bd" /><path d="M-7 -97L-5.500 -102L-4 -97Z" fill="#2a2a2a" /></g>
        <g transform="rotate(7)"><rect x="0" y="-94" width="9" height="66" fill="#2b9fd0" /><path d="M0 -94L4.500 -108L9 -94Z" fill="#f6e3bd" /><path d="M3 -103L4.500 -108L6 -103Z" fill="#2b9fd0" /></g>
        <path d="M-19 -46H19L15 0H-15Z" fill="#f4efe4" />
        <path d="M-18 -34H18L17 -24H-17Z" fill="#e0533d" />
      </g>
    </Hero>
  );
}

/* ---------- Trung thu: trăng, đèn ông sao, bánh trung thu ---------- */
const starPath = (r: number, inner = 0.42) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * inner : r;
    return `${i ? "L" : "M"}${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}`;
  }).join("") + "Z";

function StarLantern({ x, y, r }: { x: number; y: number; r: number }) {
  const point = (i: number, q: number) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}`;
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.45} fill="#ffcf5a" opacity="0.13" />
      <circle r={r * 1.12} fill="#ffcf5a" opacity="0.18" />
      <circle r={r} fill="none" stroke="#ffd257" strokeWidth={r * 0.05} />
      <circle r={r * 0.94} fill="none" stroke="#e8432f" strokeWidth={r * 0.035} strokeDasharray={`${f1(r * 0.12)} ${f1(r * 0.08)}`} />
      <path d={starPath(r)} fill="#e8432f" stroke="#ffd257" strokeWidth={r * 0.04} strokeLinejoin="round" />
      {[0, 2, 4, 6, 8].map((i) => (
        <path key={i} d={`M0 0L${point(i, r)}L${point(i + 1, r * 0.42)}Z`} fill="#ff7a4d" />
      ))}
      <circle r={r * 0.2} fill="#ffe89a" />
      {[-0.8, 0.8].map((k) => (
        <path key={k} d={`M${f1(k * r)} ${f1(r * 0.6)}v${f1(r * 0.42)}m-3 0v${f1(r * 0.2)}m3 -${f1(r * 0.2)}v${f1(r * 0.26)}m3 -${f1(r * 0.26)}v${f1(r * 0.2)}`} stroke="#ffd257" strokeWidth="2" fill="none" />
      ))}
    </g>
  );
}

function Mooncake({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 -22V-6Q-34 4 0 4Q34 4 34 -6V-22Z" fill="#a9651f" />
      <path d="M-24 -13V1M-12 -11V3M0 -10V4M12 -11V3M24 -13V1" stroke="#8a4d12" strokeWidth="2" />
      <ellipse cy="-22" rx="34" ry="12" fill="#dd9a3e" />
      <Flower x={0} y={-22} r={9} fill="#c07c27" center="#e9b35c" petals={8} />
      <ellipse cy="-22" rx="27" ry="8.500" fill="none" stroke="#c07c27" strokeWidth="1.8" />
    </g>
  );
}

function MidautumnHero({ className }: { className: string }) {
  return (
    <Hero className={className}>
      <circle cx="58" cy="84" r="102" fill="#fff0b8" opacity="0.1" />
      <circle cx="58" cy="84" r="84" fill="#ffe9a3" />
      <g fill="#f3d47c" opacity="0.7"><circle cx="96" cy="46" r="15" /><circle cx="112" cy="96" r="10" /><circle cx="22" cy="42" r="10" /><circle cx="66" cy="118" r="13" /></g>
      <path d="M-46 290L-62 412" stroke="#8a5a30" strokeWidth="6" strokeLinecap="round" />
      <StarLantern x={-40} y={230} r={70} />
      <Mooncake x={62} y={408} />
      <Mooncake x={118} y={410} s={0.86} />
      <Mooncake x={92} y={380} s={0.86} />
      <g transform="translate(-6 412)" fill="#f7f3ea">
        <ellipse cy="-20" rx="25" ry="21" /><circle cx="17" cy="-44" r="15" />
        <ellipse cx="11" cy="-68" rx="5" ry="16" transform="rotate(-8 11 -68)" /><ellipse cx="24" cy="-67" rx="5" ry="16" transform="rotate(13 24 -67)" />
        <ellipse cx="11.500" cy="-66" rx="2.200" ry="10" fill="#f4b6bd" transform="rotate(-8 11 -66)" /><ellipse cx="23.500" cy="-65" rx="2.200" ry="10" fill="#f4b6bd" transform="rotate(13 24 -65)" />
        <circle cx="22" cy="-47" r="2.200" fill="#2a2a2a" /><circle cx="31" cy="-42" r="1.800" fill="#ef8f9b" /><circle cx="-24" cy="-15" r="7" /><ellipse cx="13" cy="-3" rx="13" ry="5" />
      </g>
    </Hero>
  );
}

/* ---------- Halloween: bí ngô, cây khô, trăng ---------- */
function Pumpkin({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 -74Q-8 -92 8 -97L14 -89Q5 -86 8 -73Z" fill="#4f7a35" />
      <ellipse cx="-35" cy="-38" rx="27" ry="34" fill="#d9620f" /><ellipse cx="35" cy="-38" rx="27" ry="34" fill="#d9620f" />
      <ellipse cx="-18" cy="-38" rx="27" ry="37" fill="#ee7a1a" /><ellipse cx="18" cy="-38" rx="27" ry="37" fill="#ee7a1a" />
      <ellipse cy="-38" rx="20" ry="38" fill="#fb9130" />
      <g fill="#ffe26a" stroke="#8f3d06" strokeWidth="2" strokeLinejoin="round">
        <path d="M-34 -42L-20 -60L-9 -42Z" /><path d="M34 -42L20 -60L9 -42Z" /><path d="M-5 -32L0 -40L5 -32Z" />
        <path d="M-37 -28L-24 -23L-19 -28L-12 -20L-5 -22V-15H5V-22L12 -20L19 -28L24 -23L37 -28Q26 -3 0 -3Q-26 -3 -37 -28Z" />
      </g>
    </g>
  );
}

export const BAT = "M0 -3L2 -6L3 -2Q8 -9 12 -7Q10 -3 11 1Q7 -1 5 3Q2 1 0 6Q-2 1 -5 3Q-7 -1 -11 1Q-10 -3 -12 -7Q-8 -9 -3 -2L-2 -6Z";

function HalloweenHero({ className }: { className: string }) {
  return (
    <Hero className={className}>
      <circle cx="26" cy="104" r="92" fill="#ffd98a" opacity="0.12" />
      <circle cx="26" cy="104" r="74" fill="#ffd98a" />
      <g fill="none" stroke="#170b26" strokeLinecap="round">
        <path d="M-70 412Q-62 320 -74 250" strokeWidth="24" /><path d="M-74 262Q-76 190 -40 130" strokeWidth="13" /><path d="M-72 250Q-90 190 -128 170" strokeWidth="9" />
        <path d="M-58 176Q-20 160 14 168" strokeWidth="6" /><path d="M-40 134Q-36 100 -6 78M-42 136Q-62 104 -60 70M-104 180Q-116 150 -110 120M-14 163Q2 146 24 146" strokeWidth="4" />
      </g>
      <g fill="#170b26"><path d={BAT} transform="translate(52 66) scale(2.100)" /><path d={BAT} transform="translate(92 128) scale(1.300) rotate(-12)" /><path d={BAT} transform="translate(-112 66) scale(1.500) rotate(10)" fill="#8f6bb8" /></g>
      <Pumpkin x={44} y={410} s={1.45} />
      <Pumpkin x={-58} y={412} s={0.9} />
      <Pumpkin x={122} y={414} s={0.55} />
    </Hero>
  );
}

/* ---------- Dây treo phía trên ---------- */
const SWAG = 320;
const swagY = (x: number) => 6 + 26 * Math.sin((Math.PI * x) / SWAG);

function Strip({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const id = React.useId();
  return (
    <svg className={`absolute left-0 top-0 w-full h-[104px] ${className}`}>
      <defs>
        <pattern id={id} width={SWAG} height="200" patternUnits="userSpaceOnUse">{children}</pattern>
      </defs>
      <rect width="100%" height="104" fill={`url(#${id})`} />
    </svg>
  );
}

const Rope = ({ color }: { color: string }) => (
  <path d={`M0 6Q160 58 ${SWAG} 6`} fill="none" stroke={color} strokeWidth="2" />
);

function Bunting({ colors, rope, className }: { colors: string[]; rope: string; className?: string }) {
  return (
    <Strip className={className}>
      {Array.from({ length: 8 }, (_, i) => {
        const [x1, x2] = [i * 40 + 3, i * 40 + 37];
        const [y1, y2] = [swagY(x1), swagY(x2)];
        return <path key={i} d={`M${x1} ${f1(y1)}L${x2} ${f1(y2)}L${f1((x1 + x2) / 2 - (y2 - y1) * 0.6)} ${f1((y1 + y2) / 2 + 36)}Z`} fill={colors[i % colors.length]} />;
      })}
      <Rope color={rope} />
    </Strip>
  );
}

/** Dây lá và hoa. */
function Vine({ flowers, leaf, className }: { flowers: string[]; leaf: [string, string]; className?: string }) {
  return (
    <Strip className={className}>
      <Rope color={leaf[0]} />
      {Array.from({ length: 34 }, (_, i) => {
        const x = 6 + i * 9.4;
        const up = i % 2 ? -1 : 1;
        return <ellipse key={i} cx={f1(x)} cy={f1(swagY(x) + up * 8)} rx="4.500" ry="10" fill={leaf[i % 3 ? 0 : 1]} transform={`rotate(${f1(up * (28 + rnd(i) * 40))} ${f1(x)} ${f1(swagY(x) + up * 8)})`} />;
      })}
      {[28, 62, 98, 130, 162, 196, 228, 262, 294].map((x, i) => (
        <Flower key={x} x={x} y={swagY(x) + (i % 2 ? 7 : -1)} r={i % 2 ? 11 : 16} fill={flowers[i % flowers.length]} center="#f5b932" petals={i % 2 ? 5 : 8} rot={i * 17} />
      ))}
    </Strip>
  );
}

const TetGarland = ({ className }: { className?: string }) => (
  <Strip className={className}>
    <Rope color="#ffd257" />
    <Lantern x={80} y={56} s={0.82} />
    <Lantern x={160} y={64} s={1.02} />
    <Lantern x={240} y={56} s={0.82} />
    {[14, 40, 120, 200, 280, 306].map((x, i) => (
      <Flower key={x} x={x} y={swagY(x)} r={i % 2 ? 9 : 12} fill={i % 3 ? "#ffd21f" : "#ff9fbd"} center="#d9731a" rot={i * 25} />
    ))}
  </Strip>
);

const MidautumnGarland = ({ className }: { className?: string }) => (
  <Strip className={className}>
    <Rope color="#ffd257" />
    <Lantern x={56} y={52} s={0.75} body="#ef6a2e" rib="#bb4614" />
    <Lantern x={160} y={66} s={0.95} />
    <Lantern x={264} y={52} s={0.75} body="#2aa58a" rib="#14745f" />
    <path d={starPath(13)} transform="translate(108 44)" fill="#ffd257" />
    <path d={starPath(13)} transform="translate(212 44)" fill="#ffd257" />
  </Strip>
);

const HalloweenGarland = ({ className }: { className?: string }) => (
  <Strip className={className}>
    <Rope color="#e9dcff" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const x = 20 + i * 40;
      const y = swagY(x);
      return i % 2 ? (
        <path key={i} d={BAT} transform={`translate(${x} ${f1(y + 16)}) scale(1.500)`} fill="#a583d1" />
      ) : (
        <Pumpkin key={i} x={x} y={y + 32} s={0.33} />
      );
    })}
  </Strip>
);

type Art = (props: { className: string }) => React.ReactElement;

export const SEASON_ART: Record<string, { Hero: Art; Garland: Art }> = {
  tet: { Hero: TetHero, Garland: TetGarland },
  women: {
    Hero: WomenHero,
    Garland: (p) => <Vine {...p} flowers={["#ec6f99", "#ffffff", "#f8adc4"]} leaf={["#4c9a63", "#7dbd86"]} />,
  },
  summer: {
    Hero: SummerHero,
    Garland: (p) => <Bunting {...p} rope="#ffffff" colors={["#ef5b45", "#ffc93c", "#fffaf0", "#1b86b8"]} />,
  },
  school: {
    Hero: SchoolHero,
    Garland: (p) => <Bunting {...p} rope="#f6e3bd" colors={["#e0533d", "#ffc93c", "#2b9fd0", "#f4efe4"]} />,
  },
  midautumn: { Hero: MidautumnHero, Garland: MidautumnGarland },
  halloween: { Hero: HalloweenHero, Garland: HalloweenGarland },
  teachers: {
    Hero: TeachersHero,
    Garland: (p) => <Vine {...p} flowers={["#f3835f", "#fff1dc", "#f8c04a"]} leaf={["#3f8a68", "#74b88c"]} />,
  },
};
