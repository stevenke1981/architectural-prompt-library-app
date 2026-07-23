import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import seed from "@/data/prompts.sample.json";
import { promptSchema } from "@/features/prompts/schema";
import { PromptCard } from "./PromptCard";

describe("PromptCard", () => {
  const item = promptSchema.parse(seed[0]);
  it("顯示必要欄位與圖片替代文字", () => {
    render(<PromptCard item={item} />);
    expect(screen.getByText(item.titleZh)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: item.image?.alt })).toHaveClass("has-image");
    expect(screen.getByRole("img", { name: item.image?.alt })).toHaveStyle({
      backgroundImage: `url("${item.image?.url}")`,
    });
  });
  it("觸發複製與收藏", () => {
    const onCopy = vi.fn(); const onFavorite = vi.fn();
    render(<PromptCard item={item} onCopy={onCopy} onFavorite={onFavorite} />);
    fireEvent.click(screen.getByRole("button", { name: "複製提示詞" }));
    fireEvent.click(screen.getByRole("button", { name: /收藏/ }));
    expect(onCopy).toHaveBeenCalledWith(item); expect(onFavorite).toHaveBeenCalledWith(item);
  });
});
