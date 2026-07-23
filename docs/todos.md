# 開發工作清單

## v1.0 完整離線版

### P0 — 初始化
- [x] 建立 Next.js + TypeScript + Tailwind
- [x] 加入 ESLint、Prettier
- [x] 加入 Vitest、Testing Library、Playwright
- [x] 建立 CI
- [x] 建立環境變數範本
- [x] 建立基礎設計 token

### P1 — UI Shell
- [x] 建立頁面外框與工程圖框風格
- [x] 建立 Header、搜尋框、分類 Tabs
- [x] 建立 PromptCard 與 PromptGrid
- [x] 建立手機版固定工具列與水平分類列
- [x] 完成 skeleton、empty、error、offline、no-result state

### P2 — 核心功能
- [x] Prompt schema 與所有外部資料 Zod 驗證
- [x] 本地 JSON seed repository
- [x] 100 筆經 Zod 驗證的建築提示詞與公開來源說明
- [x] 逐筆補強 100 筆建築提示詞的設計、空間／構造、材質、光線與鏡位描述，並加入 100 張 OpenAI 原創預覽圖
- [x] 搜尋、分類／模型篩選、收藏／圖片篩選與排序
- [x] 提示詞詳情、Clipboard API 備援、收藏、最近瀏覽與使用次數

### P3 — 編輯與資料
- [x] 新增／編輯表單與 Zod 驗證
- [x] 草稿自動保存
- [x] IndexedDB repository
- [x] 刪除與大量覆寫確認
- [x] JPEG／PNG／WebP 圖片上傳安全限制
- [x] JSON 匯入預覽與 JSON／CSV 匯出
- [x] ZIP 備份

### P4 — PWA
- [x] Manifest、App icon、Service Worker
- [x] Offline fallback 與同源 GET 快取策略
- [x] 安裝提示

### P6 — 不需外部服務的模型能力
- [x] Midjourney renderer
- [x] Stable Diffusion renderer
- [x] DALL·E／Generic renderer
- [x] 模板變數替換

## 後續版本（不屬於 v1.0 離線版）

### P5 — 雲端版
- [ ] PostgreSQL 與正式 Prisma repository
- [ ] Auth.js 與使用者資料隔離
- [ ] Object Storage、分享連結、Rate limiting、Audit log

### P6 — 需外部 AI 服務
- [ ] 提示詞翻譯、優化與圖片反推提示詞

## 驗收 Gate
- [x] lint 通過
- [x] typecheck 通過
- [x] 17 個 unit／component test 通過
- [x] 14 個 desktop／mobile E2E 通過
- [x] production build 通過（首屏 JS 153 kB）
- [x] Lighthouse Accessibility 100（門檻 ≥ 90）
- [x] 360px 手機畫面無文件級水平溢位
