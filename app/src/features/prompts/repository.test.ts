import { describe, expect, it } from "vitest";
import { promptSeed } from "@/data/prompts.seed";
import type { PromptItem } from "./types";
import { mergeSeedPrompts } from "./repository";

describe("mergeSeedPrompts", () => {
  it("升級內建內容並保留使用者狀態與自訂提示詞", () => {
    const existingSeed: PromptItem = {
      ...promptSeed[0],
      descriptionZh: "舊版簡短描述",
      promptText: "old prompt",
      image: undefined,
      isFavorite: true,
      copyCount: 17,
      createdAt: "2025-01-01T00:00:00.000Z",
    };
    const custom: PromptItem = {
      ...promptSeed[1],
      id: "custom-prompt",
      code: "U-001",
      titleZh: "使用者自訂提示詞",
      isPublic: false,
    };

    const migrated = mergeSeedPrompts([existingSeed, custom], promptSeed);
    const upgraded = migrated.find((item) => item.id === existingSeed.id);

    expect(upgraded?.descriptionZh).toBe(promptSeed[0].descriptionZh);
    expect(upgraded?.promptText).toBe(promptSeed[0].promptText);
    expect(upgraded?.image).toEqual(promptSeed[0].image);
    expect(upgraded?.isFavorite).toBe(true);
    expect(upgraded?.copyCount).toBe(17);
    expect(upgraded?.createdAt).toBe("2025-01-01T00:00:00.000Z");
    expect(migrated).toContainEqual(custom);
  });
});
