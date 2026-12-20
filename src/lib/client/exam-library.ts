"use client";

import type { GeneratedExam } from "@/types/exam";

/**
 * Kho đề: chỉ chứa đề người dùng bấm lưu, kèm file nghe. Dùng IndexedDB vì
 * localStorage quá nhỏ cho âm thanh và URL blob: chết khi tải lại trang.
 */

const LEGACY_EXAMS_KEY = "msthu_saas_exams_v1";
const OPEN_EXAM_KEY = "msthu_open_exam_v1";

export interface LibraryEntry {
  exam: GeneratedExam;
  /** Tên tự đặt trong kho, không in lên đề. */
  name?: string;
  audioCount: number;
}

interface ExamRecord {
  id: string;
  name?: string;
  exam: GeneratedExam;
  audioExIds: string[];
}

interface AudioRecord {
  key: string;
  blob: Blob;
}

const audioKey = (examId: string, exId: string) => `${examId}/${exId}`;

/** URL blob: đang dùng của từng file nghe đã nằm trong kho, để không ghi lại. */
const storedAudioUrls = new Map<string, string>();

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  dbPromise ??= new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open("msthu-exam-library", 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore("exams", { keyPath: "id" });
      req.result.createObjectStore("audio", { keyPath: "key" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }).catch((err) => {
    dbPromise = null;
    throw err;
  });
  return dbPromise;
}

function result<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function committed(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    tx.onerror = () => reject(tx.error);
  });
}

/** Các lần ghi chạy lần lượt, để bản cũ không đè bản mới. */
let writes: Promise<unknown> = Promise.resolve();
function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const next = writes.then(job, job);
  writes = next.catch(() => {});
  return next;
}

function withoutAudioUrls(exam: GeneratedExam): GeneratedExam {
  return {
    ...exam,
    exercises: exam.exercises.map((ex) => ({
      ...ex,
      listeningAudioUrl: undefined,
    })),
  };
}

/** Chuyển đề từ kho cũ (localStorage) sang, rồi mới xóa bản cũ. */
async function migrateLegacy(db: IDBDatabase) {
  const raw = localStorage.getItem(LEGACY_EXAMS_KEY);
  if (!raw) return;
  let legacy: GeneratedExam[];
  try {
    legacy = JSON.parse(raw) as GeneratedExam[];
  } catch {
    return;
  }
  const tx = db.transaction("exams", "readwrite");
  for (const exam of legacy) {
    const record: ExamRecord = {
      id: exam.id,
      exam: withoutAudioUrls(exam),
      audioExIds: [],
    };
    tx.objectStore("exams").put(record);
  }
  await committed(tx);
  localStorage.removeItem(LEGACY_EXAMS_KEY);
}

export function listLibrary(
  ownerId: string,
  isAdmin: boolean
): Promise<LibraryEntry[]> {
  return enqueue(async () => {
    const db = await openDb();
    await migrateLegacy(db);
    const records = await result<ExamRecord[]>(
      db.transaction("exams").objectStore("exams").getAll()
    );
    return records
      .filter((r) => isAdmin || r.exam.ownerId === ownerId)
      .sort((a, b) => b.exam.updatedAt.localeCompare(a.exam.updatedAt))
      .map((r) => ({ exam: r.exam, name: r.name, audioCount: r.audioExIds.length }));
  });
}

export async function countLibrary(): Promise<number> {
  const db = await openDb();
  return result(db.transaction("exams").objectStore("exams").count());
}

/** Lưu đề cùng mọi file nghe đang có. */
export function saveToLibrary(
  exam: GeneratedExam,
  ownerId: string
): Promise<LibraryEntry> {
  return enqueue(async () => {
    const audioExIds: string[] = [];
    const changed: { key: string; url: string; blob: Blob }[] = [];
    for (const ex of exam.exercises) {
      const url = ex.listeningAudioUrl;
      if (!url) continue;
      const key = audioKey(exam.id, ex.id);
      audioExIds.push(ex.id);
      if (storedAudioUrls.get(key) !== url) {
        changed.push({ key, url, blob: await (await fetch(url)).blob() });
      }
    }

    const stored = withoutAudioUrls({
      ...exam,
      ownerId: exam.ownerId || ownerId,
      updatedAt: new Date().toISOString(),
    });
    const db = await openDb();
    const tx = db.transaction(["exams", "audio"], "readwrite");
    const previous = await result<ExamRecord | undefined>(
      tx.objectStore("exams").get(exam.id)
    );
    const name = previous?.name;
    const record: ExamRecord = { id: exam.id, name, exam: stored, audioExIds };
    tx.objectStore("exams").put(record);
    for (const { key, blob } of changed) {
      const audio: AudioRecord = { key, blob };
      tx.objectStore("audio").put(audio);
    }
    await committed(tx);
    for (const { key, url } of changed) storedAudioUrls.set(key, url);
    return { exam: stored, name, audioCount: audioExIds.length };
  });
}

/** Mở đề trong kho, gắn lại file nghe đã lưu. */
export function loadFromLibrary(id: string): Promise<GeneratedExam | null> {
  return enqueue(async () => {
    const db = await openDb();
    const tx = db.transaction(["exams", "audio"]);
    const record = await result<ExamRecord | undefined>(
      tx.objectStore("exams").get(id)
    );
    if (!record) return null;
    const urls = new Map<string, string>();
    for (const exId of record.audioExIds) {
      const key = audioKey(id, exId);
      let url = storedAudioUrls.get(key);
      if (!url) {
        const audio = await result<AudioRecord | undefined>(
          tx.objectStore("audio").get(key)
        );
        if (!audio) continue;
        url = URL.createObjectURL(audio.blob);
        storedAudioUrls.set(key, url);
      }
      urls.set(exId, url);
    }
    return {
      ...record.exam,
      exercises: record.exam.exercises.map((ex) => ({
        ...ex,
        listeningAudioUrl: urls.get(ex.id),
      })),
    };
  });
}

/** Đặt tên đề trong kho. Tên rỗng thì trở về tên in trên đề. */
export function renameInLibrary(id: string, name: string): Promise<void> {
  return enqueue(async () => {
    const db = await openDb();
    const tx = db.transaction("exams", "readwrite");
    const store = tx.objectStore("exams");
    const record = await result<ExamRecord | undefined>(store.get(id));
    if (record) store.put({ ...record, name: name || undefined });
    await committed(tx);
  });
}

export function deleteFromLibrary(id: string): Promise<void> {
  return enqueue(async () => {
    const db = await openDb();
    const tx = db.transaction(["exams", "audio"], "readwrite");
    tx.objectStore("exams").delete(id);
    tx.objectStore("audio").delete(IDBKeyRange.bound(`${id}/`, `${id}/\uffff`));
    await committed(tx);
    for (const key of storedAudioUrls.keys()) {
      if (key.startsWith(`${id}/`)) storedAudioUrls.delete(key);
    }
  });
}

/** Đề đang mở, để F5 xong mở lại đúng đề đó. */
export function getOpenExamId(): string | null {
  return localStorage.getItem(OPEN_EXAM_KEY);
}

export function setOpenExamId(id: string | null) {
  if (id) localStorage.setItem(OPEN_EXAM_KEY, id);
  else localStorage.removeItem(OPEN_EXAM_KEY);
}
