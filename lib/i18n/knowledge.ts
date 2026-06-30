import type { KnowledgeNode, LearningResource } from "@/lib/graph/schema";
import type { Locale } from "@/lib/i18n/types";
import { t } from "@/lib/i18n/dictionary";

const clusterZh: Record<string, string> = {
  "AI Foundations": "人工智能基础",
  "Math for ML": "机器学习数学",
  "Python and PyTorch": "Python 与 PyTorch",
  "Deep Learning": "深度学习",
  "Transformer and LLM Basics": "Transformer 与 LLM 基础",
  "Prompt Engineering": "提示工程",
  "Embeddings and Vector Search": "嵌入与向量搜索",
  RAG: "RAG 检索增强",
  "AI Agents": "AI 智能体",
  "Fine-tuning and Alignment": "微调与对齐",
  "Reinforcement Learning": "强化学习",
  "LLM Inference and Serving": "LLM 推理与服务",
  Evaluation: "评估",
  "MLOps and AI Systems": "MLOps 与 AI 系统",
  "Multimodal AI": "多模态 AI",
  "Safety and Security": "安全与保障",
  "Research Reading": "论文阅读",
};

const titleZh: Record<string, string> = {
  "machine-learning": "机器学习",
  "supervised-learning": "监督学习",
  "unsupervised-learning": "无监督学习",
  "linear-algebra": "线性代数",
  probability: "概率",
  optimization: "优化",
  "gradient-descent": "梯度下降",
  "python-for-ml": "机器学习 Python",
  numpy: "NumPy",
  pytorch: "PyTorch",
  autograd: "自动微分",
  "neural-networks": "神经网络",
  backpropagation: "反向传播",
  "activation-functions": "激活函数",
  regularization: "正则化",
  cnn: "卷积神经网络",
  rnn: "循环神经网络",
  attention: "注意力机制",
  "self-attention": "自注意力",
  transformer: "Transformer",
  "positional-encoding": "位置编码",
  tokenization: "分词",
  "language-modeling": "语言建模",
  "llm-pretraining": "LLM 预训练",
  "context-window": "上下文窗口",
  "prompt-engineering": "提示工程",
  "system-prompts": "系统提示词",
  "few-shot-prompting": "少样本提示",
  "chain-of-thought": "推理提示",
  "structured-outputs": "结构化输出",
  "function-calling": "函数调用",
  embeddings: "嵌入",
  "sentence-transformers": "句向量模型",
  "semantic-search": "语义搜索",
  "vector-database": "向量数据库",
  "ann-search": "近似最近邻搜索",
  rag: "RAG",
  chunking: "切块",
  retrieval: "检索",
  reranking: "重排序",
  "context-compression": "上下文压缩",
  "rag-evaluation": "RAG 评估",
  agents: "AI 智能体",
  "tool-use": "工具使用",
  planning: "规划",
  "agent-memory": "智能体记忆",
  "multi-agent-systems": "多智能体系统",
  "reinforcement-learning": "强化学习",
  "markov-decision-process": "马尔可夫决策过程",
  "bellman-equation": "贝尔曼方程",
  "q-learning": "Q-learning",
  "policy-gradient": "策略梯度",
  "actor-critic": "Actor-Critic",
  ppo: "PPO",
  "fine-tuning": "微调",
  "supervised-fine-tuning": "监督微调",
  "instruction-tuning": "指令微调",
  lora: "LoRA",
  "preference-data": "偏好数据",
  "reward-modeling": "奖励建模",
  rlhf: "RLHF",
  dpo: "DPO",
  grpo: "GRPO",
  rlvr: "RLVR",
  "reasoning-models": "推理模型",
  "llm-evaluation": "LLM 评估",
  benchmarks: "基准测试",
  "eval-harness": "评估框架",
  hallucination: "幻觉",
  "llm-inference": "LLM 推理",
  "kv-cache": "KV 缓存",
  "continuous-batching": "连续批处理",
  "speculative-decoding": "推测解码",
  vllm: "vLLM",
  sglang: "SGLang",
  observability: "可观测性",
  "model-serving": "模型服务",
  quantization: "量化",
  caching: "LLM 缓存",
  "cost-latency": "成本与延迟",
  "experiment-tracking": "实验追踪",
  "data-pipelines": "数据流水线",
  "feature-engineering": "特征工程",
  "cross-validation": "交叉验证",
  "evaluation-datasets": "评估数据集",
  "synthetic-data": "合成数据",
  "model-merging": "模型合并",
  "mechanistic-interpretability": "机制可解释性",
  "red-teaming": "红队测试",
  "multimodal-models": "多模态模型",
  "vision-language-models": "视觉语言模型",
  "diffusion-models": "扩散模型",
  "audio-models": "音频模型",
  "ai-safety": "AI 安全",
  "prompt-injection": "提示注入",
  guardrails: "护栏",
  privacy: "隐私",
  "paper-reading": "论文阅读",
  "literature-review": "文献综述",
  reproducibility: "可复现性",
  "research-to-product": "研究到产品",
};

