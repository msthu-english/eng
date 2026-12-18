"use client";

import React, { useState } from "react";
import { BookOpen, CheckCircle2, Lock, Mail, Sparkles, User } from "lucide-react";
import { clientLogin, clientRegister } from "@/lib/client/saas-store";
import type { AppUser } from "@/types/exam";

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full grid md:grid-cols-12 bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Feature Showcase */}
        <div className="md:col-span-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 text-white p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-bold mb-6">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ms Thư - English • Primary Exam Web App</span>
            </div>
            <h1 className="text-3xl font-black leading-tight mb-3">
              Hệ Thống Tạo Đề Thi Tiếng Anh Tiểu Học (Lớp 1 – Lớp 5)
            </h1>
            <p className="text-indigo-100 text-sm leading-relaxed mb-6">
              Chuẩn Chương trình GDPT 2018 Bộ GD&amp;ĐT — Tích hợp sẵn &ldquo;Bộ Tam&rdquo; SGK
              (186 Units), tranh minh họa đồng bộ, phát &amp; ghép bài nghe đọc 2 lần, xuất trọn gói A4 PDF &amp; Word.
            </p>

            <div className="space-y-3 text-sm">
              {[
                "Tích hợp sẵn Global Success, i-Learn Smart Start & Family and Friends (Lớp 1–5)",
                "4 Giao diện dàn trang A4 tuyệt đẹp (Thẻ màu 2 cột, Pastel, Đề Học kỳ, Đề cương Navy)",
                "Phát bài nghe phòng thi đọc 2 lần trực tiếp trên Web + Kết nối VoiceStudio / ComfyUI",
                "Xuất trọn gói PDF màu chuẩn in + Word (.docx) sửa được + ZIP + Đáp án",
              ].map((txt, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-300 shrink-0 mt-0.5" />
                  <span className="text-white/95 text-xs font-medium">{txt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-indigo-100">
            <span className="flex items-center gap-1.5 font-semibold">
              <BookOpen className="w-4 h-4" />
              Chuẩn đánh giá Thông tư 27
            </span>
            <span className="font-bold text-amber-200">Ms Thư - English</span>
          </div>
        </div>

        {/* Right Auth Form */}
        <div className="md:col-span-6 p-8 flex flex-col justify-center">
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                mode === "login"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Đăng Nhập
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                mode === "register"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Đăng Ký Giáo Viên
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === "register" && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Họ tên Giáo viên
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="VD: Cô Minh Thư"
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Trường / Trung tâm (Tùy chọn)
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="VD: Trường Tiểu học Chu Văn An"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email đăng nhập
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {error && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md transition cursor-pointer"
            >
              {mode === "login" ? "Vào Studio Tạo Đề" : "Tạo Tài Khoản Ngay"}
            </button>
          </form>

          {/* 1-Click Quick Login Buttons */}
          <div className="mt-5 pt-4 border-t border-slate-200">
            <div className="text-[11px] font-bold text-slate-500 mb-2">
              Vào nhanh 1 chạm (Dành cho Giáo viên &amp; Quản trị):
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => quickLogin("admin@msthu.edu.vn", "msthu123")}
                className="px-2 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-900 text-[11px] font-bold cursor-pointer"
              >
                Admin Ms Thư
              </button>
              <button
                type="button"
                onClick={() => quickLogin("teacher@msthu.edu.vn", "teacher123")}
                className="px-2 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-[11px] font-bold cursor-pointer"
              >
                Giáo Viên Pro
              </button>
              <button
                type="button"
                onClick={() => quickLogin("trial@msthu.edu.vn", "trial123")}
                className="px-2 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold cursor-pointer"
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
