"use client";

import JSZip from "jszip";
import type {
  AppUser,
  BookSeriesId,
  ExerciseType,
  GradeLevel,
  QuestionItem,
  SystemSettings,
  UserRole,
} from "@/types/exam";

const LS_USERS_KEY = "msthu_saas_users_v1";
const LS_SESSION_KEY = "msthu_saas_current_user_v1";
const LS_BANK_KEY = "msthu_saas_qbank_v1";
const LS_SETTINGS_KEY = "msthu_saas_settings_v1";
const LS_ASSETS_KEY = "msthu_saas_assets_v1";

export interface StoredUserRecord extends AppUser {
  passwordPlainOrHash: string;
}

export interface StoredBankEntry {
  id: string;
  bookId: BookSeriesId;
  grade: GradeLevel;
  unitId: string;
  exerciseType: ExerciseType;
  item: QuestionItem;
  sourceLabel: string;
  createdAt: string;
}

export const DEFAULT_CLIENT_SETTINGS: SystemSettings = {
  llmProvider: "builtin",
  llmBaseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
  llmApiKey: "",
  llmModel: "gemini-2.5-flash",
  comfyEnabled: true,
  comfyUrl: "http://127.0.0.1:8188",
  comfyModelMode: "qimg",
  voiceStudioEnabled: true,
  voiceStudioUrl: "http://127.0.0.1:3900",
  voiceStudioModel: "omnivoice",
  voiceStudioVoiceNarrator: "default",
  voiceStudioVoiceBoy: "default",
  voiceStudioVoiceGirl: "default",
  edgeTtsFallback: true,
  defaultBrandingCredit: "Ms Thư - English",
};

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

const LS_REMEMBER_EMAIL_KEY = "msthu_saas_remember_email_v1";

/** Phiên đăng nhập: ghi nhớ thì còn sau khi tắt trình duyệt, không thì hết khi đóng tab. */
function readSessionId(): string | null {
  if (typeof window === "undefined") return null;
  return (
    readJson<string | null>(LS_SESSION_KEY, null) ||
    (JSON.parse(window.sessionStorage.getItem(LS_SESSION_KEY) || "null") as string | null)
  );
}

function writeSession(userId: string | null, remember = true) {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(LS_SESSION_KEY);
  writeJson<string | null>(LS_SESSION_KEY, null);
  if (!userId) return;
  if (remember) writeJson(LS_SESSION_KEY, userId);
  else window.sessionStorage.setItem(LS_SESSION_KEY, JSON.stringify(userId));
}

/** Email đã ghi nhớ để điền sẵn lần sau (không bao giờ lưu mật khẩu). */
export function clientRememberedEmail(): string {
  return readJson<string>(LS_REMEMBER_EMAIL_KEY, "");
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function ensureSeedUsers(): StoredUserRecord[] {
  const existing = readJson<StoredUserRecord[]>(LS_USERS_KEY, []);
  if (existing.length > 0) return existing;

  const now = new Date().toISOString();
  const seeded: StoredUserRecord[] = [
    {
      id: "usr-admin-msthu",
      email: "admin@msthu.edu.vn",
      passwordPlainOrHash: "pbkdf2$120000$L9POmV+fvKn7FfWVZpikKg==$rN8GRLB1wk7FUamIsGCaH2LK5rvFr0wx1ATcz/f82PU=",
      name: "Ms Thư (Quản trị viên)",
      role: "ADMIN",
      planName: "Unlimited Admin",
      monthlyQuota: 99999,
      usedThisMonth: 0,
      defaultAuthorCredit: "Ms Thư - English",
      defaultSchoolName: "",
      isActive: true,
      createdAt: now,
    },
    {
      id: "usr-teacher-demo",
      email: "teacher@msthu.edu.vn",
      passwordPlainOrHash: "pbkdf2$120000$moxSZLI/prKeXEEBPHBlqQ==$xwnFyrckP4Ja4Kz7l/Km6ImOmbQa9Ho+XHpBE8UU864=",
      name: "Cô Minh Thư (Giáo viên)",
      role: "TEACHER",
      planName: "Gói Giáo Viên Pro",
      monthlyQuota: 150,
      usedThisMonth: 0,
      defaultAuthorCredit: "Ms Thư - English",
      defaultSchoolName: "TRƯỜNG TIỂU HỌC CHU VĂN AN",
      isActive: true,
      createdAt: now,
    },
    {
      id: "usr-trial-demo",
      email: "trial@msthu.edu.vn",
      passwordPlainOrHash: "pbkdf2$120000$8iYCD5pu4uJmOTEfPfmMnw==$EiMfo8ctFhL6otiNGppCbb2EHgrijmJIY5KbYpC/C8w=",
      name: "Giáo viên Dùng thử",
      role: "TRIAL",
      planName: "Gói Dùng Thử (10 đề)",
      monthlyQuota: 10,
      usedThisMonth: 0,
      defaultAuthorCredit: "Ms Thư - English",
      defaultSchoolName: "",
      isActive: true,
      createdAt: now,
    },
  ];
  writeJson(LS_USERS_KEY, seeded);
  return seeded;
}

/** Mật khẩu lưu dạng băm PBKDF2, không còn chữ thô trong mã nguồn hay bộ nhớ trình duyệt. */
async function hashPassword(password: string, saltB64?: string): Promise<string> {
  const salt = saltB64
    ? Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0))
    : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 120000 },
    key,
    256
  );
  const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
  return `pbkdf2$120000$${b64(salt)}$${b64(new Uint8Array(bits))}`;
}