const summaryZh: Record<string, string> = {
  "machine-learning": "让模型从数据中学习模式，用于预测、分类或辅助决策。",
  "supervised-learning": "使用带标签样本训练模型，让输入和目标之间的映射变得可学习。",
  "unsupervised-learning": "在没有显式标签的情况下发现数据中的结构、群组或表示。",
  "linear-algebra": "理解向量、矩阵、投影和变换，是读懂模型计算的基础。",
  probability: "处理不确定性、分布、似然和采样，是模型判断可信度的语言。",
  optimization: "通过最小化损失或目标函数，让模型参数逐步靠近更好的解。",
  "gradient-descent": "沿梯度方向迭代更新参数，是深度学习训练最核心的方法之一。",
  pytorch: "用于张量计算和自动微分的深度学习框架，适合训练与研究神经模型。",
  transformer: "以注意力、MLP 和残差流为核心的序列架构，是现代 LLM 的主干。",
  "llm-pretraining": "用大规模文本和代码训练基础能力，决定模型的语言、知识和初始推理上限。",
  "prompt-engineering": "通过更清晰的指令、上下文和示例，引导模型输出更符合目标。",
  "system-prompts": "放在最前面的高优先级指令，用来定义模型角色、边界和行为。",
  "few-shot-prompting": "在提示词中提供几个示例，让模型快速学会格式和输出风格。",
  "chain-of-thought": "通过分步推理或任务拆解，提升模型处理复杂问题的稳定性。",
  "structured-outputs": "把模型输出限制为 JSON 或其他可验证结构，方便程序直接消费。",
  "function-calling": "让模型生成结构化工具调用，而不是只输出自由文本。",
  embeddings: "把文本映射到向量空间，便于做语义检索、聚类和相似度比较。",
  "vector-database": "专门保存和检索向量的数据库，适合大规模语义搜索。",
  retrieval: "在生成之前先挑出最相关的上下文，是 RAG 的核心环节。",
  reranking: "用更强的相关性模型重新排序候选结果，提高最终精度。",
  "context-compression": "把检索到的材料压缩到更小的上下文里，减少浪费和噪声。",
  rag: "通过检索外部知识来增强生成结果，让模型回答更贴近资料和实时信息。",
  "rag-evaluation": "衡量检索、引用依据、事实一致性和最终回答是否真正有用。",
  agents: "会规划、调用工具并循环执行任务的 LLM 系统，是高级 AI 应用的重要形态。",
  "reinforcement-learning": "让智能体通过奖励、惩罚和环境交互学习动作策略。",
  "markov-decision-process": "用状态、动作、转移、奖励和折扣描述连续决策问题。",
  "bellman-equation": "把长期价值拆成即时奖励和未来价值，是值函数方法的核心递推关系。",
  "q-learning": "通过采样经验学习动作价值，是从表格 RL 走向深度值函数方法的入口。",
  "policy-gradient": "直接优化策略参数，适合随机策略和连续动作空间。",
  "actor-critic": "用 actor 选择动作、critic 估计价值，把策略优化和值函数学习结合起来。",
  ppo: "通过限制策略更新幅度提升训练稳定性，是深度 RL 和早期 RLHF 的常用算法。",
  "supervised-fine-tuning": "用高质量 prompt-response 样本训练模型模仿目标助手行为。",
  lora: "在冻结大部分参数的前提下训练低秩适配器，用较低成本完成模型适配。",
  "preference-data": "记录哪个回答更符合人类、任务或策略偏好，是 DPO/RLHF 的关键数据。",
  "reward-modeling": "训练一个模型给回答打分，把偏好转换成可优化的奖励信号。",
  rlhf: "用偏好数据、奖励模型和强化学习进一步塑造模型行为的后训练流程。",
  dpo: "直接用 chosen/rejected 偏好对优化模型，绕开显式奖励模型和 PPO rollout。",
  grpo: "用同题多样本的相对表现估计优势，常用于开放推理模型的 RL 训练。",
  rlvr: "用可自动验证的结果作为奖励，比如数学答案、代码测试或工具执行成功。",
  "reasoning-models": "通过后训练或测试时计算强化多步解题能力的语言模型。",
  "llm-evaluation": "通过指标、数据集和人工检查衡量模型质量、可靠性和安全性。",
  "llm-inference": "在延迟、吞吐、显存和成本限制下运行语言模型生成 token。",
  "kv-cache": "缓存历史 token 的 attention key/value，让自回归解码更快但更占显存。",
  "continuous-batching": "在 token 边界动态混合请求，提高并发服务时的 GPU 利用率。",
  "speculative-decoding": "小模型先草拟 token，大模型再验证，用于降低解码阶段延迟。",
  vllm: "高吞吐 LLM 服务引擎，提供 OpenAI 兼容接口和更高效的注意力内存管理。",
  sglang: "面向低延迟推理、结构化生成和模型程序编排的 LLM 服务框架。",
  observability: "记录、追踪和监控 AI 应用行为，帮助定位失败、延迟和成本问题。",
  "model-serving": "把模型以 API 方式稳定运行起来，兼顾延迟、吞吐和可用性。",
  quantization: "通过降低数值精度减少显存和算力消耗，让大模型更易部署。",
  caching: "复用之前的结果或中间状态，降低重复请求的成本和延迟。",
  "prompt-injection": "恶意输入试图覆盖或操纵系统指令，是工具型 LLM 的主要安全风险。",
  guardrails: "通过输入、输出和动作约束限制模型行为，让产品更安全可控。",
  privacy: "保护用户、业务和训练数据不被过度收集、泄露或滥用。",
};

