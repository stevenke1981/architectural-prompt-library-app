import { describe, expect, it } from "vitest";
import { promptSeed } from "@/data/prompts.seed";
import { promptListSchema, promptSchema } from "./schema";

describe("promptSchema", () => {
  it("接受 100 筆合法範例資料", () => { expect(promptListSchema.parse(promptSeed)).toHaveLength(100); });
  it("拒絕缺少必要欄位", () => { expect(promptSchema.safeParse({ id: "x" }).success).toBe(false); });
  it("拒絕遠端危險圖片網址", () => {
    const value = { ...promptSeed[0], image: { url: "https://unknown.example/image.jpg", alt: "測試" } };
    expect(promptSchema.safeParse(value).success).toBe(false);
  });
});
