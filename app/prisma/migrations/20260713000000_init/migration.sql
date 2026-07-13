CREATE TABLE "Prompt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "titleZh" TEXT NOT NULL,
    "titleEn" TEXT,
    "descriptionZh" TEXT,
    "promptText" TEXT NOT NULL,
    "negativePrompt" TEXT,
    "categoryId" TEXT NOT NULL,
    "parametersJson" TEXT NOT NULL DEFAULT '{}',
    "imageUrl" TEXT,
    "imageAlt" TEXT,
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "copyCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

CREATE UNIQUE INDEX "Prompt_code_key" ON "Prompt"("code");
CREATE INDEX "Prompt_titleZh_idx" ON "Prompt"("titleZh");
CREATE INDEX "Prompt_categoryId_idx" ON "Prompt"("categoryId");
CREATE INDEX "Prompt_updatedAt_idx" ON "Prompt"("updatedAt");