const whyZh: Record<string, string> = {
  "machine-learning": "它是理解现代 AI 系统的共同底座。",
  optimization: "训练深度模型本质上就是大规模数值优化。",
  transformer: "现代大语言模型和许多多模态系统都建立在它之上。",
  "llm-pretraining": "如果不理解预训练，就很难判断模型能力、数据污染、成本和后训练上限。",
  "prompt-engineering": "它是最快、成本最低的改进手段；做得好，很多应用甚至不需要先训练。",
  "system-prompts": "很多产品差异都藏在系统提示里，它决定了模型的风格、边界和安全策略。",
  "few-shot-prompting": "有些任务靠示例比靠抽象描述更稳，尤其是格式敏感和边界条件多的场景。",
  "chain-of-thought": "复杂任务往往需要拆解，而不是一次性硬答；这类提示能提升推理稳定性。",
  "structured-outputs": "机器可读输出能减少解析错误，是把模型接到产品和自动化流程里的关键一步。",
  "function-calling": "当模型需要真正去调用 API、查询数据或执行动作时，这一步就变得必要。",
  embeddings: "几乎所有语义搜索、RAG 和推荐系统都会用到它。",
  "vector-database": "当向量规模上来后，普通数据库就不够了，需要专门的索引和过滤能力。",
  retrieval: "RAG 成败经常先看检索，不先把材料找对，后面的生成再强也会偏。",
  reranking: "它常常是检索系统最划算的一次提质：少量额外延迟换来明显更高精度。",
  "context-compression": "上下文窗口始终有限，压缩能减少成本，也能降低模型被噪声带偏的概率。",
  rag: "知识密集型 LLM 应用通常会用它解决时效性、可追溯性和上下文限制。",
  "rag-evaluation": "没有拆分评估，就很难知道问题出在检索、压缩还是生成。",
  agents: "很多复杂 AI 工作流都依赖智能体来拆解任务、使用工具和持续推进。",
  "reinforcement-learning": "它解释了模型如何通过奖励优化行为，也是理解 RLHF、GRPO 和推理模型的基础。",
  ppo: "它把经典深度 RL 和大模型 RLHF 连接起来，能帮助你读懂很多后训练系统。",
  rlhf: "它是许多助手模型背后的参考配方，也暴露了奖励建模、KL 控制和评估的难点。",
  dpo: "它把偏好优化变得更像监督训练，是很多开源模型对齐的实用选择。",
  grpo: "它是近期推理模型训练中的高频概念，尤其适合和可验证奖励一起理解。",
  rlvr: "它把训练信号从主观评分转向可验证结果，是数学、代码和工具任务很有价值的方向。",
  "llm-evaluation": "没有评估就没有迭代依据，做出来的改进往往只是感觉更好。",
  "llm-inference": "模型真正上线时，体验和成本常常取决于推理系统，而不只是模型参数量。",
  "kv-cache": "长上下文和高并发都会放大 KV 缓存成本，是服务大模型必须理解的瓶颈。",
  vllm: "部署开源模型时经常会遇到它，理解它能更快定位吞吐、显存和接口问题。",
  observability: "上线后最需要的是知道模型到底做了什么、失败在哪里、贵在哪里。",
  "model-serving": "模型上线之后，工程问题会迅速主导体验和成本，甚至比模型本身更重要。",
  quantization: "如果算力和显存受限，它通常是最直接的部署手段之一。",
  caching: "重复请求越多，缓存越值钱；但前提是你要能接受它带来的过期风险。",
  "prompt-injection": "只要系统会读外部内容或调用工具，这个风险就不再是理论问题。",
  guardrails: "没有护栏，安全和合规就很难落到产品层面；有了护栏，也要兼顾可恢复性。",
  privacy: "很多 AI 产品会把敏感上下文送进模型，隐私设计必须从架构层开始。",
};