async function passwordMatches(stored: string, password: string): Promise<boolean> {
  // Tài khoản cũ còn mật khẩu thô: so thẳng, rồi đổi sang băm khi đăng nhập
  if (!stored.startsWith("pbkdf2$")) return stored === password;
  const [, , salt] = stored.split("$");
  return (await hashPassword(password, salt)) === stored;
}

function stripSecret(u: StoredUserRecord): AppUser {
  const { passwordPlainOrHash: _pw, ...rest } = u;
  void _pw;
  return rest;
}

export function clientGetCurrentUser(): AppUser | null {
  const users = ensureSeedUsers();
  const activeId = readSessionId();
  if (!activeId) return null;
  const found = users.find((u) => u.id === activeId && u.isActive);
  return found ? stripSecret(found) : null;
}

export async function clientLogin(
  email: string,
  password: string,
  remember = true
): Promise<{ user?: AppUser; error?: string }> {
  const users = ensureSeedUsers();
  const found = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase()
  );
  if (!found || !(await passwordMatches(found.passwordPlainOrHash, password))) {
    return { error: "Email hoặc mật khẩu không chính xác." };
  }
  if (!found.isActive) {
    return {
      error: "Tài khoản này đang tạm khóa. Vui lòng liên hệ Admin Ms Thư.",
    };
  }
  if (!found.passwordPlainOrHash.startsWith("pbkdf2$")) {
    const hashed = await hashPassword(password);
    writeJson(
      LS_USERS_KEY,
      users.map((u) => (u.id === found.id ? { ...u, passwordPlainOrHash: hashed } : u))
    );
  }
  writeSession(found.id, remember);
  writeJson(LS_REMEMBER_EMAIL_KEY, remember ? found.email : "");
  return { user: stripSecret(found) };
}

export function clientLogout() {
  writeSession(null);
}

/** Tài khoản admin đang đăng nhập (null nếu không phải admin). */
function currentAdmin(users: StoredUserRecord[]): StoredUserRecord | null {
  const sessionId = readSessionId();
  const me = users.find((u) => u.id === sessionId && u.isActive);
  return me?.role === "ADMIN" ? me : null;
}

export function clientListUsers(): AppUser[] {
  if (!currentAdmin(ensureSeedUsers())) return [];
  return ensureSeedUsers().map(stripSecret);
}

export async function clientAdminCreateUser(input: {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  monthlyQuota: number;
}): Promise<{ user?: AppUser; error?: string }> {
  const users = ensureSeedUsers();
  if (!currentAdmin(users)) {
    return { error: "Chỉ tài khoản quản trị mới tạo được tài khoản." };
  }
  if (input.password.trim().length < 6) {
    return { error: "Mật khẩu cần tối thiểu 6 ký tự." };
  }
  if (
    users.some((u) => u.email.toLowerCase() === input.email.trim().toLowerCase())
  ) {
    return { error: "Email này đã tồn tại." };
  }
  const created: StoredUserRecord = {
    id: uid("usr"),
    email: input.email.trim().toLowerCase(),
    passwordPlainOrHash: await hashPassword(input.password),
    name: input.name.trim(),
    role: input.role,
    planName:
      input.role === "ADMIN"
        ? "Unlimited Admin"
        : input.role === "TRIAL"
        ? `Gói Dùng Thử (${input.monthlyQuota} đề)`
        : "Gói Giáo Viên Pro",
    monthlyQuota: input.monthlyQuota,
    usedThisMonth: 0,
    defaultAuthorCredit: "Ms Thư - English",
    defaultSchoolName: "",
    isActive: true,
    createdAt: new Date().toISOString(),
  };
  writeJson(LS_USERS_KEY, [created, ...users]);
  return { user: stripSecret(created) };
}

