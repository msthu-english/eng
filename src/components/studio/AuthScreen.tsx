"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { fieldClass } from "@/components/studio/ui";
import { clientLogin, clientRememberedEmail } from "@/lib/client/saas-store";
import type { AppUser } from "@/types/exam";

const CLASS_PHOTO: [file: string, background: string][] = [
  ["boy_ben", "bg-[#d6eeff]"],
  ["girl_mai", "bg-[#ffd0c4]"],
  ["teacher_ms", "bg-white"],
  ["girl_rosy", "bg-[#eef7e2]"],
  ["boy_nam", "bg-[#ffe9b0]"],
  ["girl_lucy", "bg-[#ece8ff]"],
];

interface AuthScreenProps {
  onAuthenticated: (user: AppUser) => void;
}

export function AuthScreen({ onAuthenticated }: AuthScreenProps) {
  const [email, setEmail] = useState(() =>
    typeof window === "undefined" ? "" : clientRememberedEmail()
  );
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await clientLogin(email, password, remember);
    setBusy(false);

    if (res.error || !res.user) {
      setError(res.error || "Đăng nhập thất bại.");
    } else {
      onAuthenticated(res.user);
    }
  };

  const assetPrefix = window.location.pathname.startsWith("/eng") ? "/eng" : "";

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.15fr_1fr] bg-white text-ink">
      <div className="bg-sun flex flex-col">
        <div className="p-6 lg:p-12 lg:pb-8 flex-1 flex flex-col justify-center">
          <p className="font-display font-bold text-xl text-brand">Ms Thư - English</p>
          <h1 className="font-display font-extrabold text-4xl lg:text-5xl leading-[1.1] mt-2 max-w-[14ch]">
            Tạo đề tiếng Anh lớp 1–12
          </h1>
          <p className="text-base lg:text-lg mt-3 max-w-[46ch]">
            Tiểu học: Global Success, i-Learn Smart Start, Family and Friends. Lớp 6–12: Global Success.
            Có tranh, file nghe đọc 2 lần, đáp án, bản in A4 và bản Word để sửa.
          </p>
        </div>
        <div className="grid grid-cols-6 lg:grid-cols-3">
          {CLASS_PHOTO.map(([file, background]) => (
            <div key={file} className={`${background} overflow-hidden`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${assetPrefix}/illustrations/chars/${file}.webp`}
                alt=""
                className="block w-full aspect-square lg:max-h-[30vh] object-contain object-bottom mix-blend-multiply"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-sm">
          <h2 className="font-display font-bold text-2xl mb-1">Đăng nhập</h2>
          <p className="text-sm text-ink/65 mb-5">
            Tài khoản do Ms Thư cấp. Chưa có tài khoản thì liên hệ Ms Thư.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Email đăng nhập
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink/55 absolute left-3 top-3.5" />
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`${fieldClass} pl-9`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-ink/55 absolute left-3 top-3.5" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  minLength={6}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${fieldClass} pl-9 pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute right-1 top-0 h-10 w-10 flex items-center justify-center text-ink/55 hover:text-ink cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="mt-0.5 w-4.5 h-4.5 shrink-0 accent-brand"
              />
              <span>
                <span className="font-semibold">Ghi nhớ đăng nhập trên máy này</span>
                <span className="block text-[13px] text-ink/65">
                  Lần sau mở lại không cần nhập. Máy dùng chung thì bỏ chọn.
                </span>
              </span>
            </label>

            {error && (
              <div className="p-3 rounded-xl bg-coral/10 text-coral-dark text-sm font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full disabled:opacity-60 min-h-13 bg-coral hover:bg-coral-dark text-white font-display font-bold text-lg rounded-2xl transition cursor-pointer"
            >
              Vào tạo đề
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