const outcomesZh: Record<string, string[]> = {
  "prompt-engineering": ["写出包含任务、格式、约束和成功标准的提示词。", "对比纯指令提示和少样本提示在同一任务上的差异。"],
  "system-prompts": ["区分应用中的系统指令和用户指令。", "解释系统提示词如何承载策略、风格和拒答边界。"],
  "few-shot-prompting": ["选择能覆盖边界情况和目标风格的示例。", "判断什么时候示例过多会浪费上下文而不提升质量。"],
  "chain-of-thought": ["判断什么时候需要推理脚手架，什么时候直接回答更合适。", "避免在真正需要结构化输出时过度要求推理过程。"],
  "structured-outputs": ["为一个应用响应定义最小可用 schema。", "解释 schema 校验如何减少下游解析错误。"],
  "function-calling": ["描述模型意图、工具参数和工具执行之间的交接。", "判断任务什么时候应该用工具调用而不是自由文本。"],
  embeddings: ["解释为什么含义相近的文本会落在相近向量位置。", "比较嵌入在搜索、聚类和检索中的用途。"],
  "vector-database": ["说明元数据过滤和 ANN 索引为什么都重要。", "判断什么时候需要向量数据库来控制检索规模和延迟。"],
  retrieval: ["解释为什么检索本质上是排序问题，而不只是数据库查询。", "区分检索阶段错误和生成阶段错误。"],
  reranking: ["描述重排序质量和额外延迟之间的取舍。", "解释为什么重排序通常发生在初筛候选集之后。"],
  "context-compression": ["判断压缩应该发生在重排序之前还是之后。", "描述压缩如何保护上下文预算，同时尽量保留证据。"],
  "rag-evaluation": ["列出检索质量、依据一致性和回答有用性的指标。", "判断失败来自检索、压缩还是生成。"],
  "reinforcement-learning": ["区分强化学习和监督学习，指出智能体、动作、奖励和环境。", "解释奖励设计和探索策略为什么会决定训练成败。"],
  "markov-decision-process": ["把真实任务拆成状态、动作、奖励、转移和折扣因子。", "解释马尔可夫假设带来什么便利，以及在哪里会失效。"],
  "bellman-equation": ["用直觉说明贝尔曼期望方程和最优方程。", "解释为什么 bootstrapping 能用部分经验改进价值估计。"],
  "q-learning": ["解释 Q 值、探索利用权衡和时序差分目标。", "识别函数近似为什么会让深度 Q-learning 比表格方法更不稳定。"],
  "policy-gradient": ["解释为什么策略梯度直接优化动作策略。", "说明方差降低和 baseline 在训练中的作用。"],
  "actor-critic": ["区分 actor、critic、价值函数和 advantage 估计。", "解释为什么 actor-critic 常用于可扩展强化学习系统。"],
  ppo: ["解释 clipping、KL 控制、advantage 估计以及 PPO 如何限制过大更新。", "把 PPO 和奖励模型打分的 RLHF 流程联系起来。"],
  "fine-tuning": ["在提示工程、RAG、全量微调和参数高效微调之间做选择。", "指出训练前必须准备的数据、评估集和回滚方案。"],
  "supervised-fine-tuning": ["解释什么时候 SFT 比提示词更合适，什么时候没必要。", "发现 SFT 数据里的风格不一致、覆盖不足、泄漏和格式问题。"],
  lora: ["解释 rank、target modules、adapter merge，以及 LoRA 为什么省显存。", "判断什么时候应该用 LoRA 做低成本模型适配。"],
  "preference-data": ["区分示范数据、成对偏好数据和排序偏好数据。", "设计能减少歧义和 reward hacking 的标注说明。"],
  "reward-modeling": ["解释奖励模型如何从 preferred/rejected 回答中训练出来。", "识别 reward hacking、分布偏移和过度优化风险。"],
  rlhf: ["串起 RLHF 流程：SFT 模型、偏好标注、奖励模型、PPO 更新和评估。", "解释 RLHF 为什么昂贵，以及 DPO 这类替代方案为什么流行。"],
  dpo: ["解释 DPO 如何用监督式偏好目标替代奖励模型和在线 RL。", "判断在有高质量偏好对但不需要在线探索时为什么可用 DPO。"],
  grpo: ["解释同题多样本如何提供相对 baseline。", "把 GRPO 和可验证奖励的推理训练联系起来。"],
  rlvr: ["识别哪些任务适合可验证奖励，哪些仍需要奖励模型。", "解释验证器能扩展监督，也可能因为指标不完整带来漏洞。"],
  "reasoning-models": ["解释基础能力、后训练和测试时计算的区别。", "判断推理模型、RAG 和工具调用分别适合什么问题。"],
  "llm-evaluation": ["区分离线评估、线上监控和人工复核。", "为一个 AI 产品定义一组小而有效的指标。"],
  "llm-inference": ["解释 prefill、decode、token 吞吐、首 token 延迟和端到端延迟。", "判断应优先尝试 batching、KV cache、量化还是服务引擎。"],
  "kv-cache": ["解释为什么解码阶段会复用历史 key/value。", "把上下文长度、batch size 和 GPU 显存压力联系起来。"],
  "continuous-batching": ["解释普通按请求批处理为什么会浪费 GPU。", "描述连续批处理如何改变吞吐和尾延迟。"],
  "speculative-decoding": ["解释 draft、verify、接受率，以及加速为什么依赖具体负载。", "判断推测解码什么时候不如 batching 或量化有效。"],
  vllm: ["解释 PagedAttention 和服务调度为什么影响生产推理。", "运行 OpenAI 兼容端点并测量基本延迟和吞吐。"],
  sglang: ["解释 SGLang 和通用服务引擎的重叠与差异。", "在实际流程中使用结构化生成或路由等服务框架能力。"],
  "model-serving": ["解释吞吐、延迟和可靠性之间的取舍。", "描述生产推理端点除了模型文件还需要什么。"],
  quantization: ["比较量化、批处理和缓存这几类推理优化。", "解释更低 bit 权重带来的质量风险。"],
  caching: ["解释 prompt caching 和 response caching 的区别。", "判断哪些场景可以缓存，哪些场景会被过期答案伤害。"],
  "prompt-injection": ["区分直接提示注入和来自检索内容的间接提示注入。", "解释工具调用为什么会放大提示注入的影响范围。"],
  guardrails: ["根据风险选择输入检查、输出检查或动作约束。", "描述护栏如何影响用户体验和错误恢复路径。"],
  privacy: ["识别哪些数据不应原样发送给模型服务。", "解释保留策略、访问控制和脱敏在 AI 工作流中的作用。"],
};

