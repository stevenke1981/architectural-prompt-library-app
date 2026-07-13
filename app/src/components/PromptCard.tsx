import type { PromptItem } from "@/features/prompts/types";

type Props = {
  item: PromptItem;
  onOpen?: (item: PromptItem) => void;
  onCopy?: (item: PromptItem) => void;
  onFavorite?: (item: PromptItem) => void;
};

export function PromptCard({ item, onOpen, onCopy, onFavorite }: Props) {
  return (
    <article className="prompt-card">
      <div className="prompt-card__meta">
        <span>{item.code}</span>
        <span>{item.modelIds.join(" · ")}</span>
      </div>

      <button className="prompt-card__title" onClick={() => onOpen?.(item)}>
        <strong>{item.titleZh}</strong>
        {item.titleEn && <small>{item.titleEn}</small>}
        <span className="sr-only">查看詳情</span>
      </button>

      <p className="prompt-card__category">{item.categoryId}</p>
      <p className="prompt-card__prompt">{item.promptText}</p>

      <div className={`prompt-card__image ${item.image?.url.startsWith("data:image/") ? "has-image" : ""}`} style={item.image?.url.startsWith("data:image/") ? { backgroundImage: `url(${item.image.url})` } : undefined} role="img" aria-label={item.image?.alt ?? "尚無預覽圖"}>
        <span aria-hidden="true">{item.parameters.aspectRatio ?? "4:3"}</span>
      </div>

      <div className="prompt-card__actions">
        <button className={item.isFavorite ? "is-active" : ""} onClick={() => onFavorite?.(item)} aria-pressed={item.isFavorite}>
          <span aria-hidden="true">{item.isFavorite ? "★" : "☆"}</span> {item.isFavorite ? "已收藏" : "收藏"}
        </button>
        <button onClick={() => onCopy?.(item)}>複製提示詞</button>
        <button aria-label={`更多 ${item.titleZh} 操作`} onClick={() => onOpen?.(item)}>•••</button>
      </div>
    </article>
  );
}
