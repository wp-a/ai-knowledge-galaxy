import type { KnowledgeEdge } from "@/lib/graph/schema";
import { frontierManualEdges } from "./ai-knowledge.frontier";
import { nodes } from "./ai-knowledge.nodes";

const baseManualEdges: KnowledgeEdge[] = [
  ["machine-learning", "supervised-learning", "extends", 0.92, "Supervised learning is a core branch of machine learning."],
  ["machine-learning", "unsupervised-learning", "extends", 0.86, "Unsupervised learning complements labeled training."],
  ["linear-algebra", "embeddings", "prerequisite", 0.82, "Embeddings are vector representations grounded in linear algebra."],
  ["probability", "language-modeling", "prerequisite", 0.78, "Language modeling predicts probability distributions over tokens."],
  ["optimization", "gradient-descent", "extends", 0.94, "Gradient descent is a primary optimization method."],
  ["gradient-descent", "backpropagation", "prerequisite", 0.9, "Backpropagation uses gradients to update model parameters."],
  ["python-for-ml", "numpy", "extends", 0.84, "NumPy is a base numerical tool in Python ML workflows."],
  ["numpy", "pytorch", "extends", 0.82, "PyTorch generalizes array programming with tensors and autograd."],
  ["pytorch", "autograd", "extends", 0.88, "Autograd is one of PyTorch's central training features."],
  ["neural-networks", "backpropagation", "prerequisite", 0.92, "Backpropagation is how neural networks learn."],
  ["neural-networks", "activation-functions", "extends", 0.84, "Activations provide the nonlinear behavior of neural networks."],
  ["neural-networks", "regularization", "extends", 0.78, "Regularization improves neural network generalization."],
  ["neural-networks", "cnn", "extends", 0.72, "CNNs are a specialized neural network family."],
  ["neural-networks", "rnn", "extends", 0.7, "RNNs are a sequence-oriented neural network family."],
  ["rnn", "attention", "contrasts", 0.66, "Attention provided a different route for sequence modeling."],
  ["attention", "self-attention", "extends", 0.96, "Self-attention is attention applied within one sequence."],
  ["self-attention", "transformer", "prerequisite", 0.96, "Transformers are built around self-attention blocks."],
  ["transformer", "positional-encoding", "tooling", 0.84, "Transformers need positional information."],
  ["transformer", "tokenization", "tooling", 0.76, "Tokenization defines transformer inputs and outputs."],
  ["transformer", "language-modeling", "applies", 0.9, "Modern language models are transformer-based."],
  ["language-modeling", "llm-pretraining", "extends", 0.9, "LLM pretraining scales language modeling."],
  ["llm-pretraining", "instruction-tuning", "extends", 0.82, "Instruction tuning adapts pretrained models for helpful behavior."],
  ["context-window", "rag", "applies", 0.7, "RAG helps work around context and freshness limits."],
  ["prompt-engineering", "system-prompts", "extends", 0.86, "System prompts are a high-priority prompting layer."],
  ["prompt-engineering", "few-shot-prompting", "extends", 0.86, "Few-shot examples are a common prompting strategy."],
  ["prompt-engineering", "structured-outputs", "applies", 0.82, "Structured output requires careful prompting and schema design."],
  ["structured-outputs", "function-calling", "extends", 0.84, "Function calling is structured output for tool requests."],
  ["embeddings", "semantic-search", "applies", 0.94, "Semantic search uses embeddings to compare meaning."],
  ["embeddings", "sentence-transformers", "tooling", 0.82, "Sentence transformers produce practical text embeddings."],
  ["semantic-search", "vector-database", "tooling", 0.88, "Vector databases support semantic search at scale."],
  ["vector-database", "ann-search", "extends", 0.86, "ANN algorithms power fast vector lookup."],
  ["semantic-search", "rag", "applies", 0.94, "RAG relies on semantic retrieval for relevant context."],
  ["chunking", "retrieval", "prerequisite", 0.86, "Chunking defines the units available to retrieval."],
  ["retrieval", "rag", "prerequisite", 0.96, "Retrieval is the first half of RAG."],
  ["reranking", "rag", "applies", 0.78, "Reranking improves the evidence sent into RAG generation."],
  ["context-compression", "rag", "applies", 0.76, "Compression helps fit retrieved evidence into context."],
  ["rag", "rag-evaluation", "evaluates", 0.86, "RAG systems need specialized evaluation."],
  ["function-calling", "tool-use", "extends", 0.9, "Function calling is a common interface for tool use."],
  ["tool-use", "agents", "prerequisite", 0.92, "Agents use tools to act outside the model."],
  ["agent-workflows", "agents", "extends", 0.88, "Workflow-first designs are a practical starting point for agents."],
  ["agent-loop", "agents", "extends", 0.88, "The agent loop is the runtime structure behind iterative agents."],
  ["planning", "agents", "prerequisite", 0.88, "Planning helps agents decompose tasks."],
  ["agent-memory", "agents", "extends", 0.78, "Memory supports longer agent workflows."],
  ["context-engineering", "context-window", "prerequisite", 0.84, "Context engineering must work within the model's available window."],
  ["context-engineering", "retrieval", "applies", 0.82, "Retrieval is one of the main inputs that context engineering must budget."],
  ["context-engineering", "agent-memory", "applies", 0.8, "Memory design is a core part of context engineering."],
  ["context-engineering", "tool-use", "applies", 0.8, "Tool traces and tool outputs consume context too."],
  ["agent-harness", "agents", "extends", 0.84, "A harness makes long-running agents inspectable and recoverable."],
  ["agent-harness", "planning", "applies", 0.76, "Harnesses often encode planning, checkpoints, and verification."],
  ["agents", "multi-agent-systems", "extends", 0.72, "Multi-agent systems coordinate several agent roles."],
  ["multi-agent-systems", "agent-harness", "applies", 0.74, "Managed multi-agent systems depend on a harness to coordinate roles and sessions."],
  ["supervised-learning", "reinforcement-learning", "contrasts", 0.7, "RL learns from interaction and rewards rather than fixed labels."],
  ["reinforcement-learning", "markov-decision-process", "prerequisite", 0.94, "MDPs formalize the decision process behind RL."],
  ["markov-decision-process", "bellman-equation", "extends", 0.9, "Bellman equations define recursive value inside MDPs."],
  ["bellman-equation", "q-learning", "applies", 0.88, "Q-learning uses Bellman-style temporal-difference targets."],
  ["reinforcement-learning", "policy-gradient", "extends", 0.84, "Policy gradients are a direct policy-optimization branch of RL."],
  ["policy-gradient", "actor-critic", "extends", 0.86, "Actor-critic methods reduce policy-gradient variance with value estimates."],
  ["actor-critic", "ppo", "extends", 0.88, "PPO is a practical clipped actor-critic style policy optimization method."],
  ["ppo", "rlhf", "applies", 0.88, "PPO has been widely used to optimize LLM policies against reward models."],
  ["fine-tuning", "instruction-tuning", "extends", 0.86, "Instruction tuning is a form of fine-tuning."],
  ["fine-tuning", "supervised-fine-tuning", "extends", 0.9, "SFT is the common supervised stage of LLM fine-tuning."],
  ["fine-tuning", "lora", "tooling", 0.84, "LoRA is a parameter-efficient fine-tuning method."],
  ["supervised-fine-tuning", "instruction-tuning", "applies", 0.82, "Instruction tuning is usually implemented as supervised fine-tuning on instruction data."],
  ["supervised-fine-tuning", "on-policy-distillation", "contrasts", 0.82, "OPD samples from the current student policy instead of training only on a fixed demonstration dataset."],
  ["reinforcement-learning", "on-policy-distillation", "contrasts", 0.78, "Both use on-policy samples, but OPD follows a teacher distribution instead of optimizing a scalar reward."],
  ["on-policy-distillation", "rlhf", "contrasts", 0.7, "OPD uses token-level teacher guidance while RLHF commonly optimizes preference-derived rewards."],
  ["instruction-tuning", "preference-data", "extends", 0.72, "Preference data adds comparative supervision beyond demonstrations."],
  ["preference-data", "reward-modeling", "applies", 0.86, "Reward models learn from preferred and rejected responses."],
  ["reward-modeling", "rlhf", "prerequisite", 0.9, "RLHF commonly optimizes a policy against a learned reward model."],
  ["instruction-tuning", "rlhf", "extends", 0.78, "RLHF further shapes instruction-following behavior."],
  ["rlhf", "dpo", "contrasts", 0.78, "DPO is an alternative preference optimization approach."],
  ["preference-data", "dpo", "applies", 0.86, "DPO trains directly on preference pairs."],
  ["ppo", "grpo", "contrasts", 0.72, "GRPO removes the separate critic used in many PPO-style actor-critic workflows."],
  ["grpo", "rlvr", "applies", 0.82, "GRPO is often used with verifiable reward functions for reasoning tasks."],
  ["rlvr", "reasoning-models", "applies", 0.86, "Verifiable rewards can strengthen math, code, and tool-use reasoning behavior."],
  ["dpo", "grpo", "contrasts", 0.64, "GRPO is another alignment and reasoning training approach."],
  ["llm-evaluation", "benchmarks", "tooling", 0.82, "Benchmarks are one evaluation input."],
  ["llm-evaluation", "eval-harness", "tooling", 0.86, "Evaluation harnesses make model testing repeatable."],
  ["llm-evaluation", "hallucination", "evaluates", 0.78, "Hallucination is a key reliability failure mode."],
  ["observability", "model-serving", "applies", 0.78, "Serving systems need logs and traces."],
  ["language-modeling", "llm-inference", "applies", 0.72, "Inference runs a trained language model to generate tokens."],
  ["context-window", "kv-cache", "applies", 0.82, "Longer context usually increases KV cache memory requirements."],
  ["llm-inference", "kv-cache", "tooling", 0.88, "KV cache is central to efficient autoregressive decoding."],
  ["llm-inference", "continuous-batching", "tooling", 0.86, "Continuous batching improves utilization under concurrent generation."],
  ["llm-inference", "speculative-decoding", "tooling", 0.78, "Speculative decoding can accelerate decode-bound workloads."],
  ["llm-inference", "model-serving", "applies", 0.84, "Serving wraps inference with APIs, scheduling, and reliability."],
  ["model-serving", "vllm", "tooling", 0.86, "vLLM is a common open-source engine for LLM serving."],
  ["model-serving", "sglang", "tooling", 0.82, "SGLang is another high-performance inference and serving framework."],
  ["kv-cache", "vllm", "applies", 0.8, "vLLM focuses heavily on efficient attention and cache management."],
  ["continuous-batching", "vllm", "applies", 0.78, "vLLM serving uses batching and scheduling techniques for throughput."],
  ["model-serving", "quantization", "tooling", 0.72, "Quantization can make serving cheaper."],
  ["model-serving", "caching", "tooling", 0.74, "Caching improves serving latency and cost."],
  ["cost-latency", "model-serving", "evaluates", 0.8, "Serving decisions depend on cost and latency."],
  ["multimodal-models", "vision-language-models", "extends", 0.84, "VLMs are multimodal models for images and language."],
  ["multimodal-models", "diffusion-models", "contrasts", 0.66, "Diffusion models are a different generative family."],
  ["multimodal-models", "audio-models", "extends", 0.68, "Audio models extend AI beyond text and images."],
  ["ai-safety", "prompt-injection", "extends", 0.82, "Prompt injection is a core LLM app security issue."],
  ["ai-safety", "guardrails", "tooling", 0.84, "Guardrails are one safety control layer."],
  ["privacy", "ai-safety", "applies", 0.76, "Privacy is a key part of safe AI deployment."],
  ["paper-reading", "literature-review", "extends", 0.82, "Literature review builds on paper reading."],
  ["literature-review", "reproducibility", "evaluates", 0.72, "Reproducibility helps judge research claims."],
  ["reproducibility", "research-to-product", "applies", 0.7, "Robust research is easier to turn into products."],
  ["llm-evaluation", "rag-evaluation", "evaluates", 0.82, "RAG evaluation is a specialized LLM evaluation area."],
  ["rag", "agents", "applies", 0.72, "Agents often use retrieval as a knowledge tool."],
  ["prompt-injection", "agents", "evaluates", 0.72, "Tool-using agents expand prompt injection risk."],
  ["observability", "llm-evaluation", "applies", 0.68, "Production traces feed practical evaluation."],
  ["research-to-product", "observability", "applies", 0.64, "Products need monitoring beyond research demos."],
].map(([source, target, relation, weight, reason]) => ({
  id: `${source}-${target}`,
  source,
  target,
  relation,
  weight,
  reason,
})) as KnowledgeEdge[];

