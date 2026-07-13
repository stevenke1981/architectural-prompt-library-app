export type PromptImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  license?: string;
};

export type PromptParameters = {
  aspectRatio?: string;
  style?: string;
  stylize?: number;
  quality?: number;
  seed?: number;
  raw?: boolean;
  custom?: Record<string, string | number | boolean>;
};

export type PromptItem = {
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
  image?: PromptImage;
  parameters: PromptParameters;
  variables?: Array<{ key: string; label: string; defaultValue?: string; required: boolean }>;
  source?: string;
  notes?: string;
  isFavorite: boolean;
  isPublic: boolean;
  copyCount: number;
  createdAt: string;
  updatedAt: string;
};

export type PromptSort = "newest" | "oldest" | "title" | "most-used" | "recently-copied";

export type PromptQuery = {
  text?: string;
  categoryId?: string;
  modelId?: string;
  favoriteOnly?: boolean;
  withImageOnly?: boolean;
  sort?: PromptSort;
};

export type ImportPreview = {
  valid: PromptItem[];
  invalid: Array<{ index: number; message: string }>;
  duplicates: string[];
};
