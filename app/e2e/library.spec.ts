import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "建築 AI 提示詞圖庫" })).toBeVisible();
  await expect(page.getByText("v1.0.0 · 100 筆提示詞")).toBeVisible();
});

test("瀏覽、搜尋並複製提示詞", async ({ page }) => {
  await page.getByRole("button", { name: "建築外觀" }).click();
  await page.getByRole("searchbox").fill("混凝土");
  await page.getByRole("button", { name: "清水模靜謐住宅 Exposed Concrete House 查看詳情" }).click();
  await page.getByRole("button", { name: "複製完整提示詞" }).click();
  await expect(page.getByRole("status").filter({ hasText: "已複製提示詞內容" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("exposed fair-faced concrete apartment building");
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
