import sample from "./prompts.sample.json";
import { communityPrompts } from "./prompts.community";

export const promptSeed = [...sample, ...communityPrompts];
