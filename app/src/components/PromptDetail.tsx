"use client";

import type { PromptItem } from "@/features/prompts/types";
import { renderParameters } from "@/features/prompts/renderers";
import { Modal } from "./Modal";

type Props = {
  item: PromptItem | null;
  onClose: () => void;
  onCopy: (item: PromptItem, mode?: "full" | "main" | "parameters") => void;
  onEdit: (item: PromptItem) => void;
  onDuplicate: (item: PromptItem) => void;
  onDelete: (item: PromptItem) => void;
  onFavorite: (item: PromptItem) => void;
};

export function PromptDetail({ item, onClose, onCopy, onEdit, onDuplicate, onDelete, onFavorite }: Props) {
  return (
    <Modal title={item?.titleZh ?? "提示詞詳情"} open={Boolean(item)} onClose={onClose} wide>
      {item && <div className="detail">
        <div className={`detail__preview ${item.image?.url.startsWith("data:image/") ? "has-image" : ""}`} style={item.image?.url.startsWith("data:image/") ? { backgroundImage: `url(${item.image.url})` } : undefined} role="img" aria-label={item.image?.alt ?? `${item.titleZh} 藍圖預覽`}><span>{item.code}</span></div>
        <div className="detail__content">
          <p className="mono">{item.code} · {item.modelIds.join(" / ")}</p>
          {item.titleEn && <p className="detail__english">{item.titleEn}</p>}
          <p>{item.descriptionZh ?? "尚未提供中文說明。"}</p>
          <h3>正向提示詞</h3><pre>{item.promptText}</pre>
          <h3>負向提示詞</h3><pre>{item.negativePrompt || "未設定"}</pre>
          <h3>模型參數</h3><pre>{renderParameters(item)}</pre>
          <div className="tag-list" aria-label="標籤">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <p className="detail__dates">建立 {new Date(item.createdAt).toLocaleString("zh-TW")} · 更新 {new Date(item.updatedAt).toLocaleString("zh-TW")}</p>
          <div className="action-row action-row--wrap">
            <button className="primary" onClick={() => onCopy(item, "full")}>複製完整提示詞</button>
            <button onClick={() => onCopy(item, "main")}>只複製主提示詞</button>
            <button onClick={() => onCopy(item, "parameters")}>複製模型參數</button>
            <button onClick={() => onFavorite(item)}>{item.isFavorite ? "取消收藏" : "加入收藏"}</button>
            <button onClick={() => onDuplicate(item)}>建立副本</button>
            <button onClick={() => onEdit(item)}>編輯</button>
            <button className="danger" onClick={() => onDelete(item)}>刪除</button>
          </div>
        </div>
      </div>}
    </Modal>
  );
}
