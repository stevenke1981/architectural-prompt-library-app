import { describe, expect, it } from "vitest";
import seed from "@/data/prompts.sample.json";
import { promptSchema } from "./schema";
import { renderPrompt } from "./renderers";

describe("renderPrompt", () => {
  const item = promptSchema.parse(seed[0]);
  it("產生 Midjourney 參數", () => { expect(renderPrompt(item, "midjourney")).toContain("--ar 3:4"); });
  it("使用官方 raw 參數格式", () => { expect(renderPrompt({ ...item, parameters: { ...item.parameters, raw: true } }, "midjourney")).toContain("--raw"); });
  it("產生 Stable Diffusion 負向提示詞", () => { expect(renderPrompt(item, "stable-diffusion")).toContain("Negative prompt:"); });
});
