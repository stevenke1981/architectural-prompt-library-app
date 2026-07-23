import { z } from "zod";

function isSafeImageUrl(value: string): boolean {
  if (value.startsWith("data:image/") || value.startsWith("blob:")) return true;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return false;
  try {
    return new URL(value, "https://local.invalid").origin === "https://local.invalid";
  } catch {
    return false;
  }
}

export const promptSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1),
  titleZh: z.string().min(1).max(120),
  titleEn: z.string().max(160).optional(),
  descriptionZh: z.string().max(500).optional(),
  promptText: z.string().min(1).max(20000),
  negativePrompt: z.string().max(10000).optional(),
  categoryId: z.string().min(1),
  modelIds: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  image: z.object({
    url: z.string().min(1).refine(isSafeImageUrl, "圖片網址必須是本機路徑或安全圖片資料"),
    alt: z.string().min(1),
    width: z.number().int().positive().optional(),
    height: z.number().int().positive().optional(),
    license: z.string().optional()
  }).optional(),
  parameters: z.object({
    aspectRatio: z.string().optional(),
    style: z.string().optional(),
    stylize: z.number().optional(),
    quality: z.number().optional(),
    seed: z.number().int().optional(),
    raw: z.boolean().optional(),
    custom: z.record(z.union([z.string(), z.number(), z.boolean()])).optional()
  }).default({}),
  variables: z.array(z.object({
    key: z.string().regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
    label: z.string().min(1),
    defaultValue: z.string().optional(),
    required: z.boolean().default(false)
  })).optional(),
  source: z.string().max(500).optional(),
  notes: z.string().optional(),
  isFavorite: z.boolean().default(false),
  isPublic: z.boolean().default(false),
  copyCount: z.number().int().nonnegative().default(0),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export const promptListSchema = z.array(promptSchema);

export const promptInputSchema = promptSchema.omit({
  id: true,
  copyCount: true,
  createdAt: true,
  updatedAt: true
});

export const promptExportSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string().datetime(),
  prompts: promptListSchema
});
