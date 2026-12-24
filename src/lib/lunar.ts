// Đổi âm lịch sang dương lịch theo giờ Việt Nam (thuật toán Hồ Ngọc Đức).
// Không dùng lịch Trung Quốc có sẵn của trình duyệt: có năm lệch 1 ngày so với Việt Nam.
const TZ = 7;
const RAD = Math.PI / 180;

function julianDay(d: number, m: number, y: number) {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return (
    d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
  );
}

/** Ngày Julius của lần trăng non thứ k tính từ 1/1/1900. */
function newMoonDay(k: number) {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const base =
    2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 +
    0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * RAD);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  const c =
    (0.1734 - 0.000393 * T) * Math.sin(M * RAD) + 0.0021 * Math.sin(2 * M * RAD) -
    0.4068 * Math.sin(Mp * RAD) + 0.0161 * Math.sin(2 * Mp * RAD) - 0.0004 * Math.sin(3 * Mp * RAD) +
    0.0104 * Math.sin(2 * F * RAD) - 0.0051 * Math.sin((M + Mp) * RAD) - 0.0074 * Math.sin((M - Mp) * RAD) +
    0.0004 * Math.sin((2 * F + M) * RAD) - 0.0004 * Math.sin((2 * F - M) * RAD) -
    0.0006 * Math.sin((2 * F + Mp) * RAD) + 0.001 * Math.sin((2 * F - Mp) * RAD) + 0.0005 * Math.sin((2 * Mp + M) * RAD);
  const delta = -0.000278 + 0.000265 * T + 0.000262 * T2;
  return Math.floor(base + c - delta + 0.5 + TZ / 24);
}

/** Cung hoàng đạo (0–11) của mặt trời lúc nửa đêm giờ Việt Nam. */
function sunSector(jd: number) {
  const T = (jd - 0.5 - TZ / 24 - 2451545) / 36525;
  const T2 = T * T;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L =
    280.46645 + 36000.76983 * T + 0.0003032 * T2 +
    (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(M * RAD) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M * RAD) + 0.00029 * Math.sin(3 * M * RAD);
  return Math.floor((((L % 360) + 360) % 360) / 30);
}

/** Ngày đầu tháng 11 âm của năm dương y. */
function month11(y: number) {
  const k = Math.floor((julianDay(31, 12, y) - 2415021) / 29.530588853);
  const nm = newMoonDay(k);
  return sunSector(nm) >= 9 ? newMoonDay(k - 1) : nm;
}

/** Ngày dương của ngày d tháng m âm (tháng thường, không nhuận) trong năm âm y. */
export function lunarToSolar(d: number, m: number, y: number): Date {
  const a11 = month11(m < 11 ? y - 1 : y);
  const b11 = month11(m < 11 ? y : y + 1);
  const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = m - 11;
  if (off < 0) off += 12;
  if (b11 - a11 > 365) {
    let leap = 1;
    while (leap < 14 && sunSector(newMoonDay(k + leap)) !== sunSector(newMoonDay(k + leap + 1))) leap++;
    if (off >= leap) off++;
  }
  const jd = newMoonDay(k + off) + d - 1;
  return new Date(1970, 0, 1 + jd - julianDay(1, 1, 1970));
}
