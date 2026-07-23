import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { promptSeed } from "@/data/prompts.seed";
import { promptListSchema, promptSchema } from "./schema";

describe("promptSchema", () => {
  it("接受 100 筆合法範例資料", () => { expect(promptListSchema.parse(promptSeed)).toHaveLength(100); });
  it("每筆內建提示詞都有詳細且不重複的中文描述與英文提示詞", () => {
    const descriptions = promptSeed.map((prompt) => prompt.descriptionZh);
    expect(new Set(descriptions).size).toBe(100);
    for (const prompt of promptSeed) {
      expect(prompt.descriptionZh?.length).toBeGreaterThanOrEqual(80);
      expect(prompt.promptText.length).toBeGreaterThanOrEqual(300);
    }
  });
  it("每筆內建提示詞都有對應的本機授權圖片", () => {
    const imageUrls = promptSeed.map((prompt) => prompt.image.url);
    expect(new Set(imageUrls).size).toBe(100);
    for (const prompt of promptSeed) {
      expect(prompt.image.width).toBe(800);
      expect(prompt.image.height).toBe(600);
      expect(prompt.image.alt).toContain(prompt.titleZh);
      expect(prompt.image.license).toContain("OpenAI-generated");
      expect(existsSync(resolve(process.cwd(), "public", prompt.image.url.slice(1)))).toBe(true);
    }
  });
  it("拒絕缺少必要欄位", () => { expect(promptSchema.safeParse({ id: "x" }).success).toBe(false); });
  it("拒絕遠端危險圖片網址", () => {
    const value = { ...promptSeed[0], image: { url: "https://unknown.example/image.jpg", alt: "測試" } };
    expect(promptSchema.safeParse(value).success).toBe(false);
    expect(promptSchema.safeParse({ ...value, image: { ...value.image, url: "//unknown.example/image.jpg" } }).success).toBe(false);
    expect(promptSchema.safeParse({ ...value, image: { ...value.image, url: "/\\unknown.example/image.jpg" } }).success).toBe(false);
  });
});