const seenManualEdgeIds = new Set<string>();
const manualEdges: KnowledgeEdge[] = [];
for (const edge of [...baseManualEdges, ...frontierManualEdges]) {
  if (!seenManualEdgeIds.has(edge.id)) {
    seenManualEdgeIds.add(edge.id);
    manualEdges.push(edge);
  }
}

const clusterEdges: KnowledgeEdge[] = [];
const byCluster = new Map<string, string[]>();
for (const node of nodes) {
  byCluster.set(node.cluster, [...(byCluster.get(node.cluster) ?? []), node.id]);
}

for (const [cluster, ids] of byCluster.entries()) {
  for (const offset of [1, 2]) {
    for (let index = 0; index < ids.length - offset; index += 1) {
      const source = ids[index];
      const target = ids[index + offset];
      const id = `${source}-${target}-cluster-${offset}`;
      if (
        manualEdges.some(
          (edge) => edge.id === id || (edge.source === source && edge.target === target) || (edge.source === target && edge.target === source),
        )
      ) {
        continue;
      }
      clusterEdges.push({
        id,
        source,
        target,
        relation: "similar",
        weight: offset === 1 ? 0.58 : 0.46,
        reason: `${source} and ${target} sit near each other inside ${cluster}.`,
      });
    }
  }
}

export const edges: KnowledgeEdge[] = [...manualEdges, ...clusterEdges];