export function clientAdminPatchUser(
  userId: string,
  patch: Partial<{
    role: UserRole;
    monthlyQuota: number;
    isActive: boolean;
  }>
): AppUser | null {
  const users = ensureSeedUsers();
  if (!currentAdmin(users)) return null;
  let updatedTarget: StoredUserRecord | null = null;
  const next = users.map((u) => {
    if (u.id !== userId) return u;
    updatedTarget = {
      ...u,
      role: patch.role ?? u.role,
      monthlyQuota: patch.monthlyQuota ?? u.monthlyQuota,
      isActive: patch.isActive ?? u.isActive,
    };
    return updatedTarget;
  });
  writeJson(LS_USERS_KEY, next);
  return updatedTarget ? stripSecret(updatedTarget) : null;
}

/** Chỉ tài khoản admin đang đăng nhập mới đổi được mật khẩu, của mình hay của người khác. */
export async function clientAdminSetPassword(
  userId: string,
  newPassword: string
): Promise<{ ok?: true; error?: string }> {
  const users = ensureSeedUsers();
  if (!currentAdmin(users)) {
    return { error: "Chỉ tài khoản quản trị mới đổi được mật khẩu." };
  }
  if (newPassword.trim().length < 6) {
    return { error: "Mật khẩu mới cần tối thiểu 6 ký tự." };
  }
  if (!users.some((u) => u.id === userId)) {
    return { error: "Không tìm thấy tài khoản." };
  }
  const hashed = await hashPassword(newPassword);
  writeJson(
    LS_USERS_KEY,
    users.map((u) => (u.id === userId ? { ...u, passwordPlainOrHash: hashed } : u))
  );
  return { ok: true };
}

export function clientIncrementQuota(userId: string, count: number) {
  const users = ensureSeedUsers();
  writeJson(
    LS_USERS_KEY,
    users.map((u) =>
      u.id === userId ? { ...u, usedThisMonth: u.usedThisMonth + count } : u
    )
  );
}

export function clientGetSettings(): SystemSettings {
  return {
    ...DEFAULT_CLIENT_SETTINGS,
    ...readJson<Partial<SystemSettings>>(LS_SETTINGS_KEY, {}),
  };
}

export function clientSaveSettings(
  patch: Partial<SystemSettings>
): SystemSettings {
  const merged = { ...clientGetSettings(), ...patch };
  writeJson(LS_SETTINGS_KEY, merged);
  return merged;
}

export function clientGetCachedAsset(visualKey: string): string | null {
  const map = readJson<Record<string, string>>(LS_ASSETS_KEY, {});
  return map[visualKey] || null;
}

export function clientSaveCachedAsset(visualKey: string, dataUrl: string) {
  const map = readJson<Record<string, string>>(LS_ASSETS_KEY, {});
  map[visualKey] = dataUrl;
  writeJson(LS_ASSETS_KEY, map);
}

export function clientGetStats() {
  const users = ensureSeedUsers();
  const bank = readJson<StoredBankEntry[]>(LS_BANK_KEY, []);
  const assets = readJson<Record<string, string>>(LS_ASSETS_KEY, {});
  return {
    usersCount: users.length,
    bankCount: bank.length,
    assetsCount: Object.keys(assets).length,
  };
}

export function clientQueryBankQuestions(filter: {
  bookId: BookSeriesId;
  grade: GradeLevel;
  exerciseType: ExerciseType;
  limit?: number;
}): StoredBankEntry[] {
  const bank = readJson<StoredBankEntry[]>(LS_BANK_KEY, []);
  return bank
    .filter(
      (b) =>
        b.bookId === filter.bookId &&
        b.grade === filter.grade &&
        b.exerciseType === filter.exerciseType
    )
    .slice(0, filter.limit || 5);
}

/**
 * Pure browser .docx & text Question Bank Importer using JSZip + DOMParser on word/document.xml!
 */
