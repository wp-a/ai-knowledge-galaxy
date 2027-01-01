import type { LearningResource, ResourceType } from "@/lib/graph/schema";

type ResourceBase = Omit<
  LearningResource,
  "id" | "difficulty" | "qualityTier" | "qualityScore" | "reviewedAt" | "qualityReason" | "topics"
> & { type: ResourceType };

export type CuratedResourceSeed = ResourceBase &
  Partial<Pick<LearningResource, "qualityTier" | "qualityScore" | "reviewedAt" | "qualityReason" | "topics">>;

export const curatedResourceOverrides: Record<string, CuratedResourceSeed[]> = {
  "positional-encoding": [
    {
      title: "RoFormer: Enhanced Transformer with Rotary Position Embedding",
      url: "https://arxiv.org/abs/2104.09864",
      type: "paper",
      source: "arXiv",
      language: "en",
      estimatedMinutes: 75,
      why: "Primary paper introducing Rotary Position Embedding (RoPE), the dominant positional encoding in modern LLMs.",
    },
    {
      title: "Rotary Embeddings: A Relative Revolution",
      url: "https://blog.eleutherai.ai/rotary-embeddings/",
      type: "technical_blog",
      source: "EleutherAI",
      language: "en",
      estimatedMinutes: 45,
      why: "Intuitive geometric and code-first explanation of why RoPE captures relative token distance cleanly.",
    },
    {
      title: "The Illustrated Transformer",
      url: "https://jalammar.github.io/illustrated-transformer/",
      type: "visual_blog",
      source: "Jay Alammar",
      language: "en",
      estimatedMinutes: 45,
      why: "Visualizes sinusoidal positional encodings and how position vectors enter the residual stream.",
    },
  ],
  "cross-validation": [
    {
      title: "Cross-validation: evaluating estimator performance",
      url: "https://scikit-learn.org/stable/modules/cross_validation.html",
      type: "docs",
      source: "scikit-learn",
      language: "en",
      estimatedMinutes: 60,
      why: "Canonical engineering guide to k-fold, stratified, grouped, and time-series cross-validation splits.",
    },
    {
      title: "An Introduction to Statistical Learning",
      url: "https://www.statlearning.com/",
      type: "book",
      source: "Springer",
      language: "en",
      estimatedMinutes: 90,
      why: "Chapter 5 provides a clear statistical treatment of resampling, validation error, and bias-variance tradeoffs.",
    },
  ],
  "synthetic-data": [
    {
      title: "Cosmopedia: how to create large-scale synthetic data for pre-training",
      url: "https://huggingface.co/blog/cosmopedia",
      type: "technical_blog",
      source: "Hugging Face",
      language: "en",
      estimatedMinutes: 45,
      why: "Concrete engineering post on seed diversity, prompt design, deduplication, and quality filtering for synthetic corpora.",
    },
    {
      title: "Distilabel Documentation",
      url: "https://distilabel.argilla.io/latest/",
      type: "docs",
      source: "Hugging Face",
      language: "en",
      estimatedMinutes: 75,
      why: "Practical pipeline reference for generating, filtering, and judging synthetic instruction and preference datasets.",
    },
  ],
  "model-merging": [
    {
      title: "Merge Large Language Models with mergekit",
      url: "https://huggingface.co/blog/mlabonne/merge-models",
      type: "technical_blog",
      source: "Hugging Face",
      language: "en",
      estimatedMinutes: 45,
      why: "Hands-on walkthrough comparing SLERP, TIES, DARE, and passthrough weight-merging recipes.",
    },
    {
      title: "mergekit Repository",
      url: "https://github.com/arcee-ai/mergekit",
      type: "practice",
      source: "Arcee AI",
      language: "en",
      estimatedMinutes: 75,
      why: "Standard open-source toolkit for combining pretrained or fine-tuned LLM checkpoints without GPU-heavy retraining.",
      qualityTier: "A",
      qualityScore: 8.9,
      qualityReason: "De-facto open-source implementation toolkit for weight merging across modern LLM architectures.",
    },
    {
      title: "TIES-Merging: Resolving Interference When Merging Models",
      url: "https://arxiv.org/abs/2306.01708",
      type: "paper",
      source: "arXiv",
      language: "en",
      estimatedMinutes: 60,
      why: "Primary paper analyzing parameter sign conflicts and redundant delta trimming during multi-task model merging.",
    },
  ],
  "audio-models": [
    {
      title: "Hugging Face Audio Course",
      url: "https://huggingface.co/learn/audio-course/en/chapter0/introduction",
      type: "official_course",
      source: "Hugging Face",
      language: "en",
      estimatedMinutes: 240,
      why: "Structured hands-on course covering waveforms, spectrograms, speech recognition, classification, and text-to-speech.",
    },
    {
      title: "Robust Speech Recognition via Large-Scale Weak Supervision (Whisper)",
      url: "https://arxiv.org/abs/2212.04356",
      type: "paper",
      source: "arXiv",
      language: "en",
      estimatedMinutes: 75,
      why: "Primary Whisper paper demonstrating scalable encoder-decoder speech recognition and translation across languages.",
    },
  ],
  reproducibility: [
    {
      title: "The Turing Way: Guide for Reproducible Research",
      url: "https://book.the-turing-way.org/reproducible-research/reproducible-research.html",
      type: "book",
      source: "The Turing Way",
      language: "en",
      estimatedMinutes: 90,
      why: "Practical handbook on deterministic environments, versioned data, open code, and reproducible computational pipelines.",
    },
    {
      title: "Papers with Code",
      url: "https://paperswithcode.com/",
      type: "practice",
      source: "Papers with Code",
      language: "en",
      estimatedMinutes: 60,
      why: "Useful for cross-checking published claims against reference code, benchmark leaderboards, and replication repos.",
    },
  ],
  "research-to-product": [
    {
      title: "Full Stack Deep Learning: LLM Bootcamp",
      url: "https://fullstackdeeplearning.com/llm-bootcamp/",
      type: "official_course",
      source: "Full Stack Deep Learning",
      language: "en",
      estimatedMinutes: 150,
      why: "Modern product-oriented coverage of evaluation, deployment, and the system around an LLM application.",
    },
    {
      title: "What I Love About Scrounging for Data",
      url: "https://eugeneyan.com/writing/what-i-love-about-scrounging-for-data/",
      type: "technical_blog",
      source: "Eugene Yan",
      language: "en",
      estimatedMinutes: 45,
      why: "Concrete lessons on translating offline research prototypes into maintainable, metric-driven user products.",
    },
    {
      title: "Building LLM applications for production",
      url: "https://huyenchip.com/2023/04/11/llm-engineering.html",
      type: "technical_blog",
      source: "Chip Huyen",
      language: "en",
      estimatedMinutes: 50,
      why: "Breaks down ambiguity, latency, cost, prompt fragility, and evaluation gaps when moving from demo to production.",
    },
  ],
};

