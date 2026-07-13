import type { PromptItem } from "./types";

function variablesResolved(item: PromptItem): string {
  return (item.variables ?? []).reduce(
    (text, variable) => text.replaceAll(`{{${variable.key}}}`, variable.defaultValue ?? variable.label),
    item.promptText,
  );
}

export function renderPrompt(item: PromptItem, modelId = item.modelIds[0] ?? "generic"): string {
  const base = variablesResolved(item);
  const { aspectRatio, quality, seed, stylize, raw } = item.parameters;
  if (modelId === "midjourney") {
    return [base, aspectRatio && `--ar ${aspectRatio}`, quality && `--q ${quality}`, stylize !== undefined && `--s ${stylize}`, seed !== undefined && `--seed ${seed}`, raw && "--style raw"]
      .filter(Boolean).join(" ");
  }
  if (modelId === "stable-diffusion") {
    return [base, item.negativePrompt && `Negative prompt: ${item.negativePrompt}`, seed !== undefined && `Seed: ${seed}`]
      .filter(Boolean).join("\n");
  }
  return base;
}

export function renderParameters(item: PromptItem): string {
  return JSON.stringify(item.parameters, null, 2);
}
