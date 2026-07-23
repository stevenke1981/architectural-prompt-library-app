# 提示詞資料來源與可用性

本次內建資料由 6 筆原始範例與 94 筆重新撰寫的建築視覺化提示詞組成，共 100 筆。新增內容參考公開社群的建築提示詞結構（主體、材質、環境、光線、鏡位），未直接複製社群頁面的長段落或圖片。每筆中文描述均逐筆補入設計主題、空間或構造、材質、光線及鏡位；英文正向提示詞另依建築外觀、室內、景觀、技術圖、都市、材質與商業空間的表現需求補入可建造性及攝影／圖面控制。

100 張預覽圖皆由專案貢獻者在 Codex 內使用 OpenAI 內建影像生成功能原創產生，未使用參考圖、社群圖片、瀏覽器抓圖或第三方影像素材。生成與裁切方式、授權聲明及檔名規則記錄於 [`docs/prompt-image-assets.md`](./prompt-image-assets.md)。

## 參考來源

- [PromptHero Architecture Prompts](https://prompthero.com/architecture-prompts)：確認建築外觀、室內、景觀與技術圖的常見提示詞欄位與社群使用情境。
- [PromptHero Architectural Rendering](https://prompthero.com/search?q=architectural+rendering&sort=best)：交叉確認建築攝影、材質、視角與畫面比例的常見組合。
- [Midjourney Parameter List](https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List)：確認 `--ar`、`--raw` 與 `--s` 等參數可用，並只在 Midjourney 資料中產生這些參數。
- [Stability AI API Reference](https://platform.stability.ai/docs/api-reference)：確認 Stable Diffusion 可使用正向與負面提示詞欄位。
- [OpenAI Images API Reference](https://platform.openai.com/docs/api-reference/images)：確認 DALL·E／影像生成資料以通用文字提示詞保存，不混入 Midjourney 專用參數。

## 可用性確認

`app/src/data/prompts.seed.ts` 為每筆資料補入穩定的本機圖片路徑，之後在啟動時交由 `promptListSchema`（Zod）驗證。測試會確認完整 seed 恰好 100 筆、中文描述與圖片路徑皆不重複、圖片實際存在且尺寸／授權欄位完整；renderer 測試確認不同模型能產生相應格式。IndexedDB seed version migration 會更新同 ID 的內建內容，同時保留收藏、複製次數、建立時間與所有自訂提示詞。
