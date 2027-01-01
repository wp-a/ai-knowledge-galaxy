import type { Difficulty, ResourceQualityTier, ResourceType } from "@/lib/graph/schema";

export type CanonicalResourceSeed = {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  source: string;
  authors?: string;
  venue?: string;
  year?: number;
  language: "en" | "zh" | "mixed";
  difficulty: Difficulty;
  estimatedMinutes?: number;
  qualityTier?: ResourceQualityTier;
  qualityScore?: number;
  featured?: boolean;
  nodeIds: string[];
  why: string;
  whyZh: string;
  editorialNote?: string;
  editorialNoteZh?: string;
};
