"use client";

import React from "react";

/** Nhóm nút chọn một. */
export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [T, string][];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 p-1 rounded-full bg-brand-soft">
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={`flex-1 min-h-9 px-3 rounded-full text-[13px] font-semibold whitespace-nowrap transition cursor-pointer ${
            value === id
              ? "bg-brand text-white shadow-sm"
              : "text-ink/75 hover:bg-white hover:text-ink"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

/** Nút trên thanh công cụ của trang đề. */
export function ToolButton({
  icon,
  children,
  tone = "plain",
  pressed,
  ...rest
}: {
  icon: React.ReactNode;
  tone?: "plain" | "brand" | "sun";
  pressed?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const tones = {
    plain: pressed
      ? "bg-brand-soft text-brand"
      : "text-ink hover:bg-brand-soft hover:text-brand",
    brand: "bg-brand text-white hover:bg-brand-dark",
    sun: "bg-sun text-ink hover:bg-sun-dark",
  };
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={`min-h-10 px-3 lg:px-2.5 2xl:px-3.5 rounded-full text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${tones[tone]}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

export const fieldClass =
  "w-full min-h-10 px-3 py-2 rounded-[14px] border border-line bg-white text-sm text-ink placeholder:text-ink/45 hover:border-ink/30 focus:border-brand";
