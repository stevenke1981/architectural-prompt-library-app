import { describe, expect, it } from "vitest";
import seed from "@/data/prompts.sample.json";
import { promptListSchema } from "./schema";
import { queryPrompts } from "./query";

const items = promptListSchema.parse(seed);

describe("queryPrompts", () => {
  it("搜尋忽略英文大小寫", () => { expect(queryPrompts(items, { text: "CONCRETE" })).toEqual(queryPrompts(items, { text: "concrete" })); });
  it("支援中文搜尋", () => { expect(queryPrompts(items, { text: "清水模" })[0]?.code).toBe("A-002"); });
  it("多條件使用 AND 邏輯", () => { expect(queryPrompts(items, { categoryId: "architecture", modelId: "stable-diffusion" })).toHaveLength(1); });
  it("依使用次數排序", () => { expect(queryPrompts(items, { sort: "most-used" })[0]?.copyCount).toBeGreaterThanOrEqual(queryPrompts(items, { sort: "most-used" })[1]?.copyCount ?? 0); });
});
