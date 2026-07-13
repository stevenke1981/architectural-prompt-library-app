import type { PromptItem, PromptQuery } from "./types";

export function queryPrompts(items: PromptItem[], query: PromptQuery): PromptItem[] {
  const term = query.text?.trim().toLocaleLowerCase("zh-TW") ?? "";
  const filtered = items.filter((item) => {
    const haystack = [item.titleZh, item.titleEn, item.descriptionZh, item.promptText, item.negativePrompt, ...item.tags, ...item.modelIds]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase("zh-TW");
    return (!term || haystack.includes(term))
      && (!query.categoryId || item.categoryId === query.categoryId)
      && (!query.modelId || item.modelIds.includes(query.modelId))
      && (!query.favoriteOnly || item.isFavorite)
      && (!query.withImageOnly || Boolean(item.image));
  });

  return filtered.toSorted((a, b) => {
    switch (query.sort) {
      case "oldest": return a.createdAt.localeCompare(b.createdAt);
      case "title": return a.titleZh.localeCompare(b.titleZh, "zh-Hant");
      case "most-used": return b.copyCount - a.copyCount;
      case "recently-copied": return b.updatedAt.localeCompare(a.updatedAt);
      default: return b.updatedAt.localeCompare(a.updatedAt);
    }
  });
}
