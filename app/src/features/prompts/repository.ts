import { promptListSchema, promptSchema } from "./schema";
import type { ImportPreview, PromptItem } from "./types";

const DB_NAME = "arch-prompt-library";
const STORE_NAME = "prompts";
const DB_VERSION = 1;

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("資料庫操作失敗"));
  });
}

async function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("無法開啟離線資料庫"));
  });
}

async function withStore<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openDatabase();
  try {
    return await requestToPromise(operation(database.transaction(STORE_NAME, mode).objectStore(STORE_NAME)));
  } finally {
    database.close();
  }
}

export const promptRepository = {
  async initialize(seed: unknown): Promise<PromptItem[]> {
    const current = await this.list();
    const validated = promptListSchema.parse(seed);
    const currentIds = new Set(current.map((item) => item.id));
    const missing = validated.filter((item) => !currentIds.has(item.id));
    if (!missing.length) return current;
    const database = await openDatabase();
    const transaction = database.transaction(STORE_NAME, "readwrite");
    for (const item of missing) transaction.objectStore(STORE_NAME).put(item);
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("初始化資料失敗"));
    });
    database.close();
    return [...current, ...missing];
  },
  async list(): Promise<PromptItem[]> {
    return promptListSchema.parse(await withStore("readonly", (store) => store.getAll()));
  },
  async put(input: unknown): Promise<PromptItem> {
    const item = promptSchema.parse(input);
    await withStore("readwrite", (store) => store.put(item));
    return item;
  },
  async remove(id: string): Promise<void> {
    await withStore("readwrite", (store) => store.delete(id));
  },
  previewImport(input: unknown, existing: PromptItem[]): ImportPreview {
    if (!Array.isArray(input)) return { valid: [], invalid: [{ index: 0, message: "匯入內容必須是陣列" }], duplicates: [] };
    const ids = new Set(existing.map((item) => item.id));
    const valid: PromptItem[] = [];
    const invalid: ImportPreview["invalid"] = [];
    const duplicates: string[] = [];
    input.forEach((value, index) => {
      const result = promptSchema.safeParse(value);
      if (!result.success) invalid.push({ index, message: result.error.issues[0]?.message ?? "格式錯誤" });
      else { valid.push(result.data); if (ids.has(result.data.id)) duplicates.push(result.data.id); }
    });
    return { valid, invalid, duplicates };
  },
};
