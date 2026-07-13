# v1.0 測試報告

日期：2026-07-13

## 自動化結果

- `npm run lint`：通過，0 error、0 warning。
- `npm run typecheck`：通過。
- `npm run test`：5 個 test files、14 個測試全數通過（含 Clipboard API 備援與 Midjourney raw 參數）。
- `npm run test:e2e`：Chromium desktop 與 iPhone 13 viewport 共 8 個流程全數通過。
- `npm run build`：通過；首頁 First Load JS 136 kB。
- 360px：瀏覽器實測 `scrollWidth === clientWidth`，無文件級水平溢位。
- Lighthouse Accessibility：100（門檻 ≥ 90）。

## 已覆蓋流程

- Zod 合法／非法資料與危險遠端圖片網址。
- 中英文搜尋、多條件 AND 篩選與排序。
- Midjourney、Stable Diffusion renderer。
- PromptCard 必要內容、替代文字、複製與收藏事件。
- 搜尋／分類／詳情／Clipboard toast。
- 原生 Clipboard API 失敗時的 textarea fallback，以及實際 clipboard 內容驗證。
- 內建 seed 恰好 100 筆與舊版 IndexedDB 缺少資料的增量補入。
- 收藏重新整理後持久保存。
- 新增提示詞。
- desktop 與 mobile 360px 響應式版面。

## 視覺與無障礙

- App 內建瀏覽器檢查 1440×900 與 360×800。
- 鍵盤 focus ring、原生 dialog 焦點鎖定、Escape 關閉、ARIA label、status toast、reduced motion 已實作。
- Lighthouse Accessibility 實測 100；卡片中英文 visible label 與 accessible name 已對齊。
