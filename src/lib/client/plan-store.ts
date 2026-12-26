"use client";

import type { PlanBlock } from "@/types/lesson-plan";

/** Các tiết giáo viên đã sửa, lưu trong trình duyệt. Tiết chưa sửa thì luôn soạn lại từ dữ liệu. */
const STORE = "edits";
let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  dbPromise ??= new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open("msthu-lesson-plans", 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }).catch((err) => {
    dbPromise = null;
    throw err;
  });
  return dbPromise;
}

/** Các bản sửa của một người dùng, theo khóa đã bỏ phần tên người dùng. */
export async function loadPlanEdits(userId: string): Promise<Record<string, PlanBlock[]>> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const out: Record<string, PlanBlock[]> = {};
    const prefix = `${userId}|`;
    const req = db.transaction(STORE).objectStore(STORE).openCursor(IDBKeyRange.bound(prefix, `${prefix}\uffff`));
    req.onsuccess = () => {
      const cursor = req.result;
      if (!cursor) return resolve(out);
      out[String(cursor.key).slice(prefix.length)] = cursor.value as PlanBlock[];
      cursor.continue();
    };
    req.onerror = () => reject(req.error);
  });
}

/** blocks = null thì bỏ bản sửa, trở về bản gốc. */
export async function savePlanEdit(userId: string, key: string, blocks: PlanBlock[] | null): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    if (blocks) store.put(blocks, `${userId}|${key}`);
    else store.delete(`${userId}|${key}`);
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    tx.onerror = () => reject(tx.error);
  });
}
