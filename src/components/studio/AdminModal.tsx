"use client";

import React, { useEffect, useState } from "react";
import {
  Cpu,
  CalendarDays,
  Database,
  Plus,
  Settings,
  Shield,
  Upload,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { SeasonSettings } from "@/components/studio/season/SeasonSettings";
import { probeLocalService } from "@/lib/client/browser-media";
import {
  clientAdminCreateUser,
  clientAdminPatchUser,
  clientAdminSetPassword,
  clientGetSettings,
  clientGetStats,
  clientImportQuestions,
  clientListUsers,
  clientSaveSettings,
} from "@/lib/client/saas-store";
import { countLibrary } from "@/lib/client/exam-library";
import type {
  AppUser,
  BookSeriesId,
  GradeLevel,
  SystemSettings,
  UserRole,
} from "@/types/exam";

interface AdminModalProps {
  currentUser: AppUser;
  onClose: () => void;
}

export function AdminModal({ currentUser, onClose }: AdminModalProps) {
  const isAdmin = currentUser.role === "ADMIN";
  const [tab, setTab] = useState<"users" | "settings" | "seasons" | "import">(
    isAdmin ? "users" : "import"
  );

  const [users, setUsers] = useState<AppUser[]>([]);
  const [examsCount, setExamsCount] = useState(0);
  useEffect(() => {
    void countLibrary().then(setExamsCount, () => {});
  }, []);
  const [stats, setStats] = useState({
    usersCount: 0,
    bankCount: 0,
    assetsCount: 0,
  });
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwEdit, setPwEdit] = useState<{ id: string; value: string } | null>(null);
  const [newRole, setNewRole] = useState<UserRole>("TEACHER");
  const [newQuota, setNewQuota] = useState(100);

  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [comfyOnline, setComfyOnline] = useState(false);
  const [voiceStudioOnline, setVoiceStudioOnline] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const [impBook, setImpBook] = useState<BookSeriesId>("global-success");
  const [impGrade, setImpGrade] = useState<GradeLevel>(3);
  const [impText, setImpText] = useState("");
  const [impFile, setImpFile] = useState<File | null>(null);
  const [impResult, setImpResult] = useState<{
    insertedCount: number;
    preview: { exerciseType: string; prompt: string; answer: string }[];
  } | null>(null);

  useEffect(() => {
    const s = clientGetSettings();
    setSettings(s);
    if (isAdmin) {
      setUsers(clientListUsers());
      setStats(clientGetStats());
    }
    void probeLocalService(`${s.comfyUrl.replace(/\/$/, "")}/system_stats`).then(
      setComfyOnline
    );
    void probeLocalService(s.voiceStudioUrl).then(setVoiceStudioOnline);
  }, [isAdmin]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg("");
    const res = await clientAdminCreateUser({
      email: newEmail,
      name: newName,
      password: newPassword,
      role: newRole,
      monthlyQuota: newQuota,
    });
    if (res.user) {
      setUsers(clientListUsers());
      setStats(clientGetStats());
      setNewEmail("");
      setNewName("");
      setNewPassword("");
      setStatusMsg("Đã tạo tài khoản giáo viên mới thành công!");
    } else {
      setStatusMsg(res.error || "Lỗi tạo tài khoản");
    }
  };

  const handlePatchUser = (
    userId: string,
    patch: Partial<{ role: UserRole; monthlyQuota: number; isActive: boolean }>
  ) => {
    clientAdminPatchUser(userId, patch);
    setUsers(clientListUsers());
  };

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwEdit) return;
    const target = users.find((u) => u.id === pwEdit.id);
    const res = await clientAdminSetPassword(pwEdit.id, pwEdit.value);
    if (res.ok) {
      setPwEdit(null);
      setStatusMsg(`Đã đổi mật khẩu cho ${target?.email ?? "tài khoản"}.`);
    } else {
      setStatusMsg(res.error || "Không đổi được mật khẩu.");
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const saved = clientSaveSettings(settings);
    setSettings(saved);
    setStatusMsg("Đã lưu cấu hình AI, ComfyUI & VoiceStudio!");
  };

  const handleImportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg("");
    const res = await clientImportQuestions({
      file: impFile,
      rawText: impText,
      bookId: impBook,
      grade: impGrade,
      sourceLabel: currentUser.defaultAuthorCredit || "Ms Thư - English",
    });
    setImpResult(res);
    setStats(clientGetStats());
    setStatusMsg(`Đã bóc tách & nạp ${res.insertedCount} câu hỏi vào Ngân hàng đề!`);
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-brand text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="font-bold text-sm">
                Quản Trị Hệ Thống &amp; Ngân Hàng Đề — Ms Thư - English
              </h2>
              <p className="text-[13px] text-white/85">
                Quản lý tài khoản giáo viên, kết nối Local GPU (ComfyUI + VoiceStudio) &amp; Nạp kho đề Word (.docx)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/15 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-3 border-b border-slate-200 flex gap-2 bg-slate-50">
          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() => setTab("users")}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl border-b-2 flex items-center gap-1.5 cursor-pointer ${
                  tab === "users"
                    ? "border-brand text-brand bg-white"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                <Users className="w-4 h-4" />
                Giáo Viên &amp; Phân Quyền ({stats.usersCount})
              </button>
              <button
                type="button"
                onClick={() => setTab("settings")}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl border-b-2 flex items-center gap-1.5 cursor-pointer ${
                  tab === "settings"
                    ? "border-brand text-brand bg-white"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                <Settings className="w-4 h-4" />
                Cấu Hình ComfyUI / VoiceStudio / AI
              </button>
              <button
                type="button"
                onClick={() => setTab("seasons")}
                className={`px-4 py-2 text-xs font-bold rounded-t-xl border-b-2 flex items-center gap-1.5 cursor-pointer ${
                  tab === "seasons"
                    ? "border-brand text-brand bg-white"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                <CalendarDays className="w-4 h-4" />
                Giao Diện Theo Mùa
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setTab("import")}
            className={`px-4 py-2 text-xs font-bold rounded-t-xl border-b-2 flex items-center gap-1.5 cursor-pointer ${
              tab === "import"
                ? "border-brand text-brand bg-white"
                : "border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            <Database className="w-4 h-4" />
            Nạp Đề Word (.docx) Vào Ngân Hàng
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs flex-1">
          {statusMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
              {statusMsg}
            </div>
          )}

          {tab === "users" && isAdmin && (
            <div className="space-y-5">
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "Tổng Tài Khoản", val: stats.usersCount },
                  { label: "Đề Đã Lưu", val: examsCount },
                  { label: "Câu Hỏi Nạp Thêm", val: stats.bankCount },
                  { label: "Tranh AI Đã Cache", val: stats.assetsCount },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="p-3 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <div className="text-slate-500 font-semibold">{s.label}</div>
                    <div className="text-xl font-black text-brand mt-0.5">
                      {s.val}
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleCreateUser}
                className="p-4 rounded-xl border border-brand/30 bg-brand-soft grid grid-cols-12 gap-2.5 items-end"
              >
                <div className="col-span-3">
                  <label className="block font-bold text-slate-700 mb-1">
                    Họ tên Giáo viên
                  </label>
                  <input
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Cô Lan Anh"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div className="col-span-3">
                  <label className="block font-bold text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="gv@school.edu.vn"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">
                    Mật khẩu
                  </label>
                  <input
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">
                    Quyền &amp; Hạn mức
                  </label>
                  <div className="flex gap-1">
                    <select
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value as UserRole)}
                      className="px-1.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="TEACHER">TEACHER</option>
                      <option value="TRIAL">TRIAL</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                    <input
                      type="number"
                      value={newQuota}
                      onChange={(e) => setNewQuota(Number(e.target.value))}
                      className="w-14 px-1.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                </div>
                <div className="col-span-2">
                  <button
                    type="submit"
                    className="w-full py-1.5 px-3 bg-brand hover:bg-brand-dark text-white font-bold rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm GV
                  </button>
                </div>
              </form>

              <table className="w-full border-collapse border border-slate-200">
                <thead>
                  <tr className="bg-slate-100 text-left">
                    <th className="p-2.5 border border-slate-200">Họ tên / Email</th>
                    <th className="p-2.5 border border-slate-200">Phân quyền</th>
                    <th className="p-2.5 border border-slate-200">Đã dùng / Tháng</th>
                    <th className="p-2.5 border border-slate-200">Trạng thái</th>
                    <th className="p-2.5 border border-slate-200">Mật khẩu</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-slate-200">
                      <td className="p-2.5">
                        <div className="font-bold text-slate-900">{u.name}</div>
                        <div className="text-slate-500">{u.email}</div>
                      </td>
                      <td className="p-2.5">
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handlePatchUser(u.id, {
                              role: e.target.value as UserRole,
                            })
                          }
                          className="border border-slate-300 rounded px-2 py-1 font-bold"
                        >
                          <option value="ADMIN">ADMIN</option>
                          <option value="TEACHER">TEACHER</option>
                          <option value="TRIAL">TRIAL</option>
                        </select>
                      </td>
                      <td className="p-2.5">
                        <span className="font-bold text-brand">
                          {u.usedThisMonth}
                        </span>{" "}
                        /{" "}
                        <input
                          type="number"
                          defaultValue={u.monthlyQuota}
                          onBlur={(e) =>
                            handlePatchUser(u.id, {
                              monthlyQuota: Number(e.target.value),
                            })
                          }
                          className="w-16 border border-slate-300 rounded px-1.5 py-0.5 font-bold"
                        />{" "}
                        đề
                      </td>
                      <td className="p-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            handlePatchUser(u.id, { isActive: !u.isActive })
                          }
                          className={`px-2.5 py-1 rounded-full font-bold cursor-pointer ${
                            u.isActive
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {u.isActive ? "Đang hoạt động" : "Đã khóa"}
                        </button>
                      </td>
                      <td className="p-2.5">
                        {pwEdit?.id === u.id ? (
                          <form onSubmit={handleSetPassword} className="flex gap-1">
                            <input
                              autoFocus
                              type="text"
                              name="new-password"
                              autoComplete="new-password"
                              aria-label={`Mật khẩu mới cho ${u.email}`}
                              minLength={6}
                              required
                              value={pwEdit.value}
                              onChange={(e) => setPwEdit({ id: u.id, value: e.target.value })}
                              placeholder="Tối thiểu 6 ký tự"
                              className="w-32 border border-slate-300 rounded px-1.5 py-1"
                            />
                            <button
                              type="submit"
                              className="px-2 py-1 rounded bg-brand text-white font-bold cursor-pointer"
                            >
                              Lưu
                            </button>
                            <button
                              type="button"
                              onClick={() => setPwEdit(null)}
                              className="px-2 py-1 rounded text-slate-600 hover:bg-slate-100 cursor-pointer"
                            >
                              Hủy
                            </button>
                          </form>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPwEdit({ id: u.id, value: "" })}
                            className="px-2.5 py-1 rounded-full font-bold text-brand bg-brand-soft hover:bg-brand/15 cursor-pointer"
                          >
                            Đổi mật khẩu
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "settings" && isAdmin && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-brand/30 bg-brand-soft">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-extrabold text-brand flex items-center gap-1.5">
                      <Cpu className="w-4 h-4" />
                      ComfyUI Local (Khi mở trên máy RTX 4070)
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        comfyOnline
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-brand-soft text-brand"
                      }`}
                    >
                      {comfyOnline ? "Server 8188 Online" : "Dùng SVG Clipart Sẵn"}
                    </span>
                  </div>
                  <input
                    value={settings.comfyUrl}
                    onChange={(e) =>
                      setSettings({ ...settings, comfyUrl: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                    placeholder="http://127.0.0.1:8188"
                  />
                </div>

                <div className="p-3.5 rounded-xl border border-orange-200 bg-orange-50/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-extrabold text-orange-950 flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4" />
                      VoiceStudio Local &amp; Web Speech
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        voiceStudioOnline
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-sky-100 text-sky-800"
                      }`}
                    >
                      {voiceStudioOnline
                        ? "VoiceStudio Online"
                        : "Loa Phòng Thi Web Speech Sẵn Sàng"}
                    </span>
                  </div>
                  <input
                    value={settings.voiceStudioUrl}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        voiceStudioUrl: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                    placeholder="http://127.0.0.1:3900"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">
                      Nguồn góc đề mặc định
                    </label>
                    <input
                      value={settings.defaultBrandingCredit}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          defaultBrandingCredit: e.target.value,
                        })
                      }
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">
                      AI Mở rộng Đoạn văn (Tùy chọn)
                    </label>
                    <select
                      value={settings.llmProvider}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          llmProvider: e.target
                            .value as SystemSettings["llmProvider"],
                        })
                      }
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold"
                    >
                      <option value="builtin">
                        Ngân hàng SGK Chuẩn tích hợp sẵn (0đ, tức thì)
                      </option>
                      <option value="gemini">Gemini API Key</option>
                      <option value="openai-compatible">OpenAI-Compatible API</option>
                    </select>
                  </div>
                </div>

                {settings.llmProvider !== "builtin" && (
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="password"
                      value={settings.llmApiKey}
                      onChange={(e) =>
                        setSettings({ ...settings, llmApiKey: e.target.value })
                      }
                      placeholder="Nhập Gemini / OpenAI API Key"
                      className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                    />
                    <input
                      value={settings.llmModel}
                      onChange={(e) =>
                        setSettings({ ...settings, llmModel: e.target.value })
                      }
                      placeholder="gemini-2.5-flash"
                      className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="px-5 py-2 bg-brand hover:bg-brand-dark text-white font-bold rounded-xl cursor-pointer"
              >
                Lưu Cấu Hình
              </button>
            </form>
          )}

          {tab === "seasons" && isAdmin && <SeasonSettings onPreview={onClose} />}

          {tab === "import" && (
            <form onSubmit={handleImportSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Thuộc Bộ Sách
                  </label>
                  <select
                    value={impBook}
                    onChange={(e) => setImpBook(e.target.value as BookSeriesId)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  >
                    <option value="global-success">Global Success</option>
                    <option value="smart-start">i-Learn Smart Start</option>
                    <option value="family-and-friends">
                      Family and Friends (National Edition)
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Khối Lớp
                  </label>
                  <select
                    value={impGrade}
                    onChange={(e) =>
                      setImpGrade(Number(e.target.value) as GradeLevel)
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  >
                    {[1, 2, 3, 4, 5].map((g) => (
                      <option key={g} value={g}>
                        Lớp {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Tải lên file Đề thi / Đề cương Word (.docx)
                </label>
                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-brand/30 bg-brand-soft rounded-xl p-4 cursor-pointer hover:bg-brand-soft">
                  <Upload className="w-4 h-4 text-brand" />
                  <span className="font-semibold text-brand">
                    {impFile
                      ? `Đã chọn: ${impFile.name}`
                      : "Chọn file .docx từ máy tính để tự động tách câu hỏi"}
                  </span>
                  <input
                    type="file"
                    accept=".docx"
                    onChange={(e) => setImpFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Hoặc dán nhanh danh sách câu hỏi:
                </label>
                <textarea
                  rows={5}
                  value={impText}
                  onChange={(e) => setImpText(e.target.value)}
                  placeholder={`Ví dụ:\n1. Hello, I'm ____. *A. Ben   B. bye   C. fine\n2. I'm / Hi, / Nam. / -> Hi, I'm Nam.\n3. Tên mình là Mai. -> My name is Mai.`}
                  className="w-full p-3 border border-slate-300 rounded-xl font-mono text-xs"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2 bg-brand hover:bg-brand-dark text-white font-bold rounded-xl cursor-pointer"
              >
                Bóc Tách &amp; Lưu Vào Ngân Hàng Đề
              </button>

              {impResult && impResult.preview.length > 0 && (
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="font-bold text-slate-800">
                    Xem trước các câu vừa nạp ({impResult.insertedCount} câu):
                  </div>
                  {impResult.preview.map((p, idx) => (
                    <div key={idx} className="text-[13px] text-slate-700">
                      <span className="font-bold text-brand">
                        [{p.exerciseType}]
                      </span>{" "}
                      {p.prompt} &rarr;{" "}
                      <strong className="text-emerald-700">{p.answer}</strong>
                    </div>
                  ))}
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
