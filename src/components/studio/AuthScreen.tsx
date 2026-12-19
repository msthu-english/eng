"use client";

import React, { useState } from "react";
import { Lock, Mail, User } from "lucide-react";
import { fieldClass, Segmented } from "@/components/studio/ui";
import { clientLogin, clientRegister } from "@/lib/client/saas-store";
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
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("admin@msthu.edu.vn");
  const [password, setPassword] = useState("msthu123");
  const [name, setName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res =
      mode === "login"
        ? clientLogin(email, password)
        : clientRegister({ email, password, name, schoolName });

    if (res.error || !res.user) {
      setError(res.error || "Đăng nhập thất bại.");
    } else {
      onAuthenticated(res.user);
    }
  };

  const quickLogin = (demoEmail: string, demoPw: string) => {
    const res = clientLogin(demoEmail, demoPw);
    if (res.user) {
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
            Tạo đề tiếng Anh tiểu học
          </h1>
          <p className="text-base lg:text-lg mt-3 max-w-[46ch]">
            Global Success, i-Learn Smart Start, Family and Friends từ lớp 1 đến lớp 5.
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
          <div className="mb-6">
            <Segmented
              label="Đăng nhập hoặc đăng ký"
              options={[
                ["login", "Đăng nhập"],
                ["register", "Đăng ký giáo viên"],
              ]}
              value={mode}
              onChange={setMode}
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === "register" && (
              <>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Họ tên Giáo viên
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-ink/55 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="VD: Cô Minh Thư"
                      className={`${fieldClass} pl-9`}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Trường / Trung tâm (Tùy chọn)
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="VD: Trường Tiểu học Chu Văn An"
                    className={fieldClass}
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-semibold mb-1">
                Email đăng nhập
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink/55 absolute left-3 top-3.5" />
                <input
                  type="email"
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
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${fieldClass} pl-9`}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-coral/10 text-coral-dark text-sm font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-13 bg-coral hover:bg-coral-dark text-white font-display font-bold text-lg rounded-2xl transition cursor-pointer"
            >
              {mode === "login" ? "Vào tạo đề" : "Tạo tài khoản"}
            </button>
          </form>

          {/* 1-Click Quick Login Buttons */}
          <div className="mt-6 pt-5 border-t border-ink/15">
            <div className="text-sm mb-2">
              Vào nhanh bằng tài khoản có sẵn
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => quickLogin("admin@msthu.edu.vn", "msthu123")}
                className="min-h-11 px-2 rounded-xl bg-brand-soft hover:bg-brand/15 text-brand text-[13px] font-semibold cursor-pointer"
              >
                Admin Ms Thư
              </button>
              <button
                type="button"
                onClick={() => quickLogin("teacher@msthu.edu.vn", "teacher123")}
                className="min-h-11 px-2 rounded-xl bg-brand-soft hover:bg-brand/15 text-brand text-[13px] font-semibold cursor-pointer"
              >
                Giáo Viên Pro
              </button>
              <button
                type="button"
                onClick={() => quickLogin("trial@msthu.edu.vn", "trial123")}
                className="min-h-11 px-2 rounded-xl bg-brand-soft hover:bg-brand/15 text-brand text-[13px] font-semibold cursor-pointer"
              >
                Dùng Thử
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