export const featuredResourceNotes: Record<string, { url: string; editorialNote: string }> = {
  "machine-learning": {
    url: "https://www.statlearning.com/",
    editorialNote: "Start here to build durable intuition for generalization, bias-variance tradeoffs, and model validation before scaling to deep nets.",
  },
  optimization: {
    url: "https://www.deeplearning.ai/courses/mathematics-for-machine-learning-and-data-science-specialization/",
    editorialNote: "Focus on how loss landscapes, conditioning, and gradient updates govern whether a model converges or stalls.",
  },
  "python-for-ml": {
    url: "https://jakevdp.github.io/PythonDataScienceHandbook/",
    editorialNote: "A clear, practical bridge from everyday Python scripts to vectorized data manipulation and reproducible modeling workflows.",
  },
  numpy: {
    url: "https://www.labri.fr/perso/nrougier/from-python-to-numpy/",
    editorialNote: "Read this to internalize broadcasting and stride-aware vectorization—the mental model underneath every PyTorch tensor op.",
  },
  pytorch: {
    url: "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
    editorialNote: "Walks cleanly through tensors, datasets, autograd, modules, and optimization loops without hiding the underlying mechanics.",
  },
  autograd: {
    url: "https://docs.pytorch.org/docs/stable/notes/autograd.html",
    editorialNote: "Essential reading for understanding dynamic computation graphs, in-place mutation pitfalls, and memory-saving gradient modes.",
  },
  "neural-networks": {
    url: "https://github.com/karpathy/nn-zero-to-hero",
    editorialNote: "Building backprop and multi-layer networks from scratch removes the black-box feeling around activations and gradients.",
  },
  backpropagation: {
    url: "https://github.com/karpathy/nn-zero-to-hero",
    editorialNote: "Follow the micrograd lecture first: seeing scalar chain-rule gradients flow backward makes tensor backprop intuitive.",
  },
  attention: {
    url: "https://jalammar.github.io/illustrated-transformer/",
    editorialNote: "Read the visual diagrams before the equations so query-key-value routing feels concrete rather than purely algebraic.",
  },
  "self-attention": {
    url: "https://arxiv.org/abs/1706.03762",
    editorialNote: "Focus on Section 3.2 to see why scaled dot-product self-attention achieves constant path length with parallel computation.",
  },
  transformer: {
    url: "https://nlp.seas.harvard.edu/annotated-transformer/",
    editorialNote: "Pairs every equation from the original paper with runnable PyTorch blocks, clarifying masks, heads, and residual norms.",
  },
  "positional-encoding": {
    url: "https://blog.eleutherai.ai/rotary-embeddings/",
    editorialNote: "Explains clearly why modern LLMs moved from additive sinusoids to rotary relative embeddings in attention heads.",
  },
  tokenization: {
    url: "https://huggingface.co/docs/transformers/en/tokenizer_summary",
    editorialNote: "Clarifies why subword boundaries dictate token budgets, arithmetic quirks, and multilingual compression ratios.",
  },
  "language-modeling": {
    url: "https://github.com/karpathy/nanoGPT",
    editorialNote: "A minimal, readable codebase showing how next-token cross-entropy turns raw text into a generative language model.",
  },
  "llm-pretraining": {
    url: "https://cs336.stanford.edu/spring2025/",
    editorialNote: "Treats pretraining as an end-to-end systems discipline spanning data curation, scaling laws, distributed training, and evals.",
  },
  "prompt-engineering": {
    url: "https://developers.openai.com/api/docs/guides/prompt-engineering",
    editorialNote: "Treats prompting as testable engineering: explicit contracts, reference context, structured delimiters, and eval-driven iteration.",
  },
  "structured-outputs": {
    url: "https://developers.openai.com/api/docs/guides/structured-outputs",
    editorialNote: "Distinguishes best-effort JSON prompting from strict grammar-constrained schema decoding in production APIs.",
  },
  "function-calling": {
    url: "https://developers.openai.com/api/docs/guides/function-calling",
    editorialNote: "Pay attention to tool schema design, argument validation, and how execution errors should be returned to the model.",
  },
  embeddings: {
    url: "https://docs.cohere.com/docs/embeddings",
    editorialNote: "Builds crisp geometric intuition for dense representations and why cosine similarity reflects task-trained semantic proximity.",
  },
  "sentence-transformers": {
    url: "https://www.sbert.net/",
    editorialNote: "Shows why raw token pooling underperforms contrastive bi-encoders and how to choose or fine-tune embedding backbones.",
  },
  "semantic-search": {
    url: "https://www.sbert.net/examples/applications/semantic-search/README.html",
    editorialNote: "Contrasts symmetric vs. asymmetric query-document retrieval and shows when bi-encoders need hybrid lexical or rerank stages.",
  },
  "vector-database": {
    url: "https://qdrant.tech/documentation/concepts/search/",
    editorialNote: "Highlights how payload filtering interacts with vector index traversal—a frequent source of latency surprises in production.",
  },
  "ann-search": {
    url: "https://arxiv.org/abs/1603.09320",
    editorialNote: "Explains the hierarchical navigable small-world graph structure that powers recall-latency tradeoffs in most vector stores.",
  },
  rag: {
    url: "https://developers.llamaindex.ai/python/framework/understanding/rag/",
    editorialNote: "Maps the complete RAG lifecycle—ingestion, indexing, retrieval, postprocessing, and grounded synthesis—alongside common failure points.",
  },
  chunking: {
    url: "https://python.langchain.com/docs/concepts/text_splitters/",
    editorialNote: "Shows how chunk boundaries, overlap, and document structure determine whether retrieval surfaces complete evidence or broken fragments.",
  },
  retrieval: {
    url: "https://developers.llamaindex.ai/python/framework/module_guides/querying/retriever/",
    editorialNote: "Frames retrieval as an active ranking and routing stage combining dense vectors, keyword BM25, and metadata filters.",
  },
  reranking: {
    url: "https://docs.cohere.com/docs/reranking-best-practices",
    editorialNote: "Explains why cross-encoder reranking over top-k candidates often delivers the highest accuracy gain per millisecond in RAG.",
  },
  "context-compression": {
    url: "https://python.langchain.com/docs/how_to/contextual_compression/",
    editorialNote: "Demonstrates how post-retrieval filtering trims distracting passages so the generator attends to high-signal facts.",
  },
  "rag-evaluation": {
    url: "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/",
    editorialNote: "Decomposes RAG quality into context precision, context recall, faithfulness, and answer relevance so you fix the right stage.",
  },
  agents: {
    url: "https://www.anthropic.com/engineering/building-effective-agents",
    editorialNote: "Argues convincingly for starting with composable deterministic workflows and adding open-ended agent loops only where needed.",
  },
  "agent-workflows": {
    url: "https://www.anthropic.com/engineering/building-effective-agents",
    editorialNote: "Catalogs practical patterns—prompt chaining, routing, parallelization, and evaluator-optimizer—before full agent autonomy.",
  },
  "agent-loop": {
    url: "https://openai.com/index/unrolling-the-codex-agent-loop/",
    editorialNote: "Traces exactly how prompts, reasoning items, tool calls, and observations accumulate across turns inside a real coding agent.",
  },
  "tool-use": {
    url: "https://www.anthropic.com/engineering/writing-tools-for-agents",
    editorialNote: "Treats tool interfaces as UX for models: clear names, high-signal error messages, and token-efficient return payloads.",
  },
  "agent-harness": {
    url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
    editorialNote: "Shows how progress ledgers, clean git checkpoints, and end-to-end verification keep multi-session agents from drifting.",
  },
  "agent-memory": {
    url: "https://sourcegraph.com/blog/context-engineering",
    editorialNote: "Clarifies what belongs in ephemeral working context versus persisted episodic or semantic memory across sessions.",
  },
  "context-engineering": {
    url: "https://sourcegraph.com/blog/context-engineering",
    editorialNote: "Frames every agent step as a strict context-budget allocation problem across instructions, retrieved code/docs, and tool history.",
  },
  "multi-agent-systems": {
    url: "https://www.anthropic.com/engineering/managed-agents",
    editorialNote: "Examines when isolating sub-tasks into separate agent sessions improves context hygiene and recovery over a single giant thread.",
  },
  "reinforcement-learning": {
    url: "https://spinningup.openai.com/en/latest/",
    editorialNote: "Combines crisp mathematical taxonomy with minimal implementation advice, bridging classic control RL and modern policy optimization.",
  },
  "q-learning": {
    url: "https://docs.cleanrl.dev/rl-algorithms/dqn/",
    editorialNote: "Reading a single-file DQN makes replay buffers, target networks, and epsilon-greedy schedules immediately transparent.",
  },
  "policy-gradient": {
    url: "https://spinningup.openai.com/en/latest/algorithms/vpg.html",
    editorialNote: "Derives the log-derivative policy gradient clearly and shows why advantage baselines are essential to tame gradient variance.",
  },
  ppo: {
    url: "https://spinningup.openai.com/en/latest/algorithms/ppo.html",
    editorialNote: "Explains the clipped surrogate objective that made PPO stable enough to power both robotics benchmarks and early RLHF.",
  },
  "fine-tuning": {
    url: "https://github.com/huggingface/alignment-handbook",
    editorialNote: "Provides battle-tested training recipes showing how dataset curation, SFT, and preference tuning fit into one reproducible stack.",
  },
  "supervised-fine-tuning": {
    url: "https://huggingface.co/docs/trl/en/sft_trainer",
    editorialNote: "Focus on chat template formatting, completion-only loss masking, and sequence packing—small bugs here silently ruin SFT runs.",
  },
  lora: {
    url: "https://arxiv.org/abs/2106.09685",
    editorialNote: "Shows why low-rank update matrices capture task adaptation efficiently and can be merged back with zero inference latency overhead.",
  },
  rlhf: {
    url: "https://arxiv.org/abs/2203.02155",
    editorialNote: "The foundational InstructGPT paper: read it for the interplay between SFT data quality, reward overoptimization, and KL penalties.",
  },
  dpo: {
    url: "https://arxiv.org/abs/2305.18290",
    editorialNote: "Derives the closed-form mapping between reward functions and optimal policies that turns preference alignment into a classification loss.",
  },
  grpo: {
    url: "https://arxiv.org/abs/2402.03300",
    editorialNote: "Introduces group-normalized rollout baselines that eliminate the critic network—halving memory pressure during reasoning RL.",
  },
  rlvr: {
    url: "https://arxiv.org/abs/2501.12948",
    editorialNote: "Demonstrates how deterministic rule-based rewards unlock self-verification and long chain-of-thought emergence without learned reward models.",
  },
  "reasoning-models": {
    url: "https://arxiv.org/abs/2501.12948",
    editorialNote: "Traces how reinforcement learning incentives reshape test-time compute allocation, reflection, and distillation to smaller models.",
  },
  "synthetic-data": {
    url: "https://huggingface.co/blog/cosmopedia",
    editorialNote: "Reveals why naive LLM-generated text collapses into repetitive tropes unless grounded in rich web/curriculum seed taxonomies.",
  },
  "model-merging": {
    url: "https://huggingface.co/blog/mlabonne/merge-models",
    editorialNote: "A practical field guide to combining specialist fine-tunes in weight space and diagnosing interference across merged layers.",
  },
  "llm-evaluation": {
    url: "https://www.evidentlyai.com/llm-guide/llm-evaluation",
    editorialNote: "Organizes the messy evaluation landscape into offline golden sets, deterministic assertions, LLM-as-a-judge, and online user signals.",
  },
  benchmarks: {
    url: "https://crfm.stanford.edu/helm/latest/",
    editorialNote: "Shows why single leaderboard numbers mislead and how multi-metric scenario matrices expose accuracy, calibration, and robustness tradeoffs.",
  },
  hallucination: {
    url: "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/",
    editorialNote: "Breaks unsupported claims down into atomic statement verification against retrieved context so faithfulness becomes measurable.",
  },
  "llm-inference": {
    url: "https://docs.vllm.ai/",
    editorialNote: "Connects compute-bound prefill and memory-bandwidth-bound decode phases to practical serving throughput and latency levers.",
  },
  "kv-cache": {
    url: "https://huggingface.co/docs/transformers/en/kv_cache",
    editorialNote: "Clarifies how KV cache trades compute for memory and compares static, sliding-window, quantized, and paged cache layouts.",
  },
  "speculative-decoding": {
    url: "https://arxiv.org/abs/2211.17192",
    editorialNote: "Proves how rejection sampling preserves the exact target model distribution while verifying multiple drafted tokens in one forward pass.",
  },
  vllm: {
    url: "https://docs.vllm.ai/",
    editorialNote: "Shows how PagedAttention eliminates contiguous KV memory fragmentation to multiply concurrent serving throughput.",
  },
  sglang: {
    url: "https://docs.sglang.ai/",
    editorialNote: "Highlights RadixAttention prefix reuse and zero-overhead compressed finite-state machines for fast structured decoding.",
  },
  observability: {
    url: "https://docs.wandb.ai/weave",
    editorialNote: "Shows how capturing hierarchical prompt/tool traces alongside automated scorers turns production failures into regression datasets.",
  },
  "model-serving": {
    url: "https://docs.vllm.ai/en/stable/serving/online_serving/",
    editorialNote: "Covers the operational essentials around an OpenAI-compatible serving endpoint: batching limits, health checks, and concurrency tuning.",
  },
  quantization: {
    url: "https://huggingface.co/docs/transformers/quantization/overview",
    editorialNote: "Compares AWQ, GPTQ, bitsandbytes, and FP8 paths so you match weight/activation quantization to your target GPU generation.",
  },
  caching: {
    url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching",
    editorialNote: "Shows how ordering static instructions, tools, and documents ahead of dynamic turns unlocks up to 80-90% TTFT and cost savings.",
  },
  "multimodal-models": {
    url: "https://arxiv.org/abs/2103.00020",
    editorialNote: "CLIP established the shared visual-linguistic representation paradigm that still anchors modern multimodal encoders and adapters.",
  },
  "vision-language-models": {
    url: "https://llava-vl.github.io/",
    editorialNote: "Demonstrates how a lightweight projection adapter plus visual instruction tuning connects a vision encoder to an LLM backbone.",
  },
  "diffusion-models": {
    url: "https://huggingface.co/blog/annotated-diffusion",
    editorialNote: "Translates forward noise schedules and reverse U-Net denoising math directly into clean, step-by-step PyTorch code.",
  },
  "audio-models": {
    url: "https://arxiv.org/abs/2212.04356",
    editorialNote: "Shows how weak supervision over 680k hours of multilingual audio yielded zero-shot robustness without task-specific fine-tuning.",
  },
  "mechanistic-interpretability": {
    url: "https://transformer-circuits.pub/",
    editorialNote: "Pioneered induction-head and superposition analysis, treating neural weights as reverse-engineerable computational circuits.",
  },
  "ai-safety": {
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    editorialNote: "Provides a practical Govern-Map-Measure-Manage structure for turning abstract AI safety goals into auditable engineering controls.",
  },
  "prompt-injection": {
    url: "https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks",
    editorialNote: "Focuses on privilege separation and untrusted-content boundaries when tool-using models ingest external web pages or emails.",
  },
  guardrails: {
    url: "https://docs.nvidia.com/nemo/guardrails/index.html",
    editorialNote: "Illustrates how input rails, dialog rails, and execution rails wrap around an LLM without bloating a single monolithic system prompt.",
  },
  "paper-reading": {
    url: "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf",
    editorialNote: "A timeless 2-page method: skim in 5 minutes to triage, read figures and claims in 1 hour, then mentally re-implement to master.",
  },
  reproducibility: {
    url: "https://book.the-turing-way.org/reproducible-research/reproducible-research.html",
    editorialNote: "Treats reproducibility as everyday engineering hygiene—pinned environments, deterministic seeds, data hashes, and automated runs.",
  },
  "research-to-product": {
    url: "https://huyenchip.com/2023/04/11/llm-engineering.html",
    editorialNote: "Pinpoints why impressive notebook demos stumble in production and how latency budgets, guardrails, and eval flywheels close the gap.",
  },
};

