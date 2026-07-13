# UI／UX 設計規格

## 1. 視覺方向

參考建築藍圖、施工圖框與紙本作品集，使用：
- 米白紙張背景
- 深灰／黑色細線框
- 磚紅色強調色
- 工程圖編號
- 大量留白
- 三欄卡片式排版

不得照搬參考畫面品牌或內容。

## 2. 設計 Token

```css
:root {
  --bg: #f4f1e9;
  --surface: #fbfaf6;
  --ink: #272522;
  --muted: #716d65;
  --line: #b8b1a4;
  --accent: #9c4e3c;
  --accent-soft: #ead8d1;
  --radius: 2px;
  --shadow: 0 8px 24px rgb(0 0 0 / 0.08);
}
```

## 3. 字體

- 中文標題：Noto Serif TC
- 中文內文：Noto Sans TC
- 英文與編號：IBM Plex Mono 或 Space Mono

正式產品應透過網路字體或系統字體載入，不將字型檔打包進專案。

## 4. 版面

### 桌面
- 最大寬度：1440px
- 頁面外框：1px
- 卡片：3 欄
- 間距：20px

### 平板
- 2 欄
- 篩選改為抽屜

### 手機
- 1 欄
- 頂部工具列固定
- 分類水平滑動
- 詳細內容使用全螢幕 sheet

## 5. 卡片比例

- 圖片比例：4:3
- 編號放左上
- 類別與模型放上方 metadata
- 提示詞預覽最多 6 行
- 主要操作固定於卡片底部

## 6. 狀態

每個主要頁面都需要：
- Loading skeleton
- Empty state
- Error state
- Offline state
- No search results
- Permission denied

## 7. 動效

- 卡片 hover：150ms
- 抽屜：200ms
- 複製成功：toast + icon feedback
- 尊重 `prefers-reduced-motion`

## 8. 可存取性

- 對比符合 WCAG AA
- 圖片必須有 alt
- icon-only button 必須有 aria-label
- focus ring 明確可見
- modal 必須鎖定焦點
