"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { GripHorizontal } from "lucide-react";

const MM = 96 / 25.4;

interface Guide {
  top: number;
  left: number;
  width: number;
  page: number;
  sheet: number;
  pageTop: number;
  maxTop: number;
  key: string | null;
}
interface Spot {
  key: string;
  top: number;
}
interface Sheet {
  top: number;
  left: number;
  width: number;
  pages: number;
  start: number;
}

/** Khóa ổn định cho chỗ có thể ngắt trang: id bài, id riêng, hoặc id bài + thứ tự khối bên trong. */
function spotsOf(page: HTMLElement): { el: HTMLElement; key: string }[] {
  const out: { el: HTMLElement; key: string }[] = [];
  page.querySelectorAll<HTMLElement>("section[data-break-id]").forEach((sec) => {
    out.push({ el: sec, key: sec.dataset.breakId || "" });
    sec.querySelectorAll<HTMLElement>(".avoid-break, [data-break-id]").forEach((el, i) => {
      out.push({ el, key: el.dataset.breakId || `${sec.dataset.breakId}#${i}` });
    });
  });
  return out;
}

/** Ước lượng chỗ ngắt trang khi in giống trình duyệt: khối "avoid-break" không bị cắt đôi. */
function findBreaks(page: HTMLElement, scale: number, printHeight: number) {
  const box = page.getBoundingClientRect();
  const yOf = (el: Element) => (el.getBoundingClientRect().top - box.top) / scale;
  const start = parseFloat(getComputedStyle(page).paddingTop) || 0;
  const end = page.offsetHeight - (parseFloat(getComputedStyle(page).paddingBottom) || 0);
  const units = Array.from(page.querySelectorAll<HTMLElement>(".avoid-break"))
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { top: (r.top - box.top) / scale, bottom: (r.bottom - box.top) / scale };
    })
    .filter((u) => u.bottom - u.top > 0 && u.bottom - u.top <= printHeight);
  const keyed = new Map<Element, string>(spotsOf(page).map((s) => [s.el, s.key]));
  const forced = Array.from(page.querySelectorAll<HTMLElement>(".force-break")).map((el) => ({
    top: yOf(el),
    key: keyed.get(el) || null,
  }));
  const breaks: { cut: number; pageTop: number; key: string | null }[] = [];
  let pageTop = start;
  for (;;) {
    const limit = pageTop + printHeight;
    let cut = limit;
    let key: string | null = null;
    for (const u of units) {
      if (u.top > pageTop + 1 && u.top < cut && u.bottom > limit) cut = u.top;
    }
    for (const f of forced) {
      if (f.top > pageTop + 1 && f.top <= cut) {
        cut = f.top;
        key = f.key;
      }
    }
    if (cut === limit && limit >= end - 4) break;
    breaks.push({ cut, pageTop, key });
    pageTop = cut;
  }
  return breaks;
}

