# 建築 AI 提示詞圖庫

可離線使用的建築、室內、景觀與技術圖 AI 提示詞管理 App。v1.0 完成文件定義的完整離線版：瀏覽、搜尋、篩選、排序、詳情、複製、收藏、CRUD、圖片、匯入預覽、JSON／CSV／ZIP 備份、IndexedDB 持久化與 PWA。

本專案只採用建築工程圖的資訊設計語彙，不複製任何第三方品牌、文字、圖片或商標。內建 100 張預覽圖由 Codex 內建 OpenAI 影像生成功能依各筆提示詞原創產生；使用者自行加入的圖片只儲存在本機瀏覽器。

## 快速開始

需求：Node.js 22 以上。

```bash
cd app
npm install
npm run dev
```

開啟 <http://localhost:3000>。第一次載入後，Service Worker 會快取 App shell；提示詞資料儲存在 IndexedDB。

## Cloudflare Pages

正式站：<https://architectural-prompt-library-app.pages.dev/>

本專案使用 Next.js 靜態輸出，不依賴伺服器端執行環境：

```bash
cd app
npm ci
npm run build
npx wrangler pages deploy out --project-name architectural-prompt-library-app
```

## 驗證

```bash
cd app
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

無障礙稽核需先在 3000 port 啟動 production server，再執行：

```bash
npm run start
npm run audit:a11y
```

## Docker

```bash
docker build -t arch-prompt-library ./app
docker run --rm -p 3000:3000 arch-prompt-library
```

## 文件

- [產品規格](docs/spec.md)
- [設計規格](docs/design.md)
- [系統架構](docs/architecture.md)
- [資料模型](docs/data-model.md)
- [測試計畫](docs/test.md)
- [測試報告](docs/test-report.md)
- [使用者操作說明](docs/user-guide.md)
- [提示詞資料來源與可用性](docs/prompt-sources.md)
- [開發清單](docs/todos.md)

## 版本範圍

v1.0 是無帳號、無雲端依賴的完整離線產品。`docs/todos.md` 的 P5 雲端版與 P6 外部 AI 服務屬後續版本，避免在離線版中加入未配置的金鑰、登入或假 AI 回應。
