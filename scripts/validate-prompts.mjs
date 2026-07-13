import fs from "node:fs/promises";
import path from "node:path";

const input = process.argv[2] ?? "app/src/data/prompts.sample.json";
const absolute = path.resolve(input);
const raw = await fs.readFile(absolute, "utf8");
const data = JSON.parse(raw);

if (!Array.isArray(data)) {
  throw new Error("Prompt data must be an array.");
}

const ids = new Set();
for (const [index, item] of data.entries()) {
  for (const field of ["id", "code", "titleZh", "promptText", "categoryId"]) {
    if (!item[field]) throw new Error(`Item ${index} missing ${field}`);
  }
  if (ids.has(item.id)) throw new Error(`Duplicate id: ${item.id}`);
  ids.add(item.id);
}

console.log(`Validated ${data.length} prompt records.`);
