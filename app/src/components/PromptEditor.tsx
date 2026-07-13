"use client";

import { useEffect, useState, type FormEvent } from "react";
import { categories, models } from "@/features/prompts/constants";
import { promptSchema } from "@/features/prompts/schema";
import type { PromptItem } from "@/features/prompts/types";
import { generateId } from "@/lib/id";
import { Modal } from "./Modal";

type Props = { item: PromptItem | null; creating: boolean; onClose: () => void; onSave: (item: PromptItem) => Promise<void> };

function blankItem(): PromptItem {
  const now = new Date().toISOString();
  return { id: generateId(), code: `U-${Date.now().toString().slice(-4)}`, titleZh: "", promptText: "", categoryId: "architecture", modelIds: ["midjourney"], tags: [], parameters: { aspectRatio: "4:3" }, isFavorite: false, isPublic: false, copyCount: 0, createdAt: now, updatedAt: now };
}

export function PromptEditor({ item, creating, onClose, onSave }: Props) {
  const [draft, setDraft] = useState<PromptItem>(blankItem);
  const [error, setError] = useState("");
  const open = creating || Boolean(item);
  useEffect(() => {
    const next = item ? structuredClone(item) : blankItem();
    setDraft(next);
    if (open) localStorage.setItem("arch-prompt-draft", JSON.stringify(next));
  }, [item, creating, open]);

  function update<K extends keyof PromptItem>(key: K, value: PromptItem[K]) {
    const next = { ...draft, [key]: value, updatedAt: new Date().toISOString() };
    setDraft(next);
    localStorage.setItem("arch-prompt-draft", JSON.stringify(next));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = promptSchema.safeParse(draft);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "請檢查欄位"); return; }
    await onSave(parsed.data);
    localStorage.removeItem("arch-prompt-draft");
    setError("");
  }

  async function selectImage(file: File | undefined) {
    if (!file) return;
    if (!(["image/jpeg", "image/png", "image/webp"] as string[]).includes(file.type)) { setError("圖片只支援 JPEG、PNG 或 WebP"); return; }
    if (file.size > 5 * 1024 * 1024) { setError("圖片不可超過 5MB"); return; }
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error("無法讀取圖片")); reader.readAsDataURL(file);
    });
    const dimensions = await new Promise<{ width: number; height: number }>((resolve, reject) => {
      const image = new Image(); image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight }); image.onerror = () => reject(new Error("圖片格式無法解析")); image.src = dataUrl;
    });
    if (dimensions.width > 4096 || dimensions.height > 4096) { setError("圖片尺寸不可超過 4096×4096"); return; }
    update("image", { url: dataUrl, alt: `${draft.titleZh || "提示詞"} 預覽圖`, ...dimensions, license: "user-provided" });
    setError("");
  }

  return <Modal title={item ? "編輯提示詞" : "新增提示詞"} open={open} onClose={onClose} wide>
    <form className="editor" onSubmit={submit}>
      <div className="form-grid">
        <label>中文標題<input required value={draft.titleZh} onChange={(e) => update("titleZh", e.target.value)} /></label>
        <label>英文標題<input value={draft.titleEn ?? ""} onChange={(e) => update("titleEn", e.target.value || undefined)} /></label>
        <label>編號<input required value={draft.code} onChange={(e) => update("code", e.target.value)} /></label>
        <label>類別<select value={draft.categoryId} onChange={(e) => update("categoryId", e.target.value)}>{categories.filter((c) => c.id).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select></label>
        <label>主要模型<select value={draft.modelIds[0] ?? "midjourney"} onChange={(e) => update("modelIds", [e.target.value])}>{models.filter((m) => m.id).map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>
        <label>畫面比例<input value={draft.parameters.aspectRatio ?? ""} onChange={(e) => update("parameters", { ...draft.parameters, aspectRatio: e.target.value })} /></label>
      </div>
      <label>中文描述<textarea rows={2} value={draft.descriptionZh ?? ""} onChange={(e) => update("descriptionZh", e.target.value || undefined)} /></label>
      <label>正向提示詞<textarea required rows={7} value={draft.promptText} onChange={(e) => update("promptText", e.target.value)} /></label>
      <label>負向提示詞<textarea rows={3} value={draft.negativePrompt ?? ""} onChange={(e) => update("negativePrompt", e.target.value || undefined)} /></label>
      <label>標籤（逗號分隔）<input value={draft.tags.join(", ")} onChange={(e) => update("tags", e.target.value.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean))} /></label>
      <label>預覽圖片（JPEG／PNG／WebP，最大 5MB）<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => void selectImage(e.target.files?.[0])} /></label>
      <label>備註<textarea rows={2} value={draft.notes ?? ""} onChange={(e) => update("notes", e.target.value || undefined)} /></label>
      <label className="checkbox"><input type="checkbox" checked={draft.isPublic} onChange={(e) => update("isPublic", e.target.checked)} />公開內容</label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="action-row"><button type="button" onClick={onClose}>取消</button><button className="primary" type="submit">儲存提示詞</button></div>
    </form>
  </Modal>;
}
