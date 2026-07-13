# 資料模型

## Prompt

```ts
type Prompt = {
  id: string;
  code: string;
  titleZh: string;
  titleEn?: string;
  descriptionZh?: string;
  promptText: string;
  negativePrompt?: string;
  categoryId: string;
  modelIds: string[];
  tags: string[];
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
    license?: string;
  };
  parameters: {
    aspectRatio?: string;
    style?: string;
    stylize?: number;
    quality?: number;
    seed?: number;
    raw?: boolean;
    custom?: Record<string, string | number | boolean>;
  };
  variables?: Array<{
    key: string;
    label: string;
    defaultValue?: string;
    required: boolean;
  }>;
  source?: string;
  notes?: string;
  isFavorite: boolean;
  isPublic: boolean;
  copyCount: number;
  createdAt: string;
  updatedAt: string;
};
```

## Category

```ts
type Category = {
  id: string;
  slug: string;
  nameZh: string;
  nameEn?: string;
  order: number;
  icon?: string;
};
```

## AIModel

```ts
type AIModel = {
  id: string;
  name: string;
  vendor: string;
  version?: string;
  syntaxType: "midjourney" | "stable-diffusion" | "dalle" | "generic";
};
```

## Prisma 建議

- User
- Prompt
- Category
- Model
- Tag
- PromptTag
- PromptModel
- Favorite
- PromptUsage
- ImageAsset
- ImportJob

索引：
- Prompt.titleZh
- Prompt.categoryId
- Prompt.updatedAt
- Tag.name
- PromptUsage.userId + createdAt