export const curatedNodeLearning: Record<string, { outcomes: string[]; practice: string }> = {
  "machine-learning": {
    outcomes: [
      "Distinguish training error from generalization performance on unseen data.",
      "Match a problem statement to supervised, unsupervised, or reinforcement learning.",
    ],
    practice: "Take one product prediction problem and define its input features, target signal, split strategy, and baseline metric.",
  },
  "supervised-learning": {
    outcomes: [
      "Separate classification objectives from continuous regression targets.",
      "Diagnose label noise, class imbalance, and train-test data leakage.",
    ],
    practice: "Train a simple logistic regression or gradient-boosted baseline on a tabular dataset and inspect its worst false positives.",
  },
  "unsupervised-learning": {
    outcomes: [
      "Explain how clustering and dimensionality reduction uncover latent structure without labels.",
      "Judge unsupervised representations using downstream utility and cluster stability.",
    ],
    practice: "Cluster 100 user queries in embedding space and inspect three clusters manually to name their underlying intent.",
  },
  "linear-algebra": {
    outcomes: [
      "Track matrix-multiplication shapes, dot products, norms, and projections across model layers.",
      "Connect low-rank factorization and cosine similarity to LoRA and vector search.",
    ],
    practice: "Write out the exact tensor dimensions for a batch passing through a linear projection and a scaled dot-product attention head.",
  },
  "probability": {
    outcomes: [
      "Interpret logits, softmax distributions, cross-entropy loss, and temperature sampling.",
      "Separate aleatoric data uncertainty from model calibration errors.",
    ],
    practice: "Take a vector of five raw logits and compute softmax probabilities at temperatures 0.2, 1.0, and 2.0.",
  },
  "optimization": {
    outcomes: [
      "Explain how learning rate schedules, momentum, and adaptive optimizers (AdamW) shape convergence.",
      "Diagnose exploding gradients, plateaus, and weight-decay interactions from loss curves.",
    ],
    practice: "Compare SGD and AdamW on a small network under three learning rates and log how training loss and gradient norm evolve.",
  },
  "gradient-descent": {
    outcomes: [
      "Trace one parameter update step from loss computation through negative gradient scaling.",
      "Explain the compute-variance tradeoff between full-batch, mini-batch, and stochastic updates.",
    ],
    practice: "Implement 20 steps of gradient descent in pure NumPy to fit a quadratic curve and plot the parameter trajectory.",
  },
  "python-for-ml": {
    outcomes: [
      "Structure reproducible Python ML projects with pinned environments, typed configs, and clean data loaders.",
      "Profile where pure Python bottlenecks data preprocessing before GPU execution.",
    ],
    practice: "Refactor an exploratory Jupyter notebook into a repeatable CLI training script with seed control and JSON config output.",
  },
  "numpy": {
    outcomes: [
      "Use broadcasting, axis reductions, fancy indexing, and contiguous array views fluently.",
      "Replace nested Python loops with vectorized operations without unintended memory copies.",
    ],
    practice: "Implement pairwise cosine similarity between two matrices of 1,000 vectors in pure vectorized NumPy and benchmark against a loop.",
  },
  "pytorch": {
    outcomes: [
      "Compose `nn.Module` blocks, `DataLoader` pipelines, device placement, and mixed-precision training loops.",
      "Avoid common bugs such as missing `optimizer.zero_grad()`, detached tensors, and train/eval mode mismatches.",
    ],
    practice: "Write a clean 60-line PyTorch training and validation loop for a two-layer MLP, including checkpoint saving and device selection.",
  },
  "autograd": {
    outcomes: [
      "Explain how PyTorch builds dynamic backward graphs during the forward pass and frees intermediate activations.",
      "Use `torch.no_grad()`, `detach()`, and gradient accumulation deliberately to control memory.",
    ],
    practice: "Inspect `.grad` and `.grad_fn` on intermediate tensors in a small expression, then verify what breaks under an in-place operation.",
  },
  "neural-networks": {
    outcomes: [
      "Explain how stacked affine transformations and nonlinear activations approximate complex functions.",
      "Relate width, depth, initialization, and residual connections to trainability.",
    ],
    practice: "Build a tiny 2D classification network and visualize how its decision boundary sharpens as hidden units increase.",
  },
  "backpropagation": {
    outcomes: [
      "Apply the reverse-mode chain rule across linear, activation, and normalization layers.",
      "Diagnose vanishing or exploding gradients in deep computational graphs.",
    ],
    practice: "Compute forward values and backward gradients by hand for a two-neuron network with one ReLU hidden layer and squared loss.",
  },
  "activation-functions": {
    outcomes: [
      "Compare ReLU, GELU, SiLU/SwiGLU, and sigmoid/tanh in terms of gradient flow and saturation.",
      "Explain why modern transformer FFNs favor gated activations like SwiGLU.",
    ],
    practice: "Swap ReLU, tanh, and GELU in a small MLP and compare dead-neuron ratios and activation histograms after 500 steps.",
  },
  "regularization": {
    outcomes: [
      "Contrast decoupled weight decay, dropout, label smoothing, data augmentation, and early stopping.",
      "Identify widening train-validation gaps and choose the least destructive regularizer.",
    ],
    practice: "Intentionally overfit a small subset of data, then test how weight decay and early stopping change validation loss.",
  },
  "cnn": {
    outcomes: [
      "Calculate output spatial shapes and receptive fields from kernel size, stride, padding, and pooling.",
      "Explain why translation equivariance and local weight sharing give CNNs strong visual inductive bias.",
    ],
    practice: "Trace a `3x224x224` image through three Conv-Norm-Pool stages and compute parameter counts versus a dense layer.",
  },
  "rnn": {
    outcomes: [
      "Explain hidden-state recurrence, backpropagation through time, and why gating (LSTM/GRU) mitigates vanishing gradients.",
      "Contrast sequential recurrence bottlenecks with parallel self-attention over long contexts.",
    ],
    practice: "Step through a 5-token sequence in a simple recurrent cell and note why step 5 cannot be computed before steps 1–4 finish.",
  },
  "attention": {
    outcomes: [
      "Explain how query-key similarity scores weight value vectors to dynamically route context.",
      "Interpret attention weight matrices and explain why scaling by `sqrt(d_k)` prevents softmax saturation.",
    ],
    practice: "Implement scaled dot-product attention with an optional causal mask in 15 lines of PyTorch and verify row sums equal 1.",
  },
  "self-attention": {
    outcomes: [
      "Explain how multi-head projections let tokens attend simultaneously to syntactic, positional, and semantic cues.",
      "Quantify the `O(n^2)` time and activation memory scaling with sequence length `n`.",
    ],
    practice: "Compare bidirectional encoder self-attention with causal decoder self-attention by writing the exact attention mask matrix for 4 tokens.",
  },
  "transformer": {
    outcomes: [
      "Trace tensor shapes through Pre-LN residual blocks, multi-head attention, SwiGLU MLP, and vocabulary projection.",
      "Distinguish encoder-only, decoder-only, and encoder-decoder transformer variants by use case.",
    ],
    practice: "Draw one decoder-only Transformer block with exact shapes `(B, T, D)` annotated at every residual add and projection.",
  },
  "positional-encoding": {
    outcomes: [
      "Explain why permutation-equivariant self-attention requires explicit absolute or relative position signals.",
      "Compare sinusoidal, learned absolute, ALiBi, and Rotary Position Embeddings (RoPE) for length extrapolation.",
    ],
    practice: "Apply a 2D rotation matrix to query and key vectors at positions `m` and `n` to verify their dot product depends only on `m - n`.",
  },
  "tokenization": {
    outcomes: [
      "Explain how BPE and Unigram tokenizers trade vocabulary size against sequence length across languages and code.",
      "Diagnose tokenization artifacts in character counting, whitespace handling, JSON formatting, and per-token billing.",
    ],
    practice: "Tokenize the same paragraph in English, Chinese, JSON, and Python code, then compare token counts and awkward splits.",
  },
  "language-modeling": {
    outcomes: [
      "Connect autoregressive next-token likelihood (`P(x_t | x_<t)`) to cross-entropy loss and perplexity.",
      "Compare greedy, top-k, top-p (nucleus), and temperature decoding strategies.",
    ],
    practice: "Compute token-level cross-entropy loss and perplexity on two short sentences using an open language model.",
  },
  "llm-pretraining": {
    outcomes: [
      "Explain how web filtering, deduplication, domain mixture weights, and compute-optimal scaling laws govern base model quality.",
      "Separate knowledge/capability acquisition during pretraining from behavioral elicitation during post-training.",
    ],
    practice: "Design a pretraining data mixture table for a code-and-bilingual model, specifying filtering rules and validation perplexity splits.",
  },
  "context-window": {
    outcomes: [
      "Distinguish nominal context capacity from effective long-context recall ('lost in the middle').",
      "Budget prompt instructions, retrieved documents, conversation history, and output tokens against latency and cost.",
    ],
    practice: "Run a needle-in-a-haystack test across beginning, middle, and end positions of a long prompt and check answer accuracy.",
  },
  "sentence-transformers": {
    outcomes: [
      "Explain why contrastive Siamese/triplet training produces far better sentence similarity spaces than raw LLM hidden states.",
      "Select an embedding model by dimensionality, sequence limit, multilingual support, and domain retrieval benchmarks.",
    ],
    practice: "Encode 20 technical FAQ questions and answers with a Sentence Transformer and measure top-1 retrieval accuracy.",
  },
  "semantic-search": {
    outcomes: [
      "Combine dense semantic retrieval with lexical BM25/keyword matching (hybrid search) to handle exact IDs and concepts alike.",
      "Diagnose asymmetric query-vs-document length mismatches and domain vocabulary drift.",
    ],
    practice: "Compare pure keyword search, pure dense vector search, and reciprocal-rank-fusion hybrid search on 10 tricky product queries.",
  },
  "ann-search": {
    outcomes: [
      "Compare HNSW graph indexes, IVF clustering, and Product Quantization across recall, latency, RAM, and index-build cost.",
      "Tune search-time parameters (`efSearch`, `nprobe`) against exact k-NN ground truth.",
    ],
    practice: "Benchmark exact flat search vs. HNSW on 100k vectors and plot recall@10 against p95 query latency.",
  },
  "rag": {
    outcomes: [
      "Architect an end-to-end RAG pipeline covering ingestion, chunking, hybrid retrieval, reranking, citation prompting, and abstention.",
      "Triage whether a bad RAG response stems from missing corpus data, poor retrieval recall, context noise, or unfaithful synthesis.",
    ],
    practice: "Build a minimal grounded QA flow over 10 local markdown files that cites source chunks and abstains when evidence is absent.",
  },
  "chunking": {
    outcomes: [
      "Trade off small chunks (precise vector focus) against larger or hierarchical parent-child chunks (complete surrounding context).",
      "Use structure-aware splitting for Markdown headers, tables, and code blocks instead of blind character slicing.",
    ],
    practice: "Split a technical spec with both fixed 300-token windows and heading-aware chunks, then compare retrieval context completeness on 5 queries.",
  },
  "instruction-tuning": {
    outcomes: [
      "Explain how diverse task-formatted demonstrations teach base models to follow user intent, constraints, and multi-turn chat roles.",
      "Balance task breadth, response verbosity, and refusal calibration in instruction datasets.",
    ],
    practice: "Audit 15 instruction-response pairs across summarization, extraction, and coding for prompt clarity and format consistency.",
  },
  "benchmarks": {
    outcomes: [
      "Evaluate public benchmarks critically for train-set contamination, prompt sensitivity, and ceiling saturation.",
      "Combine public capability benchmarks with private task-specific golden sets for model selection.",
    ],
    practice: "Compare two candidate models on a public benchmark leaderboard and then test both on 15 real prompts from your own workflow.",
  },
  "eval-harness": {
    outcomes: [
      "Standardize prompt templates, few-shot seeds, decoding configs, and scoring parsers for reproducible model comparisons.",
      "Wire automated eval gates into CI or model-upgrade checklists to catch regressions early.",
    ],
    practice: "Set up a repeatable evaluation script with 20 JSONL test cases that asserts schema validity and reference accuracy on every prompt edit.",
  },
  "hallucination": {
    outcomes: [
      "Categorize intrinsic contradictions (violating provided context) versus extrinsic fabrications (inventing unverified facts or URLs).",
      "Layer retrieval grounding, explicit abstention instructions, citation verification, and faithfulness scoring to cut hallucination rates.",
    ],
    practice: "Collect 10 hallucinated model answers, classify the root cause of each, and verify which mitigation eliminates them.",
  },
  "observability": {
    outcomes: [
      "Instrument multi-step LLM/agent calls with structured traces capturing prompts, retrieved chunks, tool latencies, token costs, and user feedback.",
      "Turn high-failure production trace clusters directly into offline evaluation test cases.",
    ],
    practice: "Define a trace schema for a RAG or agent endpoint that logs latency breakdown, token usage, retrieval scores, and fallback triggers.",
  },
  "cost-latency": {
    outcomes: [
      "Decompose request cost and wall-clock latency across input/output tokens, model routing tiers, sequential tool hops, and cache hit rates.",
      "Use cascading/routing, prompt compression, parallel calls, and streaming to hit product SLAs within unit economics.",
    ],
    practice: "Build a back-of-the-envelope spreadsheet estimating monthly API cost and p95 latency for 50k daily multi-turn user sessions.",
  },
  "experiment-tracking": {
    outcomes: [
      "Log hyperparameters, git commit hashes, dataset versions, eval curves, and sample generations systematically for every run.",
      "Compare ablations cleanly by changing one variable at a time against a pinned baseline run.",
    ],
    practice: "Design an experiment comparison table for three prompt or LoRA ablations with pinned dataset hash, metrics, and qualitative diff samples.",
  },
  "data-pipelines": {
    outcomes: [
      "Design idempotent ingestion, cleaning, deduplication, PII scrubbing, and incremental re-indexing workflows for AI data.",
      "Detect schema drift, silent encoding corruption, and stale embeddings before they degrade downstream models.",
    ],
    practice: "Sketch an incremental document-sync pipeline that updates vector chunks cleanly when source documents are edited or deleted.",
  },
  "feature-engineering": {
    outcomes: [
      "Transform raw timestamps, categoricals, skewed numerics, and interaction signals into leak-free model features.",
      "Ensure statistics (scalers, target encoders, vocabulary) are fit strictly on training folds rather than full datasets.",
    ],
    practice: "Take a raw transaction table and design five predictive features while explicitly guarding against future-information leakage.",
  },
  "cross-validation": {
    outcomes: [
      "Choose k-fold, stratified, group-aware, or temporal walk-forward splits that match real deployment data arrival.",
      "Recognize how random splits on grouped users or time-ordered events overestimate real-world performance.",
    ],
    practice: "Pick a user-session or time-series dataset and show how random 5-fold CV leaks signal compared to user-grouped or chronological splits.",
  },
  "evaluation-datasets": {
    outcomes: [
      "Curate balanced golden datasets spanning common intents, hard edge cases, adversarial inputs, and abstention scenarios.",
      "Maintain strict separation and periodic refresh cycles so evaluation sets do not overfit prompt tuning.",
    ],
    practice: "Author 15 high-signal test cases for an AI feature—5 happy-path, 5 ambiguous/edge-case, and 5 adversarial or out-of-scope.",
  },
  "synthetic-data": {
    outcomes: [
      "Generate diverse synthetic training or eval examples using structured seed taxonomies rather than repetitive zero-shot prompts.",
      "Filter synthetic outputs with deterministic verifiers, deduplication, and judge rubrics to prevent model collapse or bias amplification.",
    ],
    practice: "Design a seed-attribute matrix and verification filter to synthesize 50 diverse, non-repetitive domain QA pairs.",
  },
  "model-merging": {
    outcomes: [
      "Compare linear averaging, SLERP, TIES-Merging, and DARE for blending compatible checkpoints sharing a common base architecture.",
      "Evaluate merged models across all constituent skills to catch silent capability regressions.",
    ],
    practice: "Write a mergekit YAML config combining a coding specialist and a reasoning specialist from the same base family and define three eval checks.",
  },
  "mechanistic-interpretability": {
    outcomes: [
      "Explain residual-stream communication, induction heads, activation patching, and sparse autoencoders (SAEs) for monosemantic features.",
      "Use causal interventions rather than raw attention heatmaps alone to test hypotheses about internal model behavior.",
    ],
    practice: "Trace how activation patching on a specific layer/head tests whether that component causally mediates an indirect-object prediction.",
  },
  "red-teaming": {
    outcomes: [
      "Design structured adversarial campaigns covering jailbreaks, indirect tool exploitation, data exfiltration, and multi-turn policy bypasses.",
      "Translate discovered exploits into reproducible regression tests, patched guardrails, and severity-ranked risk reports.",
    ],
    practice: "Run a 10-prompt red-team protocol against a tool-enabled assistant persona and document every bypass with a concrete remediation.",
  },
  "multimodal-models": {
    outcomes: [
      "Compare contrastive dual-encoder alignment (CLIP), cross-modal adapter fusion, and native unified-token multimodal architectures.",
      "Evaluate cross-modal grounding errors where language priors override actual visual or audio evidence.",
    ],
    practice: "Test a multimodal model on five inputs where visual/chart details contradict common text stereotypes and record whether it trusts the image.",
  },
  "vision-language-models": {
    outcomes: [
      "Explain how image tiling/resolution, vision encoders, and visual token budgets govern OCR, chart reading, and UI grounding accuracy.",
      "Design document and visual QA pipelines that verify bounding regions or structured extractions.",
    ],
    practice: "Evaluate a VLM on a dense invoice, a multi-series chart, and a mobile UI screenshot, noting resolution and spatial-localization limits.",
  },
  "diffusion-models": {
    outcomes: [
      "Explain forward Gaussian noising, reverse score/noise prediction, latent-space compression (VAE), and classifier-free guidance.",
      "Trade off sampling step count, guidance scale, and conditioning adapters (ControlNet/LoRA) for fidelity versus diversity.",
    ],
    practice: "Generate images across three classifier-free guidance scales and step counts, documenting how prompt adherence and artifacts shift.",
  },
  "audio-models": {
    outcomes: [
      "Trace how raw waveforms become log-Mel spectrograms or discrete neural audio codec tokens for ASR and speech synthesis.",
      "Account for streaming chunk latency, speaker diarization, background noise, and endpointing (VAD) in voice interfaces.",
    ],
    practice: "Outline a low-latency voice assistant pipeline detailing VAD, streaming ASR, LLM streaming, and chunked TTS playback.",
  },
  "ai-safety": {
    outcomes: [
      "Map capability risks, misuse vectors, alignment failures, and socio-technical deployment harms across an AI system's lifecycle.",
      "Translate high-level safety principles into concrete pre-deployment evaluations, capability thresholds, and incident kill-switches.",
    ],
    practice: "Write a pre-launch safety review checklist for an autonomous customer-facing AI agent covering misuse, reliability, and human escalation.",
  },
  "paper-reading": {
    outcomes: [
      "Apply a structured three-pass reading workflow to isolate a paper's core problem, technical delta, baseline fairness, and hidden assumptions.",
      "Verify whether ablations and evaluation setups genuinely support the headline abstract claims.",
    ],
    practice: "Perform a 15-minute first-and-second pass on a recent AI paper and summarize its exact delta, strongest ablation, and biggest limitation.",
  },
  "literature-review": {
    outcomes: [
      "Map citation lineages forward and backward from seminal papers to separate genuinely novel ideas from parallel renamings.",
      "Synthesize competing methods into a structured comparison matrix of assumptions, compute costs, and failure modes.",
    ],
    practice: "Build a 5-paper comparison matrix around one narrow AI topic listing problem setup, key mechanism, eval dataset, and open gap.",
  },
  "reproducibility": {
    outcomes: [
      "Pin code commits, container/dependency locks, random seeds, dataset hashes, and exact evaluation prompts/scripts.",
      "Distinguish bitwise determinism limits on GPUs from statistically reproducible experimental conclusions.",
    ],
    practice: "Audit one of your own ML repos against a reproducibility checklist and fix every unpinned dependency, hidden data path, or missing seed.",
  },
  "research-to-product": {
    outcomes: [
      "Bridge the gap between benchmark accuracy on clean static datasets and p95 latency, unit cost, edge-case UX, and failure recovery in production.",
      "Design product UX and data flywheels where human corrections continuously improve evaluation sets and model routing.",
    ],
    practice: "Take a recent research paper method and write a one-page production PRD listing latency budget, fallback UX, failure blast radius, and success metrics.",
  },
};