const practiceZh: Record<string, string> = {
  "prompt-engineering": "把一个模糊提示词重写成包含任务、示例和输出格式的版本。",
  "system-prompts": "为一个客服助手写一段系统提示，要求回答简洁、有依据且遵守安全边界。",
  "few-shot-prompting": "为同一个任务写三个示例，并比较每个示例如何改变模型输出。",
  "chain-of-thought": "把一个困难任务拆成简短计划、工具步骤和最终回答三个环节。",
  "structured-outputs": "为一个信息抽取任务写 JSON schema，并列出校验失败时该怎么处理。",
  "function-calling": "为日历助手设计一个函数，列出模型必须填入的精确参数。",
  embeddings: "嵌入十段短文本，并把语义上应该接近的内容分组。",
  "vector-database": "为一个知识库画出数据模型：文档文本、向量和元数据过滤字段。",
  retrieval: "为一个用户问题和三段候选资料写一个迷你检索评分标准。",
  reranking: "拿五段检索结果按相关性重新排序，并解释为什么前两段最重要。",
  "context-compression": "把一段很长的检索资料压缩成模型真正需要的三个事实。",
  "rag-evaluation": "为一个 RAG 应用设计五个黄金测试问题，并标注每个问题捕捉哪类失败。",
  "reinforcement-learning": "选择一个网格导航或游戏任务，定义状态、动作、奖励和终止条件。",
  "markov-decision-process": "把推荐循环或机器人导航建模成 MDP，并标出哪些部分难以观测。",
  "bellman-equation": "为一个三状态 MDP 手算一次 Bellman backup。",
  "q-learning": "在 gridworld 上实现表格 Q-learning，并画出每轮奖励变化。",
  "policy-gradient": "训练一个小型 policy-gradient agent，对比有无 baseline 的学习曲线。",
  "actor-critic": "阅读一个 actor-critic 实现，标出 policy logits 和 value estimate 来自哪里。",
  ppo: "阅读一个 PPO 训练循环，标出 rollout、advantage、policy loss、value loss 和 KL 监控。",
  "fine-tuning": "为一个窄任务设计 200 条微调样本，并写出证明它有用的评估案例。",
  "supervised-fine-tuning": "把十条理想助手回复转换成一致的 chat training 格式。",
  lora: "选择一个小型开源模型，列出要优先调的 LoRA 配置：rank、alpha、dropout 和 target modules。",
  "preference-data": "为客服机器人创建五组偏好对，并写出标注员应使用的评分 rubric。",
  "reward-modeling": "为代码审查回答定义奖励 rubric，并列出应得低分的样例。",
  rlhf: "画出一个写作助手的 RLHF 流程，并标注人工标签、奖励分数和 KL 惩罚出现的位置。",
  dpo: "为一条指令构造一个 chosen/rejected 数据对，并解释为什么 chosen 更好。",
  grpo: "对一道数学题采样多个答案，判断对错，并说明相对奖励如何排序。",
  rlvr: "选择一个代码、数学或数据抽取任务，定义自动验证器和它可能漏掉的失败情况。",
  "reasoning-models": "比较一个重推理任务和一个事实查询任务，判断该用 RLVR、RAG 还是工具调用。",
  "llm-evaluation": "为一个助手写一页评估计划，包含成功样例、失败样例和指标。",
  "llm-inference": "为一个聊天应用估算首 token 延迟、tokens/s 和最大并发用户哪个更关键。",
  "kv-cache": "比较两个不同上下文长度的提示，估算为什么长上下文更占缓存显存。",
  "continuous-batching": "画出三个不同输出长度请求的队列，说明 token 级 batching 如何让 GPU 更忙。",
  "speculative-decoding": "选择一个大模型和一个 draft 模型，列出证明推测解码有效的指标。",
  vllm: "用 vLLM 服务一个小模型，发起十个并发请求，记录首 token 延迟和 tokens/s。",
  sglang: "运行一个简单 SGLang 服务，并把它的 API 形态和 vLLM OpenAI 兼容端点做对比。",
  "model-serving": "列出一个聊天接口的服务组件：路由、模型服务、缓存、日志和安全过滤。",
  quantization: "选择一个模型，估算从 fp16 量化到 int4 后显存、速度和质量可能怎样变化。",
  caching: "写两个重复请求示例：一个适合缓存，一个不适合缓存，并说明原因。",
  "prompt-injection": "写一个恶意用户提示和一个恶意文档片段，说明应用应该如何拦截。",
  guardrails: "为客服机器人写三条护栏：一条输入规则、一条输出规则、一条工具调用规则。",
  privacy: "审计一个 AI 应用，列出用户数据被存储、发送、记录或缓存的所有位置。",
};

