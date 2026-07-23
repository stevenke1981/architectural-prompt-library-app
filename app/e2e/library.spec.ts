import { expect, test } from "@playwright/test";
import { promptSeed } from "../src/data/prompts.seed";

test.beforeEach(async ({ page, context }, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  if (testInfo.title.includes("舊版 IndexedDB")) return;
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "建築 AI 提示詞圖庫" })).toBeVisible();
  await expect(page.getByText("v1.0.0 · 100 筆提示詞")).toBeVisible();
});

test("舊版 IndexedDB 升級會更新內建內容並保留使用者資料", async ({ page }) => {
  const oldSeed = {
    ...promptSeed[0],
    descriptionZh: "舊版簡短描述",
    promptText: "old prompt",
    image: undefined,
    isFavorite: true,
    copyCount: 9,
  };
  const custom = {
    ...promptSeed[1],
    id: "custom-e2e-prompt",
    code: "U-001",
    titleZh: "使用者自訂提示詞",
    isPublic: false,
  };

  await page.goto("/icon.svg");
  await page.evaluate(async ({ oldSeedItem, customItem }) => {
    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.open("arch-prompt-library", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("prompts", { keyPath: "id" });
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const database = request.result;
        const transaction = database.transaction("prompts", "readwrite");
        transaction.objectStore("prompts").put(oldSeedItem);
        transaction.objectStore("prompts").put(customItem);
        transaction.oncomplete = () => { database.close(); resolve(); };
        transaction.onerror = () => reject(transaction.error);
      };
    });
  }, { oldSeedItem: oldSeed, customItem: custom });

  await page.goto("/");
  await expect(page.getByText("v1.0.0 · 101 筆提示詞")).toBeVisible();
  await expect(page.getByText("使用者自訂提示詞")).toBeVisible();
  const card = page.locator("article").filter({ hasText: "純白極簡集合住宅" });
  await expect(card.getByText("已收藏")).toBeVisible();
  await expect(card.getByRole("img")).toHaveCSS("background-image", /prompt-001-minimal-white-residential-tower\.webp/);
  await card.getByRole("button", { name: /查看詳情/ }).click();
  await expect(page.getByText(promptSeed[0].descriptionZh ?? "")).toBeVisible();
});

test("瀏覽、搜尋並複製提示詞", async ({ page }) => {
  await page.getByRole("button", { name: "建築外觀" }).click();
  await page.getByRole("searchbox").fill("混凝土");
  await page.getByRole("button", { name: "清水模靜謐住宅 Exposed Concrete House 查看詳情" }).click();
  await page.getByRole("button", { name: "複製完整提示詞" }).click();
  await expect(page.getByRole("status").filter({ hasText: "已複製提示詞內容" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("exposed fair-faced concrete apartment building");
});

test("卡片與詳情顯示對應的本機預覽圖", async ({ page }) => {
  const cardImage = page.getByRole("img", { name: /純白極簡集合住宅/ }).first();
  await expect(cardImage).toHaveClass(/has-image/);
  await expect(cardImage).toHaveCSS("background-image", /prompt-001-minimal-white-residential-tower\.webp/);

  await page.getByRole("button", { name: "純白極簡集合住宅 Minimal White Residential Tower 查看詳情" }).click();
  const detailImage = page.getByRole("img", { name: /純白極簡集合住宅/ }).last();
  await expect(detailImage).toHaveCSS("background-image", /prompt-001-minimal-white-residential-tower\.webp/);
});

test("匯入會拒絕 protocol-relative 外部圖片", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 800 });
  const malicious = {
    ...promptSeed[0],
    id: "malicious-image-prompt",
    image: { url: "//unknown.example/pixel.webp", alt: "惡意外部圖片" },
  };

  await page.getByRole("button", { name: "匯入" }).click();
  await page.locator('input[accept="application/json,.json"]').setInputFiles({
    name: "malicious.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify([malicious])),
  });
  await expect(page.getByRole("status").filter({ hasText: "錯誤：1 筆" })).toBeVisible();
  await expect(page.getByRole("button", { name: "確認匯入" })).toBeDisabled();
});

test("收藏可在重新整理後保留", async ({ page }) => {
  const card = page.locator("article").filter({ hasText: "純白極簡集合住宅" });
  await card.getByRole("button", { name: /收藏/ }).click();
  await page.reload();
  await page.getByLabel("僅收藏").check();
  await expect(page.getByText("純白極簡集合住宅")).toBeVisible();
});

test("新增提示詞", async ({ page }) => {
  await page.getByRole("button", { name: /新增提示詞/ }).click();
  await page.getByLabel("中文標題").fill("測試建築提示詞");
  await page.getByLabel("正向提示詞").fill("test architectural prompt");
  await page.getByRole("button", { name: "儲存提示詞" }).click();
  await expect(page.getByRole("status").filter({ hasText: "提示詞已儲存" })).toBeVisible();
  await page.getByRole("button", { name: "關閉", exact: true }).click();
  await expect(page.getByText("測試建築提示詞")).toBeVisible();
});

test("360px 畫面沒有水平溢位", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const widths = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(widths.scroll).toBeLessThanOrEqual(widths.client);
});
