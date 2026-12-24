"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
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
    <div className="min-h-screen grid lg:grid-cols-[1.15fr_1fr] bg-white text-ink">
      <div className="bg-sun flex flex-col">
        <div
          className={`relative isolate p-6 lg:p-12 flex-1 flex flex-col ${
            season ? `pt-28 pb-44 lg:pt-32 ${season.dark ? "text-white" : "text-ink"}` : "justify-center"
          }`}
        >
          {season && <SeasonScene id={season.id} className="absolute inset-0 -z-10" />}
          {season && (
            <p className="font-script text-4xl lg:text-5xl text-[var(--season-accent)] mb-3">{season.greeting}</p>
          )}
          <h1
            className={`font-display font-extrabold whitespace-nowrap text-4xl sm:text-6xl xl:text-7xl leading-[1.05] ${
              season?.dark ? "text-white" : "text-brand"
            }`}
          >
            Ms Thư - English
          </h1>
          <p className="font-display font-bold text-2xl lg:text-3xl mt-3">English Test Maker</p>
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
              className="season-button w-full disabled:opacity-60 min-h-13 bg-coral hover:bg-coral-dark text-white font-display font-bold text-lg rounded-2xl transition cursor-pointer"
            >
              Vào tạo đề
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
