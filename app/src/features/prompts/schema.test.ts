import { describe, expect, it } from "vitest";
import seed from "@/data/prompts.sample.json";
import { promptListSchema, promptSchema } from "./schema";

describe("promptSchema", () => {
  it("接受合法範例資料", () => { expect(promptListSchema.parse(seed)).toHaveLength(6); });
  it("拒絕缺少必要欄位", () => { expect(promptSchema.safeParse({ id: "x" }).success).toBe(false); });
  it("拒絕遠端危險圖片網址", () => {
    const value = { ...seed[0], image: { url: "https://unknown.example/image.jpg", alt: "測試" } };
    expect(promptSchema.safeParse(value).success).toBe(false);
  });
});
