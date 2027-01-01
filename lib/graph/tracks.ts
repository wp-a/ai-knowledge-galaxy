import type { Locale } from "@/lib/i18n/types";

export type StageTone = "blue" | "indigo" | "violet" | "teal" | "emerald" | "amber" | "rose";

export type ArchitecturalStage = {
  id: string;
  number: string;
  tone: StageTone;
  clusters: string[];
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
};

export type TrackPhase = {
  id: string;
  title: Record<Locale, string>;
  nodeIds: string[];
};

export type TrackId =
  | "all"
  | "rag-app"
  | "agent-arch"
  | "llm-pretraining-arch"
  | "post-training"
  | "inference-infra"
  | "multimodal-safety"
  | "ml-foundations";

export type LearningTrack = {
  id: TrackId;
  tone: StageTone;
  title: Record<Locale, string>;
  shortTitle: Record<Locale, string>;
  description: Record<Locale, string>;
  phases: TrackPhase[];
};

export const ARCHITECTURAL_STAGES: ArchitecturalStage[] = [
  {
    id: "stage-foundations",
    number: "01",
    tone: "blue",
    clusters: ["AI Foundations", "Math for ML", "Python and PyTorch"],
    title: {
      en: "Math, ML & PyTorch Foundations",
      zh: "数理基础与 PyTorch 底座",
    },
    subtitle: {
      en: "Statistical learning principles, linear algebra, optimization, and tensor computing.",
      zh: "统计学习范式、线性代数与概率优化、NumPy 向量化与 PyTorch 自动微分。",
    },
  },
  {
    id: "stage-llm-core",
    number: "02",
    tone: "indigo",
    clusters: ["Deep Learning", "Transformer and LLM Basics"],
    title: {
      en: "Deep Learning & Transformer Core",
      zh: "深度学习与 Transformer 核心",
    },
    subtitle: {
      en: "Neural architectures, attention mechanisms, tokenization, pretraining, and context windows.",
      zh: "神经网络训练机制、自注意力、位置编码、分词器、预训练与上下文窗口。",
    },
  },
  {
    id: "stage-prompt-vector",
    number: "03",
    tone: "teal",
    clusters: ["Prompt Engineering", "Embeddings and Vector Search"],
    title: {
      en: "Prompting, Structured I/O & Vector Search",
      zh: "提示工程、结构化输出与向量检索",
    },
    subtitle: {
      en: "System instructions, schema-constrained outputs, tool calling, embeddings, and ANN indexes.",
      zh: "系统提示、少样本与推理提示、JSON Schema 约束、函数调用、稠密嵌入与向量数据库。",
    },
  },
  {
    id: "stage-rag-agents",
    number: "04",
    tone: "emerald",
    clusters: ["RAG", "AI Agents"],
    title: {
      en: "RAG Pipelines & AI Agent Systems",
      zh: "RAG 检索增强与 AI 智能体架构",
    },
    subtitle: {
      en: "Grounded knowledge retrieval, reranking, workflow-first agents, context engineering, and harnesses.",
      zh: "文档切块、混合检索重排、工作流与智能体循环、工具契约、上下文工程与长任务脚手架。",
    },
  },
  {
    id: "stage-post-training",
    number: "05",
    tone: "violet",
    clusters: ["Reinforcement Learning", "Fine-tuning and Alignment"],
    title: {
      en: "Post-Training, Alignment & RL Reasoning",
      zh: "微调对齐、强化学习与推理模型",
    },
    subtitle: {
      en: "SFT, LoRA, MDPs, policy gradients, PPO, RLHF, DPO, OPD, GRPO, RLVR, and reasoning models.",
      zh: "监督微调、LoRA、强化学习算法谱系、偏好对齐（RLHF/DPO）、在线蒸馏与可验证推理训练（GRPO/RLVR）。",
    },
  },
  {
    id: "stage-inference-ops",
    number: "06",
    tone: "amber",
    clusters: ["LLM Inference and Serving", "MLOps and AI Systems"],
    title: {
      en: "High-Throughput Inference & AI Systems",
      zh: "高性能推理服务与 AI 系统工程",
    },
    subtitle: {
      en: "KV cache, continuous batching, speculative decoding, vLLM/SGLang, quantization, and observability.",
      zh: "KV 缓存、连续批处理、推测解码、vLLM 与 SGLang 部署、量化缓存、链路追踪与成本延迟权衡。",
    },
  },
  {
    id: "stage-eval-safety-frontier",
    number: "07",
    tone: "rose",
    clusters: ["Evaluation", "Safety and Security", "Multimodal AI", "Research Reading"],
    title: {
      en: "Evaluation, Safety, Multimodal & Research",
      zh: "评测基准、安全护栏、多模态与科研落地",
    },
    subtitle: {
      en: "Eval harnesses, hallucination defense, guardrails, VLMs/diffusion/audio, and research-to-product.",
      zh: "评测集与回归门禁、幻觉治理、提示注入防护、视觉/扩散/音频多模态模型与论文工程化落地。",
    },
  },
];

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: "all",
    tone: "blue",
    title: {
      en: "Complete AI Engineering Architecture",
      zh: "AI 技术栈全景路线图",
    },
    shortTitle: {
      en: "All · 140",
      zh: "全景架构 · 140",
    },
    description: {
      en: "All 140 deeply researched concepts across 7 progressive architectural layers—from mathematical foundations and MLA/MoE architectures to MCP agents, RLVR post-training, PagedAttention serving, and multimodal VLA.",
      zh: "按从底层数理到上层生产系统的 7 大架构层级排布全部 140 个深度调研知识点（覆盖 MLA/MoE、混合检索与 GraphRAG、MCP 智能体、RLVR/PRM 后训练、PagedAttention 与多模态 VLA）；点击卡片即可展开工程精读手册。",
    },
    phases: [],
  },
  {
    id: "rag-app",
    tone: "teal",
    title: {
      en: "LLM Application & Production RAG Roadmap",
      zh: "LLM 应用与生产级 RAG 工程师路线",
    },
    shortTitle: {
      en: "RAG & LLM Apps",
      zh: "RAG 与应用工程",
    },
    description: {
      en: "End-to-end path for building reliable grounded knowledge systems—from schema contracts and layout-aware document parsing to hybrid search, ColBERT, GraphRAG, Agentic RAG, and CI evaluation.",
      zh: "从结构化提示契约与版面感知文档解析出发，贯通稀疏+稠密混合检索、ColBERT 延迟交互、查询改写、GraphRAG、Agentic RAG 闭环与线上防幻觉评测。",
    },
    phases: [
      {
        id: "rag-p1",
        title: { en: "Phase 1 · Prompt & Schema Contracts", zh: "阶段一 · 提示设计与结构化契约" },
        nodeIds: ["prompt-engineering", "system-prompts", "few-shot-prompting", "structured-outputs"],
      },
      {
        id: "rag-p2",
        title: { en: "Phase 2 · Embeddings, ANN & Hybrid Search", zh: "阶段二 · 向量表示、ANN 与混合检索" },
        nodeIds: ["embeddings", "sentence-transformers", "semantic-search", "vector-database", "ann-search", "hybrid-search"],
      },
      {
        id: "rag-p3",
        title: { en: "Phase 3 · Parsing, Routing & Core RAG Pipeline", zh: "阶段三 · 版面解析、查询改写与重排压缩" },
        nodeIds: ["document-parsing", "chunking", "query-rewriting-routing", "retrieval", "late-interaction-colbert", "reranking", "context-compression", "rag"],
      },
      {
        id: "rag-p4",
        title: { en: "Phase 4 · Graph/Agentic RAG, Evals & Guardrails", zh: "阶段四 · 图谱/自省 RAG、评测与生产护栏" },
        nodeIds: ["graph-rag", "agentic-rag", "rag-evaluation", "hallucination", "caching", "cost-latency", "guardrails"],
      },
    ],
  },
  {
    id: "agent-arch",
    tone: "emerald",
    title: {
      en: "AI Agent, MCP & Context Engineering Roadmap",
      zh: "AI Agent、MCP 协议与上下文工程路线",
    },
    shortTitle: {
      en: "AI Agents & MCP",
      zh: "AI Agent 架构",
    },
    description: {
      en: "Master production autonomous systems: MCP tool protocols, workflow-first loops, context budgeting, secure code sandboxes, human-in-the-loop checkpoints, coding/GUI agents, and regression gates.",
      zh: "掌握函数调用与 MCP 协议标准、工作流优先循环、上下文预算、安全代码沙箱、人在回路中断审批，以及软件工程/计算机操控智能体与回归门禁。",
    },
    phases: [
      {
        id: "agent-p1",
        title: { en: "Phase 1 · Reasoning, Tool Use & MCP Protocol", zh: "阶段一 · 推理提示、工具契约与 MCP 协议" },
        nodeIds: ["chain-of-thought", "structured-outputs", "function-calling", "tool-use", "model-context-protocol"],
      },
      {
        id: "agent-p2",
        title: { en: "Phase 2 · Workflows, Loops & Human-in-the-Loop", zh: "阶段二 · 工作流编排、执行循环与人在回路" },
        nodeIds: ["agent-workflows", "agent-loop", "planning", "agents", "human-in-the-loop"],
      },
      {
        id: "agent-p3",
        title: { en: "Phase 3 · Context Engineering & Code Sandboxes", zh: "阶段三 · 上下文工程、持久记忆与安全沙箱" },
        nodeIds: ["context-window", "agentic-rag", "agent-memory", "context-engineering", "code-execution-sandboxes"],
      },
      {
        id: "agent-p4",
        title: { en: "Phase 4 · Coding/GUI Agents, Multi-Agent & Safety", zh: "阶段四 · 编程/GUI 智能体、多角色协同与安全评测" },
        nodeIds: ["agent-harness", "coding-agents", "computer-use-agents", "multi-agent-systems", "prompt-injection", "observability", "regression-eval-ci"],
      },
    ],
  },
  {
    id: "llm-pretraining-arch",
    tone: "indigo",
    title: {
      en: "LLM Architecture, Scaling & Distributed Pretraining",
      zh: "大模型前沿架构与分布式预训练路线",
    },
    shortTitle: {
      en: "LLM Architecture",
      zh: "大模型架构与预训练",
    },
    description: {
      en: "Deep-dive into modern foundation model internals: FlashAttention, GQA/MLA, Sparse MoE, YaRN long-context scaling, Mamba/SSMs, Chinchilla scaling laws, 15T-token data curation, and 5D distributed training.",
      zh: "深入现代基座模型底层架构：FlashAttention 硬件融合、GQA/MLA 键值压缩、稀疏 MoE、YaRN 长上下文扩展、Mamba 状态空间模型、Scaling Laws、万亿语料去重与 5D 分布式训练。",
    },
    phases: [
      {
        id: "arch-p1",
        title: { en: "Phase 1 · Transformer & Tokenization Core", zh: "阶段一 · 自注意力、位置编码与分词基座" },
        nodeIds: ["self-attention", "positional-encoding", "transformer", "tokenization", "language-modeling"],
      },
      {
        id: "arch-p2",
        title: { en: "Phase 2 · Modern Attention, MoE & SSM Variants", zh: "阶段二 · 高效注意力、混合专家与状态空间架构" },
        nodeIds: ["flash-attention", "grouped-latent-attention", "mixture-of-experts", "long-context-extension", "state-space-models"],
      },
      {
        id: "arch-p3",
        title: { en: "Phase 3 · Scaling Laws, Data Curation & 5D Parallelism", zh: "阶段三 · 扩展定律、语料清洗去重与分布式预训练" },
        nodeIds: ["scaling-laws", "data-curation-dedup", "distributed-training", "llm-pretraining", "continued-pretraining"],
      },
      {
        id: "arch-p4",
        title: { en: "Phase 4 · Benchmarking, Circuits & Reproducibility", zh: "阶段四 · 基准消融、机制可解释性与可复现研究" },
        nodeIds: ["benchmarks", "eval-harness", "mechanistic-interpretability", "reproducibility"],
      },
    ],
  },
  {
    id: "post-training",
    tone: "violet",
    title: {
      en: "Fine-Tuning, RL Alignment & Reasoning Models",
      zh: "大模型微调、对齐与 RL 推理后训练路线",
    },
    shortTitle: {
      en: "Post-Training & RL",
      zh: "微调与 RL 后训练",
    },
    description: {
      en: "Bridge continued pretraining, SFT/LoRA, distillation, and model merging with RLHF, Constitutional AI/RLAIF, DPO, On-Policy Distillation, GRPO/RLVR, PRMs, and test-time compute scaling.",
      zh: "贯通继续预训练、SFT/LoRA、知识蒸馏、模型合并与强化学习算法栈，深入 RLHF、宪法 AI（RLAIF）、DPO、在线蒸馏（OPD）、GRPO/RLVR、过程奖励模型（PRM）与测试时计算扩展。",
    },
    phases: [
      {
        id: "pt-p1",
        title: { en: "Phase 1 · Pretrained & Domain-Adapted Backbones", zh: "阶段一 · 语言模型预训练与领域继续预训练" },
        nodeIds: ["transformer", "language-modeling", "llm-pretraining", "continued-pretraining"],
      },
      {
        id: "pt-p2",
        title: { en: "Phase 2 · SFT, LoRA, Distillation & Merging", zh: "阶段二 · 监督微调、高效适配、知识蒸馏与合并" },
        nodeIds: ["fine-tuning", "supervised-fine-tuning", "instruction-tuning", "lora", "synthetic-data", "knowledge-distillation", "model-merging"],
      },
      {
        id: "pt-p3",
        title: { en: "Phase 3 · Reinforcement Learning Core", zh: "阶段三 · 强化学习核心算法阶梯" },
        nodeIds: ["reinforcement-learning", "markov-decision-process", "policy-gradient", "actor-critic", "ppo"],
      },
      {
        id: "pt-p4",
        title: { en: "Phase 4 · Alignment, RLVR, PRMs & Test-Time Compute", zh: "阶段四 · 偏好对齐、可验证推理与测试时算力扩展" },
        nodeIds: [
          "preference-data",
          "reward-modeling",
          "rlhf",
          "constitutional-ai-rlaif",
          "dpo",
          "on-policy-distillation",
          "grpo",
          "rlvr",
          "process-reward-models",
          "reasoning-models",
          "test-time-compute",
        ],
      },
    ],
  },
  {
    id: "inference-infra",
    tone: "amber",
    title: {
      en: "LLM Inference, Serving & Production Systems",
      zh: "大模型高性能推理与生产系统路线",
    },
    shortTitle: {
      en: "Inference & Infra",
      zh: "推理加速与系统",
    },
    description: {
      en: "Master SRAM-fused kernels, PagedAttention, RadixAttention prefix caching, continuous batching, speculative decoding, FP8/INT4 quantization, vLLM/SGLang serving, and multi-model routing gateways.",
      zh: "吃透 FlashAttention 算子、PagedAttention 分页显存、RadixAttention 前缀复用、连续批处理、推测解码、量化压缩、vLLM/SGLang 高并发部署与大小模型动态路由网关。",
    },
    phases: [
      {
        id: "inf-p1",
        title: { en: "Phase 1 · Compute vs. Memory Bandwidth Fundamentals", zh: "阶段一 · 注意力算子与显存带宽瓶颈" },
        nodeIds: ["pytorch", "flash-attention", "grouped-latent-attention", "context-window", "llm-inference"],
      },
      {
        id: "inf-p2",
        title: { en: "Phase 2 · Paged KV, Prefix Reuse & Decode Acceleration", zh: "阶段二 · 分页缓存、前缀复用与解码加速" },
        nodeIds: ["kv-cache", "paged-attention", "prefix-caching", "continuous-batching", "speculative-decoding", "quantization"],
      },
      {
        id: "inf-p3",
        title: { en: "Phase 3 · Serving Engines & Smart Routing Gateways", zh: "阶段三 · 高吞吐服务引擎与大小模型路由网关" },
        nodeIds: ["model-serving", "vllm", "sglang", "caching", "model-routing-cascading"],
      },
      {
        id: "inf-p4",
        title: { en: "Phase 4 · Observability, CI Evals & Unit Economics", zh: "阶段四 · 链路观测、CI 回归门禁与单位经济模型" },
        nodeIds: ["observability", "cost-latency", "llm-as-a-judge", "regression-eval-ci", "research-to-product"],
      },
    ],
  },
  {
    id: "multimodal-safety",
    tone: "rose",
    title: {
      en: "Multimodal Frontier, Eval Flywheels & AI Safety",
      zh: "多模态前沿、评测飞轮与安全治理路线",
    },
    shortTitle: {
      en: "Multimodal & Safety",
      zh: "多模态与安全评测",
    },
    description: {
      en: "Explore VLMs, Diffusion Transformers (DiT) for video, native omni speech models, and embodied VLA alongside calibrated LLM-as-a-Judge flywheels, jailbreak defenses, and content provenance.",
      zh: "系统覆盖视觉语言模型、扩散 Transformer（DiT）视频生成、原生全双工语音与具身智能 VLA，同步构建校准大模型裁判飞轮、多层越狱防御与水印溯源体系。",
    },
    phases: [
      {
        id: "mm-p1",
        title: { en: "Phase 1 · Vision-Language & Native Omni Audio", zh: "阶段一 · 视觉语言理解与原生全双工语音" },
        nodeIds: ["multimodal-models", "vision-language-models", "audio-models", "native-omni-multimodal"],
      },
      {
        id: "mm-p2",
        title: { en: "Phase 2 · Diffusion, Video DiT & Embodied VLA", zh: "阶段二 · 扩散生成、视频 DiT 与具身机器人 VLA" },
        nodeIds: ["diffusion-models", "video-generation-dit", "embodied-vla"],
      },
      {
        id: "mm-p3",
        title: { en: "Phase 3 · Calibrated Judges & CI Eval Flywheels", zh: "阶段三 · 大模型裁判消偏与线上评测飞轮" },
        nodeIds: ["llm-evaluation", "evaluation-datasets", "llm-as-a-judge", "regression-eval-ci", "hallucination"],
      },
      {
        id: "mm-p4",
        title: { en: "Phase 4 · Defense-in-Depth Safety & Provenance", zh: "阶段四 · 纵深越狱防御、红队测试与内容溯源" },
        nodeIds: ["ai-safety", "prompt-injection", "guardrails", "jailbreak-defense", "red-teaming", "privacy", "watermarking-provenance"],
      },
    ],
  },
  {
    id: "ml-foundations",
    tone: "blue",
    title: {
      en: "Zero-to-Transformer ML & Deep Learning Path",
      zh: "零基础机器学习到 Transformer 必修路线",
    },
    shortTitle: {
      en: "ML Foundations",
      zh: "ML 与深度学习基石",
    },
    description: {
      en: "Build rock-solid fundamentals from linear algebra, probability, and NumPy/PyTorch through backpropagation and modern self-attention.",
      zh: "从线性代数、概率优化与 Python/NumPy 数组编程起步，扎实掌握监督学习、反向传播与现代 Transformer 自注意力架构。",
    },
    phases: [
      {
        id: "ml-p1",
        title: { en: "Phase 1 · Math & Array Computing", zh: "阶段一 · 数学语言与向量化数组计算" },
        nodeIds: ["linear-algebra", "probability", "python-for-ml", "numpy"],
      },
      {
        id: "ml-p2",
        title: { en: "Phase 2 · Classical ML & Generalization", zh: "阶段二 · 经典机器学习与泛化评估" },
        nodeIds: ["machine-learning", "supervised-learning", "unsupervised-learning", "feature-engineering", "cross-validation"],
      },
      {
        id: "ml-p3",
        title: { en: "Phase 3 · Optimization, PyTorch & Deep Nets", zh: "阶段三 · 梯度优化、自动微分与深度网络" },
        nodeIds: ["optimization", "gradient-descent", "pytorch", "autograd", "neural-networks", "backpropagation", "activation-functions", "regularization"],
      },
      {
        id: "ml-p4",
        title: { en: "Phase 4 · Spatial, Sequential & Attention", zh: "阶段四 · 从卷积循环走向现代注意力架构" },
        nodeIds: ["cnn", "rnn", "attention", "self-attention", "positional-encoding", "transformer"],
      },
    ],
  },
];

const stageByCluster = new Map<string, ArchitecturalStage>();
for (const stage of ARCHITECTURAL_STAGES) {
  for (const cluster of stage.clusters) {
    stageByCluster.set(cluster, stage);
  }
}

export function getStageForCluster(cluster: string): ArchitecturalStage {
  return stageByCluster.get(cluster) ?? ARCHITECTURAL_STAGES[0];
}

export function getTrackById(id: TrackId): LearningTrack {
  return LEARNING_TRACKS.find((track) => track.id === id) ?? LEARNING_TRACKS[0];
}