const fallbackOutcomePattern = /^Explain the purpose of .+\.|^Connect .+ to two neighboring AI concepts\.$/;
const fallbackPracticePattern = /^Write a short note explaining how .+ changes a real AI application design\.$/;

function zhTitle(node: KnowledgeNode) {
  return titleZh[node.id] ?? node.title;
}

export function localizedCluster(cluster: string, locale: Locale) {
  return locale === "zh" ? clusterZh[cluster] ?? cluster : cluster;
}

export function localizedNode(node: KnowledgeNode, locale: Locale) {
  if (locale === "en") {
    return node;
  }

  const title = zhTitle(node);
  const cluster = localizedCluster(node.cluster, locale);

  return {
    ...node,
    title,
    cluster,
    summary: summaryZh[node.id] ?? `${title} 是 ${cluster} 中的关键知识点，建议结合相邻节点和资料一起理解。`,
    whyItMatters: whyZh[node.id] ?? `掌握 ${title} 能帮助你把模型原理、工程实现和真实应用连接起来。`,
    outcomes:
      outcomesZh[node.id] ??
      (node.outcomes.every((outcome) => fallbackOutcomePattern.test(outcome))
        ? [`解释 ${title} 的核心作用。`, `把 ${title} 与两个相邻 AI 概念联系起来。`]
        : node.outcomes),
    practice:
      practiceZh[node.id] ??
      (fallbackPracticePattern.test(node.practice)
        ? `用自己的话写下 ${title} 如何影响一个真实 AI 应用的设计，并指出它和相邻知识点的关系。`
        : node.practice),
  };
}

export function localizedResource(resource: LearningResource, locale: Locale, nodeTitle?: string) {
  if (locale === "en") {
    return resource;
  }

  return {
    ...resource,
    why: resource.why || (nodeTitle ? `围绕 ${nodeTitle} 的精选资料，适合继续阅读、验证概念并动手实践。` : t(locale).resourceWhyFallback),
    qualityReason:
      resource.qualityTier === "S"
        ? "优先级最高的权威资料，通常来自官方、大学课程或一手维护文档。"
        : resource.qualityTier === "A"
          ? "经过筛选的高质量资料，解释清晰、相关性强，适合系统学习。"
          : "有实用价值的补充资料，建议结合更权威来源交叉验证。",
  };
}

export function localizedTitleForNodeId(nodeId: string, fallback: string, locale: Locale) {
  return locale === "zh" ? titleZh[nodeId] ?? fallback : fallback;
}

export function localizedAliases(node: KnowledgeNode, locale: Locale) {
  if (locale === "en") {
    return node.aliases;
  }

  const title = zhTitle(node);
  const shortTitle = title.replace(/^(AI|LLM)\s+/, "");

  return [...node.aliases, title, shortTitle, localizedCluster(node.cluster, locale)];
}
