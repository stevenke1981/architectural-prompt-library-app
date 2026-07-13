# 系統架構

## 1. 架構概覽

```text
UI Layer
├─ App Shell
├─ Search / Filter
├─ Prompt Grid
├─ Prompt Detail
└─ Prompt Editor

Feature Layer
├─ prompts
├─ categories
├─ favorites
├─ history
├─ import-export
└─ settings

Domain Layer
├─ Prompt entities
├─ Validation schemas
├─ Query / filter logic
└─ Model prompt renderers

Data Layer
├─ Local JSON seed
├─ IndexedDB / SQLite
├─ Prisma repository
└─ Cloud API adapter
```

## 2. 前端資料流

1. Repository 讀取 Prompt
2. Zod 驗證
3. Store 快取
4. Selector 執行搜尋與篩選
5. View 顯示卡片
6. 使用者操作經 Service 寫回 Repository

## 3. Repository 介面

```ts
export interface PromptRepository {
  list(input?: PromptQuery): Promise<Prompt[]>;
  getById(id: string): Promise<Prompt | null>;
  create(input: CreatePromptInput): Promise<Prompt>;
  update(id: string, input: UpdatePromptInput): Promise<Prompt>;
  remove(id: string): Promise<void>;
  import(items: unknown[]): Promise<ImportResult>;
  export(): Promise<PromptExport>;
}
```

## 4. 模型語法轉換

採 Adapter Pattern：

```text
Prompt
  ├─ MidjourneyRenderer
  ├─ StableDiffusionRenderer
  ├─ DallERenderer
  └─ GenericRenderer
```

資料層保存「結構化參數」，顯示或複製時才由 renderer 產生對應語法。

## 5. 安全

- 圖片上傳限制 MIME、容量與像素
- HTML 顯示前清理
- API 寫入需 CSRF／session 保護
- 匯入資料需 schema 驗證與大小限制
- 日誌不得包含提示詞私密內容與 token

## 6. 部署模式

### 單機版
- PWA
- IndexedDB
- 無帳號
- ZIP 備份

### 雲端版
- Next.js
- PostgreSQL
- Object Storage
- Auth.js
- 每位使用者隔離資料