export async function clientImportQuestions(input: {
  file?: File | null;
  rawText?: string;
  bookId: BookSeriesId;
  grade: GradeLevel;
  sourceLabel?: string;
}): Promise<{
  insertedCount: number;
  preview: { exerciseType: string; prompt: string; answer: string }[];
}> {
  let combinedText = input.rawText || "";

  if (input.file && input.file.size > 0) {
    const zip = await JSZip.loadAsync(await input.file.arrayBuffer());
    const xmlFile = zip.file("word/document.xml");
    if (xmlFile) {
      const xmlStr = await xmlFile.async("string");
      const doc = new DOMParser().parseFromString(xmlStr, "application/xml");
      const paragraphs = Array.from(doc.getElementsByTagName("w:p"));
      const extractedLines = paragraphs
        .map((p) =>
          Array.from(p.getElementsByTagName("w:t"))
            .map((t) => t.textContent || "")
            .join("")
            .trim()
        )
        .filter(Boolean);
      combinedText = `${extractedLines.join("\n")}\n${combinedText}`;
    }
  }

  const lines = combinedText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const newEntries: StoredBankEntry[] = [];
  let seq = 1;

  for (const line of lines) {
    const clean = line.replace(/^(?:Question\s*)?\d+[\.\)]\s*/i, "");
    const slashCount = (clean.match(/\//g) || []).length;

    if (slashCount >= 2) {
      const [left, ans] = clean.split(/(?:->|=>|Answer:|Đáp án:)/i);
      const tokens = left
        .split("/")
        .map((t) => t.trim())
        .filter(Boolean);
      if (tokens.length >= 3) {
        newEntries.push({
          id: uid("qb"),
          bookId: input.bookId,
          grade: input.grade,
          unitId: "imported",
          exerciseType: "reorder-words",
          item: {
            id: uid("q"),
            number: seq++,
            prompt: tokens.join(" / "),
            answer: ans ? ans.trim() : tokens.join(" "),
          },
          sourceLabel: input.sourceLabel || input.file?.name || "Ms Thư - English",
          createdAt: new Date().toISOString(),
        });
        continue;
      }
    }

    if (/\b[*]?A[\.\)]\s+.+\b[*]?B[\.\)]\s+/i.test(clean)) {
      const idxA = clean.search(/\b[*]?A[\.\)]\s+/);
      const stem = clean.slice(0, idxA).trim();
      const optPart = clean.slice(idxA);
      const regex =
        /([*]?[A-D])[\.\)]\s*([^A-D]+?)(?=(?:\s+[*]?[A-D][\.\)]\s)|$)/g;
      const options: string[] = [];
      let answer = "";
      let m: RegExpExecArray | null;
      while ((m = regex.exec(optPart)) !== null) {
        const val = m[2].trim();
        options.push(val);
        if (m[1].startsWith("*")) answer = `${m[1].replace("*", "")}. ${val}`;
      }
      if (stem && options.length >= 3) {
        newEntries.push({
          id: uid("qb"),
          bookId: input.bookId,
          grade: input.grade,
          unitId: "imported",
          exerciseType: "mcq",
          item: {
            id: uid("q"),
            number: seq++,
            prompt: stem,
            options,
            answer: answer || `A. ${options[0]}`,
          },
          sourceLabel: input.sourceLabel || input.file?.name || "Ms Thư - English",
          createdAt: new Date().toISOString(),
        });
        continue;
      }
    }

    if (/(?:->|=>|Answer:|Đáp án:)/i.test(clean)) {
      const [qPart, aPart] = clean.split(/(?:->|=>|Answer:|Đáp án:)/i);
      if (qPart && aPart) {
        newEntries.push({
          id: uid("qb"),
          bookId: input.bookId,
          grade: input.grade,
          unitId: "imported",
          exerciseType: "translate-vi-en",
          item: {
            id: uid("q"),
            number: seq++,
            prompt: qPart.trim(),
            answer: aPart.trim(),
          },
          sourceLabel: input.sourceLabel || input.file?.name || "Ms Thư - English",
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  if (newEntries.length > 0) {
    const existing = readJson<StoredBankEntry[]>(LS_BANK_KEY, []);
    writeJson(LS_BANK_KEY, [...newEntries, ...existing]);
  }

  return {
    insertedCount: newEntries.length,
    preview: newEntries.slice(0, 12).map((e) => ({
      exerciseType: e.exerciseType,
      prompt: e.item.prompt,
      answer: e.item.answer,
    })),
  };
}
