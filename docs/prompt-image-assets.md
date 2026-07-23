# 提示詞預覽圖來源與授權紀錄

## 產製方式

- 產製日期：2026-07-24
- 產製工具：Codex 內建 OpenAI image generation（Codex OAuth 工作階段）
- 輸入素材：純文字建築提示，未提供或混入任何外部參考圖片
- 批次策略：第 1–99 筆以 11 張 3×3 原創建築母圖依固定順序生成，第 100 筆以獨立 4:3 圖片生成
- 後製：只進行分格裁切、置中 4:3 裁切、縮放為 800×600，以及 WebP 品質壓縮；未加入第三方內容
- 最終位置：`app/public/images/prompts/`

每一批提示均明確要求原創建築、正確結構與材質、無品牌、無商標、無文字、無浮水印，並依資料類別切換建築攝影、室內攝影、景觀視覺化、技術圖或材料特寫。生成後抽查不同批次與類別的裁切結果，確認分格順序、主體及構圖對應。

## 檔名與資料對應

圖片採 `prompt-{三位數編號}-{英文標題 slug}.webp`，例如：

- `prompt-001-minimal-white-residential-tower.webp`
- `prompt-055-timber-house-detail.webp`
- `prompt-100-corner-boutique-retail.webp`

`app/src/data/prompts.seed.ts` 以相同規則產生 `image.url`，並提供：

- `alt`：包含該筆繁體中文標題
- `width`：800
- `height`：600
- `license`：`OpenAI-generated project asset; see docs/prompt-image-assets.md`

## 授權與使用聲明

這批圖片是依專案擁有者要求，使用 OpenAI 影像生成服務為本專案建立的原創資產，沒有引用或再散布外部圖片。圖片可隨本專案原始碼、離線包與部署版本一併納入及顯示，使用仍應遵守 OpenAI 服務條款。

本 repository 目前未提供獨立 `LICENSE`，因此除專案擁有者另行書面授權外，程式碼、提示詞與生成圖片均保留所有權利；公開存取或正式站展示不代表授予第三方再製、改作或散布權。

生成式圖片可能仍包含不易察覺的視覺瑕疵，亦不應被視為施工圖、結構簽證或特定現存建築的精確紀錄。若未來將圖片用於廣告、印刷或個案提案，建議另外進行高解析度人工審查。
