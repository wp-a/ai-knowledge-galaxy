import { z } from "zod";

const KebabIdSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase kebab-case ids.");

export const ResourceTypeSchema = z.enum([
  "official_course",
  "docs",
  "visual_blog",
  "technical_blog",
  "paper",
  "video",
  "practice",
  "newsletter",
  "book",
]);

export const DifficultySchema = z.enum(["starter", "core", "advanced", "frontier"]);
export const ResourceQualityTierSchema = z.enum(["S", "A", "B"]);

export const LearningResourceSchema = z.object({
  id: KebabIdSchema,
  title: z.string().min(2),
  url: z.string().url(),
  type: ResourceTypeSchema,
  source: z.string().min(2),
  authors: z.string().min(2).optional(),
  venue: z.string().min(2).optional(),
  year: z.number().int().min(1950).max(2027).optional(),
  language: z.enum(["en", "zh", "mixed"]),
  difficulty: DifficultySchema,
  estimatedMinutes: z.number().int().positive().optional(),
  why: z.string().min(12),
  whyZh: z.string().min(8).optional(),
  qualityTier: ResourceQualityTierSchema,
  qualityScore: z.number().min(0).max(10),
  reviewedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD review dates."),
  qualityReason: z.string().min(20),
  topics: z.array(z.string().min(2)).min(1),
  featured: z.boolean().optional(),
  editorialNote: z.string().min(20).optional(),
  editorialNoteZh: z.string().min(10).optional(),
});

export const NodeSchema = z
  .object({
    id: KebabIdSchema,
    slug: KebabIdSchema,
    title: z.string().min(1),
    aliases: z.array(z.string()),
    type: z.enum(["concept", "skill", "tool", "paper", "course", "practice", "system"]),
    cluster: z.string().min(2),
    difficulty: DifficultySchema,
    summary: z.string().min(8),
    whyItMatters: z.string().min(8),
    prerequisites: z.array(KebabIdSchema),
    outcomes: z.array(z.string().min(3)),
    practice: z.string().min(8),
    keyMechanics: z.array(z.string().min(12)).optional(),
    tradeoffs: z.string().min(16).optional(),
    pitfalls: z.array(z.string().min(12)).optional(),
    resources: z.array(LearningResourceSchema),
    x: z.number().optional(),
    y: z.number().optional(),
    z: z.number().optional(),
  })
  .superRefine((node, ctx) => {
    if (node.difficulty !== "starter" && node.resources.length === 0) {
      ctx.addIssue({
        code: "custom",
        message: "Core, advanced, and frontier nodes need at least one resource.",
        path: ["resources"],
      });
    }
  });

export const EdgeSchema = z.object({
  id: KebabIdSchema,
  source: KebabIdSchema,
  target: KebabIdSchema,
  relation: z.enum(["prerequisite", "similar", "extends", "applies", "tooling", "evaluates", "contrasts"]),
  weight: z.number().min(0).max(1),
  reason: z.string().min(8),
});

export const GraphSchema = z.object({
  nodes: z.array(NodeSchema),
  edges: z.array(EdgeSchema),
});

export type LearningResource = z.infer<typeof LearningResourceSchema>;
export type KnowledgeNode = z.infer<typeof NodeSchema>;
export type KnowledgeEdge = z.infer<typeof EdgeSchema>;
export type Difficulty = z.infer<typeof DifficultySchema>;
export type ResourceType = z.infer<typeof ResourceTypeSchema>;
export type ResourceQualityTier = z.infer<typeof ResourceQualityTierSchema>;

export function validateKnowledgeGraph(nodes: KnowledgeNode[], edges: KnowledgeEdge[]) {
  GraphSchema.parse({ nodes, edges });

  const nodeIds = new Set<string>();
  const edgeIds = new Set<string>();

  for (const node of nodes) {
    if (nodeIds.has(node.id)) {
      throw new Error(`Duplicate node id: ${node.id}`);
    }
    nodeIds.add(node.id);

    for (const resource of node.resources) {
      if (resource.qualityScore < 8) {
        throw new Error(`Resource ${resource.id} is below the quality threshold.`);
      }
      if (!resource.topics.includes(node.cluster) && !resource.topics.includes(node.id)) {
        throw new Error(`Resource ${resource.id} does not match node ${node.id}.`);
      }
    }
  }

  for (const edge of edges) {
    if (edgeIds.has(edge.id)) {
      throw new Error(`Duplicate edge id: ${edge.id}`);
    }
    edgeIds.add(edge.id);

    if (!nodeIds.has(edge.source)) {
      throw new Error(`Edge ${edge.id} has missing source: ${edge.source}`);
    }

    if (!nodeIds.has(edge.target)) {
      throw new Error(`Edge ${edge.id} has missing target: ${edge.target}`);
    }
  }

  return { nodes, edges };
}
