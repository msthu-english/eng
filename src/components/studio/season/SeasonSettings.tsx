"use client";

import React, { useState } from "react";
import { previewSeason, readSeasonConfigs, saveSeasonConfigs } from "@/lib/client/use-season";
import { nextRange, parseDayMonth, SEASONS, type Season, type SeasonConfig, type SeasonConfigs } from "@/lib/seasons";
import { SEASON_ICON } from "@/components/studio/season/SeasonScene";

const show = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
const inputClass = "h-9 px-2 border border-slate-300 rounded-lg bg-white text-center text-sm tabular-nums";

/** Ô "ngày/tháng": gõ sai thì báo đỏ và giữ ngày cũ. */
function DayMonthInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [text, setText] = useState(value);
  const bad = !parseDayMonth(text);
  return (
    <input
      aria-label={label}
      aria-invalid={bad}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        if (parseDayMonth(e.target.value)) onChange(e.target.value.trim());
      }}
      className={`${inputClass} w-16 ${bad ? "border-coral text-coral-dark" : ""}`}
    />
  );
}

export function SeasonSettings({ onPreview }: { onPreview: () => void }) {
  const [configs, setConfigs] = useState<SeasonConfigs>(readSeasonConfigs);
  /** Tăng lên khi trả về mặc định để các ô nhập nạp lại giá trị. */
  const [version, setVersion] = useState(0);

  const save = (next: SeasonConfigs) => {
    setConfigs(next);
    saveSeasonConfigs(next);
  };
  const patch = (s: Season, change: SeasonConfig) =>
    save({ ...configs, [s.id]: { ...configs[s.id], ...change } });

  return (
    <div className="space-y-3 text-sm text-ink">
      <p>
        App tự đổi giao diện theo ngày. Tết và Trung thu tính theo âm lịch. Các chỉnh sửa ở đây chỉ áp dụng cho máy này.
      </p>
      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {SEASONS.map((s) => {
          const cfg = configs[s.id];
          const on = !cfg?.off;
          const range = nextRange(s, cfg);
          const fixed = cfg?.fixed ?? s.fixed;
          const lunar = s.lunar && { ...s.lunar, ...cfg?.lunar };
          const Icon = SEASON_ICON[s.id];
          return (
            <li key={`${s.id}-${version}`} className="py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <label className="w-36 flex items-center gap-2 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={(e) => patch(s, { off: !e.target.checked })}
                  className="w-4.5 h-4.5 accent-brand"
                />
                <Icon className="w-4 h-4 text-brand" />
                {s.label}
              </label>
              <div className={`flex-1 min-w-64 ${on ? "" : "opacity-45"}`}>
                {fixed && (
                  <span className="flex items-center gap-2">
                    Từ
                    <DayMonthInput label={`${s.label}: từ ngày`} value={fixed.start} onChange={(start) => patch(s, { fixed: { ...fixed, start } })} />
                    đến hết
                    <DayMonthInput label={`${s.label}: đến hết ngày`} value={fixed.end} onChange={(end) => patch(s, { fixed: { ...fixed, end } })} />
                  </span>
                )}
                {lunar && (
                  <span className="flex items-center gap-2">
                    Trước
                    {(["before", "after"] as const).map((k) => (
                      <React.Fragment key={k}>
                        {k === "after" && "ngày, sau"}
                        <input
                          type="number"
                          min={0}
                          max={60}
                          aria-label={`${s.label}: số ngày ${k === "before" ? "trước" : "sau"} ${lunar.name}`}
                          value={lunar[k]}
                          onChange={(e) =>
                            patch(s, {
                              lunar: {
                                before: lunar.before,
                                after: lunar.after,
                                [k]: Math.min(60, Math.max(0, Math.floor(Number(e.target.value) || 0))),
                              },
                            })
                          }
                          className={`${inputClass} w-16`}
                        />
                      </React.Fragment>
                    ))}
                    ngày ({lunar.name})
                  </span>
                )}
                <span className="block mt-1 text-[13px] text-ink/65">
                  {on && range ? `${range.start <= new Date() ? "Đang hiện" : "Lần tới"}: ${show(range.start)} – ${show(range.end)}` : "Đang tắt"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  previewSeason(s.id);
                  onPreview();
                }}
                className="min-h-9 px-3 rounded-lg font-semibold text-brand hover:bg-brand-soft cursor-pointer"
              >
                Xem thử
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => {
          save({});
          setVersion(version + 1);
        }}
        className="min-h-9 px-3 -ml-3 rounded-lg font-semibold text-brand hover:bg-brand-soft cursor-pointer"
      >
        Trả tất cả về ngày mặc định
      </button>
    </div>
  );
}
