"use client";

import { useEffect, useMemo, useState } from "react";
import { promptSeed } from "@/data/prompts.seed";
import { categories, models } from "@/features/prompts/constants";
import { queryPrompts } from "@/features/prompts/query";
import { promptRepository } from "@/features/prompts/repository";
import { renderParameters, renderPrompt } from "@/features/prompts/renderers";
import { promptExportSchema } from "@/features/prompts/schema";
import type { ImportPreview, PromptItem, PromptSort } from "@/features/prompts/types";
import { copyTextToClipboard } from "@/lib/clipboard";
import { generateId } from "@/lib/id";
import { Modal } from "./Modal";
import { PromptCard } from "./PromptCard";
import { PromptDetail } from "./PromptDetail";
import { PromptEditor } from "./PromptEditor";

type Toast = { kind: "success" | "error"; message: string };
type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = name; anchor.click();
  URL.revokeObjectURL(url);
}

function escapeCsv(value: string | number | boolean): string {
  return `"${String(value).replaceAll('"', '""')}"`;
}

export function PromptLibraryApp() {
  const [items, setItems] = useState<PromptItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [modelId, setModelId] = useState("");
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [withImageOnly, setWithImageOnly] = useState(false);
  const [sort, setSort] = useState<PromptSort>("newest");
  const [selected, setSelected] = useState<PromptItem | null>(null);
  const [editing, setEditing] = useState<PromptItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [importPreview, setImportPreview] = useState<ImportPreview | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [offline, setOffline] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);

  async function load() {
    setLoading(true); setError("");
    try { setItems(await promptRepository.initialize(promptSeed)); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "無法載入提示詞"); }
    finally { setLoading(false); }
  }

  useEffect(() => { void load(); }, []);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update(); window.addEventListener("online", update); window.addEventListener("offline", update);
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js").then(() => navigator.serviceWorker.ready).then((registration) => {
        const urls = [window.location.href, ...performance.getEntriesByType("resource").map((entry) => entry.name)]
          .filter((value) => new URL(value, window.location.origin).origin === window.location.origin);
        registration.active?.postMessage({ type: "CACHE_URLS", urls });
      });
    }
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);
  useEffect(() => {
    const capture = (event: Event) => { event.preventDefault(); setInstallPrompt(event as InstallPromptEvent); };
    window.addEventListener("beforeinstallprompt", capture);
    return () => window.removeEventListener("beforeinstallprompt", capture);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const visible = useMemo(() => queryPrompts(items, { text, categoryId, modelId, favoriteOnly, withImageOnly, sort }), [items, text, categoryId, modelId, favoriteOnly, withImageOnly, sort]);

  async function save(item: PromptItem, message = "提示詞已儲存") {
    try {
      const stored = await promptRepository.put(item);
      setItems((current) => [...current.filter((entry) => entry.id !== stored.id), stored]);
      setSelected(stored); setEditing(null); setCreating(false); setToast({ kind: "success", message });
    } catch (reason) { setToast({ kind: "error", message: reason instanceof Error ? reason.message : "儲存失敗" }); }
  }

  async function copy(item: PromptItem, mode: "full" | "main" | "parameters" = "full") {
    try {
      const content = mode === "main" ? item.promptText : mode === "parameters" ? renderParameters(item) : renderPrompt(item);
      await copyTextToClipboard(content);
      const updated = { ...item, copyCount: item.copyCount + 1, updatedAt: new Date().toISOString() };
      await promptRepository.put(updated);
      setItems((current) => current.map((entry) => entry.id === item.id ? updated : entry));
      setSelected((current) => current?.id === item.id ? updated : current);
      setToast({ kind: "success", message: "已複製提示詞內容" });
    } catch { setToast({ kind: "error", message: "複製失敗，請檢查瀏覽器權限" }); }
  }

  async function favorite(item: PromptItem) {
    const updated = { ...item, isFavorite: !item.isFavorite, updatedAt: new Date().toISOString() };
    await save(updated, updated.isFavorite ? "已加入收藏" : "已取消收藏");
  }

  function openDetail(item: PromptItem) {
    setSelected(item);
    const recent = JSON.parse(localStorage.getItem("arch-prompt-recent") ?? "[]") as unknown;
    const ids = Array.isArray(recent) ? recent.filter((id): id is string => typeof id === "string") : [];
    localStorage.setItem("arch-prompt-recent", JSON.stringify([item.id, ...ids.filter((id) => id !== item.id)].slice(0, 20)));
  }

  async function remove(item: PromptItem) {
    if (!window.confirm(`確定刪除「${item.titleZh}」？此操作無法復原。`)) return;
    try { await promptRepository.remove(item.id); setItems((current) => current.filter((entry) => entry.id !== item.id)); setSelected(null); setToast({ kind: "success", message: "提示詞已刪除" }); }
    catch { setToast({ kind: "error", message: "刪除失敗" }); }
  }

  function duplicate(item: PromptItem) {
    const now = new Date().toISOString();
    setEditing({ ...structuredClone(item), id: generateId(), code: `${item.code}-COPY`, titleZh: `${item.titleZh}（副本）`, isPublic: false, createdAt: now, updatedAt: now });
    setSelected(null);
  }

  async function previewFile(file: File | undefined) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setToast({ kind: "error", message: "匯入檔案不可超過 5MB" }); return; }
    try {
      const parsed: unknown = JSON.parse(await file.text()) as unknown;
      const exported = promptExportSchema.safeParse(parsed);
      setImportPreview(promptRepository.previewImport(exported.success ? exported.data.prompts : parsed, items));
    } catch { setToast({ kind: "error", message: "JSON 檔案無法解析" }); }
  }

  async function commitImport() {
    if (!importPreview?.valid.length) return;
    if (importPreview.duplicates.length && !window.confirm(`將覆寫 ${importPreview.duplicates.length} 筆重複資料，確定繼續？`)) return;
    try {
      for (const item of importPreview.valid) await promptRepository.put(item);
      setItems(await promptRepository.list()); setImportPreview(null); setImportOpen(false);
      setToast({ kind: "success", message: `已匯入 ${importPreview.valid.length} 筆提示詞` });
    } catch { setToast({ kind: "error", message: "匯入失敗，既有資料未刪除" }); }
  }

  function exportJson() {
    download(`arch-prompts-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), prompts: items }, null, 2), "application/json");
    setToast({ kind: "success", message: "JSON 備份已匯出" });
  }

  function exportCsv() {
    const rows = [["id", "code", "titleZh", "titleEn", "categoryId", "models", "tags", "promptText", "negativePrompt"], ...items.map((item) => [item.id, item.code, item.titleZh, item.titleEn ?? "", item.categoryId, item.modelIds.join("|"), item.tags.join("|"), item.promptText, item.negativePrompt ?? ""])]
      .map((row) => row.map(escapeCsv).join(",")).join("\r\n");
    download(`arch-prompts-${new Date().toISOString().slice(0, 10)}.csv`, `\uFEFF${rows}`, "text/csv;charset=utf-8");
    setToast({ kind: "success", message: "CSV 已匯出" });
  }

  async function exportZip() {
    const { default: JSZip } = await import("jszip");
    const archive = new JSZip();
    archive.file("prompts.json", JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), prompts: items }, null, 2));
    archive.file("README.txt", "建築 AI 提示詞圖庫 v1.0 備份。將 prompts.json 匯入 App 即可還原資料。\n");
    const blob = await archive.generateAsync({ type: "blob", compression: "DEFLATE" });
    const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = `arch-prompts-${new Date().toISOString().slice(0, 10)}.zip`; anchor.click(); URL.revokeObjectURL(url);
    setToast({ kind: "success", message: "ZIP 備份已匯出" });
  }

  function clearHistory() {
    if (!window.confirm("確定清除最近瀏覽紀錄？提示詞資料不會被刪除。")) return;
    localStorage.removeItem("arch-prompt-recent");
    setToast({ kind: "success", message: "最近瀏覽紀錄已清除" });
  }

  function setTheme(theme: "light" | "dark" | "system") {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("arch-prompt-theme", theme);
    setToast({ kind: "success", message: "顯示設定已更新" });
  }

  async function installApp() {
    if (!installPrompt) { setToast({ kind: "error", message: "目前瀏覽器尚未提供安裝選項" }); return; }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    setInstallPrompt(null);
    setToast({ kind: choice.outcome === "accepted" ? "success" : "error", message: choice.outcome === "accepted" ? "App 已開始安裝" : "已取消安裝" });
  }

  return <main className="page-shell">
    <a className="skip-link" href="#prompt-list">跳到提示詞清單</a>
    {offline && <div className="offline-banner" role="status">目前離線，仍可瀏覽及編輯已快取內容。</div>}
    <header className="app-header">
      <div className="brand"><span className="brand__mark" aria-hidden="true">AP</span><div><h1>建築 AI 提示詞圖庫</h1><p>v1.0.0 · {items.length} 筆提示詞</p></div></div>
      <label className="global-search"><span aria-hidden="true">⌕</span><span className="sr-only">全站搜尋</span><input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="搜尋標題、提示詞、標籤或模型…" /></label>
      <div className="header-actions"><button onClick={() => setSettingsOpen(true)} aria-label="開啟設定">設定</button><button onClick={() => setImportOpen(true)}>匯入</button><button className="primary" onClick={() => setCreating(true)}>＋ 新增提示詞</button></div>
    </header>

    <nav className="category-tabs" aria-label="提示詞分類">{categories.map((category) => <button key={category.id || "all"} className={categoryId === category.id ? "is-active" : ""} aria-current={categoryId === category.id ? "page" : undefined} onClick={() => setCategoryId(category.id)}>{category.label}</button>)}</nav>

    <section className="filter-bar" aria-label="篩選與排序">
      <select aria-label="模型篩選" value={modelId} onChange={(e) => setModelId(e.target.value)}>{models.map((model) => <option key={model.id || "all"} value={model.id}>{model.label}</option>)}</select>
      <label className="checkbox"><input type="checkbox" checked={favoriteOnly} onChange={(e) => setFavoriteOnly(e.target.checked)} />僅收藏</label>
      <label className="checkbox"><input type="checkbox" checked={withImageOnly} onChange={(e) => setWithImageOnly(e.target.checked)} />有圖片</label>
      <span className="filter-bar__count">顯示 {visible.length} / {items.length} 筆</span>
      <select aria-label="排序方式" value={sort} onChange={(e) => setSort(e.target.value as PromptSort)}><option value="newest">最新更新</option><option value="oldest">最舊建立</option><option value="title">標題排序</option><option value="most-used">最常使用</option><option value="recently-copied">最近複製</option></select>
    </section>

    {loading ? <section className="prompt-grid" aria-label="正在載入">{[1, 2, 3, 4, 5, 6].map((n) => <div className="skeleton" key={n} />)}</section>
      : error ? <section className="state-panel" role="alert"><h2>無法載入資料</h2><p>{error}</p><button onClick={() => void load()}>重試</button></section>
      : visible.length === 0 ? <section className="state-panel"><h2>{items.length ? "找不到符合條件的提示詞" : "尚無提示詞"}</h2><p>調整搜尋條件，或建立第一筆內容。</p><button onClick={() => { setText(""); setCategoryId(""); setFavoriteOnly(false); }}>清除篩選</button></section>
      : <section id="prompt-list" className="prompt-grid" aria-label="提示詞清單">{visible.map((item) => <PromptCard key={item.id} item={item} onOpen={openDetail} onCopy={(entry) => void copy(entry)} onFavorite={(entry) => void favorite(entry)} />)}</section>}

    <footer className="app-footer"><span>資料儲存在此裝置</span><span>支援離線使用 · WCAG AA</span></footer>

    <PromptDetail item={selected} onClose={() => setSelected(null)} onCopy={(item, mode) => void copy(item, mode)} onEdit={(item) => { setSelected(null); setEditing(item); }} onDuplicate={duplicate} onDelete={(item) => void remove(item)} onFavorite={(item) => void favorite(item)} />
    <PromptEditor item={editing} creating={creating} onClose={() => { setEditing(null); setCreating(false); }} onSave={save} />

    <Modal title="匯入提示詞" open={importOpen} onClose={() => { setImportOpen(false); setImportPreview(null); }}>
      <div className="stack"><p>選擇 JSON 備份檔。系統會先驗證並預覽，不會直接覆寫資料。</p><input type="file" accept="application/json,.json" onChange={(e) => void previewFile(e.target.files?.[0])} />{importPreview && <div className="import-preview" role="status"><p>有效：{importPreview.valid.length} 筆</p><p>重複：{importPreview.duplicates.length} 筆</p><p>錯誤：{importPreview.invalid.length} 筆</p>{importPreview.invalid.length > 0 && <ul>{importPreview.invalid.slice(0, 5).map((failure) => <li key={failure.index}>第 {failure.index + 1} 筆：{failure.message}</li>)}</ul>}<button className="primary" disabled={!importPreview.valid.length} onClick={() => void commitImport()}>確認匯入</button></div>}</div>
    </Modal>

    <Modal title="設定與資料" open={settingsOpen} onClose={() => setSettingsOpen(false)}>
      <div className="settings stack"><fieldset><legend>色彩主題</legend><div className="action-row action-row--wrap"><button onClick={() => setTheme("light")}>淺色</button><button onClick={() => setTheme("dark")}>深色</button><button onClick={() => setTheme("system")}>跟隨系統</button></div></fieldset><fieldset><legend>備份資料</legend><div className="action-row action-row--wrap"><button onClick={exportJson}>匯出 JSON</button><button onClick={exportCsv}>匯出 CSV</button><button onClick={() => void exportZip()}>匯出 ZIP</button></div></fieldset><fieldset><legend>App 與使用紀錄</legend><div className="action-row action-row--wrap"><button onClick={() => void installApp()}>安裝 App</button><button onClick={clearHistory}>清除最近瀏覽</button></div></fieldset><p>離線快取會在第一次載入後自動啟用。資料只保存在這個瀏覽器的 IndexedDB。</p></div>
    </Modal>

    {toast && <div className={`toast toast--${toast.kind}`} role="status" aria-live="polite">{toast.kind === "success" ? "✓" : "!"} {toast.message}<button onClick={() => setToast(null)} aria-label="關閉通知">×</button></div>}
  </main>;
}
