import { describe, expect, it } from "vitest";
import { searchKnowledge } from "@/lib/graph/search";

describe("knowledge search", () => {
  it("returns RAG first for a direct query", () => {
    expect(searchKnowledge("rag")[0]?.nodeId).toBe("rag");
  });

  it("finds vector-related concepts and resources", () => {
    const ids = searchKnowledge("vector").map((result) => result.nodeId);

    expect(ids).toContain("embeddings");
    expect(ids).toContain("semantic-search");
  });

  it("supports Chinese concept queries when the locale is Chinese", () => {
    expect(searchKnowledge("智能体", "zh")[0]?.nodeId).toBe("agents");
  });

  it("finds newer agent learning topics in Chinese", () => {
    const ids = searchKnowledge("上下文工程", "zh").map((result) => result.nodeId);

    expect(ids).toContain("context-engineering");
    expect(searchKnowledge("智能体循环", "zh")[0]?.nodeId).toBe("agent-loop");
  });

  it("finds reinforcement learning topics in Chinese", () => {
    const ids = searchKnowledge("强化学习", "zh").map((result) => result.nodeId);

    expect(ids).toContain("reinforcement-learning");
    expect(ids).toContain("ppo");
  });

  it("finds modern LLM post-training and serving resources", () => {
    expect(searchKnowledge("GRPO")[0]?.nodeId).toBe("grpo");
    expect(searchKnowledge("vLLM")[0]?.nodeId).toBe("vllm");
  });

  it("finds on-policy distillation by its common acronym", () => {
    expect(searchKnowledge("OPD")[0]?.nodeId).toBe("on-policy-distillation");
    expect(searchKnowledge("On-Policy Distillation")[0]?.nodeId).toBe("on-policy-distillation");
  });
});
