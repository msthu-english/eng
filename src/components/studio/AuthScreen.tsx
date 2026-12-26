"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail, Star } from "lucide-react";
import { SeasonScene } from "@/components/studio/season/SeasonScene";
import { fieldClass } from "@/components/studio/ui";
import { clientLogin, clientRememberedEmail } from "@/lib/client/saas-store";
import type { Season } from "@/lib/seasons";
import type { AppUser } from "@/types/exam";

interface AuthScreenProps {
  onAuthenticated: (user: AppUser) => void;
  season?: Season | null;
}

export function AuthScreen({ onAuthenticated, season = null }: AuthScreenProps) {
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

  return (
    <div className="relative isolate min-h-screen flex flex-col items-center px-4 pt-24 pb-40 text-ink">
      {season && <SeasonScene id={season.id} className="fixed inset-0 -z-10" />}
      {season && (
        <p className="mb-4 px-4 py-1.5 rounded-full bg-white shadow-[0_0_0_1px_rgb(38_43_69/0.05)] text-[15px] font-semibold text-[var(--season-accent)] flex items-center gap-2">
          <Star className="w-4 h-4 text-[#c79a3b]" />
          {season.greeting}
        </p>
      )}
      <h1 className="text-center font-semibold whitespace-nowrap text-[2.4rem] sm:text-6xl leading-[1.14] tracking-[-0.035em]">
        Ms Thư - English
      </h1>
      <p className="mt-2 text-lg sm:text-xl text-ink/80">English Test Maker</p>

      <div className="studio-card w-full max-w-[464px] mt-8 !p-6 sm:!p-[30px]">
        <div>
          <h2 className="font-semibold text-[1.75rem] leading-tight tracking-[-0.022em] mb-1">Đăng nhập</h2>
          <p className="text-sm text-ink/70 mb-5">
            Tài khoản do Ms Thư cấp. Chưa có tài khoản thì liên hệ Ms Thư.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Email đăng nhập
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink/55 absolute left-3 top-3" />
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
                <Lock className="w-4 h-4 text-ink/55 absolute left-3 top-3" />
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
              className="w-full disabled:opacity-60 min-h-[50px] bg-brand hover:bg-brand-dark text-white font-semibold rounded-full transition cursor-pointer"
            >
              Vào tạo đề
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