export function PageGuides({
  enabled,
  marginMm,
  breaks,
  onChangeBreaks,
  children,
}: {
  enabled: boolean;
  marginMm: number;
  breaks?: string[];
  onChangeBreaks?: (next: string[]) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [sheets, setSheets] = useState<Sheet[]>([]);
  const [spots, setSpots] = useState<Spot[][]>([]);
  const [drag, setDrag] = useState<{ index: number; top: number } | null>(null);
  const printHeight = (297 - 2 * marginMm) * MM;
  const current = breaks || [];

  useLayoutEffect(() => {
    const host = ref.current;
    if (!host || !enabled) {
      setGuides([]);
      setSheets([]);
      setSpots([]);
      return;
    }
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const hostBox = host.getBoundingClientRect();
        const scale = host.offsetHeight ? hostBox.height / host.offsetHeight : 1;
        const g: Guide[] = [];
        const s: Sheet[] = [];
        const sp: Spot[][] = [];
        let pageNo = 1;
        host.querySelectorAll<HTMLElement>(".a4-page").forEach((page, sheet) => {
          // Ngắt trang kéo tay ở khối bên trong bài: gắn class trực tiếp
          const pageSpots = spotsOf(page);
          pageSpots.forEach(({ el, key }) => {
            if (!key.includes("#")) return;
            const want = current.includes(key);
            if (want !== el.classList.contains("force-break")) el.classList.toggle("force-break", want);
          });
          const r = page.getBoundingClientRect();
          const top = (r.top - hostBox.top) / scale;
          const left = (r.left - hostBox.left) / scale;
          const width = r.width / scale;
          sp.push(
            pageSpots.map(({ el, key }) => ({
              key,
              top: (el.getBoundingClientRect().top - hostBox.top) / scale,
            }))
          );
          const found = findBreaks(page, scale, printHeight);
          s.push({ top, left, width, pages: found.length + 1, start: pageNo });
          found.forEach((b, i) =>
            g.push({
              top: top + b.cut,
              left,
              width,
              page: pageNo + i + 1,
              sheet,
              pageTop: top + b.pageTop,
              maxTop: top + b.pageTop + printHeight,
              key: b.key,
            })
          );
          pageNo += found.length + 1;
        });
        setGuides(g);
        setSheets(s);
        setSpots(sp);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    host.querySelectorAll(".a4-page").forEach((p) => ro.observe(p));
    const mo = new MutationObserver(measure);
    mo.observe(host, { childList: true, subtree: true, characterData: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, marginMm, breaks]);

  const total = sheets.reduce((n, s) => n + s.pages, 0);

  /** Chỗ ngắt gần vị trí chuột nhất, không vượt quá đáy trang. */
  const snap = (g: Guide, y: number): Spot | null => {
    let best: Spot | null = null;
    for (const s of spots[g.sheet] || []) {
      if (s.top <= g.pageTop + 8 || s.top > g.maxTop + 1) continue;
      if (!best || Math.abs(s.top - y) < Math.abs(best.top - y)) best = s;
    }
    return best;
  };

  const yFromEvent = (e: React.PointerEvent) => {
    const host = ref.current!;
    const box = host.getBoundingClientRect();
    const scale = host.offsetHeight ? box.height / host.offsetHeight : 1;
    return (e.clientY - box.top) / scale;
  };

  const finishDrag = (g: Guide, y: number) => {
    setDrag(null);
    if (!onChangeBreaks) return;
    // Kéo xuống tận đáy trang: bỏ ngắt tay, để tự ngắt như cũ
    if (y >= g.maxTop - 4) {
      if (g.key) onChangeBreaks(current.filter((k) => k !== g.key));
      return;
    }
    const target = snap(g, y);
    if (!target || !onChangeBreaks || Math.abs(target.top - g.top) < 2) return;
    const next = current.filter((k) => k !== g.key && k !== target.key);
    onChangeBreaks([...next, target.key]);
  };

  return (
    <div ref={ref} className="relative">
      {children}
      {enabled &&
        sheets.map((s, i) => (
          <div
            key={`s${i}`}
            className="no-print pointer-events-none absolute z-30 -translate-y-full pb-1 text-[11px] font-bold text-ink/70"
            style={{ top: s.top, left: s.left }}
          >
            Trang {s.start}
            {s.pages > 1 ? `–${s.start + s.pages - 1}` : ""} / {total} · khổ A4
          </div>
        ))}
      {enabled &&
        guides.map((g, i) => {
          const dragging = drag?.index === i;
          const toAuto = dragging && drag.top >= g.maxTop - 4;
          const preview = dragging && !toAuto ? snap(g, drag.top) : null;
          const canDrag = !!onChangeBreaks && (spots[g.sheet] || []).length > 0;
          return (
            <React.Fragment key={`g${i}`}>
              <div
                className={`no-print absolute z-40 -translate-y-1/2 py-2 group ${
                  canDrag ? "cursor-ns-resize touch-none" : "pointer-events-none"
                }`}
                style={{ top: g.top, left: g.left, width: g.width }}
                title={canDrag ? "Giữ chuột kéo lên để chọn chỗ sang trang, kéo xuống đáy để app tự ngắt" : undefined}
                onPointerDown={(e) => {
                  if (!canDrag) return;
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDrag({ index: i, top: g.top });
                }}
                onPointerMove={(e) => {
                  if (!dragging) return;
                  const y = Math.min(g.maxTop, Math.max(g.pageTop + 8, yFromEvent(e)));
                  setDrag({ index: i, top: y });
                }}
                onPointerUp={(e) => dragging && finishDrag(g, yFromEvent(e))}
                onPointerCancel={() => setDrag(null)}
              >
                <div
                  className={`border-t-2 border-dashed border-coral ${
                    dragging ? "opacity-30" : canDrag ? "group-hover:border-solid" : ""
                  }`}
                />
                <span className="absolute right-2 top-0 flex items-center gap-1 rounded-full bg-coral px-2 py-0.5 text-[10px] font-bold text-white shadow">
                  {canDrag && <GripHorizontal className="w-3 h-3" />}
                  Hết trang {g.page - 1} · Trang {g.page}
                </span>
              </div>
              {dragging && (
                <>
                  <div
                    className="no-print pointer-events-none absolute z-40 border-t border-coral/50"
                    style={{ top: drag.top, left: g.left, width: g.width }}
                  />
                  {toAuto && (
                    <span
                      className="no-print pointer-events-none absolute z-40 -translate-y-full rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white shadow"
                      style={{ top: drag.top, left: g.left + 8 }}
                    >
                      Thả để app tự ngắt trang
                    </span>
                  )}
                  {preview && (
                    <div
                      className="no-print pointer-events-none absolute z-40 border-t-[3px] border-coral"
                      style={{ top: preview.top, left: g.left, width: g.width }}
                    >
                      <span className="absolute left-2 -top-3 rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white shadow">
                        Thả để sang trang {g.page} từ đây
                      </span>
                    </div>
                  )}
                </>
              )}
            </React.Fragment>
          );
        })}
    </div>
  );
}
