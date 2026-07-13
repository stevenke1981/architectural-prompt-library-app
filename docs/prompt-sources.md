# 提示詞資料來源與可用性

本次內建資料由 6 筆原始範例與 94 筆重新撰寫的建築視覺化提示詞組成，共 100 筆。新增內容參考公開社群的建築提示詞結構（主體、材質、環境、光線、鏡位），未直接複製社群頁面的長段落或圖片；所有預覽圖片仍使用本機佔位資產。

## 參考來源

- [PromptHero Architecture Prompts](https://prompthero.com/architecture-prompts)：確認建築外觀、室內、景觀與技術圖的常見提示詞欄位與社群使用情境。
- [PromptHero Architectural Rendering](https://prompthero.com/search?q=architectural+rendering&sort=best)：交叉確認建築攝影、材質、視角與畫面比例的常見組合。
- [Midjourney Parameter List](https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List)：確認 `--ar`、`--raw` 與 `--s` 等參數可用，並只在 Midjourney 資料中產生這些參數。
- [Stability AI API Reference](https://platform.stability.ai/docs/api-reference)：確認 Stable Diffusion 可使用正向與負面提示詞欄位。
- [OpenAI Images API Reference](https://platform.openai.com/docs/api-reference/images)：確認 DALL·E／影像生成資料以通用文字提示詞保存，不混入 Midjourney 專用參數。

## 可用性確認

`app/src/data/prompts.seed.ts` 在啟動時交由 `promptListSchema`（Zod）驗證。測試會確認完整 seed 恰好 100 筆；renderer 測試確認不同模型能產生相應格式。使用者若已有舊版 IndexedDB，初始化流程只補入缺少的內建 ID，不會覆寫收藏、複製次數或自訂提示詞。
