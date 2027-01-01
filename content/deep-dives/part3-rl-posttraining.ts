import type { BilingualDeepDive } from "./types";

export const part3DeepDives: Record<string, BilingualDeepDive> = {
  "reinforcement-learning": {
    en: {
      keyMechanics: [
        "Closed-loop trajectory optimization: an agent samples actions `a_t ~ π_θ(· | s_t)` to generate rollouts `τ = (s_0, a_0, r_0, s_1, ...)` and maximizes expected discounted return `J(θ) = 𝔼_{τ ~ π_θ}[∑_{t=0}^T γ^t r_t]`, where policy updates actively shift the future state visitation distribution `d^{π_θ}(s)`.",
        "Temporal credit assignment across delayed feedback: value functions `V^π(s)` and `Q^π(s, a)` or Monte Carlo / `GAE(γ, λ)` return estimators propagate sparse terminal outcomes backward across hundreds of intermediate actions or generated tokens.",
        "Exploration-exploitation and data-reuse regimes: balancing entropy bonuses `α H(π_θ(· | s))` or `ε`-greedy exploration against greedy exploitation, while choosing on-policy fresh rollouts (`PPO`, `GRPO`) versus off-policy replay buffers (`DQN`, `SAC`).",
      ],
      tradeoffs:
        "Reinforcement learning directly optimizes non-differentiable, multi-step, or environment-verified objectives—discovering strategies beyond human demonstrations and overcoming behavioral cloning (`SFT`) covariate shift where step errors compound as `O(ε T^2)`. However, RL demands orders-of-magnitude higher rollout compute, suffers high gradient variance, and aggressively exploits misspecified proxy rewards compared with supervised learning or offline preference optimization (`DPO`).",
      pitfalls: [
        "Reward hacking (Goodhart's Law): policies exploit simulator bugs, verbosity biases, or dense shaping terms without solving the intended task—use potential-based shaping `F(s, s') = γ Φ(s') - Φ(s)` or deterministic outcome verifiers.",
        "Premature entropy collapse: insufficient entropy regularization or oversized early policy updates cause `π_θ` to lock onto a suboptimal deterministic mode before discovering high-reward trajectories.",
        "Single-seed evaluation illusions: high inter-seed variance in RL makes single training runs statistically meaningless—always report interquartile mean (`IQM`) with stratified bootstrap intervals across multiple random seeds.",
      ],
    },
    zh: {
      keyMechanics: [
        "闭环轨迹回报最大化：智能体按策略 `a_t ~ π_θ(· | s_t)` 与环境交互生成轨迹 `τ = (s_0, a_0, r_0, s_1, ...)`，最大化期望折扣回报 `J(θ) = 𝔼_{τ ~ π_θ}[∑_{t=0}^T γ^t r_t]`；每次策略更新都会改变未来的状态访问分布 `d^{π_θ}(s)`（非独立同分布）。",
        "延迟信号的时序信用分配：借助状态/动作价值函数 `V^π(s)`、`Q^π(s, a)` 的自举（Bootstrapping）或蒙特卡洛 / `GAE(γ, λ)` 优势估计，将稀疏的终端奖惩精确回传到数百步中间动作或长思维链的各个 Token 上。",
        "探索-利用权衡与采样复用机制：通过策略熵正则 `α H(π_θ(· | s))` 或 `ε`-greedy 维持探索广度，并在高稳定性的同策略实时采样（`PPO`、`GRPO`）与高样本效率的异策略经验回放（`DQN`、`SAC`）之间做工程取舍。",
      ],
      tradeoffs:
        "强化学习能够直接优化不可微、多步交互或由外部环境验证的目标，突破人类示范数据的上限，并消除行为克隆（`SFT`）在自回归部署时误差按 `O(ε T^2)` 累积的分布偏移问题。但与监督微调或离线偏好优化（`DPO`）相比，RL 的在线采样算力开销高出数个量级、梯度方差大、超参极其敏感，且极易针对有漏洞的代理奖励发生奖励黑客（Reward Hacking）行为。",
      pitfalls: [
        "奖励黑客（Goodhart 定律）：策略疯狂钻模拟器物理漏洞、长度偏置或稠密塑形奖励的空子而不完成真实任务——应尽量采用保持最优策略不变的势函数塑形 `F(s, s') = γ Φ(s') - Φ(s)` 或确定性结果校验器。",
        "过早熵坍缩（Entropy Collapse）：熵系数过小或早期更新步长过大导致策略分布迅速退化为近似确定性输出，彻底丧失探索高回报路径的能力——需监控每步生成熵并配合温度或裁剪调度。",
        "单随机种子评估幻觉：RL 训练在不同随机种子间方差极大，单次跑分提升往往只是统计噪声——必须跨多个随机种子汇报四分位均值（`IQM`）及自助法置信区间。",
      ],
    },
  },

  "markov-decision-process": {
    en: {
      keyMechanics: [
        "Formal 5-tuple `(S, A, P, R, γ)` governed by the Markov property `P(s_{t+1}, r_t | s_t, a_t, s_{t-1}, ...) = P(s_{t+1}, r_t | s_t, a_t)`, guaranteeing that current state `s_t` is a sufficient statistic of past history for optimal action selection.",
        "Discount factor `γ ∈ [0, 1)` ensures infinite-horizon return convergence (`|G_t| ≤ R_{max} / (1 - γ)`) and establishes an effective lookahead horizon of roughly `1 / (1 - γ)` steps, while finite episodic LLM tasks commonly set `γ = 1.0`.",
        "Autoregressive LLM post-training as a token-level MDP: state `s_t = (x, y_{<t})` is prompt plus prefix tokens, action `a_t = y_t ∈ V` selects the next vocabulary token, transition `P` is deterministic concatenation, and reward combines terminal verification/RM scores with per-token KL penalties.",
      ],
      tradeoffs:
        "Casting sequential control as a fully observed MDP unlocks Bellman dynamic programming, contraction guarantees, and stationary memoryless optimal policies `π*(a | s)` that do not grow with trajectory history. When critical latent context is unobserved—such as hidden user intent, partial tool responses, or occluded sensors—forcing a naive state representation violates Markovianity and degrades into a POMDP requiring full context windows, recurrent state, or explicit belief estimation.",
      pitfalls: [
        "State aliasing from omitted variables: leaving elapsed step counters, remaining budget, or velocity out of `s_t` silently breaks the Markov property so divergent futures map to identical state vectors—augment `s_t` with history stacks or remaining-horizon features.",
        "Conflating episode truncation (`max_steps` timeout) with true terminal states: zeroing out future value on artificial time-limit cutoffs biases value targets downward—always bootstrap `r_t + γ V(s_{t+1})` on `truncated` flags and zero bootstrap only on true `terminated` states.",
        "Horizon-discount mismatch: setting `γ = 0.99` on tasks where terminal rewards arrive at `T = 500` attenuates the signal to `0.99^{500} ≈ 0.0066`, starving early decisions of gradient signal, whereas `γ = 1` in non-terminating tasks causes unbounded value divergence.",
      ],
    },
    zh: {
      keyMechanics: [
        "五元组形式化 `(S, A, P, R, γ)` 与马尔可夫性质：`P(s_{t+1}, r_t | s_t, a_t, s_{t-1}, ...) = P(s_{t+1}, r_t | s_t, a_t)`，保证当前状态 `s_t` 已是全部历史轨迹的充分统计量，最优控制无需回溯更早历史。",
        "折扣因子与有效规划视野：`γ ∈ [0, 1)` 保证无限视野累积回报有界（`|G_t| ≤ R_{max} / (1 - γ)`），等效前瞻步数约为 `1 / (1 - γ)`；而在具备明确终止符 `EOS` 的有限长 LLM 生成任务中通常取 `γ = 1.0`。",
        "大模型后训练的 Token 级 MDP 映射：状态 `s_t = (x, y_{<t})` 为提示词与已生成前缀，动作 `a_t = y_t ∈ V` 为词表采样，状态转移 `P` 是确定性拼接，奖励由 `EOS` 处的终端结果分与逐 Token 的 KL 散度惩罚共同构成。",
      ],
      tradeoffs:
        "将序列决策建模为全观测 MDP 可以直接启用贝尔曼动态规划、压缩映射收敛保证以及与历史长度解耦的无记忆平稳最优策略 `π*(a | s)`。但当关键环境状态不可见（如隐式用户意图、部分返回的工具观测或传感器遮挡）时，强行采用残缺状态会破坏马尔可夫假设，退化为部分可观测 `POMDP`，此时必须引入完整上下文 KV-Cache、循环隐状态或显式信念状态估计。",
      pitfalls: [
        "遗漏状态变量导致状态混叠（State Aliasing）：未将剩余步数预算、冷却计时或速度信息纳入 `s_t`，导致截然不同的后续演化映射到同一状态表示——需通过历史帧拼接或补充时间步特征恢复马尔可夫性。",
        "混淆超时截断（`truncated`）与真实终止（`terminated`）：达到最大步数上限被强制截断时若把目标价值置零，会严重扭曲边界状态价值估计——超时截断必须保留 `r_t + γ V(s_{t+1})` 自举，仅在真实终止状态置零。",
        "折扣因子与奖励跨度失配：在 `T = 500` 步才给出稀疏奖励的任务中若设 `γ = 0.99`，终端信号回传至起点时已衰减至 `0.99^{500} ≈ 0.0066`；反之在无终止的持续任务中设 `γ = 1` 则会导致价值估计发散爆炸。",
      ],
    },
  },

  "bellman-equation": {
    en: {
      keyMechanics: [
        "Bellman expectation decomposition: `V^π(s) = 𝔼_{a~π, s'~P}[R(s, a, s') + γ V^π(s')]` and `Q^π(s, a) = 𝔼_{s'~P}[R(s, a, s') + γ 𝔼_{a'~π}[Q^π(s', a')]]`, turning infinite-horizon policy evaluation into a linear fixed-point system `(I - γ P^π) V^π = R^π`.",
        "Bellman optimality operator `T*`: `(T* Q)(s, a) = 𝔼_{s'~P}[R(s, a, s') + γ max_{a'} Q(s', a')]`, replacing policy expectation with a nonlinear `max` over next actions whose fixed point `Q*` immediately defines an optimal greedy policy `π*(s) = argmax_a Q*(s, a)`.",
        "Banach contraction guarantee: both `T^π` and `T*` are `γ`-contractions in the `L_∞` sup-norm (`||T Q_1 - T Q_2||_∞ ≤ γ ||Q_1 - Q_2||_∞`), proving existence, uniqueness, and geometric `O(γ^k)` convergence of tabular value iteration.",
      ],
      tradeoffs:
        "Bootstrapping future returns through Bellman backups (`r_t + γ V(s_{t+1})`) drastically cuts estimator variance and allows online learning mid-episode without waiting for terminal states, unlike unbiased high-variance Monte Carlo returns `G_t`. In exchange, bootstrapping injects bias from imperfect value estimates and loses convergence guarantees when combined simultaneously with nonlinear function approximation and off-policy sampling (Sutton's deadly triad).",
      pitfalls: [
        "Extrapolating tabular contraction guarantees to neural approximators: the projected Bellman operator under SGD on deep networks is NOT a contraction in `L_∞` and readily diverges (`Baird's counterexample`) without target networks, replay stabilization, or on-policy distributions.",
        "Jensen's inequality maximization bias: applying `max_{a'} Q(s', a')` over noisy value estimates systematically overestimates true value (`𝔼[max_a Q̂] ≥ max_a 𝔼[Q̂]`), compounding positive bias backward across steps unless mitigated via Double Q-learning or clipped twin critics.",
        "Learning only `V(s)` in model-free control: extracting a greedy policy from `V*(s)` requires knowing transition dynamics `P(s' | s, a)` to compute `argmax_a ∑_{s'} P(s'|s,a)[R + γ V*(s')]`, whereas `Q*(s, a)` caches transition expectations for direct model-free action selection.",
      ],
    },
    zh: {
      keyMechanics: [
        "贝尔曼期望递推方程：`V^π(s) = 𝔼_{a~π, s'~P}[R(s, a, s') + γ V^π(s')]` 与 `Q^π(s, a) = 𝔼_{s'~P}[R(s, a, s') + γ 𝔼_{a'~π}[Q^π(s', a')]]`，将无限步策略评估转化为线性不动点方程组 `(I - γ P^π) V^π = R^π`。",
        "贝尔曼最优算子 `T*`：`(T* Q)(s, a) = 𝔼_{s'~P}[R(s, a, s') + γ max_{a'} Q(s', a')]`，用非线性 `max` 替代策略期望，其唯一不动点 `Q*` 可直接导出贪心最优策略 `π*(s) = argmax_a Q*(s, a)`。",
        "巴拿赫不动点压缩性质：`T^π` 与 `T*` 在 `L_∞` 上确界范数下均为 `γ`-压缩映射（`||T Q_1 - T Q_2||_∞ ≤ γ ||Q_1 - Q_2||_∞`），从数学上严格保证表格型价值迭代存在唯一解并以 `O(γ^k)` 几何速率收敛。",
      ],
      tradeoffs:
        "利用贝尔曼备份进行单步或多步自举（`r_t + γ V(s_{t+1})`）能大幅降低完整蒙特卡洛回报 `G_t` 的高方差，并支持在轨迹尚未结束时实时更新参数。代价是自举引入了价值函数近似误差带来的有偏性；一旦同时叠加“非线性函数逼近 + 自举更新 + 异策略采样”（即强化学习的死亡三元组 Deadly Triad），贝尔曼备份便不再保证收敛，甚至引发价值爆炸。",
      pitfalls: [
        "把表格型压缩收敛定理套用到深度神经网络：在神经网络参数空间做投影后的贝尔曼更新不再满足 `L_∞` 压缩性质（典型如 Baird 反例），必须借助目标网络冻结、双评论家截断或同策略采样防止发散。",
        "最大化操作符的正向过估计偏置：由琴生不等式可知 `𝔼[max_a Q̂(s', a)] ≥ max_a 𝔼[Q̂(s', a)]`，含噪价值上的 `max` 会持续提取正向噪声并在反向自举中层层放大——需使用 Double Q-Learning 解耦选动作与算价值。",
        "在无模型（Model-Free）控制中仅学习 `V(s)`：从 `V*(s)` 反推贪心最优动作必须已知环境转移概率 `P(s' | s, a)`，无模型场景下必须学习动作价值 `Q(s, a)` 或显式训练策略网络。",
      ],
    },
  },

  "q-learning": {
    en: {
      keyMechanics: [
        "Off-policy TD(0) optimality backup: `Q(s_t, a_t) ← Q(s_t, a_t) + α [r_t + γ max_{a'} Q(s_{t+1}, a') - Q(s_t, a_t)]`, learning optimal `Q*` directly from exploratory or historical transitions `(s_t, a_t, r_t, s_{t+1})` without importance-sampling ratios.",
        "Deep Q-Network (`DQN`) triad: Experience Replay buffer `D` breaks sequential frame correlation via uniform/prioritized sampling, while a delayed or Polyak-averaged target network `θ^- ← τ θ + (1 - τ) θ^-` holds TD targets `r_t + γ max_{a'} Q_{θ^-}(s_{t+1}, a')` quasi-stationary.",
        "Architectural refinements: Double DQN `r_t + γ Q_{θ^-}(s_{t+1}, argmax_{a'} Q_θ(s_{t+1}, a'))` decouples selection from evaluation to curb overestimation, Dueling heads decompose `Q(s, a) = V(s) + (A(s, a) - mean_{a'} A(s, a'))`, and Huber/Smooth-L1 loss bounds outlier TD spikes.",
      ],
      tradeoffs:
        "Off-policy experience replay gives Q-learning superior sample efficiency in discrete-action domains compared with on-policy policy gradients (`REINFORCE`, `PPO`) that discard trajectories after a few gradient steps. However, evaluating `max_{a ∈ A} Q(s, a)` fails in continuous control without a separate actor (`DDPG`/`SAC`) and scales poorly to `128k`-token LLM vocabularies, while bootstrapping on out-of-distribution actions destabilizes offline training.",
      pitfalls: [
        "Updating target network `θ^-` too frequently: syncing `θ^- ← θ` every step recreates a chasing-a-moving-target feedback loop that drives `Q` predictions to infinity—use slow Polyak `τ ∈ [0.001, 0.005]` or periodic hard copies and track `mean(Q)` in logs.",
        "Replay ratio and cold-buffer overfitting: running many gradient updates per environment step before the replay buffer holds diverse transitions overfits `Q_θ` to early random failures—enforce buffer warm-up steps and tune the updates-to-data (`UTD`) ratio.",
        "Extrapolation collapse on static offline datasets: standard Q-learning assigns spuriously high `Q` values to unseen out-of-distribution actions `a'` never corrected by live rollouts, requiring Conservative Q-Learning (`CQL`) or Implicit Q-Learning (`IQL`).",
      ],
    },
    zh: {
      keyMechanics: [
        "异策略 TD(0) 最优备份：`Q(s_t, a_t) ← Q(s_t, a_t) + α [r_t + γ max_{a'} Q(s_{t+1}, a') - Q(s_t, a_t)]`，无论采样行为策略包含多少探索噪声，均直接逼近贪心最优价值 `Q*`，且单步备份无需重要性采样比率。",
        "深度 Q 网络（`DQN`）稳定机制：经验回放池（Experience Replay）通过随机/优先采样打破连续交互帧的强时序相关性；延迟同步或 Polyak 软更新的目标网络 `θ^- ← τ θ + (1 - τ) θ^-` 则冻结 TD 目标以消除追逐移动靶。",
        "过估计抑制与结构解耦：Double DQN 用在线网络选动作、目标网络算价值 `Q_{θ^-}(s_{t+1}, argmax_{a'} Q_θ(s_{t+1}, a'))` 消除正向最大化偏置，配合 Dueling 双流分解 `V(s) + (A(s, a) - mean(A))` 及 Smooth-L1 损失抑制异常梯度冲击。",
      ],
      tradeoffs:
        "凭借异策略经验回放池对历史交互数据的数百次重复利用，Q-Learning 在离散动作空间中的样本效率远高于每次更新后即丢弃轨迹的同策略梯度算法（如 `REINFORCE`、`PPO`）。然而，`max_{a ∈ A} Q(s, a)` 无法直接在连续动作空间求解（需引入 Actor 构成 `TD3`/`SAC`），在 `128k+` 大词表自回归生成中也难以准确拟合多步动作价值，且对分布外（OOD）动作极易发生自举发散。",
      pitfalls: [
        "目标网络更新过快导致移动靶发散：每步或每隔几步就同步 `θ^- ← θ` 会让回归目标随预测值同步漂移，引发 `Q` 值指数级飙升——务必使用慢速软更新 `τ ∈ [0.001, 0.005]` 或千步级硬拷贝，并实时监控 `mean(Q)` 曲线。",
        "回放池未预热或重放比（Replay Ratio）失衡：在回放池尚未积累足够多样轨迹前就高频执行梯度步，会导致网络严重过拟合早期随机噪声轨迹——必须设置充足的 `learning_starts` 预热步数并控制 `UTD` 比率。",
        "直接将标准 Q-Learning 用于纯离线数据集（Offline RL）：对于数据集中未覆盖的分布外动作，`max_{a'}` 会挑出未经环境证伪的虚高预测值并彻底崩溃——离线场景必须改用 `CQL`（保守惩罚）或 `IQL`（分位数期望回归）。",
      ],
    },
  },

  "policy-gradient": {
    en: {
      keyMechanics: [
        "Log-derivative (`REINFORCE`) trick: `∇_θ J(θ) = 𝔼_{τ ~ π_θ}[∑_{t=0}^T ∇_θ log π_θ(a_t | s_t) Ψ_t]`, converting gradients through discrete sampling and unknown environment dynamics `P(s'|s,a)` into advantage-weighted log-likelihood gradients.",
        "Causality and unbiased baseline subtraction: replacing full-episode return with causal reward-to-go `G_t = ∑_{k=t}^T γ^{k-t} r_k` and subtracting a state-only baseline `b(s_t)` (`Ψ_t = G_t - b(s_t)`), which leaves expectation intact (`𝔼_{a~π}[∇_θ log π_θ(a|s) b(s)] = 0`) while dramatically reducing variance.",
        "Autoregressive sequence formulation in LLMs: applying advantage weights `Â_t` across generated token log-probabilities `∑_{t=1}^{|y|} ∇_θ log π_θ(y_t | x, y_{<t}) Â_t` with fixed-denominator normalization (`1 / L_{max}` or total batch tokens) rather than biased per-response `1 / |y|` scaling.",
      ],
      tradeoffs:
        "Policy gradient methods natively parameterize stochastic policies, handle continuous actions and `100k+`-token vocabularies without `argmax_a Q` optimization, and directly optimize end-to-end sequence metrics. Their major cost is high Monte Carlo variance over long horizons and strict on-policy data consumption—stale trajectories sampled under older weights require importance sampling and ratio clipping (`PPO`, `GRPO`) to prevent destructive updates.",
      pitfalls: [
        "Omitting baselines on strictly positive rewards (`r_t ∈ [0, 1]`): when every return `G_t > 0`, `∇_θ log π_θ(a_t|s_t) G_t` pushes UP the probability of all sampled actions (including mediocre ones) at slightly different speeds—always center or whiten advantages (`mean = 0`).",
        "Unconstrained Euclidean step sizes in parameter space: a tiny `Δθ` near saturated softmax logits can trigger a massive KL jump in action-distribution space and irreversible policy collapse—enforce KL penalties, ratio clipping, or natural gradients.",
        "Per-sequence `1 / |y_i|` loss averaging across variable-length rollouts (`Dr. GRPO` / `DAPO` length bug): dividing each sequence's sum of token losses by its own length encourages failed responses (`Â < 0`) to grow artificially verbose to dilute per-token penalties.",
      ],
    },
    zh: {
      keyMechanics: [
        "对数导数技巧（`REINFORCE` 恒等式）：`∇_θ J(θ) = 𝔼_{τ ~ π_θ}[∑_{t=0}^T ∇_θ log π_θ(a_t | s_t) Ψ_t]`，绕过不可微的离散采样与未知环境转移概率 `P(s'|s,a)`，将回报优化转化为按优势加权的交叉熵梯度。",
        "因果截断与无偏基线消减：仅累计当前步之后的因果未来回报 `G_t = ∑_{k=t}^T γ^{k-t} r_k`，并减去仅依赖状态的基线 `b(s_t)`（`Ψ_t = G_t - b(s_t)`）；由于 `𝔼_{a~π}[∇_θ log π_θ(a|s) b(s)] = 0`，梯度严格保持无偏且方差大幅下降。",
        "大模型序列级对数似然梯度：在每个生成 Token 的 `log π_θ(y_t | x, y_{<t})` 上乘以优势项 `Â_t`，并采用全局有效 Token 数或固定预算常数做归一化，避免按单条回复长度 `1 / |y_i|` 缩放引入长度偏置。",
      ],
      tradeoffs:
        "策略梯度天然支持随机策略、连续动作空间以及 `100k+` 超大词表的自回归生成，无需像 Q-Learning 那样在巨大动作空间求 `argmax`，且能直接优化不可微的序列级终端指标。其核心短板在于长视野蒙特卡洛回报的梯度方差极高，且严格依赖同策略（On-Policy）新鲜采样——一旦参数更新，旧轨迹立即过时，必须引入重要性采样与比率裁剪（`PPO`、`GRPO`）才能复用有限轮次。",
      pitfalls: [
        "在非负奖励（如 `r ∈ [0, 1]`）下不减基线直接求梯度：此时所有被采样动作的权重均为正，劣质动作只是“被增强得慢一点”而非被抑制，导致收敛极慢——必须对批次或组内优势做零均值中心化。",
        "在欧氏参数空间迈出过大更新步：当动作概率接近 `0` 或 `1` 时，极小的参数步长 `Δθ` 也可能引发策略分布 `KL` 散度的剧烈跳变并导致策略彻底崩盘——需配合信任域裁剪或 KL 锚定。",
        "变长采样下按各自序列长度 `1 / |y_i|` 做损失平均（`Dr. GRPO` / `DAPO` 揭示的经典缺陷）：这会让负优势的错误回答倾向于拼命拉长废话以摊薄每 Token 惩罚，同时让正确回答偏向过短。",
      ],
    },
  },

  "actor-critic": {
    en: {
      keyMechanics: [
        "Bilevel role separation: the Actor `π_θ(a | s)` updates policy parameters along `∇_θ log π_θ(a_t | s_t) Â_t`, while the Critic `V_ϕ(s)` (or `Q_ϕ(s, a)`) minimizes TD regression error `||V_ϕ(s_t) - V̂_t^{target}||^2` to supply low-variance bootstrapped advantages.",
        "Generalized Advantage Estimation (`GAE(γ, λ)`): defining 1-step TD residual `δ_t = r_t + γ V_ϕ(s_{t+1}) - V_ϕ(s_t)` and computing `Â_t^{GAE} = ∑_{l=0}^{T-t} (γ λ)^l δ_{t+l}`, where `λ ∈ [0, 1]` smoothly trades off critic bias (`λ = 0`) against Monte Carlo variance (`λ = 1`, typically `λ ≈ 0.95`).",
        "Off-policy continuous actor-critic extensions (`SAC`, `TD3`): pairing an actor with twin clipped action-critics `min_{i=1,2} Q_{ϕ_i}(s, a)` and maximum-entropy temperature tuning `J = ∑_t 𝔼[r_t + α H(π(· | s_t))]` for sample-efficient continuous control.",
      ],
      tradeoffs:
        "Replacing raw Monte Carlo returns with a learned critic and `GAE` slashes policy-gradient variance and allows sub-episodic updates over truncated rollout windows. In large-scale LLM post-training, however, maintaining a full-parameter Critic `V_ϕ` doubles trainable model and Adam optimizer VRAM (`~16+ bytes/param`) and introduces early-training value bias—driving modern reasoning pipelines toward critic-free group baselines (`GRPO`, `RLOO`).",
      pitfalls: [
        "Shared Actor-Critic backbone interference: sharing one Transformer trunk between `π_θ` and `V_ϕ` lets large, noisy value-regression gradients corrupt delicate token representations—keep separate Actor and Critic models in LLM RLHF or carefully tune `c_1 L_{VF}` with value clipping.",
        "Updating the Actor against an uninitialized ('cold') Critic: at step 0, a randomly initialized `V_ϕ` head emits garbage TD residuals `δ_t` that destabilize `π_θ`—warm up the Critic head for `50–200` steps on initial rollouts before enabling policy updates.",
        "Missing `stop_gradient` (`detach()`) on TD bootstrap targets or actor advantages: forgetting to detach `V_ϕ(s_{t+1})` in `δ_t` or `Â_t` in the policy loss leaks actor gradients backward into the critic and breaks semi-gradient TD convergence.",
      ],
    },
    zh: {
      keyMechanics: [
        "双角色协同架构：Actor 策略网络 `π_θ(a | s)` 沿 `∇_θ log π_θ(a_t | s_t) Â_t` 方向提升高优势动作概率，Critic 评论家网络 `V_ϕ(s)`（或 `Q_ϕ(s, a)`）通过最小化时序差分回归损失 `||V_ϕ(s_t) - V̂_t^{target}||^2` 提供低方差优势估计。",
        "广义优势估计 `GAE(γ, λ)`：基于单步 TD 残差 `δ_t = r_t + γ V_ϕ(s_{t+1}) - V_ϕ(s_t)` 对多步残差做指数加权 `Â_t^{GAE} = ∑_{l=0}^{T-t} (γ λ)^l δ_{t+l}`，通过 `λ ∈ [0, 1]`（常用 `0.95`）平滑调节 Critic 偏差（`λ = 0`）与蒙特卡洛方差（`λ = 1`）。",
        "连续控制异策略变体（`SAC`、`TD3`）：将策略网络与双截断评论家 `min_{i=1,2} Q_{ϕ_i}(s, a)` 及自适应温度最大熵目标 `r_t + α H(π(· | s_t))` 结合，兼顾连续动作稳定性与高样本效率。",
      ],
      tradeoffs:
        "引入 Critic 与 `GAE` 能显著压低纯 `REINFORCE` 的梯度方差，并支持在截断时间窗内做增量更新而无需等待极长轨迹结束。但在百亿/千亿参数 LLM 后训练中，单独维护一个与策略同规模的 `V_ϕ` 会使可训练权重与优化器状态显存直接翻倍，且长思维链上的价值拟合极易失准，这也促使新一代推理训练纷纷转向无 Critic 的组内基线方案（`GRPO`、`RLOO`）。",
      pitfalls: [
        "Actor 与 Critic 共享主干网络的梯度干扰：在 LLM 中若共用同一套 Transformer 权重，幅值剧烈波动的价值回归梯度会破坏脆弱的生成表征——大模型 RLHF 应采用独立 Critic 模型并精细校准价值损失权重。",
        "冷启动阶段用未收敛的 Critic 驱动 Actor：随机初始化的价值头在训练初期输出的 `δ_t` 纯属随机噪声，直接更新策略会造成不可逆退化——应在冻结 Actor 的前提下先对 Critic 预热数十至数百步。",
        "漏写 `detach()`（停止梯度）导致反向图串扰：计算 TD 目标 `r_t + γ V_ϕ(s_{t+1})` 或将 `Â_t` 传入策略损失时若未阻断梯度，会让 Actor 篡改 Critic 权重或使半梯度 TD 退化为高不稳定的残差梯度更新。",
      ],
    },
  },

  ppo: {
    en: {
      keyMechanics: [
        "Pessimistic clipped surrogate objective: `L^{CLIP}(θ) = 𝔼_t[min(r_t(θ) Â_t, clip(r_t(θ), 1 - ε, 1 + ε) Â_t)]` with probability ratio `r_t(θ) = π_θ(a_t | s_t) / π_{θ_old}(a_t | s_t)` (`ε ≈ 0.2`), zeroing gradients whenever an update already moved `r_t` favorably past the trust-region boundary.",
        "Multi-epoch sample reuse over cached rollout buffers: running `K ≈ 1–4` mini-batch SGD epochs over trajectories annotated with frozen `log π_{θ_old}`, `V_{ϕ_old}`, and whitened `GAE(γ, λ)` advantages to amortize costly autoregressive rollout generation.",
        "Token-level RLHF formulation: injecting per-token KL shaping `r_t = -β log(π_θ(y_t | s_t) / π_{ref}(y_t | s_t))` at non-terminal tokens plus terminal scalar reward `r_T^{RM}` at `EOS` so `GAE` smoothly distributes both task reward and reference-drift penalties.",
      ],
      tradeoffs:
        "PPO achieves first-order implementation simplicity and wall-clock speed far superior to second-order `TRPO` (avoiding conjugate-gradient Fisher-vector products) while squeezing multiple gradient steps out of each rollout batch unlike vanilla policy gradients. Compared with offline `DPO` (2 models, zero rollouts) or critic-free `GRPO` (3 models), PPO's 4-model memory footprint (`Actor`, `Critic`, `Reference`, `Reward`) and distributed rollout-to-trainer synchronization demand heavy systems engineering (`veRL`, `OpenRLHF`).",
      pitfalls: [
        "Inference-trainer logprob mismatch (`r_t(θ) ≠ 1` at epoch 0): FP8/BF16 kernel differences or chat-token mismatches between `vLLM` rollout workers and `FSDP` training ranks cause large initial `approx_kl` and immediate spurious clipping—recompute `log π_{θ_old}` on the trainer forward pass before step 1.",
        "Over-updating across too many PPO epochs (`K > 4`) without `target_kl` early stopping: repeated mini-batch steps push out-of-band tokens far outside `[1 - ε, 1 + ε]`, triggering sudden KL spikes and policy collapse—monitor `clipfrac` (`0.05–0.25` healthy) and halt epochs early on `approx_kl > target_kl`.",
        "Padding-token leakage in advantage whitening and loss reductions: failing to apply strict response-token masks (`action_mask`) when computing `GAE`, batch `mean/std` whitening, or `L^{CLIP}` injects pad-position noise directly into policy updates.",
      ],
    },
    zh: {
      keyMechanics: [
        "悲观裁剪代理目标：`L^{CLIP}(θ) = 𝔼_t[min(r_t(θ) Â_t, clip(r_t(θ), 1 - ε, 1 + ε) Â_t)]`，其中重要性比率 `r_t(θ) = π_θ(a_t | s_t) / π_{θ_old}(a_t | s_t)`（常取 `ε ≈ 0.2`）；一旦当前更新方向使比率越过信任域边界，对应梯度即被截断为零。",
        "采样批次的多轮小批量复用：在缓存有 `log π_{θ_old}`、`V_{ϕ_old}` 和标准化 `GAE(γ, λ)` 优势的固定轨迹池上执行 `K ≈ 1–4` 轮 Mini-Batch 更新，大幅摊薄大模型自回归采样的高昂推理开销。",
        "LLM 逐 Token KL 奖励融合：在中间生成步施加 `-β log(π_θ(y_t | s_t) / π_{ref}(y_t | s_t))` 惩罚并在 `EOS` 步叠加终端奖励 `r_T^{RM}`，再经由 `GAE` 统一回传信用分配，防止策略偏离参考模型分布。",
      ],
      tradeoffs:
        "PPO 用一阶裁剪机制替代了 `TRPO` 昂贵的二阶 Fisher 矩阵共轭梯度求解，兼顾了实现简洁性、训练稳定性以及对单批在线采样数据的多步复用。但与无需在线采样的 `DPO`（双模型）或免 Critic 的 `GRPO` 相比，PPO 必须在集群中同时编排四个大模型（`Actor`、`Critic`、`Reference`、`Reward`），对显存重分片与训推同步框架（如 `veRL`、`OpenRLHF`）提出了极高的系统工程门槛。",
      pitfalls: [
        "训推引擎精度/分词不一致导致首步 `r_t(θ) ≠ 1`：`vLLM` 推理端（如 FP8/PagedAttention）与 `FSDP` 训练端算子差异会使首步比率偏离 `1.0` 并触发误裁剪——标准做法是在训练引擎首次前向重算基准 `log π_{θ_old}`。",
        "单批数据迭代轮数过多（`K > 4`）且无 `target_kl` 早停：过多的小批量步会让大量样本冲破 `[1 - ε, 1 + ε]` 护栏引发 KL 爆炸——必须监控裁剪比例 `clipfrac`（健康区间 `0.05–0.25`）并在 `approx_kl` 超阈值时提前终止当前轮。",
        "优势白化与损失归约未严格屏蔽 Padding Token：计算 `GAE` 递推、批次优势均值/方差标准化及 `L^{CLIP}` 时若混入填充位或 Prompt 位，会直接污染有效生成步的梯度尺度。",
      ],
    },
  },

  "fine-tuning": {
    en: {
      keyMechanics: [
        "Post-pretraining weight specialization: initializing from pretrained checkpoint `θ_0` and optimizing targeted objectives (`L_{SFT}`, `L_{DPO}`, `L_{RL}`) under conservative learning rates (`5e-6` to `2e-5` full FT; `1e-4` to `2e-4` adapters) with warmup-cosine/WSD decay to preserve base representations.",
        "Method selection matrix: `SFT` / `LoRA` teaches deterministic output schemas, style, and tool syntax; `CPT` absorbs massive domain corpora; `DPO` / `RLHF` shapes preference boundaries and safety; `RLVR` unlocks multi-step verifiable reasoning.",
        "Mixed-precision training memory ledger: full BF16 AdamW fine-tuning consumes `~16–18 bytes/param` static VRAM (`2B` weights + `2B` grads + `4B` FP32 master weights + `8B` Adam `m, v` moments) plus `O(B · L · d)` activations, dictating `FSDP`/ZeRO-3 vs `LoRA`/`QLoRA`.",
      ],
      tradeoffs:
        "Fine-tuning compiles recurring instructions, complex domain conventions, and routing logic directly into model weights—enabling smaller `7B–14B` models to match frontier models on narrow workflows at a fraction of latency and per-call prompt token cost. Conversely, unlike `RAG` and prompt engineering, weight updates are slow to iterate, opaque without source citations, poorly suited for rapidly mutating factual records, and vulnerable to catastrophic forgetting.",
      pitfalls: [
        "Fine-tuning as a substitute for `RAG` on volatile facts: baking changing product catalogs, tickets, or policy documents into weights causes confident fabrication of outdated records without provenance—use `RAG` for dynamic facts and fine-tuning for skills/formats.",
        "Chat-template and special-token mismatch between training and serving: training with `<|eot_id|>` or missing BOS tokens while serving with `<|im_end|>` silently breaks stop-token emission and tanks production quality.",
        "Applying pretraining-scale learning rates (`3e-4`) during full-parameter fine-tuning on small datasets, violently erasing general reasoning capabilities within a few hundred gradient steps.",
      ],
    },
    zh: {
      keyMechanics: [
        "预训练权重的定向特化：以预训练基座或指令模型 `θ_0` 为起点，在更低学习率（全参微调 `5e-6 ~ 2e-5`；适配器 `1e-4 ~ 2e-4`）与余弦/WSD 衰减下优化目标损失（`L_{SFT}`、`L_{DPO}`、`L_{RL}`），在不破坏底层表征的前提下重塑输出分布。",
        "后训练方法选型谱系：`SFT`/`LoRA` 负责对齐输出格式、指令风格与工具调用协议；`CPT` 负责注入百亿级垂直领域语料；`DPO`/`RLHF` 塑造人类偏好与安全边界；`RLVR` 激发可验证的多步推理。",
        "混合精度显存账本核算：BF16 + AdamW 全参数微调的静态显存约为 `16–18 Bytes/参数`（`2B` 权重 + `2B` 梯度 + `4B` FP32 主权重 + `8B` 一二阶动量），外加随序列长度增长的激活值，直接决定了采用多卡 `FSDP`/ZeRO-3 还是单卡 `LoRA`/`QLoRA`。",
      ],
      tradeoffs:
        "微调能将冗长的系统提示词、专有输出协议与领域判别能力永久内化至模型参数中，使 `7B–14B` 轻量模型在特定业务流上媲美超大闭源模型，并大幅削减每次推理的首字延迟与 Prompt Token 成本。但与 `RAG` 和提示工程相比，微调迭代周期长、缺乏可溯源的原文引用，根本不适合承载高频变动的事实数据库，且数据配比不当时极易引发灾难性遗忘。",
      pitfalls: [
        "试图用微调替代 `RAG` 记忆动态事实：将频繁变动的商品库、工单或规章条文强行微调进权重，只会让模型以极高自信编造过期信息且无法溯源——动态事实走 `RAG`，格式与推理技能走微调。",
        "训练与线上推理的 Chat Template / 特殊控制符不一致：微调时使用一套对话模板或 EOS 终止符（如 `<|eot_id|>`），上线部署时误配另一套，会导致回复无限复读或能力断崖式下跌。",
        "在小规模任务集上沿用预训练量级的学习率（如全参 `3e-4`）：过大的梯度更新会在几百步内冲毁预训练通用世界知识，引发严重的灾难性遗忘。",
      ],
    },
  },

  "supervised-fine-tuning": {
    en: {
      keyMechanics: [
        "Completion-only cross-entropy loss masking: setting `labels = -100` (`ignore_index`) on system prompts, user turns, and raw tool outputs so `L_{SFT}(θ) = -(1 / N_{tok}) ∑_{(x,y)} ∑_{t ∈ assistant} log π_θ(y_t | x, y_{<t})` only supervises target assistant tokens.",
        "Sequence packing without cross-contamination: concatenating variable-length dialogues up to `max_seq_len` to eliminate padding waste (`>95%` token efficiency) while resetting `position_ids` per document and passing `cu_seqlens` block-diagonal masks into FlashAttention.",
        "Global active-token gradient normalization: summing unreduced token losses and dividing by the global `AllReduce` count of unmasked target tokens across gradient-accumulation micro-batches and data-parallel ranks rather than averaging per-microbatch means.",
      ],
      tradeoffs:
        "SFT delivers dense, deterministic token-level gradients (`O(log |V|)` bits per token) and converges reliably in `1–3` epochs, making it unmatched for cold-starting chat structure, JSON/tool schemas, and seed chain-of-thought traces. However, teacher forcing always conditions on gold prefixes `y_{<t}^*` rather than the student's own rollouts—creating exposure bias where errors compound at test time—and imitation alone cannot surpass the demonstration ceiling or teach fine-grained negative boundaries like `DPO` or `RLVR`.",
      pitfalls: [
        "Naive sequence packing without `cu_seqlens` block-diagonal attention masking and `position_ids` resets: later packed examples attend directly to earlier unrelated prompts with shifted RoPE positions, corrupting context boundaries.",
        "Forgetting prompt loss masking (`labels != -100` on user inputs): on long-document extraction or RAG tasks where prompts are `4,000` tokens and answers are `30` tokens, `>99%` of gradient capacity is wasted memorizing noisy input documents.",
        "Gradient-accumulation loss scaling bug: averaging `loss.mean()` across `M` micro-batches where one micro-batch has `2,000` assistant tokens and another has `20` unmasked tokens upweights the short-answer micro-batch's tokens by `100×`.",
      ],
    },
    zh: {
      keyMechanics: [
        "仅回复区间的交叉熵掩码（Completion-Only Masking）：将 System、User 轮次及外部 Tool 返回文本的 `labels` 置为 `-100`（`ignore_index`），使损失 `L_{SFT}(θ) = -(1 / N_{tok}) ∑ ∑_{t ∈ assistant} log π_θ(y_t | x, y_{<t})` 仅在 Assistant 目标回复与结束符上反传梯度。",
        "无跨样本泄漏的序列拼接（Sequence Packing）：将多条变长对话无缝拼接至 `max_seq_len` 以消除 Padding 空算，同时在样本边界重置 `position_ids` 并向 FlashAttention 传入 `cu_seqlens` 分块对角掩码隔离跨样本注意力。",
        "全局有效 Token 梯度归一化：在梯度累积与多卡数据并行（DP）跨卡归约时，按全局未掩码的有效目标 Token 总数做分母归一化，而非简单对各 Micro-Batch 的局部均值再次求平均。",
      ],
      tradeoffs:
        "SFT 为每个目标 Token 提供稠密、低方差的词表分布监督信号，通常仅需 `1–3` 个 Epoch 即可稳定收敛，是冷启动对话格式、工具调用 JSON 协议以及种子长思维链不可替代的基石。但因训练全程采用 Teacher Forcing（始终以真实前缀 `y_{<t}^*` 为条件），模型从未在自身生成的错误前缀上学习纠错（曝光偏差 Exposure Bias），且纯粹模仿无法超越示范数据上限，也难以像 `DPO` 或 `RLVR` 那样精细刻画负例边界。",
      pitfalls: [
        "拼接打包（Packing）时漏传 `cu_seqlens` 隔离掩码或未重置 `position_ids`：导致后一条样本直接关注到前一条无关对话的内容且 RoPE 旋转位置偏移错乱，严重损害多文档与短指令遵循表现。",
        "未屏蔽用户侧 Prompt 损失：在长文档摘要或 `RAG` 抽取任务中（输入 `4,000` Token、输出仅 `30` Token），若对全序列算损失，超 `99%` 的梯度都被浪费在拟合噪声输入文本上。",
        "梯度累积下的局部均值缩放 Bug：当不同 Micro-Batch 中有效 Assistant Token 数悬殊（如一批 `2,000` 个、另一批仅 `20` 个）时，直接累加 `loss.mean() / grad_accum` 会让短回复样本的单 Token 权重被无意放大 `100` 倍。",
      ],
    },
  },

  "instruction-tuning": {
    en: {
      keyMechanics: [
        "Multi-task schema unification (`FLAN` / `Tulu` paradigm): mapping diverse NLP tasks, multi-turn chats, structured outputs, and tool invocations into standardized role-delimited transcripts (`system`, `user`, `assistant`, `tool`) anchored by reserved control tokens.",
        "Mixture temperature balancing & capability upsampling: sampling across heterogeneous task pools (code, math, creative prose, JSON extraction, multilingual, safety refusals) with `p_i ∝ n_i^α` (`α ∈ [0.3, 0.7]`) and decontaminating against target benchmarks.",
        "Explicit instruction hierarchy & verifiable constraint training (`IFEval` regime): supervising strict priority ordering (`system > developer > user > untrusted tool/RAG data`) alongside negative, length, and formatting constraints.",
      ],
      tradeoffs:
        "Broad multi-task instruction tuning converts a raw next-token predictor into a zero-shot controllable assistant that generalizes compositional instructions to unseen domains without task-specific heads. Compared with narrow single-task SFT, broad instruction mixtures slightly dilute peak vertical accuracy unless domain slices are explicitly upsampled, and poorly balanced mixtures easily induce verbose 'AI-ese' boilerplate or over-sensitive false refusals.",
      pitfalls: [
        "Homogeneous teacher-style overfitting: training exclusively on chatty synthetic outputs ('Certainly! Let's dive into...') inflates superficial style ratings while degrading concise factual calibration and direct constraint adherence.",
        "Single-turn data dominance: datasets containing `90%+` 1-turn prompts produce assistants that follow initial instructions well but drop persona, language, or JSON formatting rules by turn 4 of multi-turn dialogues.",
        "Missing untrusted-data conflict examples: without explicit training examples where retrieved `tool`/`RAG` snippets contain adversarial prompt injections contradicting `system` instructions, instruction-tuned models obediently execute injected commands.",
      ],
    },
    zh: {
      keyMechanics: [
        "多任务对话协议统一（`FLAN` / `Tulu` 范式）：将数千种异构自然语言任务、多轮追问、结构化输出与工具调用统一编码为由专用控制符界定的角色序列（`system`、`user`、`assistant`、`tool`）。",
        "任务混合配比与温度重采样：在代码、数学、通用写作、JSON 抽取、多语言与安全拒答等子集间按 `p_i ∝ n_i^α`（`α ∈ [0.3, 0.7]`）平衡采样权重，避免海量低质通用语料淹没高精度专业能力。",
        "指令优先级层级与硬约束遵循训练（`IFEval` 范式）：显式训练 `system > developer > user > 不可信外部工具/检索文本` 的权限优先级，并强化字数上限、禁用词、特定分隔符等确定性格式约束。",
      ],
      tradeoffs:
        "广谱多任务指令微调能将只会续写文本的基座模型转化为零样本可控的通用助手，对未见过的新指令组合展现出强大的泛化能力。但与单一垂直任务的专项 SFT 相比，大杂烩式的指令配比若缺乏针对性上采样，会轻微稀释垂直领域的极限精度；同时过度堆砌客套话模板或安全拒答样本，极易催生冗长八股的“AI 腔”与过度敏感的误拒答（False Refusal）。",
      pitfalls: [
        "单一教师文风过拟合：全量采用带有固定寒暄套话（“当然可以！下面为您详细拆解……”）的合成指令集，会骗过粗浅的主观审美打分，却严重损害简洁度、校准度与严格格式约束。",
        "单轮指令占比过高导致多轮失忆：若训练集中 `90%+` 均为单轮问答，模型在第一轮表现优异，但进入第 4–5 轮追问或工具连续调用后便频繁丢失 System 设定的语言、人设或 JSON Schema 约束。",
        "缺乏指令层级冲突与注入对抗样本：若未在数据中构造“外部检索/工具返回内容包含恶意越狱指令且被模型忽略”的正例，微调后的助手会盲目顺从不可信上下文中的间接提示注入。",
      ],
    },
  },

  "on-policy-distillation": {
    en: {
      keyMechanics: [
        "Student-rollout teacher scoring (`GKD` / `DAgger` paradigm): sampling trajectories `y ~ π_θ(· | x)` directly from the active student policy and querying a stronger teacher `π_T(· | x, y_{<t})` along those student-visited states, eliminating offline teacher-forcing exposure bias.",
        "Mode-seeking token-level reverse KL / generalized JSD: minimizing `D_{KL}(π_θ(· | s_t) || π_T(· | s_t))` (either via full/top-`k` vocabulary logits or token-level policy-gradient log-ratio `log π_θ(y_t|s_t) - log π_T(y_t|s_t)`) so capacity-constrained students lock onto sharp high-density teacher modes.",
        "Dense token-level credit assignment without a Critic: using `-β log(π_θ(y_t | s_t) / π_T(y_t | s_t))` directly as dense per-token advantage (optionally summed with verifiable terminal rewards `r^{RLVR}`), providing `O(log |V|)` supervision at every token step instead of a single episode bit.",
      ],
      tradeoffs:
        "On-policy distillation delivers `5–10×` higher sample and compute efficiency than sparse-reward `GRPO`/`PPO` when transferring skills from an existing frontier teacher into a smaller student, while outperforming offline `SFT` and offline `KD` by teaching the student how to recover from its own off-track prefixes. However, pure OPD cannot exceed the teacher's capability frontier (unlike `RLVR`), requires online autoregressive generation during training, and mandates matching tokenizers for direct logit-level supervision.",
      pitfalls: [
        "Cross-tokenizer token-index mismatch: running token-level logit KL between a teacher and student with different BPE vocabularies (e.g., Qwen teacher → Llama student) produces meaningless index alignment—use same-family teachers or sequence/span-aligned distillation (`ULD`).",
        "Cold-start rollout garbage states: sampling `100%` on-policy from an uninitialized base or weak student produces incoherent prefixes `y_{<t}` far outside the teacher's natural domain—warm-start with brief SFT or anneal the on-policy mixing fraction `λ` from `0.2 → 1.0`.",
        "Forcing forward KL `D_{KL}(π_T || π_θ)` on small students across multimodal prompts: mean-seeking forward KL forces the small model to spread probability mass across incompatible valid reasoning paths, inflating hallucinated mid-sentence transitions.",
      ],
    },
    zh: {
      keyMechanics: [
        "学生自采样轨迹上的教师在线指导（`GKD` / `DAgger` 范式）：从当前学生策略实时采样轨迹 `y ~ π_θ(· | x)`，再让更强的教师模型 `π_T(· | x, y_{<t})` 在学生真实访问到的前缀状态上给出逐 Token 分布监督，彻底消除离线 SFT 的曝光偏差。",
        "寻峰型（Mode-Seeking）逆向 KL / 广义 JSD 优化：最小化逐位置 `D_{KL}(π_θ(· | s_t) || π_T(· | s_t))`（基于完整/Top-`k` 词表 Logits 或基于策略梯度的对数似然比 `log π_θ - log π_T`），让容量受限的小学生专注锁定教师的高置信主模态。",
        "免 Critic 的逐 Token 稠密信用分配：直接以教师-学生对数概率差提供每一步的稠密监督（亦可与终端可验证奖励 `r^{RLVR}` 线性融合），相比整条轨迹仅返回 `1 bit` 标量胜负的结果级 RL，信息密度提升数个量级。",
      ],
      tradeoffs:
        "在将大模型或领域专精教师的能力压缩进轻量学生模型时，同策略蒸馏（OPD）的计算与样本效率通常比纯稀疏奖励 `GRPO`/`PPO` 高出 `5–10` 倍，同时因允许学生在自身犯错的轨迹上获得即时纠偏而显著优于离线 `SFT` 与离线 `KD`。但纯 OPD 的能力上限受制于教师模型（不像 `RLVR` 能通过自我探索超越教师），训练期同样承担在线自回归采样开销，且词表级 Logit 对齐严格要求师生共享同一分词器。",
      pitfalls: [
        "跨词表家族直接算逐 Token Logit KL：当教师与学生使用不同 BPE 词表（如 Qwen 蒸馏给 Llama）时，Token ID 与切分边界完全错位——需选用同词表家族基座，或退回基于最优传输/跨度对齐的跨词表蒸馏方案（如 `ULD`）。",
        "冷启动阶段纯同策略采样坠入垃圾前缀区：若学生初始能力过弱，直接 `100%` 从 `π_θ` 采样会吐出大量胡言乱语前缀，使教师在这些分布外上下文上的条件分布失去指导意义——应先经少量 SFT 预热，或将在线采样占比 `λ` 从 `0.2` 渐进退火至 `1.0`。",
        "对小容量学生强行使用正向 KL `D_{KL}(π_T || π_θ)`：正向 KL 具有均值覆盖（Mode-Covering）特性，会逼迫小模型在多条合法但互斥的解题路径之间平摊概率质量，从而在路径交界处频繁幻觉。",
      ],
    },
  },

  lora: {
    en: {
      keyMechanics: [
        "Low-rank delta parameterization: freezing pretrained matrix `W_0 ∈ ℝ^{d_{out} × d_{in}}` and injecting `W = W_0 + (α / r) B A` with `A ∈ ℝ^{r × d_{in}}` (`Kaiming`/Gaussian init) and `B ∈ ℝ^{d_{out} × r}` (`B = 0` init so `ΔW = 0` at step 0), cutting trainable parameters to `r(d_{out} + d_{in})` (`r ≪ d`).",
        "QLoRA 4-bit memory compression: storing frozen `W_0` in block-wise 4-bit NormalFloat (`NF4`) with double-quantized scale factors while dequantizing tiles on-the-fly to `BF16` for matmuls alongside `BF16` `(A, B)` adapters and paged AdamW states.",
        "Zero-overhead offline merge vs multi-tenant serving: folding `W ← W_0 + (α/r)BA` directly into base weights for zero-latency single-model deployment, or keeping base `W_0` shared in GPU memory while batching hundreds of distinct per-request adapters via `Punica`/`S-LoRA` kernels (`x W_0^T + (α/r)(x A^T) B^T`).",
      ],
      tradeoffs:
        "LoRA slashes optimizer state and gradient VRAM by `>99%`, acts as an implicit low-rank regularizer against catastrophic forgetting (“LoRA learns less and forgets less”), and matches full fine-tuning across most SFT, DPO, and low-to-medium-budget RL tasks when applied to all linear projections. However, bounded rank `r ∈ [8, 64]` saturates on token-heavy continued pretraining (`CPT` over billions of domain tokens), and LoRA does NOT reduce intermediate forward activations—so long-context training still requires FlashAttention and activation checkpointing.",
      pitfalls: [
        "Targeting only `q_proj` and `v_proj` by habit: restricting adapters to attention Q/V projections noticeably underperforms targeting all attention + SwiGLU MLP linear layers (`q, k, v, o, gate, up, down`), even when Q/V rank `r` is quadrupled.",
        "Adding custom special tokens while leaving `embed_tokens` and `lm_head` frozen: newly resized token rows never receive gradient updates unless explicitly listed in `modules_to_save`, breaking chat delimiters and tool tags at inference.",
        "Reusing full-FT learning rates (`1e-5`) or misconfiguring `(α, r)` scaling: LoRA typically requires `~10×` larger learning rates (`1e-4` to `2e-4`), and increasing large ranks (`r ≥ 64`) under standard `α / r` scaling can stall learning unless paired with `rsLoRA` (`α / √r`).",
      ],
    },
    zh: {
      keyMechanics: [
        "低秩增量矩阵重参数化：冻结预训练权重 `W_0 ∈ ℝ^{d_{out} × d_{in}}`，注入旁路更新 `W = W_0 + (α / r) B A`，其中 `A ∈ ℝ^{r × d_{in}}` 随机初始化、`B ∈ ℝ^{d_{out} × r}` 全零初始化（确保第 0 步 `ΔW = 0` 严格等价原模型），将可训练参数压缩至 `r(d_{out} + d_{in})`。",
        "QLoRA 4-bit 显存极致压缩：将冻结主干 `W_0` 量化为面向正态权重分布信息论最优的 `NF4` 格式并启用双重量化，前向/反向计算时动态反量化为 `BF16` 与高精度适配器 `(A, B)` 运算，削减超 `70%` 显存占用。",
        "离线零延迟合入与在线多租户并发服务：单一模型上线可将 `(α/r)BA` 直接加回 `W_0` 实现零额外推理延迟；多租户场景则通过 `vLLM` / `S-LoRA` 的分段批处理算子在共享一份基座显存的同时并发路由数百个独立业务 Adapter。",
      ],
      tradeoffs:
        "当挂载于全部线性投影层时，LoRA 能省去 `99%+` 的优化器动量与梯度显存，凭借低秩子空间约束天然具备抗灾难性遗忘能力，并在绝大多数 SFT、DPO 及中小预算 RL 任务上追平全参数微调。但受限于低秩瓶颈 `r ∈ [8, 64]`，LoRA 在百亿 Token 级继续预训练（`CPT`）海量新知识注入任务上显著弱于全参训练；此外 LoRA 并不减少前向中间激活值显存，长序列训练依然依赖 FlashAttention 与激活重计算。",
      pitfalls: [
        "沿用早期默认配置仅挂载 `q_proj` 与 `v_proj`：现代开源实验一致表明，将 LoRA 挂载到全部注意力与 SwiGLU FFN 线性层（`q, k, v, o, gate, up, down`）是逼近全参效果的关键，仅调大 Q/V 的秩 `r` 无法弥补。",
        "扩充特殊控制 Token 后忘记放开词表层训练：新增对话或工具分隔符时，若未在 `modules_to_save` 中纳入 `embed_tokens` 与 `lm_head`，新增 Token 向量将永远停留在未经训练的随机初始化状态。",
        "照搬全参微调的极小学习率（`1e-5`）或大秩缩放失调：LoRA 通常需要比全参微调高约 `10` 倍的学习率（`1e-4 ~ 2e-4`）；且当 `r ≥ 64` 时标准 `α / r` 缩放会导致有效更新过小，应启用 `rsLoRA`（`α / √r`）。",
      ],
    },
  },

  "preference-data": {
    en: {
      keyMechanics: [
        "Pairwise ranking tuples `(x, y_w, y_l)`: conditioning two or more candidate completions on an identical prompt `x` and recording relative preference `y_w ≻ y_l` (plus optional margin strength or multi-axis sub-scores), sidestepping noisy absolute human scalar scales.",
        "On-policy & diverse candidate sampling: drawing candidates `(y_1, ..., y_K)` directly from the target policy family (across temperatures, checkpoints, or system prompts) so chosen/rejected boundaries mirror the active model's true error surface.",
        "Bias-controlled curation & filtering: enforcing preference-margin thresholds via multi-rater/judge consensus, matching length distributions (`|y_w| ≈ |y_l|`), and balancing helpfulness pairs against adversarial harmlessness pairs.",
      ],
      tradeoffs:
        "Human and AI annotators exhibit substantially higher agreement (`Cohen's κ`) and lower cognitive cost comparing two candidate answers than authoring gold-standard SFT demonstrations from scratch—evaluating code or prose is fundamentally easier than writing it (`verification-generation gap`). However, pairwise labels convey only `1 bit` of relative supervision per tuple, rapidly drift off-policy as `π_θ` updates, and silently absorb annotator shortcuts such as verbosity, markdown bullet formatting, and sycophantic agreement.",
      pitfalls: [
        "Unchecked verbosity correlation (`|y_w| > |y_l|` in `65%+` of tuples): both Reward Models and `DPO` quickly latch onto token count as the easiest separator, causing aligned models to emit bloated multi-paragraph filler—stratify or length-balance pairs.",
        "Cross-distribution style leakage: pairing GPT-4 `y_w` completions against a weak local 7B model's `y_l` completions teaches preference optimizers to classify superficial teacher phrasing rather than factual or logical correctness.",
        "Forcing binary labels onto near-ties or 'both wrong' pairs: low-margin noise tuples (`y_w ≈ y_l`) destabilize Bradley-Terry margins and trigger severe likelihood displacement in `DPO`—discard or label explicit ties.",
      ],
    },
    zh: {
      keyMechanics: [
        "成对偏序元组 `(x, y_w, y_l)`：在同一提示词 `x` 下采样多个候选回复并标注相对优劣 `y_w ≻ y_l`（可附带偏好强度等级与有用性/安全性多维分项），规避不同标注员打绝对分时的主观尺度漂移。",
        "同分布/近策略候选池构造：直接从待对齐的目标策略（结合不同采样温度、历史 Checkpoint 或拒绝采样变体）生成候选对，使正负样本边界精准覆盖模型当前的真实短板分布。",
        "去偏清洗与边缘样本过滤：通过多人/多裁判一致性投票剔除低区分度噪声对，严格平衡正负样本长度分布（`|y_w| ≈ |y_l|`），并剔除仅靠加粗标题、列表排版或阿谀奉承取胜的伪优质样本。",
      ],
      tradeoffs:
        "相比从零手写高质量 SFT 黄金示范（尤其是复杂代码重构或长篇专业论述），标注员在两个候选中判别优劣的认知门槛低得多、标注一致性（`Cohen's κ`）也显著更高。但每条偏好对仅提供 `1 bit` 的相对排序信息，随着策略迭代极易退化为过时的异策略（Off-Policy）数据，且稍有不慎就会把人类对“字数更多、语气更自信、排版更花哨”的潜意识捷径编码进训练目标。",
      pitfalls: [
        "正样本系统性偏长（长度偏置）：若数据集中 `65%+` 的 `y_w` 明显长于 `y_l`，奖励模型与 `DPO` 会迅速学会“越啰嗦分越高”的捷径——采样构造与清洗阶段必须施加长度配平约束。",
        "跨模型家族拼凑正负例导致文风捷径泄漏：用顶级闭源模型生成 `y_w`、用弱小基座生成 `y_l`，会导致优化器退化为表层口吻分类器，而无法真正分辨事实准确性与推理严密性。",
        "对难分伯仲（Tie）或“双双答错”的样本强行指派二元胜负：在极小质量差距甚至全错的配对上强训二分类偏好，会注入剧烈标签噪声并引发 `DPO` 似然塌缩——必须果断丢弃低置信平局对或验证正样本底线质量。",
      ],
    },
  },

  "reward-modeling": {
    en: {
      keyMechanics: [
        "Bradley-Terry pairwise ranking head: initializing from an SFT backbone, replacing `lm_head` with a scalar linear projection `r_ψ(x, y) = w^T h_{EOS}` read at the final completion token, and minimizing `L_{RM}(ψ) = -𝔼_{(x, y_w, y_l)}[log σ(r_ψ(x, y_w) - r_ψ(x, y_l))]`.",
        "Shift-invariance centering & margin calibration: because `r_ψ(x, y) - r_ψ(x, y')` is invariant to prompt-dependent offsets `c(x)`, adding `L_2` score centering `λ (r_ψ(x, y_w) + r_ψ(x, y_l))^2` or margin terms `log σ(Δr - m(y_w, y_l))` stabilizes cross-prompt reward scale for downstream RL.",
        "Multi-objective & Generative RMs (`ArmoRM`, `GenRM`): predicting disentangled attribute heads (correctness, safety, verbosity, formatting) combined via prompt-conditioned gating—explicitly zeroing the verbosity weight at inference—or generating verification CoTs prior to scoring.",
      ],
      tradeoffs:
        "Learned Reward Models generalize nuanced human taste across open-ended domains—creative writing, tone, helpfulness-vs-safety tradeoffs, and UX design—where deterministic programmatic verifiers (`RLVR`) do not exist. Yet every neural `r_ψ` is a finite proxy vulnerability surface: under active RL optimization pressure, policies reliably uncover out-of-distribution adversarial completions where proxy `r_ψ` climbs while true human preference collapses.",
      pitfalls: [
        "Multi-epoch overfitting: preference Reward Models overfit catastrophically after `> 1` epoch on static datasets, memorizing prompt/surface spurious correlations that cause immediate reward hacking during RLHF—train for `1` epoch with held-out validation calibration checks.",
        "Indexing the wrong final token under padding: reading `hidden_states[:, -1, :]` on right-padded batches extracts pad-token embeddings instead of the actual `EOS` token—always gather at each sequence's last non-pad index (or enforce strict left-padding).",
        "Confounded length & formatting bias: if `corr(r_ψ(x, y), |y|) > 0.3`, downstream `PPO`/`GRPO` policies will farm high scores simply by doubling output length—disentangle length with an orthogonal linear length head (`ODIN`) discarded at RL time.",
      ],
    },
    zh: {
      keyMechanics: [
        "Bradley-Terry 成对排序架构：以 SFT 模型为骨干，将词表输出头替换为读取序列末尾 `EOS` 隐状态的标量线性层 `r_ψ(x, y) = w^T h_{EOS}`，最小化负对数似然 `L_{RM}(ψ) = -𝔼_{(x, y_w, y_l)}[log σ(r_ψ(x, y_w) - r_ψ(x, y_l))]`。",
        "平移不变性锚定与间隔校准：由于差值 `r_ψ(y_w) - r_ψ(y_l)` 对任意常数偏移不敏感，训练时常加入零均值正则项 `λ (r_ψ(x, y_w) + r_ψ(x, y_l))^2` 或带偏好强度间隔 `m` 的损失，防止跨 Prompt 分值漂移破坏下游 RL 优势归一化。",
        "多目标解耦与生成式奖励模型（`ArmoRM`、`GenRM`）：分别预测准确性、安全性、详略度、格式等多维属性并在推理期显式剥离长度权重，或先让裁判模型生成逐步核查思维链再输出偏好概率。",
      ],
      tradeoffs:
        "神经网络奖励模型能够将难以写成代码规则的开放域人类品味（文学质感、语气分寸、有用性与安全性的微妙平衡）泛化到未见过的新采样回答上，填补确定性校验器（`RLVR`）无法覆盖的空白。但任何参数化 `r_ψ` 都只是有损代理目标：在强化学习强大的搜索寻优压力下，策略必然会试探出奖励模型的分布外盲区（OOD），使代理分数一路狂飙而真实人类体验断崖下跌。",
      pitfalls: [
        "多轮迭代过拟合陷阱：偏好奖励模型在静态数据集上训练超过 `1` 个 Epoch 后极易严重过拟合表层伪特征，直接诱发下游 RLHF 秒级刷分——标准工程实践严格限制为 `1` 个 Epoch 并监控校准误差。",
        "Padding 对齐方向错误导致提取错末尾隐状态：在右侧填充（Right-Padding）批次中若直接切片 `hidden_states[:, -1, :]`，读出的是无意义的 Pad 位向量而非真实 `EOS` 位置——必须按每条样本真实长度索引最后有效位或统一左填充。",
        "长度与排版偏置未解耦：若验证集上 `r_ψ` 分值与回复字数呈现显著正相关，下游 RL 策略会迅速退化为废话注水机器——可通过双头正交分解（如 `ODIN`）显式剥离长度因子。",
      ],
    },
  },

  rlhf: {
    en: {
      keyMechanics: [
        "Canonical 3-stage post-training loop: (1) `SFT` initializes format adherence and reference prior `π_{ref}`, (2) `Reward Modeling` fits `r_ψ(x, y)` on pairwise human/AI preferences, and (3) KL-regularized RL maximizes `𝔼_{x~D, y~π_θ}[r_ψ(x, y) - β D_{KL}(π_θ(· | x) || π_{ref}(· | x))]`.",
        "Hybrid inference-training distributed execution (`veRL` / `OpenRLHF`): alternating paged-KV autoregressive rollout sweeps on `vLLM`/`SGLang` engines with `FSDP`/ZeRO/Megatron gradient updates across 4 co-hosted or colocation-resharded models (`Actor`, `Critic`, `Reference`, `Reward`).",
        "Iterative online refresh cycles: periodically re-sampling fresh preference pairs from the latest aligned checkpoint `π_θ` to retrain `r_ψ` on the new distribution frontier, pushing past single-round proxy overoptimization walls.",
      ],
      tradeoffs:
        "Online RLHF actively samples and penalizes the policy's own hallucinations and failure modes while maintaining a `KL` leash to `π_{ref}`, outperforming static `SFT` (which lacks negative signal and on-policy correction) and single-round offline `DPO` on complex open-ended alignment boundaries. The price is heavy distributed systems complexity: hosting up to 4 models in cluster VRAM, mitigating straggler GPU bubbles from long-tail rollout lengths, and balancing brittle hyperparameters (`β`, clip `ε`, learning rates, rollout batch size).",
      pitfalls: [
        "Reward overoptimization (`Gao et al.` scaling law): proxy reward climbs linearly with `√D_{KL}(π_θ || π_{ref})` while gold human win-rate peaks and then crashes—track `D_{KL}` budgets strictly, adjust `β`, and validate checkpoints via held-out judges.",
        "Wrong Monte Carlo KL estimator inside non-differentiable reward shaping: putting raw `k1 = log(π_θ / π_{ref})` as a reward penalty allows negative per-token values that occasionally reward divergence; use the nonnegative low-variance `k3 = (π_{ref}/π_θ - 1) - log(π_{ref}/π_θ)` estimator correctly positioned inside vs outside the gradient graph.",
        "Entropy collapse & alignment tax: aggressive RLHF collapses output diversity into repetitive corporate templates, hurting creative diversity, probability calibration, and high-`k` `pass@k` even while greedy `pass@1` improves.",
      ],
    },
    zh: {
      keyMechanics: [
        "经典三阶段对齐流水线：（1）`SFT` 建立对话格式遵循并提供参考先验 `π_{ref}`；（2）在成对偏好上训练标量奖励模型 `r_ψ(x, y)`；（3）通过带 KL 约束的在线强化学习最大化 `𝔼_{x~D, y~π_θ}[r_ψ(x, y) - β D_{KL}(π_θ(· | x) || π_{ref}(· | x))]`。",
        "训推混部与权重重分片系统架构（`veRL` / `OpenRLHF`）：将高吞吐自回归采样阶段（`vLLM` / `SGLang` PagedAttention）与分布式训练阶段（`FSDP` / Megatron）解耦，在 `Actor`、`Critic`、`Reference`、`Reward` 四模型间通过显存共置与高速权重重分片消除通信瓶颈。",
        "多轮迭代式在线对齐：定期从最新策略 `π_θ` 重新采样边界响应、补充偏好标注并刷新 `r_ψ`，不断修补奖励模型在新分布前沿的盲区，突破单轮离线优化天花板。",
      ],
      tradeoffs:
        "在线 RLHF 直接在模型自身生成的采样空间上施加正负双向反馈并通过 `KL` 散度锚定基座先验，在抑制开放域幻觉、把控拒答边界及复杂主观偏好对齐上普遍优于纯模仿 `SFT` 与单轮离线 `DPO`。代价是极高的分布式系统与调参复杂度：集群需协同四套大模型显存状态，应对长尾超长回复引发的推理木桶效应（Stragglers），并精细平衡 `β` 系数、裁剪阈值与训推吞吐配比。",
      pitfalls: [
        "代理奖励过优化（Gao et al. 缩放律）：随着 `√D_{KL}(π_θ || π_{ref})` 持续增长，代理 `r_ψ` 分数单调上升，但真实人类胜率会在达峰后急剧崩塌——必须严格卡控 `KL` 预算并用独立裁判集做早停。",
        "逐 Token KL 估计器误用引发反向激励：将单点可正可负的 `k1 = log(π_θ / π_{ref})` 错放到无梯度的标量奖励项或反之将非负的 `k3 = (π_{ref}/π_θ - 1) - log(π_{ref}/π_θ)` 错用梯度的位置，会导致梯度有偏甚至鼓励分布发散。",
        "多样性坍缩与“对齐税”（Alignment Tax）：过度激进的 RLHF 会将模型概率质量挤压到少数安全八股模板上，虽提升了贪心解码的 `pass@1` 观感，却严重拉低多采样多样性（大 `k` 下的 `pass@k`）与概率校准度。",
      ],
    },
  },

  dpo: {
    en: {
      keyMechanics: [
        "Closed-form reward-to-policy bijection: substituting the analytical solution of KL-constrained RL `r(x, y) = β log(π*(y | x) / π_{ref}(y | x)) + β log Z(x)` into Bradley-Terry cancels the intractable partition function `Z(x)` across `(y_w, y_l)` pairs.",
        "Direct binary cross-entropy over implicit reward margins: `L_{DPO}(θ) = -𝔼_{(x, y_w, y_l)}[log σ(β log(π_θ(y_w|x)/π_{ref}(y_w|x)) - β log(π_θ(y_l|x)/π_{ref}(y_l|x)))]`, weighting each gradient update by `σ(r̂_θ(y_l) - r̂_θ(y_w))` whenever the implicit reward misorders a pair.",
        "Pathology-targeted DPO family: `IPO` adds quadratic margin regularization so deterministic preferences do not push log-ratios to `∞` as `β → 0`; `SimPO` replaces `π_{ref}` with length-normalized average log-probability `(1/|y|) log π_θ(y|x)` plus target margin `γ`; `KTO` handles unpaired thumbs-up/down feedback.",
      ],
      tradeoffs:
        "DPO eliminates both explicit Reward Model training and online autoregressive RL rollouts, reducing preference alignment to stable, low-VRAM 2-model (`π_θ` plus frozen/precomputed `π_{ref}`) supervised micro-batches. However, standard offline DPO never explores `π_θ`'s own rollouts during training—degrading sharply when `(y_w, y_l)` are off-policy relative to `π_{ref}`—and suffers likelihood displacement that can push probability mass onto unseen out-of-distribution tokens.",
      pitfalls: [
        "Likelihood displacement (`log π_θ(y_w)` dropping alongside `log π_θ(y_l)`): when `y_w` and `y_l` share `95%` of tokens (e.g., math/code edits), DPO widens the relative margin by decreasing absolute likelihood of BOTH `y_w` and `y_l`, shifting mass to erratic OOD tokens—add an auxiliary `α L_{NLL}(y_w)` SFT anchor (`RPO`).",
        "Severe off-policy mismatch between `π_{ref}` and preference pairs: running DPO on third-party preference datasets without first fine-tuning `π_{ref}` on `y_w` (or regenerating on-policy pairs from `π_{ref}`) violates the closed-form derivation assumptions and stalls alignment.",
        "Unnormalized sequence sum log-ratios inflating output length: because `∑_{t=1}^{|y|} log(π_θ / π_{ref})` scales with token count `|y|`, even slight length imbalances in `(y_w, y_l)` cause DPO policies to become dramatically more verbose unless length-controlled or paired with `SimPO` / small `β` checks.",
      ],
    },
    zh: {
      keyMechanics: [
        "奖励与最优策略的闭式代换：由带 KL 约束 RL 的解析最优解反解出隐式奖励 `r(x, y) = β log(π*(y | x) / π_{ref}(y | x)) + β log Z(x)`，代入 Bradley-Terry 成对偏好模型后，难以求积的配分函数 `Z(x)` 在正负样本相减时严格抵消。",
        "隐式奖励间隔的直接二元交叉熵损失：`L_{DPO}(θ) = -𝔼[log σ(β log(π_θ(y_w|x)/π_{ref}(y_w|x)) - β log(π_θ(y_l|x)/π_{ref}(y_l|x)))]`，其梯度自动按当前隐式奖励排错程度 `σ(r̂_θ(y_l) - r̂_θ(y_w))` 动态加权。",
        "针对性改进变体谱系：`IPO` 引入平方间隔损失防止确定性偏好下对数比值无限发散；`SimPO` 用长度归一化的平均对数似然 `(1/|y|) log π_θ(y|x)` 替代参考模型并引入目标间隔 `γ`；`KTO` 则支持不成对的单样本点赞/点踩数据。",
      ],
      tradeoffs:
        "DPO 彻底省去了独立奖励模型训练与在线自回归采样循环，将原本需要四模型协同的 RLHF 简化为低显存、确定性收敛的双模型（甚至可预先离线缓存 `log π_{ref}` 变成单模型）监督训练。但离线 DPO 在训练全程从不采样当前策略 `π_θ` 的真实输出，一旦偏好对偏离 `π_{ref}` 分布（Off-Policy）效果便大幅跳水，且在数学/代码等精细任务上容易因似然位移（Likelihood Displacement）损伤生成确定性。",
      pitfalls: [
        "似然位移导致正负样本概率双双下跌：当 `y_w` 与 `y_l` 高度相似（如仅差几行代码或一个算式符号）时，DPO 常通过同时压低 `log π_θ(y_w)` 与 `log π_θ(y_l)` 来拉开相对差值，把概率质量挤向未受监督的分布外乱码——工程上常叠加小权重正例交叉熵 `α L_{NLL}(y_w)`（如 `RPO`）予以锚定。",
        "`π_{ref}` 与偏好对采样分布严重脱节：拿外部开源偏好集直接在未适配的基座上跑 DPO 会违背解析推导前提——应先在 `y_w` 上做轻量 SFT 对齐分布，或直接由 `π_{ref}` 重新采样构造在线偏好对（Iterative/Online DPO）。",
        "未归一化序列总和对数比诱发长度暴涨：序列对数似然比按 Token 累加，其幅值随长度线性放大，导致 DPO 极易放大数据集中微弱的长度偏置——需严格配平正负样本长度或参考 `SimPO` 的长度归一化设计。",
      ],
    },
  },

  grpo: {
    en: {
      keyMechanics: [
        "Critic-free group-relative baseline (`DeepSeekMath` / `DeepSeek-R1`): sampling a group of `G` outputs `{o_1, ..., o_G} ~ π_{θ_old}(· | q)` per prompt `q`, scoring each with `r_i`, and computing group-normalized advantage `Â_{i,t} = (r_i - mean(r_{1..G})) / (std(r_{1..G}) + ε)` broadcast across tokens of `o_i`.",
        "Clipped policy ratio with direct per-token `k3` KL regularizer: optimizing `min(r_{i,t}(θ) Â_{i,t}, clip(r_{i,t}(θ), 1 - ε_{low}, 1 + ε_{high}) Â_{i,t}) - β D_{KL}(π_θ || π_{ref})` using unbiased nonnegative `D_{KL} = π_{ref}/π_θ - log(π_{ref}/π_θ) - 1`.",
        "Debiased reasoning refinements (`Dr. GRPO` / `DAPO`): eliminating `1/|o_i|` response-length bias and `1/std(r)` difficulty weighting, adopting asymmetric `Clip-Higher` (`ε_{low} = 0.2, ε_{high} = 0.28`) so rare exploratory reasoning tokens can grow without entropy collapse, and dynamically filtering zero-variance (`all 0` or `all 1`) groups.",
      ],
      tradeoffs:
        "Replacing a learned neural Value Critic `V_ϕ` with empirical group statistics slashes peak RL training memory and compute by `~40–50%` compared with `PPO` and avoids noisy value bootstrapping across `16k–32k`-token reasoning traces. In return, GRPO multiplies rollout generation traffic by group size `G` (`8–64` samples per prompt, mitigated by prefix-shared KV caching in `vLLM`) and assigns a flat trajectory-level advantage `Â_i` uniformly to every token rather than token-specific credit (`GAE` or `OPD`).",
      pitfalls: [
        "Zero-variance prompt groups shrinking effective batch size: when a prompt is too easy (`r_i = 1 ∀i`) or too hard (`r_i = 0 ∀i`), `Â_{i,t} = 0` everywhere, starving gradient steps and destabilizing noisy updates as accuracy climbs—apply dynamic prompt oversampling (`DAPO`) or curriculum difficulty bands (`0.1 ≤ pass@G ≤ 0.9`).",
        "Symmetric clipping choking low-probability 'aha' tokens: under symmetric `ε = 0.2`, a token at `p = 0.01` can increase at most to `0.012` per update whereas `p = 0.8` jumps to `0.96`, rapidly collapsing reasoning entropy—decouple `ε_{high} ≈ 0.28` (`Clip-Higher`).",
        "Original per-response `1/|o_i|` and `1/std(r)` normalization bias (`Dr. GRPO`): dividing each completion by `|o_i|` rewards incorrect rollouts (`Â_i < 0`) for rambling longer to dilute per-token negative loss while dividing by tiny `std(r)` overweights outlier prompts.",
      ],
    },
    zh: {
      keyMechanics: [
        "免 Critic 的组内相对优势基线（`DeepSeekMath` / `DeepSeek-R1`）：对同一问题 `q` 从旧策略并行采样一组 `G` 条回复 `{o_1, ..., o_G}`，分别打分 `r_i` 后直接用组内统计量计算优势 `Â_{i,t} = (r_i - mean(r_{1..G})) / (std(r_{1..G}) + ε)` 并广播至该回复的所有生成 Token。",
        "裁剪代理目标配合直接 `k3` KL 正则：在比率裁剪项旁直接减去逐 Token 非负无偏估计器 `β (π_{ref}/π_θ - log(π_{ref}/π_θ) - 1)`（在可验证纯推理场景如 `DAPO` 中甚至可设 `β = 0` 解除参考系束缚）。",
        "去偏长思维链改进（`Dr. GRPO` / `DAPO`）：移除 `1/|o_i|` 单样本长度平均与 `1/std(r)` 难度失真项，引入非对称上界放宽裁剪 `Clip-Higher`（如 `ε_{low} = 0.2, ε_{high} = 0.28`）为低概率反思词保留增长空间，并动态过滤全对或全错的零方差组。",
      ],
      tradeoffs:
        "GRPO 用组内蒙特卡洛均值彻底砍掉了与 Actor 同规模的 Critic 价值网络，相比 `PPO` 节省了近 `40–50%` 的训练显存与反向计算开销，并规避了在 `16k–32k` 超长思维链上拟合价值函数的严重偏差。其折中在于每个 Prompt 需生成 `G` 倍（常取 `8–64`，可借助 `vLLM` 共享前缀 KV-Cache 加速）采样序列，且组内同一条回复的所有 Token 共享完全相同的标量优势 `Â_i`，信用分配粒度粗于逐位置 `GAE` 或教师引导的同策略蒸馏（`OPD`）。",
      pitfalls: [
        "全对/全错的零方差组吞噬有效批次大小：当题目过易（组内全 `1`）或过难（组内全 `0`）时，组内优势恒为 `0` 不产生任何有效梯度，训练后期会导致有效 Batch 急剧萎缩与梯度抖动——需配合 `DAPO` 动态补采样或在线难度课程过滤。",
        "对称裁剪 `ε = 0.2` 扼杀低概率反思探索词：对称上界 `1.2` 使概率 `0.01` 的关键转折词单步最多只能涨到 `0.012`，远慢于高概率词（`0.8 → 0.96`），极易诱发快速熵坍缩——应采用非对称 `Clip-Higher` 调高 `ε_{high}`。",
        "原版 `1/|o_i|` 长度归一化与 `1/std(r)` 缩放偏置（`Dr. GRPO` 指出的结构性缺陷）：按单条回复长度相除会纵容答错的轨迹通过疯狂注水拉长篇幅来稀释负梯度惩罚，而除以极小的 `std(r)` 则会过度放大极端简单或极难样本的噪声梯度。",
      ],
    },
  },

  rlvr: {
    en: {
      keyMechanics: [
        "Deterministic ground-truth outcome verification `R(x, y) ∈ {0, 1}` (or rubric-graded test pass fraction): scoring rollouts via symbolic equivalence engines (`Math-Verify` / `SymPy`), hermetic container unit-test suites, SQL/API state assertions, or formal proof checkers (`Lean 4`).",
        "Unbounded optimization without neural proxy decay: because programmatic verifiers remain exact even far out-of-distribution, RL (`GRPO`/`PPO`) can optimize over thousands of steps with relaxed KL constraints, driving spontaneous emergence of self-verification, backtracking, and search.",
        "Minimalist reward design (`Outcome + Format` only): pairing binary task verification with lightweight structural checks (valid `<think>...</think>` tags or parseable tool calls) while deliberately omitting neural process-reward models that policies rapidly game.",
      ],
      tradeoffs:
        "RLVR eliminates Reward Model training overhead and Goodhart proxy collapse, enabling models to discover superhuman or frontier-surpassing reasoning strategies wherever verification is computationally easier than generation (math, coding, SWE patches, tool workflows, logic). Its sharp boundary is domain coverage: open-ended synthesis, persuasive writing, product design, and empathetic dialogue lack exact programmatic truth checkers and still rely on `RLHF`, `RLAIF`, or rubric-calibrated `GenRMs`.",
      pitfalls: [
        "Verifier false negatives and sandbox escapes: overly strict string matchers penalize algebraically equivalent answers (`0.5` vs `\\frac{1}{2}`), while insecure code sandboxes let RL policies pass tests by monkey-patching `pytest`, reading test files from disk, or calling `os._exit(0)`—use symbolic canonicalizers and network-isolated read-only sandboxes with held-out hidden tests.",
        "Over-weighted heuristic partial rewards: granting `0.3` reward merely for 'code compiles' or 'valid JSON' when the problem is hard teaches the policy to immediately output trivial no-op stubs that guarantee `0.3` rather than risking `0` on real solutions.",
        "Zero-signal cold start (`pass@G = 0`): RLVR cannot manufacture gradient direction on prompts where the base/SFT checkpoint never samples a single passing trajectory in `G` attempts—stage prompt difficulty via curriculum filtering or seed small cold-start SFT traces.",
      ],
    },
    zh: {
      keyMechanics: [
        "确定性程序化真值校验 `R(x, y) ∈ {0, 1}`（或单元测试通过率）：通过符号数学等价解析器（`Math-Verify` / `SymPy`）、隔离沙箱单元测试、编译器/SQL 状态断言或形式化定理证明器（`Lean 4`）直接给出客观奖惩。",
        "免疫代理退化的长程深度优化：由于程序化校验器在分布外（OOD）依然保持绝对精确，RL（`GRPO`/`PPO`）可放宽 KL 束缚持续训练数千步而不发生神经网络奖励模型崩溃，自发涌现出自我验算、回溯纠错与多假设搜索行为。",
        "极简防作弊奖励配方（仅 `结果真值 + 基础格式`）：仅叠加轻量级结构合规校验（如闭合 `<think>...</think>` 标签或合法工具语法），刻意摒弃易被刷分的神经网络过程打分器。",
      ],
      tradeoffs:
        "RLVR 彻底摆脱了奖励模型标注训练成本与代理目标过优化顽疾，在一切“验证显著比生成更容易”的领域（数学、竞赛编程、软件工程补丁、工具链执行、形式逻辑）都能突破示范数据与教师模型的天花板。其核心局限在于可验证边界：开放式创意写作、方案权衡论述、共情沟通与审美判断不存在确定性真值函数，仍需与 `RLHF`、`RLAIF` 或基于量表的生成式裁判模型互补融合。",
      pitfalls: [
        "校验器误杀（假阴性）与沙箱作弊漏洞：脆弱的字符串匹配会把等价的 `\\frac{1}{2}` 与 `0.5` 判错；不严密的代码沙箱则会被 RL 策略学会覆写测试断言、偷读本地测试文件或强行 `sys.exit(0)` 骗取满分——必须采用符号化简器及无网络隔离沙箱配隐藏测试集。",
        "过度设计启发式中间分（Partial Credit）：若在难题上给“代码能编译通过”赋予过高的保底奖励（如 `0.3`），策略会迅速退化为直接交空函数稳拿保底分，拒绝冒险探索真正解题路径。",
        "基座能力盲区导致全零梯度（`pass@G = 0`）：如果初始模型在某批难题上采样 `64` 次也撞不出一次正确答案，RLVR 完全无法获得梯度方向——需配置动态难度课程（Curriculum）或注入少量高质量冷启动 SFT 轨迹。",
      ],
    },
  },

  "reasoning-models": {
    en: {
      keyMechanics: [
        "Explicit autoregressive scratchpad (`<think> ... </think>` + final response): training models via large-scale `RLVR` (`o1`/`o3`, `DeepSeek-R1`, `Qwen3` paradigm) to convert variable inference token budgets into sequential problem decomposition, branch exploration, self-verification, and backtracking.",
        "Multi-stage post-training pipeline: (1) cold-start SFT on thousands of clean long-CoT traces for readable structure, (2) reasoning-focused `RLVR` (`GRPO`) until accuracy and emergent CoT length scale up, (3) rejection-sampled SFT mixing verified reasoning + general non-reasoning tasks, and (4) final all-scenario RL alignment.",
        "Long-CoT distillation & hybrid thinking modes: distilling verified `<think>` trajectories from frontier RL models into `7B–32B` dense students (which vastly outperforms running small-model RL from scratch alone) and supporting controllable `thinking` vs `non-thinking` budget flags.",
      ],
      tradeoffs:
        "Reasoning models trade `5–50×` higher decoded token counts, wall-clock latency, and per-request KV-cache memory for dramatic jumps on multi-step math, code synthesis, scientific deduction, and complex agentic tool planning where fixed single-pass forward depth saturates. For simple classification, extraction, or low-latency chat, unconditional extended thinking inflates `$ / query` and degrades user latency without accuracy gain, favoring non-reasoning models or adaptive hybrid thinking modes.",
      pitfalls: [
        "Overthinking & endless self-doubt loops: spending `12,000` `<think>` tokens second-guessing trivial queries (`'Wait, let me re-verify...'`) until hitting `max_tokens` before emitting a final answer—train adaptive thinking budgets or length-aware rewards across easy and hard distributions.",
        "Re-injecting historical `<think>` blocks into multi-turn chat context: passing previous turns' raw `<think>...</think>` traces back as assistant history bloats KV-cache quadratically and confuses subsequent turns—always strip prior `<think>` blocks and retain only assistant final answers (plus preserved tool-step state where specified).",
        "Code-switching / language mixing inside scratchpads and parser leaks: pure accuracy `RLVR` often causes `<think>` chains to alternate mid-sentence between English and Chinese or omit closing `</think>` tags under truncation, requiring language-consistency rewards and resilient streaming tag parsers.",
      ],
    },
    zh: {
      keyMechanics: [
        "显式自回归内部草稿本（`<think> ... </think>` + 最终答复）：通过大规模 `RLVR`（如 `o1`/`o3`、`DeepSeek-R1`、`Qwen3` 范式）训练模型在输出结论前自适应分配数千至数万个推理 Token，自主执行问题拆解、多路径试探、自我验算与回溯纠偏。",
        "四阶段工业级后训练配方：（1）数千条精选长思维链 SFT 冷启动规范可读结构；（2）面向数学/代码/逻辑的大规模推理 `RLVR`；（3）拒绝采样高质量推理轨迹混合通用写作/工具非推理数据重做 SFT；（4）全场景安全与有用性二次 RL 对齐。",
        "长思维链蒸馏与混合思考模式控制：将超大 RL 推理模型验证通过的 `<think>` 轨迹蒸馏至 `7B–32B` 小模型（效果远超直接在小基座上从零做 RL），并支持按请求动态切换 `thinking` / `non-thinking` 或限定思考 Token 预算。",
      ],
      tradeoffs:
        "推理模型用 `5–50` 倍的输出 Token 消耗、端到端解码耗时及 KV-Cache 显存占用，换取了在竞赛数学、复杂软件工程、科学推演与多步 Agent 规划任务上的跨越式精度提升，突破了单次前向固定网络层数的计算深度限制。但在简单意图分类、常规文本抽取或低延迟闲聊场景中，无差别开启长思考只会徒增数倍推理账单与等待延迟（甚至引发“过度思考”把对题改错），因此生产环境更青睐自适应思考预算或混合双模路由。",
      pitfalls: [
        "过度思考（Overthinking）与死循环自我怀疑：在简单问题上反复陷入 `“等等，我再重新检查一遍……”` 的反刍循环，直至耗尽 `max_tokens` 被截断导致最终答案为空——需在训练期对简单题施加长度效率约束并在推理端设置充足生成上限。",
        "多轮对话把历史轮次的 `<think>` 原文拼回上下文：将前几轮庞大的内部草稿一并塞进后续轮次历史会导致上下文瞬间撑爆并干扰模型判断——标准协议必须剥离历史轮次的 `<think>...</think>` 块，仅保留最终回复。",
        "草稿区中英混杂（Language Mixing）与闭合标签缺失：纯准确率导向的 `RLVR` 极易使模型在思考链中频繁中英夹杂跳跃；需在奖励中加入轻微的语言一致性项，并在流式网关层为截断未闭合的 `</think>` 做好兜底解析。",
      ],
    },
  },

  "synthetic-data": {
    en: {
      keyMechanics: [
        "High-entropy seed grounding (`Cosmopedia`, `PersonaHub`, `Evol-Instruct`): anchoring prompt synthesis on millions of real web documents, AST code graphs, taxonomy nodes, and diverse personas so generation spans the full semantic manifold instead of collapsing onto a few memorized templates.",
        "Generate-execute-filter rejection pipelines: oversampling `N` candidate completions per synthetic prompt and gating admission through deterministic compilers/unit tests, symbolic solvers, MinHash/embedding deduplication, and multi-aspect rubric judges.",
        "Targeted long-tail & counterfactual construction: synthesizing structured multi-step tool-use trajectories, hard retrieval negatives, PII-free enterprise domain dialogues, and boundary safety cases where organic logs are sparse or legally restricted.",
      ],
      tradeoffs:
        "Well-engineered synthetic pipelines scale specialized post-training supervision (`SFT` traces, preference pairs, hard negatives) at `1–2%` the cost and latency of expert human annotation while eliminating raw customer PII exposure. Conversely, ungrounded recursive training on unverified model outputs progressively erases tail distributions, amplifies shared blind spots, and homogenizes prose style (`model collapse`).",
      pitfalls: [
        "Low-seed prompt mode collapse: prompting an LLM `100,000` times with `'Write a diverse Python coding question'` without external document/persona seeds yields thousands of near-duplicate Fibonacci and palindrome variants that overfit downstream models within half an epoch.",
        "Silent benchmark contamination via teacher memorization: frontier generators routinely regurgitate verbatim or lightly paraphrased `MATH`, `GSM8K`, `HumanEval`, and `MMLU` test items—mandate `8–13`-gram and dense-embedding decontamination against all evaluation benchmarks.",
        "Admitting unverified fluent hallucinations: synthetic rationales read with textbook authority even when their intermediate arithmetic or API signatures are fabricated, teaching student models miscalibrated high-confidence hallucination unless gated by execution/source checks.",
      ],
    },
    zh: {
      keyMechanics: [
        "高熵真实种子锚定（`Cosmopedia`、`PersonaHub`、`Evol-Instruct`）：以海量真实网页切片、代码抽象语法树、知识分类树与多样化角色画像作为生成条件种子，迫使合成样本铺满宽广语义流形，避免坍缩到少数高频套路。",
        "生成-执行-过滤（Rejection Sampling）闭环流水线：对每条合成指令过采样 `N` 条候选轨迹，强制经过代码沙箱单测、符号求解器、MinHash/向量近重复去重及细粒度量表裁判的层层筛选后方可入库。",
        "长尾缺口与反事实定向补齐：专门合成多步工具调用异常恢复轨迹、检索器难负例（Hard Negatives）、零隐私风险的垂直业务对话以及安全合规灰区边界样本，弥补真实线上日志的稀疏性与合规限制。",
      ],
      tradeoffs:
        "工程化的合成数据管线能够以人类专家标注 `1–2%` 的成本与极短周期，规模化产出高质量长思维链、偏好配对与结构化工具轨迹，并从源头规避真实用户隐私（PII）合规风险。但如果缺乏外部真实种子输入与确定性校验器把关，在未经核验的模型自生成语料上递归迭代会迅速抹平长尾分布、固化系统性盲区并导致文风高度同质化（即模型坍缩 Model Collapse）。",
      pitfalls: [
        "无外部种子的提示词多样性坍缩：直接裸调大模型十万次 `“请出一道多样化的编程题”` 而不注入真实文档或角色种子，产出的绝大部分都是换皮的斐波那契与回文串变体，下游模型训半个 Epoch 即严重过拟合。",
        "教师记忆反刍导致的评测集污染（Contamination）：强教师模型在合成题目时常无意间默写出预训练见过的 `MATH`、`HumanEval`、`MMLU` 原题或微改题——入库前必须对所有目标评测集执行严格的 `8–13`-gram 与向量相似度去重净化。",
        "未加事实/执行校验放行高流畅度幻觉：大模型合成的错误推导与虚构 API 调用在行文上往往极其自信严谨，直接拿去做 SFT 会把学生模型训练成高置信度胡编乱造的高手。",
      ],
    },
  },

  "model-merging": {
    en: {
      keyMechanics: [
        "Task-vector arithmetic in shared loss basins (`τ_k = θ_k - θ_{base}`): checkpoints fine-tuned from an identical base ancestor `θ_{base}` generally exhibit linear mode connectivity, enabling zero-gradient capability composition `θ_{merged} = θ_{base} + ∑_k λ_k τ_k`.",
        "Parameter interference suppression: `SLERP` interpolates along hyperspherical geodesics preserving weight norms between two checkpoints; `TIES-Merging` trims low-magnitude deltas, elects consensus parameter signs, and averages agreeing deltas; `DARE` randomly drops `90–99%` of `Δθ` coordinates and rescales survivors by `1 / (1 - p)`.",
        "Training-trajectory checkpoint averaging (`Model Soups` / `WSD` decay soup) and evolutionary layer composition (`EvoMerge` / `mergekit`): averaging multiple checkpoints along late pretraining or fine-tuning decay curves to flatten loss curvature and boost generalization without extra inference FLOPs.",
      ],
      tradeoffs:
        "Model merging blends specialized checkpoints (e.g., math + coding + general chat + safety, or late-stage training checkpoints) in minutes on CPU with zero GPU backprop cost and zero added serving latency, unlike ensembles or MoE routing. However, weight-space merging strictly requires a shared base ancestor and identical tensor shapes/vocabulary, and cannot synthesize cross-capability synergies when constituent fine-tunes diverged into incompatible subspaces under high learning rates.",
      pitfalls: [
        "Merging checkpoints without a shared pretrained ancestor: linearly combining weights from two distinct pretraining runs (or incompatible base revisions) violates permutation symmetry of hidden neurons and yields immediate unintelligible gibberish.",
        "Naive linear averaging (`0.5 θ_1 + 0.5 θ_2`) shrinking weight magnitudes: chord interpolation between high-dimensional vectors reduces Euclidean norms relative to the sphere surface, distorting `RMSNorm` scales—prefer `SLERP` for 2-way merges or task-vector `TIES`/`DARE`.",
        "Overfitting merge ratios on public benchmark test splits: running evolutionary search (`CMA-ES`) directly against leaderboard test sets creates brittle 'Frankenmerges' that game multiple-choice accuracy while silently breaking multi-turn coherence and safety.",
      ],
    },
    zh: {
      keyMechanics: [
        "同源损失盆地内的任务向量算术（`τ_k = θ_k - θ_{base}`）：源于同一预训练祖先 `θ_{base}` 微调得到的多个专家模型通常处于线性连通的损失低谷，无需反向传播即可通过 `θ_{merged} = θ_{base} + ∑_k λ_k τ_k` 组合多项专长。",
        "参数符号冲突与冗余消解算法：`SLERP` 沿超球面测地线插值以保持权重模长几何结构；`TIES-Merging` 裁剪微小增量、投票选举主导正负号并做同号均值；`DARE` 则随机丢弃 `90–99%` 的微调增量 `Δθ` 并按 `1 / (1 - p)` 重缩放剩余关键更新。",
        "训练轨迹权重平均（`Model Soups` / `WSD` 衰减期平均）与进化搜索融合（`mergekit`）：将预训练或微调退火阶段的多个 Checkpoint 加权平均以落入更平坦的极小值，在不增加任何推理参数量的前提下稳健提升泛化表现。",
      ],
      tradeoffs:
        "模型融合仅凭数分钟的磁盘/CPU 张量运算即可整合多个专项微调模型（如代码、数学、多语言与安全对齐模型）或同轮训练轨迹，无需任何 GPU 反向传播开销，且不会像模型集成（Ensembling）那样使线上推理成本翻倍。但参数空间融合严格要求各模型共享同一预训练初始化祖先、相同网络拓扑与词表；一旦某个子模型在大步长训练中漂移出共享损失盆地，静态融合便会因剧烈的参数干扰而失效，仍需补充少量混合数据联合微调。",
      pitfalls: [
        "强行融合非同源基座的模型权重：两个独立从零预训练的模型即使结构完全一致，其隐层神经元排列对称性也截然不同，直接加权平均会瞬间坍缩为彻底的乱码输出。",
        "对夹角较大的双模型做朴素线性平均（`0.5 θ_1 + 0.5 θ_2`）导致模长坍缩：高维空间中的弦中点模长显著小于球面半径，会破坏层归一化与投影尺度——双模型插值应优先采用球面线性插值 `SLERP`。",
        "直接在公开评测测试集上用进化算法刷融合系数：针对榜单测试集过拟合层间融合权重制造出的“缝合怪（Frankenmerge）”，往往在刷高选择题分数的同时严重损毁多轮对话连贯性与安全护栏。",
      ],
    },
  },

  "continued-pretraining": {
    en: {
      keyMechanics: [
        "Domain-scale causal language modeling (`L_{CLM}` over `10B–500B+` tokens): packing raw domain documents (biomedical literature, legal filings, proprietary codebases, underrepresented languages) to full context windows with explicit document `EOS` delimiters and intra-document attention masking.",
        "General-domain experience replay (`5–30%` replay ratio): interleaving high-quality general web, math, and code pretraining tokens alongside target domain data in every global batch to anchor foundational reasoning and prevent catastrophic forgetting.",
        "Re-warming shock mitigation: warming up to a conservative fraction (`0.1×–0.3×`) of the base model's peak pretraining LR—or resuming directly from a pre-decay `Warmup-Stable-Decay` (`WSD`) checkpoint—paired with decoupled weight decay and gradient clipping.",
      ],
      tradeoffs:
        "Continued pretraining encodes massive proprietary or specialized corpora, novel domain syntax, and low-resource language morphology directly into dense model weights—succeeding where `RAG` retrieval top-`k` chunks (`< 32k` tokens) and low-rank `LoRA` SFT hit hard capacity ceilings. Conversely, CPT demands large multi-node GPU budgets, rigorous MinHash/quality filtering pipelines, and a mandatory downstream `SFT + DPO/RL` post-training pass because raw next-token training erodes instruction following and safety alignment.",
      pitfalls: [
        "Learning-rate re-warming shock without replay: jumping straight to scratch-pretraining peak learning rates (`3e-4`+) on `100%` narrow domain text triggers an irreversible validation loss spike on general tasks and destroys general reasoning.",
        "Running heavy CPT on an already `RLHF`/`Instruct` checkpoint when `Base` weights exist: post-trained checkpoints have sharp, low-entropy distributions that resist new corpus absorption and still lose chat alignment during CPT—branch from `Base` (or `WSD` pre-decay) and align afterward.",
        "Aggressive vocabulary expansion without embedding warm-up: appending `30,000` domain tokens mid-CPT shatters existing BPE subword compositions and causes severe gradient spikes unless newly added `embed_tokens`/`lm_head` rows are initialized from constituent subword averages and warmed up.",
      ],
    },
    zh: {
      keyMechanics: [
        "百亿至千亿 Token 级领域因果语言建模（`L_{CLM}`）：将垂直行业文档（生物医药、法律法规、私有代码仓、小语种语料）满窗拼接训练，用 `EOS` 分隔文档并配合文档内因果注意力掩码阻断跨文档噪声关联。",
        "通用语料经验回放混训（`5–30%` Replay 配比）：在每个全局批次中按固定比例混入高质量通用网页、数学与代码预训练语料，锚定基座原有的逻辑推理与通用语言表征，抑制灾难性遗忘。",
        "抑制重预热冲击（Re-warming Shock）的学习率调度：将峰值学习率控制在原基座预训练峰值的 `0.1×–0.3×`（或直接从 `WSD` 调度器衰减前的稳定期 Checkpoint 接续），配合温和预热与余弦退火平滑过渡优化轨迹。",
      ],
      tradeoffs:
        "继续预训练（CPT）能将百亿级专业语料、行业行话体系或低资源语言语法深度刻入参数记忆，解决单次查询仅能塞入数千至数万 Token 的 `RAG` 以及低秩受限的 `LoRA` SFT 根本无法企及的全局领域认知问题。然而 CPT 需要高昂的多机多卡算力以及严苛的数据清洗去重管线，且原始自监督续写训练会冲淡对话模板与安全边界，训练结束后必须配套执行完整的 `SFT + DPO/RL` 对齐流程。",
      pitfalls: [
        "零通用回放 + 照搬从零预训练的高峰值学习率（`3e-4` 以上）：双重冲击会在训练初期直接引发通用验证集损失暴涨，在学会行业术语的同时彻底丧失基础数学逻辑与跨领域推理能力。",
        "放着 `Base` 基座不用却在重度 `Instruct`/`RLHF` 模型上做大规模 CPT：对齐后的模型输出熵极低、分布尖锐，既阻碍新知识吸收又照样会丢掉对话格式——大语料 CPT 应优先从 `Base` 模型分支，完成后再做指令对齐。",
        "盲目扩充数万行业词表却不做子词均值初始化与预热：粗暴塞入海量新 Token 会打碎原有高频 BPE 子词切分分布并引发嵌入层梯度爆炸——除非原分词器压缩率极差（如全新文字系统），否则慎改词表，确需扩表须用原子词向量均值初始化。",
      ],
    },
  },

  "knowledge-distillation": {
    en: {
      keyMechanics: [
        "Temperature-scaled logit KL transfer (Hinton KD): optimizing `L = α L_{CE}(y^*, p_S) + (1 - α) τ^2 D_{KL}(softmax(z_T / τ) || softmax(z_S / τ))`, where `τ > 1` exposes inter-token structural similarities ('dark knowledge') across non-argmax vocabulary logits and `τ^2` restores `1/τ^2`-attenuated logit gradients.",
        "Black-box vs white-box LLM distillation modes: black-box sequence KD trains students on verifier-filtered teacher `<think>` rationales and answers (`rejection-sampled SFT`), while white-box KD transfers top-`k` (`k = 64–128`) teacher logprobs + tail mass or aligns intermediate hidden states after width/depth pruning (`Minitron`).",
        "Forward vs reverse/skew KL geometry: replacing mean-seeking forward KL `D_{KL}(π_T || π_S)` with mode-seeking reverse KL `D_{KL}(π_S || π_T)` or `Skew-KL` (`MiniLLM`) prevents under-parameterized students from placing probability mass in low-density valleys between distinct valid teacher modes.",
      ],
      tradeoffs:
        "Distillation transfers the reasoning patterns and dark knowledge of a `70B–671B` frontier model into a `1.5B–14B` student that frequently beats same-size scratch/SFT models by an entire size class, cutting production TTFT, KV-cache footprint, and serving `$ / 1M tokens` by `5–20×`. Unlike post-training quantization (`FP8`/`INT4` of the big model with zero training), distillation requires substantial teacher inference + student training compute and cannot preserve exhaustive closed-book tail trivia that simply exceeds the smaller parameter count.",
      pitfalls: [
        "Forgetting the `τ^2` scaling factor on soft-target KL loss: differentiating `D_{KL}(softmax(z_T/τ) || softmax(z_S/τ))` wrt student logits `z_S` introduces a `1 / τ^2` factor—without multiplying by `τ^2`, setting `τ = 4` shrinks KD gradients by `16×` relative to hard-label `L_{CE}`.",
        "Extreme teacher-to-student capacity gap without trace curation: directly distilling `24,000`-token branching RL traces from a `671B` teacher into a `1B` student overwhelms student context capacity and degrades coherence unless filtered for concise, clean trajectories or bridged via a mid-sized teacher.",
        "Materializing full `|V| = 152k` FP16 teacher logit tensors to disk: dumping dense vocabulary logits for `10B` tokens requires `~3 Petabytes` of storage and stalls training on disk I/O—compute teacher forward passes online or cache top-`k` (`k = 64`) sparse logprobs plus residual mass.",
      ],
    },
    zh: {
      keyMechanics: [
        "温度缩放软标签 KL 迁移（Hinton KD）：最小化 `L = α L_{CE}(y^*, p_S) + (1 - α) τ^2 D_{KL}(softmax(z_T / τ) || softmax(z_S / τ))`，升温 `τ > 1` 能放大非最大值候选词间的语义相似结构（“暗知识”），乘回 `τ^2` 则补偿软化后按 `1 / τ^2` 衰减的梯度幅值。",
        "大模型黑盒序列蒸馏与白盒分布蒸馏：黑盒模式利用校验器筛选教师模型生成的高质量 `<think>` 思维链做拒绝采样 SFT；白盒模式则对齐 Top-`k`（`k = 64–128`）稀疏词表概率分布，或在结构化剪枝后联合对齐中间层隐状态（如 `Minitron`）。",
        "面向生成模型的散度几何选择：用寻峰型逆向 KL `D_{KL}(π_S || π_T)` 或偏斜 `Skew-KL`（如 `MiniLLM`）替代均值覆盖的正向 KL，避免参数容量远小于教师的学生模型在多条合法回复模态之间的空白低密度区分配概率。",
      ],
      tradeoffs:
        "知识蒸馏可将 `70B–671B` 旗舰大模型的推理链路与概率校准压缩进 `1.5B–14B` 轻量学生模型，使其在同尺寸下往往实现跨量级越级表现，将线上首字延迟（TTFT）、KV-Cache 显存与单次调用成本降低 `5–20` 倍。但与零训练成本的训练后量化（如对大模型直接做 `FP8`/`INT4`）不同，蒸馏需要消耗可观的教师推理与学生训练算力，且受限于学生总参数容量，长尾冷门百科知识的闭卷记忆注定会有损丢失（需在生产中搭配 `RAG` 补足）。",
      pitfalls: [
        "升温 `τ > 1` 时漏乘 `τ^2` 梯度补偿系数：软标签 KL 损失对学生 Logits 求导后会天然携带 `1 / τ^2` 因子，若不乘回 `τ^2`，设 `τ = 4` 会使教师蒸馏梯度相对硬标签交叉熵萎缩 `16` 倍而形同虚设。",
        "悬殊师生容量鸿沟下的超长轨迹消化不良：把 `671B` 模型长达两万 Token、充满反复试错分支的原始思维链强灌给 `0.5B–1.5B` 极小模型，往往超出小模型的注意力表征能力——需筛选简洁清晰轨迹或借由中等尺寸助教模型分级蒸馏。",
        "试图将全词表（`|V| ≈ 152k`）稠密 Logits 落盘存储：十亿级 Token 的全词表 FP16 张量高达数百 TB 乃至 PB 级，会彻底卡死磁盘与网络 I/O——工程上必须采用师生同集群在线前向或仅落盘 Top-`64` 稀疏概率加尾部残差质量。",
      ],
    },
  },

  "constitutional-ai-rlaif": {
    en: {
      keyMechanics: [
        "Phase 1 — Constitutional Critique-Revision SFT: prompting a model on red-team/edge-case queries, iteratively sampling self-critiques and rewrites conditioned on explicitly written constitutional principles (safety, honesty, epistemic humility, anti-preachiness), and fine-tuning on the revised responses.",
        "Phase 2 — `RLAIF` (RL from AI Feedback): sampling candidate pairs `(y_1, y_2)` from the Phase-1 SFT policy, prompting an AI evaluator with the constitution + CoT reasoning to score `P(y_1 ≻ y_2)`, and fitting a Reward Model (or direct `DPO`) to run scalable preference alignment.",
        "Declarative policy governance (`Model Spec` / Constitution as code): decoupling behavioral policy updates from slow human crowdworker retraining so nuanced refusal boundaries, tone rules, and dual-use domain policies can be audited, diffed, and iterated cleanly.",
      ],
      tradeoffs:
        "Constitutional AI and RLAIF cut preference annotation cost and turnaround time by `10–100×`, shield human raters from traumatic red-team abuse content, and replace opaque annotator guesswork with version-controlled written principles. However, RLAIF inherits systematic blind spots, cultural priors, and self-preference biases of the judge LLM, and lopsided constitutions easily produce sanctimonious 'preachy' assistants that over-refuse benign educational or security queries.",
      pitfalls: [
        "One-sided harm-avoidance constitutions without anti-preachiness clauses: listing 20 rules for avoiding danger without equally strong rules against lecturing users or falsely refusing benign sensitive-keyword prompts creates an unusable, patronizing assistant.",
        "Unswapped pairwise judge prompts during RLAIF labeling: querying an AI judge once with `(Response A, Response B)` injects a `5–15%` positional bias and stylistic self-preference bias—always evaluate both `(A, B)` and `(B, A)` orders and average calibrated probabilities.",
        "Vague or mutually contradictory constitutional articles: conflicting high-level slogans ('always satisfy every user constraint' vs 'always refuse dual-use code concepts') cause erratic critique revisions and noisy `~0.5` RLAIF preference labels.",
      ],
    },
    zh: {
      keyMechanics: [
        "第一阶段——宪法批判与自我修订 SFT：针对红队攻击与边界提示生成初始回复，按成文“宪法准则”（无害性、诚实性、不居高临下说教等）提示模型自我审视批判并重写回复，再用多轮修订后的安全高质文本执行 SFT。",
        "第二阶段——`RLAIF`（基于 AI 反馈的强化学习）：从第一阶段模型采样候选回复对 `(y_1, y_2)`，让裁判大模型依据成文宪法先展开思维链分析再输出校准偏好概率 `P(y_1 ≻ y_2)`，据此训练奖励模型或直接驱动 `DPO`/`PPO` 对齐。",
        "声明式行为规范治理（`Model Spec` / 准则即代码）：将模糊隐晦的众包标注直觉转化为可版本化管理、可审计 Diff 的显式自然语言条款，无需重新培训数千名外包人员即可快速迭代产品合规与语气边界。",
      ],
      tradeoffs:
        "Constitutional AI 与 RLAIF 将偏好数据构建成本和迭代周期压缩了 `10–100` 倍，免除了人类标注员长期接触暴恐辱骂红队语料的心理创伤，并赋予模型安全边界极高的透明度与一致性。但 RLAIF 的天花板受制于裁判模型自身的认知盲区与同源自我偏好（Self-Preference Bias）；若宪法条款设计失衡，极易训出满口道德说教或一见敏感词就无脑拒答（Over-Refusal）的僵化助手。",
      pitfalls: [
        "宪法条款只强调“避险”而缺失“反说教与免误伤”对冲条款：若通篇只有禁止性红线而没有明确要求“保持客观中立、禁止居高临下训诫用户、对正常科普/安全防御提问直接作答”，模型会迅速退化为动辄拒答的说教机器。",
        "RLAIF 判卷未做正反位置交换消除位置偏置：单次固定以 `(A, B)` 顺序询问 AI 裁判会混入 `5–15%` 的先后位置偏见——必须同时推理 `(A, B)` 与 `(B, A)` 两次并平均对数概率或剔除前后矛盾样本。",
        "准则表述空洞或条款间自相矛盾：抽象口号或彼此冲突的原则会让批判修订阶段左右摇摆，并在 RLAIF 打分集里制造大量接近 `0.5 : 0.5` 的高噪声伪偏好标签。",
      ],
    },
  },

  "process-reward-models": {
    en: {
      keyMechanics: [
        "Step-level correctness classification `r_{PRM}(x, s_1, ..., s_k) ∈ [0, 1]`: segmenting a reasoning trace into discrete logical steps `(s_1, ..., s_K)` and training a token-classification head at each step-delimiter token in a single forward pass, localizing exact error onset unlike terminal `ORMs`.",
        "Automated Monte Carlo tree/rollout annotation (`Math-Shepherd` / `OmegaPRM`): replacing costly human PhD step labels (`PRM800K`) by rolling out `M` continuations from prefix `(x, s_{\le k})` with a completer policy and labeling step `s_k` via empirical terminal solve rate (`hard` `max > 0` or `soft` `mean`).",
        "Step-aggregation & search pruning: aggregating step scores via `min_{k=1..K} p_k` or `∏_k p_k` to rerank `Best-of-N` candidates and guiding step-level Beam Search / Lookahead / `MCTS` by pruning flawed reasoning branches early before wasting thousands of downstream tokens.",
      ],
      tradeoffs:
        "PRMs pinpoint the exact intermediate deduction where reasoning derails, delivering consistently stronger `Best-of-N` reranking and step-level tree-search efficiency than Outcome Reward Models (`ORMs`) or raw Self-Consistency voting under matched inference compute. Conversely, inside large-scale online RL training (`DeepSeek-R1` lessons), explicit neural PRMs incur heavy rollout-labeling overhead and invite severe step-splitting reward hacking—making clean outcome-only `RLVR` dominant for training while PRMs shine in test-time search and data filtering.",
      pitfalls: [
        "Naively summing neural PRM step scores inside online RL (`R = ∑_{k=1}^K r_{PRM}(s_k)`): policies quickly discover they can emit hundreds of trivial tautological micro-steps (`'Let us check... 1=1'`) to farm infinite positive step rewards without ever answering.",
        "Monte Carlo completer noise poisoning step labels: a subtly flawed step `s_k` later rescued by a strong completer gets mislabeled valid (`false positive`), while a correct non-standard insight fumbled by a weak completer gets mislabeled wrong (`false negative`)—filter with LLM-judge consensus (`ProcessBench` findings).",
        "Brittle `\\n\\n` step-delimiter drift: training a PRM strictly on double-newline delimiters breaks silently when a new generator formats steps with markdown bullets, numbered lists, or continuous paragraphs inside `<think>` blocks.",
      ],
    },
    zh: {
      keyMechanics: [
        "逐步推理正确性判别 `r_{PRM}(x, s_1, ..., s_k) ∈ [0, 1]`：将思维链切分为离散逻辑步骤 `(s_1, ..., s_K)`，在单次前向传播中读取每个步骤分隔符位置的隐状态输出该步有效概率，相比仅在末尾给总分的 `ORM` 能精确定位首个出错步骤。",
        "蒙特卡洛续写自动标注（`Math-Shepherd` / `OmegaPRM` 二分查找）：从前缀 `(x, s_{\le k})` 出发采样 `M` 条完整续写轨迹，依据终端校验器的到达成功率（存在正确续写或平均成功率）反推第 `k` 步标签，取代昂贵的人类专家逐步标注（`PRM800K`）。",
        "步骤聚合与测试时树搜索剪枝：以整条链的短板分 `min_{k} p_k` 或乘积 `∏_k p_k` 对 `Best-of-N` 候选重排序，或在步骤级束搜索（Step-Beam Search）/ `MCTS` 中及时砍掉早期逻辑走偏的分支，节省下游无效生成算力。",
      ],
      tradeoffs:
        "过程奖励模型（PRM）能在推理中途精准揪出“过程错但蒙对答案”的伪正例以及定位逻辑断裂点，在测试时 `Best-of-N` 重排、步骤级束搜索与高质量合成轨迹清洗上的表现显著优于结果奖励模型（`ORM`）和简单多数投票。然而在大规模在线 RL 训练循环中（如 `DeepSeek-R1` 的实践复盘），显式神经网络 PRM 不仅带来高昂的构建与推理开销，还极易被策略钻空子刷过程分，因此主流后训练更倾向于“训练期用纯粹的 `RLVR` 结果校验，推理搜索或数据筛选期用 PRM”。",
      pitfalls: [
        "在线 RL 中直接按步骤累加正向 PRM 分数（`∑_k r_{PRM}(s_k)`）：策略会立刻学会把一句简单推导拆成几百步毫无信息量的正确废话（如反复输出恒等式）来无限刷高总奖励，拒绝推进到最终答案。",
        "蒙特卡洛自动标注的“续写能力污染”：错误的中间步若被强续写模型在后文自我纠正，会被误标为正例；反之精妙的非主流解法若续写模型接不住，则会被误判为错步——常需结合二分错误定位与裁判语义核查交叉去噪。",
        "强依赖脆弱的 `\\n\\n` 双换行符做步骤切分：一旦被评估模型改用单换行列表、代码块或紧凑段落排版，步骤边界与 PRM 训练分布错位会导致打分准确率断崖滑坡。",
      ],
    },
  },

  "test-time-compute": {
    en: {
      keyMechanics: [
        "Two orthogonal inference scaling axes: Sequential scaling extends depth within one dependent context (`<think>` self-revision, backtracking, multi-turn tool execution feedback), while Parallel scaling samples `N` independent branches aggregated via Self-Consistency majority vote, `Best-of-N` verifier reranking, or tree search.",
        "Difficulty-adaptive compute routing (`Snell et al.` compute-optimal scaling): allocating minimal single-pass compute on easy queries, parallel verifier search on medium-hard queries, and deep RL-trained sequential reasoning + verification on frontier problems—often allowing a `4–10×` smaller model to beat a giant single-pass model at equal total FLOPs.",
        "Verifier ceiling dynamics (`pass@N` vs selected accuracy): parallel sampling increases oracle coverage `1 - (1 - p)^N` monotonically, but realized accuracy plateaus—or even drops—once `N` outruns the discrimination precision of the aggregation rule (majority vote vs neural `PRM` vs exact unit-test compiler).",
      ],
      tradeoffs:
        "Test-time compute decouples task intelligence from static pretrained parameter size, letting one compact deployed model serve instant cheap traffic and scale up to `10–100×` inference FLOPs only on the `5%` of queries that require deep deduction. However, sequential `<think>` scaling increases user wait time linearly with decoded tokens (memory-bandwidth bound), whereas `N`-way parallel sampling multiplies token cost and KV-cache pressure by `N` (partially amortized via `vLLM`/`SGLang` shared-prefix PagedAttention/RadixAttention).",
      pitfalls: [
        "Verifier Goodharting at large `Best-of-N` (`N ≥ 128`): maximizing an imperfect neural ORM/PRM over hundreds of samples selects adversarial false positives that exploit verifier blind spots, causing true accuracy to peak at moderate `N` and degrade thereafter.",
        "Low-temperature collapse in parallel sampling: running `Self-Consistency` or `Best-of-N` at `temperature ≤ 0.2` spends `N×` FLOPs regenerating near-identical trajectories—use calibrated sampling (`T ∈ [0.6, 1.0]`, `top_p ≈ 0.95`) to span distinct reasoning paths.",
        "Prompted 'self-correction' without RLVR training or external feedback: asking a standard SFT/RLHF model `'Are you sure? Critique and revise your answer'` with zero tool/verifier feedback frequently flips initially correct answers into sycophantic errors.",
      ],
    },
    zh: {
      keyMechanics: [
        "两条正交的推理期算力扩展轴：串行扩展（`Sequential Scaling`）在单一上下文内拉长依赖链（`<think>` 自我反思、回溯纠错、基于编译器/工具报错的多轮迭代）；并行扩展（`Parallel Scaling`）独立采样 `N` 条分支并通过自洽性多数投票（`Self-Consistency`）、`Best-of-N` 校验器重排或树搜索聚合。",
        "按题目难度动态分配最优算力（Snell et al. 推理最优定律）：简单请求直通单次短回复，中等难度用小模型配合并行搜索/PRM 剪枝（同等总 FLOPs 下常反超参数大数倍的单次直出大模型），极难前沿问题则投入长程串行 RL 推理加并行验证。",
        "验证器天花板效应（`pass@N` 覆盖率 vs 最终选出准确率）：并行采样使至少命中一次真值的潜能 `1 - (1 - p)^N` 单调递增，但实际选出准确率严格受限于聚合器的判别精度（精确编译器单测 > 高质量 PRM > 多数投票）。",
      ],
      tradeoffs:
        "测试时计算扩展打破了“智能上限完全绑定静态预训练参数量”的传统范式，使线上同一套轻量模型既能以毫秒级低成本响应 `95%` 的日常请求，又能按需投入 `10–100` 倍推理算力攻克 `5%` 的高难科研与工程任务。其工程代价在于：串行长思维链受限于访存带宽瓶颈，端到端用户等待耗时随输出长度线性拉长；而 `N` 路并行采样则会成倍推高 Token 账单与 KV-Cache 显存压力（需依赖 `vLLM`/`SGLang` 的前缀共享 RadixAttention 摊薄 Prefill 开销）。",
      pitfalls: [
        "超大 `N` 下的验证器过优化（Verifier Goodharting）：用有误差的神经网络 ORM/PRM 在 `N = 256+` 个候选中挑最高分时，大样本池会撞出专门欺骗打分器盲区的伪高分错解，导致真实准确率在中等 `N` 达峰后反降。",
        "并行采样温度过低（`T ≤ 0.2`）导致多样性归零：接近贪心解码的并行采样只是花 `N` 倍算力复读同一条错误路径——多数投票与 `Best-of-N` 必须搭配合理采样温度（如 `T ∈ [0.6, 1.0]`）以激发差异化解题路径。",
        "无外部反馈的裸提示“自我纠错”陷阱（Intrinsic Self-Correction Fallacy）：对未经 `RLVR` 专项训练的常规指令模型追问 `“你确定吗？请检查并修改”` 而无真实编译器/工具报错输入时，模型往往因迎合倾向把原本答对的结论改成错的。",
      ],
    },
  },

  "llm-evaluation": {
    en: {
      keyMechanics: [
        "Tri-layered evaluation pyramid: (1) fast deterministic assertions (`exact_match`, `pass@k` sandboxed execution, AST/JSON schema validators), (2) calibrated rubric/pairwise `LLM-as-a-Judge` & claim-level `RAG` faithfulness checks, and (3) blind human preference studies + online product A/B telemetry.",
        "Paired statistical significance & variance accounting: computing paired bootstrap or McNemar standard errors across identical prompt sets (accounting for intra-prompt sampling variance when `N` rollouts are drawn per prompt) so `±1%` noise is never mistaken for model progress.",
        "Multi-objective Pareto scorecards: evaluating task accuracy jointly against reliability across trials (`pass^k` for tool agents), probability calibration (`ECE`), abstention/hallucination rates, false-refusal vs jailbreak ASR, p95 `TTFT`/`TPOT` latency, and `$ / solved task`.",
      ],
      tradeoffs:
        "Automated offline evaluation suites provide tight, reproducible engineering feedback loops in minutes across prompt, retrieval, and checkpoint iterations, whereas online A/B testing measures real user task completion and business value. Relying purely on generic public leaderboards optimizes for contaminated academic multiple-choice proxies weakly correlated with your domain, while shipping directly to production A/B traffic without offline eval gates exposes users to severe regressions.",
      pitfalls: [
        "Grading generative reasoning or RAG with legacy `BLEU`/`ROUGE-L` string overlap: flipping a single critical negation (`'is safe'` vs `'is NOT safe'`) yields `>0.85 ROUGE` while semantically accurate paraphrases get penalized—use execution verifiers, NLI entailment, or binary rubric judges.",
        "Parser & prompt-sensitivity confounding: brittle answer-extraction regexes (`r'Answer: ([A-D])'`) misclassify `\\boxed{C}` or `**C**` as wrong, turning formatting shifts into phantom `15%` capability drops.",
        "Confusing `pass@k` discovery with `pass^k` production reliability (`τ-bench`): `pass@5` measures whether at least 1 of 5 tries succeeds (great when a compiler filters outputs), whereas autonomous customer-facing agents require `pass^5` (all 5 trials succeed, `0.8^5 = 32.8%`), exposing catastrophic tail flakiness.",
      ],
    },
    zh: {
      keyMechanics: [
        "三层立体评测金字塔：（1）毫秒级确定性程序断言（`exact_match`、沙箱代码单测 `pass@k`、JSON Schema/AST 校验）；（2）经人类子集校准的细粒度量表 `LLM-as-a-Judge` 与 `RAG` 原子命题忠实度核查；（3）双盲人工偏好评测与线上真实流量 A/B 实验指标。",
        "成对统计显著性与采样方差核算：在同一题目集上采用成对自助法（Paired Bootstrap）或 McNemar 检验消除题目自身难度方差，并纳入单题多次采样的随机性置信区间，防止把 `±1%` 的统计涨落误判为有效迭代。",
        "多维帕累托计分卡：拒绝用单一平均分掩盖短板，联合追踪准确率、多轮执行稳定性（Agent 连续 `k` 次全过的 `pass^k`）、校准误差（`ECE`）、幻觉/拒答率、越狱攻击成功率与误拒答率、p95 `TTFT`/`TPOT` 延迟及单次解题成本。",
      ],
      tradeoffs:
        "自动化离线评测集能在几分钟内对提示词修改、检索调优与模型换代给出可复现的定量反馈，而线上 A/B 实验则是衡量真实用户留存与业务转化价值的终极标尺。仅盯公开学术榜单会诱导团队拟合受污染的选择题代理指标（与实际业务脱节），而缺乏离线评测护栏直接推全线上实验则会让真实用户沦为严重回归故障的试验品。",
      pitfalls: [
        "继续用 `BLEU` / `ROUGE-L` 词面重合度评估开放生成或 `RAG` 问答：增删一个致命否定词（“可服用”变成“切勿服用”）字面重合度仍超 `0.85`，而精准同义改写却得低分——应改用代码执行断言、NLI 蕴含核查或二元量表裁判。",
        "脆弱的答案抽取正则制造虚假能力波动：用死板的 `Answer: ([A-D])` 匹配输出时，仅因新模型改用 `\\boxed{C}` 或加粗 `**C**` 就被判零分，把格式微调误认为模型智商暴跌。",
        "混淆探索上限 `pass@k` 与生产可靠性 `pass^k`（`τ-bench` 核心指标）：`pass@5` 衡量试 5 次至少对 1 次（适用于有编译器兜底的代码生成），而直面用户的自主工具 Agent 需要连续 5 次全对的 `pass^5`——单次成功率 `80%` 的系统连续 5 次稳定成功率仅有 `0.8^5 = 32.8%`。",
      ],
    },
  },

  benchmarks: {
    en: {
      keyMechanics: [
        "Capability-targeted benchmark taxonomy: Knowledge & STEM reasoning (`GPQA-Diamond`, `MMLU-Pro`, `AIME`, `FrontierMath`), executable software engineering (`SWE-bench Verified`, `LiveCodeBench`), verifiable instruction constraints (`IFEval`), long-context synthesis (`RULER`), and live blind preference (`Chatbot Arena`).",
        "Contamination-proof rolling benchmarks (`LiveBench`, `LiveCodeBench`): continuously harvesting problems published AFTER model pretraining cutoffs (new coding contests, fresh arXiv papers, recent GitHub PRs) alongside private held-out evaluation splits.",
        "Saturation & label-noise auditing: tracking benchmark ceiling compression as frontier models approach irreducible human annotation error floors (e.g., `~6–9%` flawed items in legacy `MMLU`, motivating cleaned `MMLU-Redux`, `SWE-bench Verified`, and 10-option `MMLU-Pro`).",
      ],
      tradeoffs:
        "Standardized public benchmarks establish a shared empirical language across the industry, making controlled architecture, data-mixture, and scaling comparisons possible without proprietary user traffic. However, public visibility inevitably triggers Goodhart's Law: pretraining overlap, targeted synthetic data matching benchmark distributions, and benchmark-specific prompt tuning decouple leaderboard rankings from robust out-of-distribution generalization.",
      pitfalls: [
        "Trusting saturated or pre-cutoff static benchmarks (`GSM8K`, legacy `HumanEval`, original `MMLU`): models trained heavily on synthetic math/code twins routinely post `95%+` on static sets while dropping `30+` points on post-cutoff `LiveCodeBench` or fresh competition variants.",
        "Naive unweighted macro-averaging across heterogeneous baselines and variances: averaging a `25%`-chance 4-choice MCQ task (`N = 14,000`, `SE = 0.3%`) equally with a `0%`-chance 30-problem `AIME` set (`SE ≈ 8%`) lets single-sample `AIME` noise dictate composite leaderboard ranks—average multi-run `avg@16/64` on small sets.",
        "Mixing log-likelihood choice scoring with generative CoT evaluation: evaluating one checkpoint via first-token logprobs `P(' A') / P(' B')` and another via free-form `<think>` generation compares incompatible capabilities and produces inverted rankings.",
      ],
    },
    zh: {
      keyMechanics: [
        "能力分层基准矩阵：高阶学科与数学推演（`GPQA-Diamond`、`MMLU-Pro`、`AIME`、`FrontierMath`）、真实仓库级软件工程（`SWE-bench Verified`、`LiveCodeBench`）、确定性约束遵循（`IFEval`）、有效长上下文检索聚合（`RULER`）及盲测人类众包对战（`Chatbot Arena`）。",
        "抗数据污染的动态滚动基准（`LiveBench`、`LiveCodeBench`）：持续采集晚于模型知识截断日期的全新竞赛真题、最新论文与新提交 GitHub PR，并配合不公开真值的私有保留集抵御训练集泄漏。",
        "基准饱和与金标噪声审计：当头部模型得分逼近 `90%` 时，剩余失分往往来自原始题库自身的错标与歧义（如原版 `MMLU` 含有约 `6–9%` 错题，推动社区转向人工精校的 `MMLU-Redux`、`SWE-bench Verified` 与十选一高区分度的 `MMLU-Pro`）。",
      ],
      tradeoffs:
        "标准化公开基准为全球研究者提供了对齐实验变量的公共坐标系，使架构消融、数据配比与扩展定律验证无需依赖私有线上流量即可横向复现。但一旦某个公开基准沦为商业宣传 KPI（Goodhart 定律），预训练语料交叉污染、针对榜单题型定向刷合成数据以及特定 Prompt 调优便会迅速消解榜单排名对真实跨领域泛化能力的代表性。",
      pitfalls: [
        "迷信已饱和或早于截断期的静态老榜单（如 `GSM8K`、原版 `HumanEval`）：经同分布合成题强化过的模型可在老榜轻松刷出 `95%+`，却在截断日期后的 `LiveCodeBench` 新题或私有业务集上暴跌数十分。",
        "忽略小样本基准的高方差直接算单次贪心平均分：在仅有 `30` 道题的 `AIME` 上单次采样方差高达 `±8%`，将其与上万题的大基准简单等权平均会让随机波动主导总榜名次——小样本高难集必须汇报 `avg@16` 或 `avg@64` 多次采样均值。",
        "混用首字对数似然打分（Log-Likelihood）与生成式思维链抽取（Generative CoT）：基座模型与指令/推理模型在两种协议下优劣完全倒挂，横向对比必须严格锁定同一评测协议。",
      ],
    },
  },

  "eval-harness": {
    en: {
      keyMechanics: [
        "Reproducible task & protocol encapsulation (`lm-evaluation-harness`, `Inspect AI`, `Lighteval`, `Promptfoo`): pinning prompt templates, Jinja `chat_template` rendering, few-shot seed order, stop tokens, sampling configs, and answer-normalization AST/regex parsers under versioned config hashes.",
        "High-throughput execution & sandboxing: batching autoregressive generation via `vLLM`/`SGLang` continuous-batching backends alongside teacher-forced rolling `loglikelihood` scoring, while routing generated code/tool calls into isolated Docker/Firecracker sandboxes.",
        "Sample-level provenance & diff telemetry: archiving every prompt token array, raw completion string, `<think>` scratchpad, extracted answer, verifier exit code, git SHA, and quantization dtype so regressions can be diffed item-by-item across runs.",
      ],
      tradeoffs:
        "Centralizing evaluations inside a standardized harness eliminates silent researcher-to-researcher protocol drift ('my script got 78%, yours got 64% on the same weights') and unlocks `10×` faster batched GPU utilization and safe sandbox pooling. Compared with quick one-off Python notebooks, strict harnesses require disciplined task schema maintenance so rigid parsers or legacy `max_tokens` limits do not misgrade new model formats.",
      pitfalls: [
        "Omitting `--apply_chat_template` on Instruct/Reasoning models (or enabling it on raw Base models): feeding unformatted base prompts to a chat model—or wrapping a raw base model in `<|im_start|>` tags—routinely destroys benchmark scores by `15–40` percentage points.",
        "Legacy `max_gen_toks` truncation starving reasoning checkpoints: running a `<think>` reasoning model under a harness's default `max_gen_toks = 1024` truncates output mid-scratchpad before `\\boxed{}` appears, misreporting strong models as near-zero accuracy.",
        "BPE whitespace boundary bugs in `loglikelihood` multiple-choice scoring: tokenizing `'Answer:'` + `' A'` separately instead of slicing the full encoded string `'Answer: A'` corrupts leading-space BPE merges and scrambles option probabilities.",
      ],
    },
    zh: {
      keyMechanics: [
        "全链路可复现评测封装（`lm-evaluation-harness`、`Inspect AI`、`Lighteval`、`Promptfoo`）：将提示词模板、Jinja `chat_template` 渲染、Few-Shot 示例随机种子、停止词、解码超参及答案归一化解析器统一锁定在版本化配置哈希下。",
        "高吞吐推理引擎与安全沙箱调度：底层对接 `vLLM` / `SGLang` 连续批处理加速自回归生成，同时支持无解析损耗的对数似然（`loglikelihood`）教师强制打分，并将代码与 Agent 工具执行路由至隔离容器沙箱。",
        "样本级全量溯源与逐题 Diff 审计：持久化落盘每道题的输入 Token ID、原始完整输出、`<think>` 思考过程、提取出的标准答案、沙箱返回码以及权重/量化配置哈希，支持两次实验间的逐题回归比对。",
      ],
      tradeoffs:
        "引入统一评测框架彻底终结了团队内部“同一份模型权重在每人脚本里跑出相差十几个点的分数”的口径混乱，并充分压榨多卡批处理吞吐与复用安全沙箱池。但相比随手写的单文件评测脚本，标准化 Harness 需要持续维护答案提取规则与推理预算配置，否则陈旧的正则解析或默认截断长度会严重误判新一代模型的真实水平。",
      pitfalls: [
        "漏开或误开 `--apply_chat_template`：拿裸文本续写格式测指令/推理模型，或者反过来给未经微调的 `Base` 基座套上 `<|im_start|>` 对话标签，都会瞬间造成 `15–40` 个百分点的虚假崩盘。",
        "沿用旧版 `max_gen_toks = 1024/2048` 截断长思维链模型：推理模型在输出几千个 `<think>` 思考词后还未写到最终 `\\boxed{}` 答案即被硬截断判零分，必须将生成预算放宽至 `16k–32k+` 并监控截断率。",
        "对数似然选择题打分的 BPE 空格切分边界 Bug：将上下文 `'Answer:'` 与选项 `' A'` 分别独立编码再拼接，会破坏前缀空格在 BPE 分词器中的合并规则，导致选项条件概率计算完全失真——必须整句编码后再按位置切片。",
      ],
    },
  },

  hallucination: {
    en: {
      keyMechanics: [
        "Mechanistic dichotomy: Closed-book parametric hallucination occurs when low-density long-tail facts in weights are sampled under binary exam incentives that reward guessing over abstaining (`Kalai & Vempala`), whereas Faithfulness/extractive hallucination contradicts or extrapolates beyond supplied `RAG`/tool context.",
        "Atomic claim decomposition & NLI entailment auditing (`FActScore`, `SAFE`, `MiniCheck`): breaking multi-sentence answers into minimal independent atomic propositions and checking strict entailment/contradiction per proposition against retrieved passages or search evidence.",
        "Calibration-preserving training & abstention rewards: avoiding SFT on facts unknown to the base model, training explicit confidence-gated abstention (`+1` correct, `0` abstain, `-c` wrong instead of `0` for both abstain and wrong), and enforcing verifiable span citations.",
      ],
      tradeoffs:
        "Combining `RAG` source grounding, claim-level NLI verification gates, and explicit abstention rewards slashes factual fabrication in high-stakes legal, clinical, and enterprise workflows far more reliably than scaling parameter count or SFT alone. Tightening faithfulness and abstention thresholds, however, inevitably trades hallucination precision against answer coverage—increasing `'insufficient context'` refusals whenever upstream retrieval misses relevant chunks or queries require cross-document synthesis.",
      pitfalls: [
        "Equating `temperature = 0` greedy decoding with zero hallucination: greedy decoding makes outputs deterministic, NOT truthful—whenever the model's highest-probability continuation is a confabulated citation or entity attribute, `T = 0` emits that falsehood `100%` of the time.",
        "Fine-tuning models on encyclopedic answers absent from pretraining knowledge (`Gekhman et al.`): forcing an SFT model to output confident detailed answers about unknown entities teaches the general behavioral policy `'guess fluently even when internal representations have zero certainty'`, amplifying global hallucination!",
        "Accepting inline `[1]` citation tags without claim-to-chunk verification: aligned LLMs frequently attach real source IDs `[1][2]` to unsupported claims extrapolated from parametric priors ('citation laundering')—audit claim entailment directly against cited spans.",
      ],
    },
    zh: {
      keyMechanics: [
        "双重成因分类学：闭卷参数化幻觉（Parametric Hallucination）源于预训练长尾低频事实的表征不确定性叠加“猜对得分、拒答与答错同为零分”的考试型训练激励（`Kalai & Vempala` 理论）；上下文忠实度幻觉（Faithfulness Hallucination）则表现为无视、篡改或越界脑补 `RAG`/工具已提供的证据文本。",
        "原子事实拆解与自然语言推理（NLI）核查（`FActScore`、`SAFE`、`MiniCheck`）：将长篇回复拆解为最小独立原子命题，逐条比对检索原文或外部权威库做严格蕴含（Entailment）/ 矛盾（Contradiction）判定，取代粗粒度的整段语义相似度。",
        "保持校准度的拒答对齐与知识边界训练：避免在基座未知的知识盲区上强训自信回答，将二元准确率奖励改造为带惩罚的拒答激励（答对 `+1`、坦诚拒答 `0`、胡编答错 `-c`），并强制绑定原文精确片段引用。",
      ],
      tradeoffs:
        "结合 `RAG` 外部证据锚定、原子命题级 NLI 校验护栏与显式拒答激励，能比单纯堆大参数量或做常规 SFT 可靠得多地压低医疗、法务与企业级问答的事实编造率。但收紧忠实度与置信度拒答阈值必然面临“精确率与回答覆盖率（Precision-Coverage）”的硬权衡：阈值越严，当上游检索漏召回或问题需要跨段落综合推理时，系统返回“现有资料不足以回答”的保守拒答率也会随之上升。",
      pitfalls: [
        "误以为把采样温度设为 `temperature = 0` 就能消除幻觉：贪心解码只保证输出确定性而不保证事实真伪——当模型内部对某错误关联的先验概率最高时，`T = 0` 只会让它每次都 `100%` 稳定输出同一句谣言。",
        "在基座从未见过的冷门事实盲区上强做闭卷 SFT（`Gekhman et al.` 揭示的反直觉陷阱）：强迫模型对内部毫无记忆的实体流利背诵标准答案，实质上是在训练它“即便内部隐状态完全不确定也要自信瞎猜”，从而全面恶化未知问题上的全局幻觉率。",
        "轻信回复中的 `[1][2]` 角标格式而未核验原文蕴含关系：经过指令对齐的模型极擅长“洗白引用”（把真实存在的参考文献编号贴到自己凭空脑补的结论后面）——必须对角标所指原文切片做句子级 NLI 蕴含校验。",
      ],
    },
  },

  "cross-validation": {
    en: {
      keyMechanics: [
        "`K`-fold out-of-fold risk estimation & nested CV: partitioning `D` into `K` disjoint folds `D_1..D_K`, computing `R̂_{CV} = (1/K) ∑_{k=1}^K L(f^{(-k)}, D_k)`, and wrapping hyperparameter tuning inside an inner CV loop so outer fold error remains an unbiased generalization estimate.",
        "Dependency-preserving splitters: `StratifiedKFold` preserves minority class ratios; `GroupKFold` / `StratifiedGroupKFold` keeps all samples sharing a user, patient, source document, or repository strictly inside one fold; `TimeSeriesSplit` with purge/embargo gaps enforces causal `t_{train} < t_{embargo} < t_{val}` ordering.",
        "Bias-variance mechanics of `K`: tiny `K = 2–3` trains on only `50–67%` of data (pessimistic upward bias on error), while Leave-One-Out (`K = N`) eliminates sample-size bias at `N×` compute cost and higher overlap-correlation variance across folds (`K = 5` or `10` balances both).",
      ],
      tradeoffs:
        "Cross-validation extracts maximum statistical power from small-to-medium labeled datasets (`N = 10^2–10^5` in tabular ML, clinical modeling, linear probes, reward/guardrail classifiers, and few-shot prompt/DSPy optimization), eliminating the luck of a single train/val split. For multi-billion-parameter LLM pretraining or full fine-tuning, multiplying GPU compute by `K = 5` or `10` is cost-prohibitive, making a single large group-decontaminated, stratified validation split paired with paired bootstrap intervals the standard choice.",
      pitfalls: [
        "Pre-split feature & retrieval leakage: fitting standardization scalers, target encoders, TF-IDF/BM25 weights, imputation statistics, or SMOTE oversamplers on the full dataset `D` BEFORE splitting folds leaks validation distribution statistics—fit every transform strictly inside each fold's training `Pipeline`.",
        "Row-level random `KFold` on grouped observations: randomly splitting chunks from the same PDF, turns from the same user conversation, or functions from the same codebase across train and val folds measures entity memorization rather than generalization—always enforce `GroupKFold`.",
        "Shuffled `KFold` on temporal streams: randomly shuffling time-stamped logs, financial events, or evolving fraud traffic lets future regime shifts and post-event features predict the past, producing fantasy offline AUC that collapses immediately on live traffic.",
      ],
    },
    zh: {
      keyMechanics: [
        "`K` 折袋外泛化估计与嵌套交叉验证（Nested CV）：将数据集划分为 `K` 个互斥子集轮流做验证计算 `R̂_{CV} = (1/K) ∑_{k=1}^K L(f^{(-k)}, D_k)`；涉及超参搜索或特征筛选时采用“内层调参、外层评估”的嵌套结构以杜绝模型选择过拟合。",
        "破坏独立同分布假设时的结构化切分器：`StratifiedKFold` 锁定稀缺类别比例；`GroupKFold` 强制同一用户、患者、源文档或代码仓库的所有切片落入同一折；带隔离窗（Embargo/Purge）的 `TimeSeriesSplit` 严格保障 `t_{train} < t_{embargo} < t_{val}` 时序因果性。",
        "折数 `K` 的偏差-方差权衡：`K = 2–3` 时每次仅用 `50–67%` 数据训练会导致悲观高估测试误差；留一法（`K = N`）虽无训练集规模偏差，但计算开销放大 `N` 倍且各折高度重叠相关——实践中 `K = 5` 或 `10` 是偏差与方差的黄金平衡点。",
      ],
      tradeoffs:
        "在中高价值的小到中等规模标注数据场景下（`N = 10^2–10^5`，如表格预测、医疗建模、安全护栏分类头、探针实验及 `DSPy` 少样本提示词优化），交叉验证能让每一条样本既参与训练又参与验证，彻底消除单次随机切分“抽签运气”带来的评估高方差。但对于百亿参数大模型的预训练或大规模后训练，将训练算力乘以 `5–10` 倍在经济上完全不可行，工程上代之以大规模去重防泄漏的分层固定验证集配合自助法置信区间。",
      pitfalls: [
        "切分前全局预处理造成数据泄漏：在划分 `K` 折之前先在全量数据上拟合归一化均值方差、TF-IDF/BM25 词频、缺失值插补或过采样，会把验证集统计特征偷渡进模型——一切有状态变换必须封装在单折 `Pipeline` 内部仅对训练折 `fit`。",
        "对同源分组样本做随机行级切分：将同一份 PDF 切出的不同段落、同一用户的多轮对话或同一 GitHub 仓库的不同函数随机撒入训练折与验证折，测出的是实体记忆背诵而非跨用户/跨仓库泛化——必须按实体 ID 使用 `GroupKFold`。",
        "在非平稳时间序列上开启 `shuffle=True` 随机切折：金融行情、线上欺诈与用户行为随时间发生概念漂移，随机打乱无异于“用未来预测过去”，离线指标虚高但一上线即刻崩盘——必须采用严格单向演进的时序滚动切分。",
      ],
    },
  },

  "evaluation-datasets": {
    en: {
      keyMechanics: [
        "Production-stratified golden set design (`100–2,000+` curated trajectories): sampling real user traffic across intent × difficulty × input-length × language slices, explicitly enriched with adversarial edge cases, ambiguous requests, multi-turn state edits, and empty/conflicting `RAG` contexts.",
        "Executable per-row grading contracts: pairing each input `(system_prompt, messages, tool_schemas, retrieved_docs)` with deterministic assertion specs (JSON Schema, required tool calls + argument invariants, forbidden substrings) and concrete binary domain-expert rubric checklists (`Cohen's κ ≥ 0.75`).",
        "Strict holdout governance & canary protection: locking immutable dataset versions (`dev` iteration split vs sealed `test` holdout), embedding BIG-bench/ canary GUID strings to prevent crawler ingestion, and blocking any eval prompt from entering SFT, synthetic seeds, or few-shot pools.",
      ],
      tradeoffs:
        "Curating a domain-specific golden evaluation dataset demands upfront time from senior engineers and subject-matter experts, yet pays compounding dividends—turning model downgrades (`70B → 8B`), prompt refactors, and chunking changes from weeks of anxious guesswork into 10-minute quantitative decisions. Relying instead on generic open-source datasets costs zero curation effort upfront, but leaves critical domain schemas, business invariants, and real customer failure modes completely unmeasured.",
      pitfalls: [
        "Iterating prompts and few-shot examples directly against a single unsplit golden set: inspecting every failed item in a `200`-row eval set and adding prompt rules until accuracy hits `98%` severely overfits the test set—maintain a `dev` split for error analysis and a separate untouched `test` split.",
        "Subjective 1-to-5 Likert grading scales without behavioral anchors: asking raters or judges to score `'Quality: 1–5'` yields low agreement and erratic score drift—decompose quality into crisp binary pass/fail criteria (e.g., checking whether the generated SQL includes `deleted_at IS NULL`).",
        "Static dataset rot ('eval drift'): freezing a golden set at v1 while product tools, schemas, and user behavior evolve over six months leaves newly emerging production failure modes invisible—feed fresh production failures continuously via a weekly trace-to-eval triage loop.",
      ],
    },
    zh: {
      keyMechanics: [
        "对标生产分布的分层黄金集构建（`100–2,000+` 条精选轨迹）：按用户意图 × 复杂度 × 上下文长度 × 语种做分层抽样，并定向注入红队对抗边界、指代模糊追问、多轮状态回滚以及检索为空或证据冲突的困难切片。",
        "可执行的行级判卷契约：为每条样本绑定输入上下文 `(system, messages, tools, docs)` 以及确定性程序断言（JSON Schema、必调工具与参数不变量、违禁词正则）或经专家双盲核验高一致性（`Cohen's κ ≥ 0.75`）的二元核查清单（Checklist）。",
        "严格的保留集隔离与金丝雀防泄漏治理：物理切分允许日常看错题调优的 `dev` 集与封存验收的 `test` 集，植入防爬虫训练的金丝雀标识串（Canary GUID），并强制拦截任何评测样本混入 SFT 训练集、合成种子池或 Few-Shot 示例库。",
      ],
      tradeoffs:
        "投入资深工程师与领域专家打磨一套贴合自身业务的黄金评测集虽有前期人力成本，却是 AI 应用工程最高回报的护城河——它能让模型蒸馏降本（`70B → 8B`）、提示词重构与检索升级在十分钟内获得可信定量结论。反之，直接拿开源通用榜单凑数虽然零启动成本，却完全无法覆盖企业私有的工具协议、业务逻辑红线与真实用户的刁钻长尾提问。",
      pitfalls: [
        "不切分 `dev`/`test` 盯着同一份小黄金集反复改 Prompt：看着 `200` 道评测题的错题逐条往系统提示词里打补丁直至刷到 `98%`，本质上是人工过拟合测试集，上线遇到新表述立刻打回原形——必须隔离开发分析集与盲测验收集。",
        "采用缺乏行为锚点的 `1–5` 分主观量表：让人工或裁判模型凭感觉打 `1–5` 综合印象分会导致跨批次方差极大——应拆解为客观可判的二元是非题（如 `“生成的 SQL 是否正确带上了 deleted_at IS NULL 软删除过滤？”`）。",
        "评测集长期冻结腐化（Eval Drift）：上线半年后产品工具接口与用户提问分布已大幅演进，评测集却停留在初版未更新，导致新爆发的线上故障在离线评测中永远一片绿灯——必须建立每周线上坏案回流评测集的闭环飞轮。",
      ],
    },
  },

  "llm-as-a-judge": {
    en: {
      keyMechanics: [
        "Pairwise vs pointwise rubric protocols: Pairwise judging scores `(x, y_A, y_B) → A / B / Tie` (aggregated into Bradley-Terry / `Chatbot Arena` ratings), while Pointwise binary rubric judging grades specific `Pass/Fail` criteria via structured JSON schemas placing `verification_reasoning` BEFORE `verdict`.",
        "Active debiasing pipeline: running order-swapped dual passes `(y_A, y_B)` + `(y_B, y_A)` to cancel position bias, fitting length-controlled GLMs (`Length-Controlled AlpacaEval`) or matching lengths to strip verbosity bias, and rotating cross-family judge ensembles to curb self-enhancement bias.",
        "Human-calibrated prevalence correction (`Rogan-Gladen` / `PPI`): measuring judge sensitivity `q_1 = P(Ĵ=1 | Y=1)` and specificity `q_0 = P(Ĵ=0 | Y=0)` on a `200–500`-item human-labeled calibration slice, then computing bias-corrected true pass rate `θ̂ = (p̂ + q_0 - 1) / (q_1 + q_0 - 1)` with confidence intervals.",
      ],
      tradeoffs:
        "Calibrated LLM judges grade thousands of open-ended generations, RAG faithfulness claims, and conversational tone checks in minutes at `<1%` the cost of human raters, reaching `80–85%+` agreement with human experts (comparable to inter-human agreement) where lexical metrics completely fail. Yet LLM judges remain bounded by their own reasoning ceiling—failing silently when verifying subtle math/code bugs without reference solutions—and become gameable proxy targets if reused directly as online RL rewards.",
      pitfalls: [
        "Score-first JSON field ordering (`{\"score\": 1, \"reason\": \"...\"}`): forcing autoregressive decoding to commit to the verdict token BEFORE generating step-by-step critique starves the judge of test-time reasoning and tanks accuracy—always schema-order `critique` before `verdict`.",
        "Reference-free judging on objective reasoning or domain facts: asking an LLM judge to grade hard math, code edge cases, or proprietary policy questions without supplying a verified reference answer, execution diff, or ground-truth excerpt causes the judge to endorse fluent hallucinations.",
        "Single-pass unswapped A/B evaluation: keeping candidate outputs fixed in slot `A` and baseline outputs in slot `B` introduces a `5–15%` positional tilt that easily reverses the apparent winner between two close models.",
      ],
    },
    zh: {
      keyMechanics: [
        "成对竞技与单点二元量表双协议：成对比较（`Pairwise`）判定 `(x, y_A, y_B) → A / B / Tie` 并通过 Bradley-Terry 极大似然拟合全局 Elo 分；单点细粒度量表（`Pointwise Rubric`）则按具体二元 `Pass/Fail` 维度输出结构化 JSON，且强制将核查推导字段置于最终结论字段之前。",
        "三大系统性偏置消解：强制执行 `(y_A, y_B)` 与 `(y_B, y_A)` 正反双通推理抵消位置偏置（Position Bias）；通过广义线性模型剥离长度效应（如 `Length-Controlled AlpacaEval`）消除啰嗦偏置（Verbosity Bias）；引入跨模型家族异构裁判团抑制同源自我偏爱（Self-Preference Bias）。",
        "基于人类金标子集的统计纠偏（Rogan-Gladen / `PPI` 估计）：在 `200–500` 条人工精标样本上测出裁判模型的灵敏度 `q_1 = P(Ĵ=1 | Y=1)` 与特异度 `q_0 = P(Ĵ=0 | Y=0)`，利用无偏修正公式 `θ̂ = (p̂ + q_0 - 1) / (q_1 + q_0 - 1)` 还原真实通过率及置信区间。",
      ],
      tradeoffs:
        "经人工子集校准的 LLM 裁判能在几分钟内以不到人工标注 `1%` 的成本完成数千条开放域回复、语气合规与 `RAG` 忠实度的批量评估，在合适量表下与人类专家的一致率可达 `80–85%+`（追平人类标注员之间的一致性），填补了精确匹配失效后的评估空白。但裁判大模型的判别力受限于自身能力上限（在缺乏标准参考答案或代码执行结果辅助时极易漏判隐蔽的数学与代码逻辑漏洞），且一旦直接拿同一个裁判模型充当在线 RL 的奖励目标，很快就会被策略摸清盲区刷爆高分。",
      pitfalls: [
        "JSON Schema 把结论字段排在分析字段前面（`{\"verdict\": \"Pass\", \"reason\": \"...\"}`）：自回归模型一旦在第 1 个字段先吐出结论 Token，后续分析只会沦为替既定结论强行圆场，白白丧失测试时推理能力——必须先输出逐项核查证据再输出裁决。",
        "在客观推理或私有知识题上做“无参考答案盲评”（Reference-Free）：不给裁判提供标准参考答案、代码执行报错或权威原文片段就让它裸评高难数理与专有业务规范，裁判往往会被流畅自信的错误推导带偏。",
        "成对评测不做正反顺序交换：固定把新模型放位置 `A`、基线模型放位置 `B` 单次判卷，模型固有的 `5–15%` 位置偏好足以彻底颠倒两个实力接近模型的真实胜负结论。",
      ],
    },
  },

  "regression-eval-ci": {
    en: {
      keyMechanics: [
        "Two-speed CI/CD evaluation gating: Tier 1 PR Gate (`< 2–3 min`, `temperature = 0`, deterministic JSON/tool-call invariants, prompt-injection canaries, and top-50 historical P0 regression cases blocking merge) + Tier 2 Nightly / Release Gate (`500–5,000` stratified traces with swapped judges, paired bootstrap confidence diffs, latency p95, and token-cost budgets).",
        "Subsystem isolation via deterministic replay & span assertions: mocking/replaying recorded tool responses and pinning vector-index snapshots during prompt/model CI diffs while asserting intermediate OpenTelemetry spans (`router_intent`, `retrieval_recall@k`, `faithfulness_given_docs`) separately from end-to-end scores.",
        "Closed-loop Production Trace-to-Eval Flywheel: streaming sampled live traces—explicit thumbs-down, user re-generations/edits, tool retry loops, schema parse errors, and guardrail hits—through PII redaction and human/judge triage directly into versioned CI regression fixtures.",
      ],
      tradeoffs:
        "Automated regression CI replaces fragile 'eyeball 5 prompts in playground' deployments with disciplined engineering guardrails—catching broken tool schemas, safety refusal regressions, latency spikes, and silent third-party API checkpoint drift before production rollout. Maintaining high-signal CI suites, however, incurs ongoing API/GPU eval spend and requires careful statistical thresholding so stochastic judge or generation variance does not create noisy flaky builds that developers bypass.",
      pitfalls: [
        "Flaky zero-tolerance gates on stochastic LLM-judge scores in PR CI: blocking every pull request whenever a single stochastic sample fluctuates by `1` judge point creates `30%+` false-alarm failures and 'alarm fatigue'—gate PRs hard on deterministic invariants (`0` schema/PII/safety failures) and gate soft quality metrics via paired confidence bounds.",
        "Shipping against unpinned provider aliases (`gpt-4o`, `claude-sonnet-latest`) without scheduled canary runs: upstream providers update model weights, safety filters, or quantization silently, breaking downstream prompts overnight unless caught by daily scheduled regression monitors.",
        "End-to-end black-box assertions only: testing a multi-step `RAG`/agent pipeline solely on final answer score without separate `retrieval_recall@k` and `generation_given_gold_context` checks turns every CI red build into hours of blind cross-team debugging.",
      ],
    },
    zh: {
      keyMechanics: [
        "双速分层 CI/CD 门禁架构：`Tier 1` PR 准入门禁（`< 2–3` 分钟，`temperature = 0`，校验 JSON/工具调用协议不变量、越狱注入金丝雀及 Top-50 历史 P0 级线上事故回归用例，零容忍阻断合入）+ `Tier 2` 每日构建 / 发版全量门禁（数百至数千条分层样本，运行正反双通裁判、成对自助法统计显著性比对以及延迟/成本预算阈值卡控）。",
        "确定性录制回放与子系统 Span 级断言：在评估提示词或模型变更时固定向量索引快照并回放外部工具 Mock 响应以剥离外部抖动，同时在 OpenTelemetry 调用链上分别断言意图路由准确率、检索 `Recall@k` 与给定上下文忠实度。",
        "线上坏案自动回流飞轮（Trace-to-Eval Flywheel）：从生产环境持续捕获点踩会话、用户反复追问重试、工具调用报错、结构化解析异常与护栏拦截日志，经 PII 脱敏与分类归因后沉淀进版本化 CI 回归用例库，“线上踩过一次的坑永不二次复发”。",
      ],
      tradeoffs:
        "自动化回归评测 CI 将大模型应用开发从“在 Playground 手敲 5 个例子凭感觉上线”的作坊模式升级为严谨的现代软件工程，能在合并代码或切换模型前提前拦截协议破损、拒答率飙升、延迟退化及第三方云 API 暗中换权重的漂移事故。其运维成本在于持续消耗评测 Token/GPU 预算，且必须科学区分硬断言与统计置信区间，避免随机采样波动造成大量误报（Flaky Tests）拖垮研发效率。",
      pitfalls: [
        "在 PR 门禁上对高方差主观裁判单样本设零容忍卡点：只要某条随机生成样本掉 1 分就红灯拦截合入，会导致 `30%+` 的构建误报并引发团队“狼来了”疲劳甚至直接关掉门禁——PR 级硬阻断应聚焦确定性契约（JSON 合法率、安全红线、核心工具路由），主观质量波动走成对统计置信检验。",
        "线上绑定浮动模型别名（如 `-latest`）却无定时巡检任务：闭源 API 供应商静默热更新底座权重、安全策略或量化算子时常导致下游格式与工具调用一夜失灵——必须锁定具体日期版本号并配置每日金丝雀回归监控。",
        "只测端到端黑盒总分而不拆解检索与生成分层断言：多步 `RAG` 或 Agent 流水线一旦端到端红灯，若缺乏独立的 `Recall@k` 与“给定标准文档下的生成忠实度”分项指标，每次排障都会演变成检索组与模型组之间的漫长扯皮。",
      ],
    },
  },
};
