import { describe, expect, it } from "vitest";
import { EdgeSchema, LearningResourceSchema, NodeSchema, validateKnowledgeGraph } from "@/lib/graph/schema";
import type { KnowledgeNode, LearningResource } from "@/lib/graph/schema";
import { nodes } from "@/content/ai-knowledge.nodes";
import { getLibraryStats } from "@/lib/graph/library";
import { localizedNode } from "@/lib/i18n/knowledge";

function resource(overrides: Partial<LearningResource> = {}): LearningResource {
  return {
    id: "test-resource",
    title: "Test resource",
    url: "https://example.com/test-resource",
    type: "technical_blog",
    source: "Example",
    language: "en",
    difficulty: "core",
    why: "A test resource with complete quality and topic metadata.",
    qualityTier: "A",
    qualityScore: 8.8,
    reviewedAt: "2026-06-29",
    qualityReason: "Used to verify schema behavior with complete resource metadata.",
    topics: ["Transformer and LLM Basics", "transformer"],
    ...overrides,
  };
}

describe("knowledge graph schema", () => {
  it("accepts a valid learning node and edge", () => {
    const node = NodeSchema.parse({
      id: "transformer",
      slug: "transformer",
      title: "Transformer",
      aliases: ["attention model"],
      type: "concept",
      cluster: "Transformer and LLM Basics",
      difficulty: "core",
      summary: "A sequence model architecture built around attention.",
      whyItMatters: "It is the backbone of modern LLMs.",
      prerequisites: ["attention"],
      outcomes: ["Explain self-attention", "Read a transformer diagram"],
      practice: "Annotate the data flow through one transformer block.",
      resources: [
        resource({
          id: "illustrated-transformer",
          title: "The Illustrated Transformer",
          url: "https://jalammar.github.io/illustrated-transformer/",
          type: "visual_blog",
          source: "Jay Alammar",
          estimatedMinutes: 45,
          why: "Visual explanation that makes the architecture approachable.",
          qualityScore: 9.1,
          qualityReason: "Widely cited visual explanation with durable architecture diagrams.",
        }),
      ],
    });

    const edge = EdgeSchema.parse({
      id: "attention-transformer",
      source: "attention",
      target: "transformer",
      relation: "prerequisite",
      weight: 0.95,
      reason: "Attention is the key operation inside transformer blocks.",
    });

    expect(node.id).toBe("transformer");
    expect(edge.weight).toBeGreaterThan(0.9);
  });

  it("keeps featured reading metadata on curated resources", () => {
    const parsed = LearningResourceSchema.parse(
      resource({
        id: "featured-reading",
        title: "Featured reading",
        featured: true,
        editorialNote: "A strong conceptual bridge between training methods and their practical tradeoffs.",
      }),
    );

    expect(parsed.featured).toBe(true);
    expect(parsed.editorialNote).toMatch(/conceptual bridge/i);
  });

  it("requires resource quality metadata", () => {
    expect(() =>
      NodeSchema.parse({
        id: "transformer",
        slug: "transformer",
        title: "Transformer",
        aliases: [],
        type: "concept",
        cluster: "Transformer and LLM Basics",
        difficulty: "core",
        summary: "A sequence model architecture built around attention.",
        whyItMatters: "It is the backbone of modern LLMs.",
        prerequisites: [],
        outcomes: ["Explain self-attention"],
        practice: "Annotate one transformer block.",
        resources: [
          {
            id: "missing-quality",
            title: "Missing quality metadata",
            url: "https://example.com/resource",
            type: "technical_blog",
            source: "Example",
            language: "en",
            difficulty: "core",
            why: "A resource without quality metadata should not pass validation.",
          },
        ],
      }),
    ).toThrow();
  });

  it("rejects duplicate node ids and dangling edges", () => {
    const baseNode: KnowledgeNode = {
      id: "a",
      slug: "a",
      title: "A",
      aliases: [],
      type: "concept",
      cluster: "Test",
      difficulty: "starter",
      summary: "Summary.",
      whyItMatters: "This node exists to test the quality threshold validator.",
      prerequisites: [],
      outcomes: ["Outcome"],
      practice: "Practice.",
      resources: [],
    };

    expect(() =>
      validateKnowledgeGraph(
        [baseNode, { ...baseNode, slug: "a-copy", title: "A copy" }],
        [{ id: "a-b", source: "a", target: "b", relation: "similar", weight: 0.5, reason: "Missing b." }],
      ),
    ).toThrow();
  });

  it("rejects resources below the quality threshold", () => {
    const node: KnowledgeNode = {
      id: "quality-node",
      slug: "quality-node",
      title: "Quality node",
      aliases: [],
      type: "concept",
      cluster: "Test",
      difficulty: "core",
      summary: "Summary.",
      whyItMatters: "This node exists to test the quality threshold validator.",
      prerequisites: [],
      outcomes: ["Outcome"],
      practice: "Practice.",
      resources: [
        resource({
          id: "low-quality-resource",
          title: "Low quality resource",
          url: "https://example.com/low-quality-resource",
          why: "This resource is intentionally below the accepted quality threshold.",
          qualityTier: "B",
          qualityScore: 7.9,
          qualityReason: "Included only to verify quality threshold rejection in validation.",
          topics: ["Test", "quality-node"],
        }),
      ],
    };

    expect(() => validateKnowledgeGraph([node], [])).toThrow(/quality threshold/);
  });

  it("rejects resources whose topics do not match the node", () => {
    const node: KnowledgeNode = {
      id: "hallucination",
      slug: "hallucination",
      title: "Hallucination",
      aliases: [],
      type: "concept",
      cluster: "Evaluation",
      difficulty: "core",
      summary: "Model outputs that are unsupported, false, or fabricated.",
      whyItMatters: "Reducing hallucination is central to trustworthy AI products.",
      prerequisites: [],
      outcomes: ["Identify unsupported model claims"],
      practice: "Audit one generated answer against its cited evidence.",
      resources: [
        resource({
          id: "hallucination-pytorch-mismatch",
          title: "PyTorch Tutorials",
          url: "https://docs.pytorch.org/tutorials/",
          type: "docs",
          source: "PyTorch",
          qualityTier: "S",
          qualityScore: 9.1,
          topics: ["Python and PyTorch", "pytorch"],
        }),
      ],
    };

    expect(() => validateKnowledgeGraph([node], [])).toThrow(/does not match/);
  });

  it("keeps hallucination resources focused on evaluation rather than framework tutorials", () => {
    const hallucination = nodes.find((node) => node.id === "hallucination");

    expect(hallucination).toBeDefined();
    expect(hallucination?.resources.map((resource) => resource.title).join(" ")).not.toMatch(/pytorch/i);
    expect(hallucination?.resources.every((resource) => resource.topics.includes("Evaluation") || resource.topics.includes("hallucination"))).toBe(true);
  });

  it("keeps RLHF resources focused on post-training instead of generic LLM introductions", () => {
    const rlhf = nodes.find((node) => node.id === "rlhf");

    expect(rlhf).toBeDefined();
    expect(rlhf?.resources.map((resource) => resource.title).join(" ")).toMatch(/human feedback|PPOTrainer|OpenRLHF/i);
    expect(rlhf?.resources.map((resource) => resource.title).join(" ")).not.toMatch(/Illustrated Transformer|CS224N/i);
    expect(rlhf?.resources.every((resource) => resource.topics.includes("Fine-tuning and Alignment") || resource.topics.includes("rlhf"))).toBe(true);
  });

  it("includes a practical reinforcement learning path connected to modern LLM post-training", () => {
    const expectedIds = ["reinforcement-learning", "markov-decision-process", "bellman-equation", "q-learning", "policy-gradient", "actor-critic", "ppo"];

    for (const id of expectedIds) {
      const node = nodes.find((candidate) => candidate.id === id);
      expect(node, `${id} should exist`).toBeDefined();
      expect(node?.resources.length).toBeGreaterThan(0);
    }
  });

  it("includes on-policy distillation with the requested featured article", () => {
    const opd = nodes.find((node) => node.id === "on-policy-distillation");
    const featured = opd?.resources.find((resource) => resource.featured);

    expect(opd).toBeDefined();
    expect(opd?.cluster).toBe("Fine-tuning and Alignment");
    expect(featured?.url).toBe("https://nrehiew.github.io/blog/sft_rl_opd/");
    expect(featured?.editorialNote).toMatch(/SFT|RL|distillation/i);
  });

  it("keeps tool and method nodes on specific primary resources instead of generic cluster defaults", () => {
    const pytorch = nodes.find((node) => node.id === "pytorch");
    const qLearning = nodes.find((node) => node.id === "q-learning");
    const ragEvaluation = nodes.find((node) => node.id === "rag-evaluation");
    const tokenization = nodes.find((node) => node.id === "tokenization");

    expect(pytorch?.resources.map((resource) => resource.title).join(" ")).toMatch(/PyTorch.*Basics|60 Minute Blitz|Autograd/i);
    expect(pytorch?.resources.map((resource) => resource.title).join(" ")).not.toMatch(/Chip Huyen|Eugene Yan/i);
    expect(qLearning?.resources.map((resource) => resource.title).join(" ")).toMatch(/Q-Learning|DQN|Deep RL Course/i);
    expect(ragEvaluation?.resources.map((resource) => resource.title).join(" ")).toMatch(/Ragas|LlamaIndex.*Evaluat/i);
    expect(tokenization?.resources.map((resource) => resource.title).join(" ")).toMatch(/Tokenizers|Tokenizer/i);
  });

  it("avoids repeating broad default resource packs across specialized nodes", () => {
    const genericPacks = [
      "Google Machine Learning Crash Course | Stanford CS229 | Distill",
      "MIT 6.S191 Introduction to Deep Learning | fast.ai Practical Deep Learning | Neural Networks: Zero to Hero",
      "LLM Powered Autonomous Agents | Hugging Face Agents Course | LangGraph Documentation",
      "Chip Huyen Blog | Eugene Yan | PyTorch Tutorials",
    ];
    const specializedNodes = nodes.filter((node) => !["machine-learning", "neural-networks", "agents"].includes(node.id));
    const repeated = specializedNodes.filter((node) => genericPacks.includes(node.resources.map((resource) => resource.title).join(" | ")));

    expect(repeated.map((node) => node.id)).toEqual([]);
  });

  it("provides bespoke learning outcomes and practices without generic placeholder templates", () => {
    const genericOutcomes = nodes.filter((node) => node.outcomes.some((item) => item.startsWith("Explain the purpose of ")));
    const genericPractices = nodes.filter((node) => node.practice.startsWith("Write a short note explaining how "));

    expect(genericOutcomes.map((node) => node.id)).toEqual([]);
    expect(genericPractices.map((node) => node.id)).toEqual([]);
  });

  it("equips all 140 concepts with complete bilingual core mechanics, tradeoffs, and production pitfalls", () => {
    expect(nodes).toHaveLength(140);

    for (const node of nodes) {
      expect(node.keyMechanics?.length, `${node.id} EN keyMechanics`).toBe(3);
      expect(node.tradeoffs?.length ?? 0, `${node.id} EN tradeoffs`).toBeGreaterThan(50);
      expect(node.pitfalls?.length, `${node.id} EN pitfalls`).toBe(3);

      const zh = localizedNode(node, "zh");
      expect(zh.keyMechanics?.length, `${node.id} ZH keyMechanics`).toBe(3);
      expect(zh.tradeoffs?.length ?? 0, `${node.id} ZH tradeoffs`).toBeGreaterThan(35);
      expect(zh.pitfalls?.length, `${node.id} ZH pitfalls`).toBe(3);
      expect(zh.keyMechanics?.[0]).not.toBe(node.keyMechanics?.[0]);
    }
  });

  it("curates at least 100 unique verified papers, 100 unique blogs, and 50 courses/books in the canonical library", () => {
    const stats = getLibraryStats();

    expect(stats.paper).toBeGreaterThanOrEqual(100);
    expect(stats.blog).toBeGreaterThanOrEqual(100);
    expect(stats.course).toBeGreaterThanOrEqual(50);
    expect(stats.total).toBeGreaterThanOrEqual(380);
  });
});
