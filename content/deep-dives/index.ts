import { part1DeepDives } from "./part1-foundations-models";
import { part2DeepDives } from "./part2-prompt-rag-agents";
import { part3DeepDives } from "./part3-rl-posttraining";
import { part4DeepDives } from "./part4-inference-systems-frontier";
import type { BilingualDeepDive } from "./types";

export const deepDives: Record<string, BilingualDeepDive> = {
  ...part1DeepDives,
  ...part2DeepDives,
  ...part3DeepDives,
  ...part4DeepDives,
};
