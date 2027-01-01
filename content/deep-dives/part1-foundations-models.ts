import type { BilingualDeepDive } from "./types";

export const part1DeepDives: Record<string, BilingualDeepDive> = {
  "machine-learning": {
    en: {
      keyMechanics: [
        "Empirical Risk Minimization (ERM): approximates intractable population risk `E_{(x,y)~P}[L(f_θ(x), y)]` by minimizing regularized sample loss `(1/N) Σ L(f_θ(x_i), y_i) + λ Ω(θ)` over a restricted hypothesis class `H`, relying on distributional stationarity between training and deployment.",
        "Bias-variance-noise & double descent: expected squared error decomposes into `Bias² + Variance + σ_ε²`; classical under-parameterized models follow a U-shaped capacity curve, whereas modern over-parameterized networks (`p >> N`) enter a second descent regime beyond the interpolation threshold via implicit minimum-norm optimizer bias.",
        "Deployment-aligned validation geometry: generalization estimates hold only when data splitting mirrors production causality—using rolling out-of-time cutoffs for non-stationary streams, `GroupKFold` for entity-correlated logs, and nested validation to isolate hyperparameter search variance.",
      ],
      tradeoffs:
        "Deterministic rule engines deliver `O(1)` auditability with zero training data but fracture on high-dimensional interaction surfaces, while gradient-boosted decision trees (`LightGBM`/`XGBoost`) dominate structured tabular regimes (`10³–10⁷` rows) at sub-millisecond CPU latency. Deep representation models unlock end-to-end multimodal and transfer scaling, but demand orders-of-magnitude larger datasets, GPU FLOP budgets, and continuous drift monitoring.",
      pitfalls: [
        "Point-in-time target leakage: post-outcome status fields or future-window aggregates sneaking into historical features inflate offline AUC to `>0.99` before collapsing live; enforce strict `as-of` temporal joins and audit top-1 SHAP outliers.",
        "Entity or temporal leakage from naive `train_test_split`: splitting autocorrelated time series or multi-event user sessions randomly places near-identical twins across train and test; partition strictly by entity ID (`GroupKFold`) and prediction horizon.",
        "Proxy-loss vs business-utility mismatch: minimizing symmetric `MSE` or uncalibrated `BCE` ignores asymmetric false-positive/false-negative costs; apply Platt or isotonic calibration on a held-out fold and tune thresholds directly on expected utility curves.",
      ],
    },
    zh: {
      keyMechanics: [
        "经验风险最小化（ERM）：在受限假设空间 `H` 内通过最小化带正则项的样本损失 `(1/N) Σ L(f_θ(x_i), y_i) + λ Ω(θ)` 来逼近不可直接计算的总体期望风险 `E_{(x,y)~P}[L(f_θ(x), y)]`，其前提是训练分布与线上分布保持平稳或可控偏移。",
        "偏差-方差分解与双下降（Double Descent）：泛化均方误差可分解为 `Bias² + Variance + σ_ε²`；传统欠参数模型呈经典 U 型曲线，而现代过参数网络（`p >> N`）在跨越插值阈值后借助优化器的隐式最小范数偏置进入测试误差再次下降的第二区间。",
        "与线上因果一致的验证切分几何：离线评估可信度取决于切分方式是否复现真实预测拓扑——非平稳时序必须采用滚动时间窗切分，同一用户多条日志需按实体分组（`GroupKFold`），超参搜索则需独立验证集以防选择偏差。",
      ],
      tradeoffs:
        "确定性规则引擎无需训练样本且具备 `O(1)` 级可解释性，但在高维非线性交叉场景下极易失效；梯度提升树（`LightGBM` / `XGBoost`）在中大规模异构表格数据（`10³–10⁷` 行）上兼具最高精度与亚毫秒级 CPU 推理延迟。深度表示学习模型则打通了端到端多模态与迁移扩展能力，代价是需要高出数个量级的样本规模、GPU 算力预算以及持续的分布漂移监控。",
      pitfalls: [
        "时间穿越型标签泄漏（Target Leakage）：将事后状态更新或跨未来窗口的聚合统计混入训练特征，导致离线指标虚高至 `0.99` 而上线即崩盘；必须强制执行基于事件时间戳的 Point-in-Time（`as-of`）关联并重点排查单特征 SHAP 异常高值。",
        "随机 `train_test_split` 撕裂实体或时序相关性：对强自相关序列或同一用户的连续会话做随机抽样会把近似重复样本同时塞进训练与测试集；应严格按实体主键分组切分并预留与真实预测跨度一致的时间隔离带。",
        "训练代理损失与业务收益脱节：直接对未校准分类器取 `0.5` 默认阈值忽略了正负误判的不对称代价；需在独立校准集上做温度缩放或保序回归（Isotonic Regression），再依据业务期望收益曲线反推最优决策阈值。",
      ],
    },
  },

  "supervised-learning": {
    en: {
      keyMechanics: [
        "Maximum Likelihood to loss duality: assuming Gaussian observation noise derives `L2` (`MSE`) which estimates conditional mean `E[Y|X]`, Laplace noise derives `L1` (`MAE`) estimating conditional median, and categorical likelihood derives cross-entropy minimizing forward `KL(p_data || p_θ)`.",
        "Strictly proper scoring rules vs ranking invariants: log-loss and Brier score uniquely minimize when `p_θ(y|x)` equals true posterior probabilities, whereas `ROC-AUC` depends solely on pairwise score ranks and stays blind to systematic logit miscalibration or base-rate shifts.",
        "Imbalance & noisy-label stabilization: focal weighting `(1 - p_t)^γ`, prior-adjusted logit offsets, and label smoothing `(1 - ε)y + ε/K` bound logit norm growth (`||z|| → ∞`) and curb late-epoch memorization of corrupted human or heuristic annotations.",
      ],
      tradeoffs:
        "Supervised training delivers maximum task accuracy per parameter and predictable latency compared to zero-shot LLM prompting or unsupervised clustering, allowing compact models to outperform giant generalists on narrow schemas. However, it imposes heavy upfront labeling latency, rigid output taxonomies, and rapid performance decay whenever live input distributions drift outside the annotated support.",
      pitfalls: [
        "Masking rare-event failure behind `ROC-AUC`: at `0.1%` positive fraud/defect prevalence, massive true-negative counts keep `ROC-AUC > 0.97` even when top alerts are `90%` false positives; gate releases on `PR-AUC` and `Recall@FPR≤0.1%` instead.",
        "Uncalibrated oversampling / `SMOTE` probability distortion: upsampling minority classes shifts training prior `π_train` away from production `π_prod`, causing raw probabilities to overestimate risk by `10x–100x`; resample strictly inside training folds and apply analytical prior correction `logit + log(π_prod / π_train)`.",
        "Overfitting noisy crowd labels with hard `0/1` targets: deep models fit clean patterns early then memorize label errors; measure inter-annotator agreement (`κ`), prune discordant labels via out-of-fold confident learning, and apply early stopping or label smoothing.",
      ],
    },
    zh: {
      keyMechanics: [
        "最大似然估计（MLE）与损失函数的对偶性：高斯噪声假设导出预测条件均值 `E[Y|X]` 的 `L2`（`MSE`）损失，拉普拉斯噪声假设导出预测条件中位数且抗离群点的 `L1`（`MAE`）损失，多项分布似然则导出等价于最小化正向散度 `KL(p_data || p_θ)` 的交叉熵损失。",
        "严格恰当评分规则与排序指标的差异：对数损失（Log-Loss）和 Brier Score 仅在模型输出等于真实后验概率 `p(y|x)` 时取得唯一极小值，而 `ROC-AUC` 只衡量正负样本对的相对排序，对整体概率偏移和正负比例剧变完全不敏感。",
        "类别不平衡与噪声标签抑制：Focal 权重调制 `(1 - p_t)^γ`、先验对数几率修正与标签平滑 `(1 - ε)y + ε/K` 能限制对数几率范数无限膨胀（`||z|| → ∞`），防止大容量网络在训练后期强行记忆人工标注噪声。",
      ],
      tradeoffs:
        "相比零样本大模型提示或无监督聚类，监督学习能以极小的参数量换取最高单任务精度与确定性低延迟推理，使小模型在封闭业务域轻松击败通用大模型。但其代价是高昂的标注构建周期、僵化的标签体系，以及线上协变量或概念漂移超出标注覆盖域时的断崖式精度退化。",
      pitfalls: [
        "在极度不平衡场景下迷信 `ROC-AUC`：当正样本率仅为 `0.1%`（如风控反欺诈）时，庞大的真阴性分母会让 `ROC-AUC` 维持在 `0.97` 以上，而实际精确率却不足 `10%`；应改用 `PR-AUC` 及固定低误报率下的召回率（`Recall@FPR≤0.1%`）作为准入指标。",
        "过采样或 `SMOTE` 破坏后验概率校准：直接上采样少数类会将训练先验 `π_train` 扭曲，导致线上输出概率系统性高估数十倍；重采样必须严格限制在交叉验证训练折内部，并在推理端叠加先验对数修正 `logit + log(π_prod / π_train)`。",
        "用硬标签强行拟合高噪声众包数据：深度网络会先学习主干规律再逐条背诵错标样本；应量化标注员一致性（Cohen's `κ`），结合交叉折置信学习（Confident Learning）清洗高冲突样本，并启用早停或标签平滑。",
      ],
    },
  },

  "unsupervised-learning": {
    en: {
      keyMechanics: [
        "Linear spectral vs local manifold projections: `PCA` computes top-`k` singular vectors of centered data `X` (`SVD` of `(1/N) X^T X`) to maximize global retained variance, whereas `UMAP` and `t-SNE` optimize cross-entropy / `KL` divergence over local k-NN fuzzy simplicial graphs.",
        "Latent clustering & density objectives: `K-Means` minimizes isotropic within-cluster `L2` variance via coordinate descent, `GMM` fits full/diagonal covariances via `EM` posterior responsibilities `γ_{ik}`, and `HDBSCAN` extracts variable-density clusters + noise outliers across mutual-reachability minimum spanning trees.",
        "Self-supervised contrastive alignment (`InfoNCE` / `DINO`): maximizes cosine similarity between augmented positive views while repelling `B-1` negatives on the unit hypersphere (`-log(exp(q·k_+ / τ) / Σ exp(q·k_i / τ))`), lower-bounding mutual information without human labels.",
      ],
      tradeoffs:
        "Unsupervised algorithms unlock raw petabyte-scale logs without annotation bottlenecks and surface emergent anomaly modes invisible to closed classification schemas, yet lack unambiguous ground-truth stopping metrics. Parametric spectral/centroid methods (`PCA`, `MiniBatchKMeans`) scale linearly `O(N·d·k)` with deterministic out-of-sample projection, whereas graph/density manifold learners (`UMAP`, `HDBSCAN`) capture non-convex topology at `O(N log N)` to `O(N²)` cost without exact inverse mappings.",
      pitfalls: [
        "Unstandardized feature scales hijacking Euclidean distance: running `PCA` or `K-Means` on raw mixed units (e.g., byte counts in `10⁹` alongside ratios in `[0, 1]`) lets the largest-variance column dictate `99%` of principal axes; apply `StandardScaler` or `RobustScaler` (+ `log1p` on heavy tails) first.",
        "Over-interpreting `t-SNE` / `UMAP` global geometry: local neighborhood normalization stretches sparse regions and shrinks dense clusters, making inter-cluster gap widths visually meaningless; validate clusters quantitatively in original/embedding space via silhouette stability and downstream linear probes.",
        "Representation collapse in self-supervised learning: without strong negative pressure, asymmetry, or variance regularization, encoders trivially map every input to a constant vector achieving zero contrastive/distillation loss; monitor per-dimension embedding standard deviation and effective rank (`exp(H(σ))`).",
      ],
    },
    zh: {
      keyMechanics: [
        "线性谱分解与局部流形投影：`PCA` 对中心化矩阵做截断 `SVD`（等价于协方差阵 `(1/N) X^T X` 特征分解）以最大化全局保留方差，而 `t-SNE` 与 `UMAP` 则在近邻图上通过最小化 `KL` 散度或模糊单纯形交叉熵来保持局部拓扑邻接关系。",
        "隐变量聚类与密度提取：`K-Means` 通过坐标下降最小化各向同性簇内平方和，`GMM` 借助 `EM` 算法交替更新软后验责任度 `γ_{ik}` 与协方差矩阵，`HDBSCAN` 则基于互达距离最小生成树自动提取变密度簇并剥离背景噪声点。",
        "自监督对比表示学习（`InfoNCE` / `DINO`）：在单位超球面上拉近同一样本不同增强视图并推远批内 `B-1` 个负样本（`-log(exp(q·k_+ / τ) / Σ exp(q·k_i / τ))`），在零人工标注下最大化互信息下界。",
      ],
      tradeoffs:
        "无监督学习能零标注成本挖掘海量原始数据并发现预设分类体系之外的新型异常模式，但缺乏与下游业务直接对齐的单一黄金收敛指标。线性与质心方法（`PCA`、`MiniBatchKMeans`）具备 `O(N·d·k)` 线性扩展性与确定性的新样本投影能力，而非线性流形与密度方法（`UMAP`、`HDBSCAN`）虽能捕捉非凸结构，却要付出 `O(N log N)` 至 `O(N²)` 建图开销且缺乏精确解析逆映射。",
      pitfalls: [
        "未做量纲标准化导致大数值特征垄断欧氏距离：直接对混合单位（如千万级金额与 `[0, 1]` 比率）运行 `PCA` 或 `K-Means` 会让高方差列独占第一主成分；前置必须对长尾列做 `log1p` 并仅在训练集拟合 `StandardScaler` 或 `RobustScaler`。",
        "误读 `t-SNE` / `UMAP` 可视化图中的簇间全局距离：局部密度自适应核会压缩稠密簇、拉伸稀疏区，图上两簇间距大小并不代表真实度量远近；聚类有效性必须回到原空间或高维嵌入空间用轮廓系数与下游线性探针（Linear Probe）验证。",
        "自监督训练发生表征坍缩（Representation Collapse）：缺少充足负样本、动量教师中心化或协方差正则（`VICReg`）时，编码器会退化为输出常向量使损失归零；训练中需实时监控嵌入各维标准差及奇异值有效秩。",
      ],
    },
  },

  "feature-engineering": {
    en: {
      keyMechanics: [
        "Out-of-fold empirical Bayes target encoding: compresses ultra-high-cardinality categoricals (`10⁵+` merchant/user IDs) into smoothed scalar priors `(n_c · ȳ_c + m · ȳ_global) / (n_c + m)` computed strictly across out-of-fold partitions plus additive noise to prevent self-memorization.",
        "Geometry-aligned domain transforms: `log1p` / Yeo-Johnson transforms tame power-law skew for linear/neural layers, paired trigonometric projections `(sin(2πt/P), cos(2πt/P))` preserve wrap-around continuity (`23:59 → 00:00`), and explicit ratios/differences spare decision trees deep axis-aligned staircases.",
        "Dual-plane feature store parity: declarative point-in-time (`as-of`) window definitions materialize identical rolling statistics (`5m`, `24h`, `30d` counters/decays) into columnar offline training tables (`Parquet`) and millisecond online key-value stores (`Redis`/`DynamoDB`).",
      ],
      tradeoffs:
        "Well-engineered domain aggregates and interaction ratios allow `LightGBM`/`CatBoost` to beat deep tabular architectures (`FT-Transformer`, `TabNet`) while training in seconds and serving in `<2 ms` on commodity CPUs. The engineering price is brittle schema coupling and operational complexity: every stateful rolling window demands synchronized backfill pipelines, late-arriving event watermarks, and strict online/offline parity governance.",
      pitfalls: [
        "Pre-split stateful fit leakage: running `StandardScaler.fit_transform`, imputation medians, or target encoders on the full table before cross-validation leaks test distribution moments; bind all stateful transforms inside fold-scoped `Pipeline` / `ColumnTransformer` objects.",
        "Offline-online skew across polyglot pipelines: computing training aggregates in Spark/SQL while re-implementing live aggregates in Go/Python microservices introduces subtle null-handling and boundary-window drift; share one declarative transformation engine and log live feature distributions against offline baselines.",
        "Silent catastrophic failure on unseen categories & zero denominators: live traffic inevitably introduces unseen categorical IDs, missing sensors (`NaN`), and zero-denominator ratios (`±Inf`); reserve explicit `<UNK>`/`<MISSING>` buckets, emit binary missingness flags, and clamp denominators with `max(x, ε)`.",
      ],
    },
    zh: {
      keyMechanics: [
        "折外经验贝叶斯目标编码（Out-of-Fold Target Encoding）：将十万级高基数离散 ID 映射为平滑先验统计量 `(n_c · ȳ_c + m · ȳ_global) / (n_c + m)`，且严格仅用当前折以外的样本计算统计值，避免独热编码维度爆炸与自身标签记忆。",
        "契合模型几何归纳偏置的变换：`log1p` / Box-Cox 幂变换压缩重尾分布以适配线性层与神经网络，正余弦周期编码 `(sin(2πt/P), cos(2πt/P))` 消除 `23:59` 与 `00:00` 边界跳变，显式比值与差值交叉项则免去树模型用多层阶梯逼近斜线。",
        "离线/在线双平面特征平台对齐：通过统一的声明式算子同时驱动离线列式历史回溯（Point-in-Time `Parquet` 时间旅行连接）与在线低延迟键值存储（`Redis` 滑动窗口聚合），确保训练与实时推理读取完全同构的特征语义。",
      ],
      tradeoffs:
        "高质量的领域滑动窗口统计与显式交叉特征能让 `LightGBM` / `CatBoost` 在表格任务上稳压深度表格网络（`FT-Transformer`、`TabNet`），并保持秒级训练与亚毫秒级 CPU 推理。其工程代价是沉重的管线维护成本：每一组有状态窗口特征都需要处理迟到数据水位线、历史回填（Backfill）以及严格的离线/在线一致性治理。",
      pitfalls: [
        "切分前全量拟合有状态变换器：在划分训练/验证折之前对全表执行归一化、中位数填充或目标编码，会把测试集分布矩泄漏进训练集；所有有状态算子必须封装进 `Pipeline` 在各训练折内独立 `fit`。",
        "跨语言重写导致的训练-服务偏差（Training-Serving Skew）：离线用 SQL/Spark 算窗口均值、线上用 Java/Go 重写一套近似逻辑，极易在空值处理与开闭区间边界上产生静默偏移；应统一特征定义并在上线初期比对线上实时特征落盘日志与离线回溯结果。",
        "未登录类别与除零异常击穿线上服务：生产流量必然出现新商品/新用户 ID、字段缺失（`NaN`）以及分母为零（`±Inf`）；必须预留显式 `<UNK>` 桶、补充二值缺失指示列（`is_missing`），并对所有比值分母施加 `max(abs(x), ε)` 保护。",
      ],
    },
  },

  "linear-algebra": {
    en: {
      keyMechanics: [
        "Singular Value Decomposition (`A = U Σ V^T`) & numerical conditioning: decomposes any `m × n` linear map into orthogonal basis rotations and singular scalings `σ_1 ≥ ... ≥ σ_r`, governing optimal rank-`r` compression (`LoRA` adapters, Eckart-Young theorem), pseudoinverses, and solver error amplification via `κ(A) = σ_max / σ_min`.",
        "Batched tensor contractions (`GEMM` & `einsum`): attention scores (`einsum('bthd,bshd->bhts', Q, K)`), projections, and MLP layers reduce to tiled general matrix multiplications where arithmetic intensity `2mnk / 2(mn + nk + mk)` determines whether execution hits Tensor Core FLOP ceilings or stalls on HBM bandwidth.",
        "Subspace projections & operator norms: orthogonal projections `P = U U^T` isolate latent directions across residual streams, while spectral norm `||W||_2 = σ_max(W)` bounds worst-case layerwise amplification (`||Wx||_2 ≤ σ_max ||x||_2`) versus Frobenius energy `||W||_F = √(Σ σ_i²)`.",
      ],
      tradeoffs:
        "Dense unstructured matrices maximize hardware `GEMM` efficiency (`>70%` peak Tensor Core TFLOPS via cache/SRAM tiling) at `O(m·n)` memory and `O(m·n·k)` compute, whereas low-rank (`A B^T`, rank `r << min(m,n)`) or block-sparse factorizations cut parameter footprint to `r(m + n)` at the price of bounded expressive rank and extra kernel launch latency when `r` is tiny. Likewise, exact `SVD` costs `O(min(m²n, mn²))`, making randomized subspace iteration (`O(mn log r)`) essential for billion-scale weight analysis.",
      pitfalls: [
        "Explicitly inverting normal equations `(X^T X)^{-1} X^T y`: forming `X^T X` squares the condition number (`κ(X^T X) = κ(X)²`), wiping out half of `FP32` mantissa precision on collinear features; solve linear systems directly via `QR` / Cholesky / `torch.linalg.lstsq`.",
        "Silent broadcasting outer-product bugs: subtracting a `(B, 1)` prediction vector from a `(B,)` target vector broadcasts silently into a `(B, B)` matrix whose `.mean()` still yields a valid scalar loss while scrambling sample pairings; enforce explicit `einsum` or shape assertions.",
        "Tile-misaligned dimensions falling off Tensor Core fast paths: vocabulary or hidden sizes not divisible by `64` or `128` (e.g., `V = 50,257` instead of `50,304`) force boundary-padding fallback kernels in cuBLAS, dropping `lm_head` throughput by `20%–50%`.",
      ],
    },
    zh: {
      keyMechanics: [
        "奇异值分解（`A = U Σ V^T`）与数值条件数：将任意 `m × n` 线性算子分解为正交旋转与奇异值缩放 `σ_1 ≥ ... ≥ σ_r`，既给出了 Frobenius/谱范数下的最优低秩近似（支撑 `LoRA` 与模型压缩），也通过条件数 `κ(A) = σ_max / σ_min` 刻画了线性系统的误差放大倍数。",
        "批处理张量缩并（`GEMM` 与 `einsum`）：多头注意力打分（`einsum('bthd,bshd->bhts', Q, K)`）与前馈投影本质都是分块通用矩阵乘；其算术强度 `mnk / (mn + nk + mk)` 直接决定算子是跑满 GPU Tensor Core 算力峰值还是卡死在显存带宽（如单步 `GEMV` 解码）。",
        "子空间投影与矩阵范数约束：正交投影阵 `P = U U^T` 决定了多头子空间在残差流上的读写几何，而谱范数 `||W||_2 = σ_max(W)` 控制单层最坏情况下的 Lipschitz 拉伸上界（区别于度量总能量的 Frobenius 范数 `||W||_F = √(Σ σ_i²)`）。",
      ],
      tradeoffs:
        "稠密无结构矩阵能最大化契合 GPU Tensor Core 分块流水线（实测可达峰值算力的 `70%+`），但需承担 `O(m·n)` 显存与 `O(m·n·k)` 计算量；低秩分解（`U V^T`，`r << min(m,n)`）虽将参数降至 `r(m+n)`，却限制了线性映射的表达秩且在小秩下引入额外访存开销。同理，精确全量 `SVD` 复杂度高达 `O(min(m²n, mn²))`，大模型权重谱分析必须改用随机化 `SVD`（`O(mn log r)`）。",
      pitfalls: [
        "显式求逆解正规方程 `(X^T X)^{-1} X^T y`：构造 `X^T X` 会使条件数平方（`κ(X^T X) = κ(X)²`），在共线特征与 `FP32` 下引发灾难性有效数字抵消；线性方程组求解一律改用 `QR`、Cholesky 或基于 `SVD` 的 `torch.linalg.lstsq`。",
        "静默广播生成错误外积：将形状 `(B, 1)` 的预测张量与形状 `(B,)` 的标签相减会自动广播成 `(B, B)` 两两交叉矩阵，取 `.mean()` 后损失依然是合法标量但监督信号已彻底错乱；关键边界务必用 `einops` 或显式 `assert x.shape == y.shape` 校验。",
        "矩阵维度未对齐硬件 Tile 倍数：词表或隐藏维取奇数（如 GPT-2 原始 `50257` 而非补齐到 `64` / `128` 倍数的 `50304`）会导致 cuBLAS 退回非对齐慢路径，使 `lm_head` 矩阵乘吞吐无故暴跌 `20%–50%`。",
      ],
    },
  },

  probability: {
    en: {
      keyMechanics: [
        "Divergence asymmetry (`Forward` vs `Reverse` `KL`): minimizing cross-entropy `H(p, q) = H(p) + KL(p || q)` in `MLE`/`SFT` enforces mode-covering behavior (`q(x) > 0` wherever `p(x) > 0`, risking blurry mean mass between modes), whereas reverse `KL(q || p)` in on-policy RL and variational `ELBO` is mode-seeking (`q` collapses onto high-density peaks of `p`).",
        "Log-domain stabilization (`Log-Sum-Exp` identity): shifting exponents by `m = max_i z_i` via `log Σ_i exp(z_i) = m + log Σ_i exp(z_i - m)` bounds all exponential arguments to `≤ 0`, eliminating `FP16`/`BF16` overflow while preserving exact normalized log-likelihoods.",
        "Predictive calibration & sampling truncation: softmax temperature `z_i / T` rescales Shannon entropy before `top-p` (cumulative probability mass truncation) or `min-p` filtering, while Expected Calibration Error (`ECE`) measures alignment between predicted confidence `p̂` and empirical accuracy.",
      ],
      tradeoffs:
        "Point-estimate `MLE`/`MAP` training runs in `1×` memory and `1×` forward latency, whereas approximate Bayesian inference (`Deep Ensembles`, `MC-Dropout`, Laplace approximations) multiplies serving compute or VRAM by `K×` (`K = 5–20`) to separate epistemic model ignorance from irreducible aleatoric data noise. Similarly, forward-`KL` distillation preserves broad output diversity at the risk of hallucinating low-density valleys, while reverse-`KL` sharpens modal accuracy at the cost of entropy collapse.",
      pitfalls: [
        "Chaining `torch.log(torch.softmax(logits, dim=-1))` or multiplying raw sequence probabilities `Π_t p_t`: rare-token probabilities underflow to exact `0.0` in floating point, turning `log(0)` into `-Inf` and backward gradients into `NaN`; compute strictly in log-space via `F.log_softmax` or `F.cross_entropy`.",
        "Treating max softmax probability as an out-of-distribution (`OOD`) detector: because `softmax(z)` depends only on hyperplane margins, inputs arbitrarily far from training support frequently yield `0.999+` confidence; pair temperature scaling with energy scores (`-T log Σ exp(z_i/T)`) or embedding Mahalanobis distance.",
        "Base-rate neglect (`Bayes' rule`) in production alerting: a `99%`-specific detector deployed on a `1-in-2,000` event stream still yields `PPV = 0.99·0.0005 / (0.99·0.0005 + 0.01·0.9995) ≈ 4.7%` precision; always project precision/alert volume using true production priors.",
      ],
    },
    zh: {
      keyMechanics: [
        "正向与反向 `KL` 散度的非对称性：`MLE` 与 `SFT` 最小化交叉熵等价于正向 `KL(p_data || q_θ)`，具有“覆盖多峰（Mode-Covering）”特性（凡真实分布有概率处模型不敢置零，易在双峰谷底分配平庸概率）；而在线 RL 与变分推断最小化反向 `KL(q_θ || p)`，具有“锁定单峰（Mode-Seeking）”特性，使生成更锐利但易丧失多样性。",
        "对数域数值稳定恒等式（`Log-Sum-Exp`）：利用 `log Σ_i exp(z_i) = m + log Σ_i exp(z_i - m)`（其中 `m = max_i z_i`）将指数输入严格约束在 `( -∞, 0 ]` 区间，彻底杜绝 `FP16`/`BF16` 下的 `exp()` 上溢与全零下溢。",
        "概率校准与截断采样：温度系数 `z_i / T` 在 `top-p`（核采样累积质量截断）或 `min-p` 过滤前重塑输出分布的香农熵，而期望校准误差（`ECE`）则定量评估预测置信度 `p̂` 与真实命中频率的一致程度。",
      ],
      tradeoffs:
        "单点极大似然（`MLE` / `MAP`）仅需 `1×` 显存与单次前向推理开销，但无法区分数据固有的偶然不确定性（Aleatoric）与模型认知盲区带来的认知不确定性（Epistemic）。深度集成（Deep Ensembles）或拉普拉斯近似虽能提供可靠的认知不确定性以触发安全拒答，却要付出 `K×`（`5–20` 倍）的推理算力或显存成本；同理，正向 `KL` 蒸馏倾向保持广谱多样性，而反向 `KL` 优化则以牺牲熵值换取峰值锐度。",
      pitfalls: [
        "先算 `softmax` 再套 `log` 或连乘长序列原始概率 `Π_t p_t`：低频词概率在浮点下会直接下溢为精确的 `0.0`，导致 `log(0) = -Inf` 并在反向传播瞬间炸出 `NaN`；工程实现必须全程停留在对数域，统一调用融合算子 `F.log_softmax` 或 `F.cross_entropy`。",
        "直接拿 Softmax 最大概率当分布外（`OOD`）拒识阈值：线性分类超平面远离训练簇的陌生输入往往产生极大内积，使 Softmax 给出 `0.999+` 的虚假高置信度；应结合温度校准、自由能分数（`-T log Σ exp(z_i/T)`）或特征空间马氏距离做 `OOD` 检测。",
        "上线告警忽视贝叶斯先验基率（Base-Rate Neglect）：即便模型特异度高达 `99%`，放到正例率仅 `0.05%` 的真实全量流量中，其精准率（`PPV`）也只有约 `4.7%`；阈值拍板前必须代入线上真实先验分布核算每日人工审核工单量。",
      ],
    },
  },

  optimization: {
    en: {
      keyMechanics: [
        "Diagonal preconditioning & decoupled weight decay (`AdamW`): tracks bias-corrected first moments `m̂_t` (`β_1 ≈ 0.9`) and second moments `v̂_t` (`β_2 ≈ 0.95` in LLMs) to normalize step sizes across ill-conditioned parameter groups, applying decay `θ ← (1 - ηλ)θ - η m̂_t / (√v̂_t + ε)` outside the `1/√v̂_t` adaptive denominator.",
        "Matrix-orthogonalized updates (`Muon` / `Shampoo`): instead of coordinate-wise diagonal scaling, 5-step Newton-Schulz polynomial iterations approximate semi-orthogonal polar projection `U V^T` of 2D momentum matrices `M_t`, amplifying rare low-singular-value feature directions without storing an `O(N²)` full Hessian.",
        "Schedule geometry & norm clipping: linear warmup prevents divergent early steps while `v_t` accumulators have high estimation variance, Cosine or Warmup-Stable-Decay (`WSD`) anneals step noise near minima, and global norm clipping (`||g||_2 ≤ 1.0`) caps steep curvature cliffs.",
      ],
      tradeoffs:
        "`SGD` with momentum consumes only `4 bytes/param` of `FP32` optimizer state and generalizes competitively on well-normalized CNNs, yet fails to converge efficiently on Transformers where embedding, attention, and MLP blocks exhibit `10³×` Hessian curvature spread. `AdamW` (and `Muon` on hidden 2D matrices paired with `AdamW` on embeddings/heads) accelerates token-to-loss convergence by `2x–5x`, trading `8 bytes/param` of `FP32` moment VRAM (or `2 bytes/param` with blockwise `8-bit AdamW`).",
      pitfalls: [
        "Decaying 1D normalization gains and biases: passing `model.parameters()` indiscriminately into `AdamW(weight_decay=0.1)` shrinks `RMSNorm`/`LayerNorm` scale vectors and biases against activation variance; split param groups so `weight_decay = 0.0` for all `p.ndim < 2` tensors.",
        "Using coupled `torch.optim.Adam(weight_decay=...)` instead of `AdamW`: adding `λθ` to raw gradients pushes `λ²θ²` into `v_t`, making regularization weakest on parameters with large historical gradients; always use decoupled `AdamW` (`fused=True` on CUDA).",
        "Leaving default `β_2 = 0.999` during large-batch LLM pretraining: a `1,000`-step exponential memory window lags behind sudden loss spikes, freezing tiny denominators or locking polluted variance for thousands of steps; lower `β_2` to `0.95` for faster spike recovery.",
      ],
    },
    zh: {
      keyMechanics: [
        "自适应对角预条件与解耦权重衰减（`AdamW`）：维护偏差修正后的一阶动量 `m̂_t`（`β_1 ≈ 0.9`）与二阶矩 `v̂_t`（大模型常用 `β_2 ≈ 0.95`）以均衡病态曲率方向上的步长，并将权重衰减独立于自适应分母之外执行 `θ ← (1 - ηλ)θ - η m̂_t / (√v̂_t + ε)`。",
        "矩阵正交化二阶近似更新（`Muon` / `Shampoo`）：跳出逐元素对角缩放，利用 5 步 Newton-Schulz 多项式迭代在 `BF16` 下逼近二维动量矩阵的半正交极分解 `U V^T`，在不存储 `O(N²)` 完整海森阵的前提下拉齐小奇异值特征方向的学习效率。",
        "学习率调度与全局梯度裁剪：线性预热（Warmup）消除训练初期 `v_t` 统计量方差过大引发的步长爆炸，余弦退火或 `WSD`（预热-恒定-骤降）调度压低收敛末期随机噪声，全局 `L2` 范数裁剪（`clip_grad_norm_ = 1.0`）则截断局部高曲率悬崖冲击。",
      ],
      tradeoffs:
        "带动量的 `SGD` 仅需 `4 Bytes/参数` 的 `FP32` 状态显存且在传统卷积网络上往往收敛到更平坦的极小值，但在词嵌入、注意力与前馈层曲率跨度相差数千倍的 Transformer 上几乎无法有效训练。`AdamW`（或隐层二维矩阵用 `Muon`、嵌入层用 `AdamW`）可将收敛所需的 Token 数缩短 `2–5` 倍，代价是额外消耗 `8 Bytes/参数` 的 `FP32` 一二阶状态显存（需借 `FSDP` 分片或 `8-bit` 分块量化优化器压缩）。",
      pitfalls: [
        "对一维归一化缩放参数与偏置施加权重衰减：直接将全模型参数丢进 `AdamW(weight_decay=0.1)` 会无谓压迫 `RMSNorm` / `LayerNorm` 的 `weight` 和 `bias`；必须按维度分组，对所有 `p.ndim < 2` 的张量与偏置强制设 `weight_decay = 0.0`。",
        "误用耦合正则的 `torch.optim.Adam(weight_decay=...)`：传统 `Adam` 把 `L2` 梯度项混入 `v_t`，导致历史梯度越大的权重实际受到的衰减反而被 `1/√v_t` 削弱；深度学习与大模型训练应一律显式选用解耦的 `AdamW`（开启 `fused=True` 融合内核）。",
        "大模型预训练沿用默认 `β_2 = 0.999`：长达上千步的二阶矩指数半衰期在遭遇脏数据尖峰（Loss Spike）后会长时间锁死污染方差，拖慢恢复甚至引发连环发散；预训练通常将 `β_2` 调低至 `0.95` 以加快方差自适应响应。",
      ],
    },
  },

  "gradient-descent": {
    en: {
      keyMechanics: [
        "Critical batch size & gradient noise scale: mini-batch gradient `g_B` has covariance `(1/B) Σ_g`; below `B_crit ≈ tr(H Σ_g) / ||∇L||²`, increasing global batch `B` reduces required optimization steps almost `1:1` (time-saving regime), whereas scaling `B >> B_crit` yields diminishing step reduction and wastes total training FLOPs.",
        "Micro-batch gradient accumulation: accumulating `K` sequential micro-steps (`(loss / K).backward()`) before one `optimizer.step()` decouples mathematical batch size `B_global = B_micro × K × DP_ranks` from single-GPU activation memory limits.",
        "Edge-of-Stability discretization dynamics: finite step size `η` remains linearly stable only while top Hessian sharpness `λ_max(H) ≤ 2/η`; in practice, deep training self-regulates right along `λ_max ≈ 2/η`, Steering trajectories away from razor-sharp basins that continuous flow would enter.",
      ],
      tradeoffs:
        "Tiny micro-batches (`B = 1–4`) inject strong implicit gradient noise and fit on small GPUs, but starve Tensor Cores with low arithmetic intensity and stretch wall-clock runtime across millions of serial steps. Pushing batch size up to `B_crit` maximizes cluster throughput (`tokens/sec`), while exceeding `B_crit` requires aggressive warmup, `LAMB`/`LARS` layerwise trust ratios, and more total tokens to reach equivalent validation loss.",
      pitfalls: [
        "Unscaled loss during `K`-step gradient accumulation: calling `loss.backward()` on `reduction='mean'` micro-losses without `loss = loss / K` silently multiplies effective gradient norms (tripping gradient clipping prematurely) and effective learning rate (under `SGD`) by `K×`.",
        "Token-count weighting bias across padded micro-batches: averaging `mean`-reduced losses across micro-batches with unequal non-pad token counts over-weights short sequences; sum raw token losses and divide once by total global non-pad token count across all `K × DP` shards.",
        "Linearly scaling LR (`η ∝ k`) blindly past `B_crit` or without warmup adjustment: multiplying `B` by `8×` and `η` by `8×` instantaneously violates `η < 2/λ_max` early in training; use `√k` scaling for `AdamW`, extend warmup steps, and stop increasing `B` once step efficiency plateaus.",
      ],
    },
    zh: {
      keyMechanics: [
        "临界批大小（Critical Batch Size）与梯度噪声尺度：小批量梯度协方差为 `(1/B) Σ_g`；当全局批大小低于 `B_crit ≈ tr(H Σ_g) / ||∇L||²` 时，批大小翻倍可近似减半总更新步数（缩短挂钟时间且不浪费算力），一旦远超 `B_crit` 则噪声已饱和，继续扩批只会白白消耗总 FLOPs。",
        "微批次梯度累积（Gradient Accumulation）：连续执行 `K` 个微批次的 `(loss / K).backward()` 后再统一触发一次 `optimizer.step()`，在不增加单卡峰值激活显存的前提下，在数学上精确复现 `B_global = B_micro × K × DP_ranks` 的大批量梯度。",
        "稳定性边缘（Edge of Stability）离散动力学：有限步长离散迭代的线性稳定上界为最大海森特征值 `λ_max(H) ≤ 2/η`；深度网络训练往往自发悬停在 `λ_max ≈ 2/η` 边界震荡前进，从而隐式排斥过于尖锐的局部极小值。",
      ],
      tradeoffs:
        "极小批次（`B = 1–4`）显存占用极低且富含逃离鞍点的随机梯度噪声，但算术强度过低会导致 GPU Tensor Core 严重闲置并拉长串行迭代总耗时。将全局批大小推升至 `B_crit` 附近能最大化集群有效吞吐（`Tokens/s`），而强行突破 `B_crit` 做超大批量训练不仅样本效率下滑，还必须依赖更长预热与 `LAMB` / `LARS` 逐层信任比校正才能避免泛化退化。",
      pitfalls: [
        "`K` 步梯度累积漏除缩放因子 `K`：对 `reduction='mean'` 的微批次损失直接累加 `.backward()` 而不先除以 `K`，会使裁剪前的真实梯度范数暴涨 `K` 倍（导致梯度裁剪提前误触发）并在 `SGD` 下把等效学习率放大 `K` 倍。",
        "变长序列 Padding 造成微批次间样本权重失真：当不同微批次或不同 DP 卡的有效非 Pad Token 数不等时，直接对各微批次 `mean` 损失求平均会变相放大短句的权重；应先按 `sum` 汇总全局所有有效 Token 损失，再统一除以该步全局真实有效 Token 总数。",
        "跨越临界批大小后仍机械套用线性学习率缩放（`η ∝ k`）：批大小扩大 `8` 倍时直接将 `AdamW` 学习率乘 `8` 极易突破 `2/λ_max` 稳定上界瞬间发散；`AdamW` 下通常优先采用平方根缩放（`√k`）或经验幂律微调，并同步拉长预热步数。",
      ],
    },
  },

  "python-for-ml": {
    en: {
      keyMechanics: [
        "Control-plane / data-plane separation under the `GIL`: Python executes strictly as an orchestration layer dispatching heavy tensor/string pipelines to `GIL`-releasing C++/Rust/CUDA kernels (`ATen`, `tokenizers`, `Polars`), while multi-core CPU ingestion bypasses single-interpreter locks via multi-process `DataLoader` shared-memory queues.",
        "Zero-copy binary memory protocols (`DLPack`, `Buffer Protocol`, `mmap`): memory-mapping flat pre-tokenized `.bin` / `Arrow` / `Safetensors` files streams pages directly from OS page cache into pinned host DMA buffers without Python `pickle` object allocation or serialization copies.",
        "Reproducible runtime & typed experiment contracts: locking exact transitive wheel hashes and CUDA toolchains (`uv.lock`), validating configs via `Pydantic`/`tyro` schemas, and seeding `python`, `numpy`, `torch`, and per-worker `DataLoader` PRNGs eliminate silent drift between research notebooks and cluster jobs.",
      ],
      tradeoffs:
        "Python maximizes research iteration speed by unifying CUDA compilers (`Triton`), distributed runtimes (`Ray`, `torchrun`), and serving stacks (`vLLM`, `FastAPI`) in one expressive language, paying a `50x–200x` interpreter overhead whenever per-sample/per-token loops touch native Python objects. Pushing hot loops into vectorized array ops, Rust extensions, or `torch.compile` preserves C++-class data-plane speed without surrendering Python's ecosystem.",
      pitfalls: [
        "Copy-on-Write (`CoW`) memory explosion across `fork`ed `DataLoader` workers: holding a large Python `list[str]` or `dict` index inside `Dataset.__init__` causes Python reference-count writes on every read, duplicating multi-gigabyte pages per worker until host `OOM`; store dataset indices in flat `np.ndarray`, `Arrow`, or `mmap` buffers.",
        "C++/CUDA ABI wheel collisions (`undefined symbol` in `flash-attn` or `vllm`): installing prebuilt binary wheels compiled against mismatched `PyTorch` or `CXX11_ABI` flags breaks runtime dynamic linking; pin exact `--find-links` wheels inside `uv.lock` and verify inside immutable container images.",
        "Starving GPUs via synchronous Python I/O or regex tokenization inside `__getitem__`: watching `nvidia-smi` oscillate between `0%` and `100%` typically signals CPU Python preprocessing bottlenecks; pre-tokenize offline to binary shards and enable `num_workers > 0`, `pin_memory=True`, and `persistent_workers=True`.",
      ],
    },
    zh: {
      keyMechanics: [
        "`GIL` 约束下的控制面与数据面解耦：Python 在现代 AI 栈中仅扮演轻量级图调度控制面，真正的矩阵与字符串重负载均下沉至释放 `GIL` 的 C++/Rust/CUDA 原生扩展（`ATen`、`tokenizers`、`Polars`），多核数据供给则通过多进程 `DataLoader` 共享内存队列绕开单解释器锁。",
        "零拷贝二进制内存协议（`DLPack`、`Buffer Protocol`、`mmap`）：通过内存映射读取扁平化的预分词 `.bin`、`Arrow` 或 `Safetensors` 权重文件，可直接将操作系统页缓存映射至锁页主机内存（Pinned RAM），彻底规避 Python `pickle` 反序列化与对象头开销。",
        "确定性环境与强类型实验契约：借助 `uv.lock` 锁死传递依赖与 CUDA ABI 版本，配合 `Pydantic` / `dataclass` 强类型配置校验及全局/子进程独立随机种子（`worker_init_fn`），消除交互式 Notebook 与分布式集群作业之间的隐式环境漂移。",
      ],
      tradeoffs:
        "Python 凭借对 `PyTorch`、`Triton`、`Ray` 与 `vLLM` 的无缝胶合能力提供了无可替代的研发迭代速度，但一旦热路径退回原生 Python 循环操作 `list` / `dict`，就会付出 `50–200` 倍的解释器调度税。将逐样本/逐 Token 逻辑全部向量化或下沉至 Rust 数据管线与 `torch.compile` 编译内核，才能在不放弃生态敏捷性的前提下拿回近似 C++ 的数据面吞吐。",
      pitfalls: [
        "`fork` 多进程 `DataLoader` 触发写时复制（`CoW`）宿主内存雪崩：在 `Dataset.__init__` 中保存百万级 Python `list` 或 `dict` 会因读取时修改对象引用计数而触发内存页分裂，使主机内存按 `num_workers` 倍数暴涨直至被系统 `OOM Killer` 强杀；索引元数据必须改存进连续 `np.ndarray`、`Arrow` 或 `mmap` 缓冲区。",
        "C++/CUDA 扩展 ABI 符号冲突（如 `flash-attn` 报 `undefined symbol`）：混装针对不同 `PyTorch` 次版本或 `CXX11_ABI` 编译的二进制 Wheel 包会导致动态链接崩溃；必须用锁文件固定精确构建版本并在容器镜像构建期完成导入自检。",
        "在 `__getitem__` 内做同步磁盘小文件读取或纯 Python 正则清洗导致 GPU 饥饿：若 GPU 利用率呈锯齿状在 `0%–100%` 间跳变，通常意味着 CPU 供给断流；应离线预分词合并为连续分片，并开启 `num_workers`、`pin_memory=True` 与 `persistent_workers=True`。",
      ],
    },
  },

  numpy: {
    en: {
      keyMechanics: [
        "Strided view architecture (`data`, `shape`, `strides`, `dtype`): an `ndarray` decouples logical multi-dimensional indexing (byte offset `Σ_k i_k · stride_k`) from a flat contiguous memory block, enabling `O(1)` zero-copy slicing, axis permutation (`transpose`), and stride-compatible `reshape`.",
        "Zero-stride broadcasting & `SIMD` `ufunc` execution: trailing dimension alignment stretches size-`1` axes virtually by setting `stride = 0` without replicating bytes in RAM, dispatching tight C loops compiled for `AVX-512`/`NEON` vector lanes and multi-threaded `BLAS` (`OpenBLAS`/`MKL`).",
        "View vs copy indexing boundary: basic slice indexing (`a[:, 1::2]`) always aliases the parent buffer (`b.base is a`), whereas fancy integer-array or boolean-mask indexing (`a[idx]`, `a[a > 0]`) gathers non-regular offsets into a newly allocated contiguous copy.",
      ],
      tradeoffs:
        "`NumPy` provides the universal zero-dependency CPU array lingua franca with `O(1)` `np.memmap` petabyte-scale file slicing and minimal call overhead on small-to-medium arrays, outperforming GPU transfers when host-to-device PCIe latency exceeds compute time. However, eager `NumPy` lacks cross-operator loop fusion (evaluating `y = a * b + c - d` allocates three full intermediate arrays that spill out of CPU L2/L3 cache), lacks `autograd`, and stays CPU-bound compared to `PyTorch`, `JAX`, or `Numba`.",
      pitfalls: [
        "Silent parent corruption via view mutation vs lost writes on fancy copies: mutating `view = arr[:10]; view[:] = 0` overwrites `arr`, whereas chained mask assignment `arr[mask][:, 0] = 0` writes to a discarded temporary copy leaving `arr` untouched (use single-tuple `arr[mask, 0] = 0`!).",
        "Accidental `(N, 1)` vs `(N,)` outer-product broadcasting: subtracting a column vector `(100000, 1)` from a 1D vector `(100000,)` silently allocates a `40 GB` `(100000, 100000)` `float32` matrix; standardize 1D/2D conventions and assert exact output shapes.",
        "Default `float64` memory bloat & BLAS thread oversubscription: `np.zeros`/`np.linspace` default to `float64` (`2×` RAM and incompatible with default `FP32`/`BF16` `PyTorch` modules), and spawning `16` `DataLoader` workers each running `16` `OpenBLAS` threads thrashes `256` CPU threads (`OMP_NUM_THREADS=1` per worker fixes it).",
      ],
    },
    zh: {
      keyMechanics: [
        "步幅视图内存模型（`data`、`shape`、`strides`、`dtype`）：`ndarray` 通过字节步幅公式 `offset = Σ_k i_k · stride_k` 将多维逻辑形状与底层一维连续内存块解耦，使常规切片、转置（`transpose`）以及步幅兼容的 `reshape` 均以 `O(1)` 零拷贝视图瞬间完成。",
        "零步幅广播与 `SIMD` 向量化 `ufunc`：从右向左对齐形状并将长度为 `1` 的维度步幅设为 `stride = 0`，无需在物理内存中复制任何元素即可完成虚拟扩展，底层直通 `AVX-512` / `NEON` 指令集与多线程 `OpenBLAS` / `MKL`。",
        "视图（View）与副本（Copy）的索引分界：基础步长切片（`a[:, ::2]`）始终共享父数组物理内存（`np.shares_memory` 为真），而整数数组或布尔掩码花式索引（`a[idx]`、`a[mask]`）因访存跨度不规则，必定分配全新连续内存并发生数据拷贝。",
      ],
      tradeoffs:
        "`NumPy` 是 CPU 数值计算的通用底层标准，配合 `np.memmap` 可在零内存膨胀下随机切片 TB 级预训练语料分片，且在中小规模数组上省去了 PCIe 跨设备搬运开销。但即时求值（Eager）的 `NumPy` 缺乏算子融合能力——诸如 `a * b + c - d` 的链式表达式会反复分配巨型临时数组冲刷 CPU L3 缓存，且不支持 GPU 加速与自动求导（此类场景应切换至 `PyTorch` + `torch.compile` 或 `Numba`）。",
      pitfalls: [
        "视图原地修改污染原数据与链式花式索引写入丢失：对切片视图执行 `sub = arr[:10]; sub *= 0` 会静默篡改原数组，反之链式掩码赋值 `arr[mask][:, 0] = 0` 修改的只是临时副本导致原数组纹丝不动（必须合并为单次索引 `arr[mask, 0] = 0`）。",
        "`(N, 1)` 与 `(N,)` 隐式广播引爆 `O(N²)` 内存：将形状 `(100000, 1)` 的列向量与 `(100000,)` 的一维数组相减会瞬间申请 `40 GB`（`float32`）的 `(100000, 100000)` 矩阵触发系统 `OOM`；运算前务必统一张量秩并断言输出 `.shape`。",
        "默认 `float64` 翻倍开销与底层 BLAS 线程争用：`np.array` / `np.zeros` 默认生成 `float64`（既翻倍占用内存又会在喂入 `PyTorch` `FP32` 模型时报类型错误），且多进程 `DataLoader` 下每个子进程默认拉满 `OpenBLAS` 线程会导致百核争抢上下文切换（子进程内务必设 `OMP_NUM_THREADS=1`）。",
      ],
    },
  },

  pytorch: {
    en: {
      keyMechanics: [
        "Asynchronous CUDA stream dispatch & caching allocator: Python tensor ops enqueue non-blocking kernel launches onto CUDA streams while PyTorch's caching allocator recycles HBM blocks in user space without costly synchronizing `cudaMalloc`/`cudaFree` OS calls.",
        "Compiler stack (`torch.compile`: `TorchDynamo` → `AOTAutograd` → `TorchInductor`): captures Python bytecode frames, traces joint forward-backward ATen graphs, and fuses chains of memory-bound pointwise/reduction ops (`RMSNorm`, `RoPE`, `SwiGLU`) into single-pass `Triton` kernels.",
        "Mixed-precision (`BF16` `autocast`) & DMA pipelining: `torch.bfloat16` retains `FP32`'s full `8`-bit exponent dynamic range (`~10⁻³⁸` to `3.4×10³⁸`) for Tensor Core `GEMM`s while accumulating reductions/master weights in `FP32`, fed overlap-free via `pin_memory=True` and `.to(device, non_blocking=True)`.",
      ],
      tradeoffs:
        "Eager `PyTorch` offers unmatched interactive debugging where any tensor shape or branch can be inspected mid-forward with zero compile wait, at the price of Python dispatch overhead and excessive HBM reads/writes on un-fused elementwise chains. Enabling `torch.compile` recovers `30%–100%+` training and serving speedups plus lower activation memory, trading `30–180s` warmup compilation time and sensitivity to dynamic tensor shapes causing graph breaks or recompilation storms.",
      pitfalls: [
        "Implicit host-device stream synchronizations inside the training loop: calling `loss.item()`, `tensor.cpu()`, `print(x)`, or Python `if (x > 0).any():` every step stalls the CPU until the entire GPU stream drains; accumulate metrics on GPU and read `.item()` only on logging intervals.",
        "Missing `model.eval()` + `torch.inference_mode()` during validation/serving: forgetting `model.eval()` leaves `Dropout` stochasticity and `BatchNorm` batch updates active, while omitting `torch.inference_mode()` builds full autograd graphs that leak HBM across requests.",
        "Non-contiguous `.view()` crashes vs hidden `.contiguous()` copies: calling `.transpose(1, 2)` permutes strides without moving HBM data, causing subsequent `.view()` to fail; use `.reshape()` consciously knowing it triggers an HBM copy, or fuse transposes inside `scaled_dot_product_attention`.",
      ],
    },
    zh: {
      keyMechanics: [
        "异步 CUDA 流调度与显存缓存分配器：Python 端算子调用仅向 GPU 命令队列非阻塞地投递内核启动指令便立即返回，同时内置的 Caching Allocator 在用户态复用显存块，避开昂贵且强制全局同步的 `cudaMalloc` / `cudaFree` 系统调用。",
        "`torch.compile` 编译融合栈（`TorchDynamo` → `AOTAutograd` → `TorchInductor`）：拦截 Python 字节码捕获前向与反向联合计算图，将原本多次读写 HBM 的逐元素与归约算子链（如 `RMSNorm`、`RoPE`、`SwiGLU`）自动融合为单次片上 `Triton` 内核。",
        "混合精度（`BF16` `autocast`）与锁页 DMA 流水线：`BF16` 保留了与 `FP32` 完全相同的 `8` 位指数动态范围（无需 `GradScaler` 即可跑满 Tensor Core），配合 `FP32` 累加归约与 `pin_memory=True` + `non_blocking=True` 主机到显存异步传输。",
      ],
      tradeoffs:
        "动态即时模式（Eager Mode）支持任意 Python 条件分支与逐行断点调试，但在零碎逐元素算子上受制于 Python 发射开销与频繁 HBM 往返带宽瓶颈。开启 `torch.compile` 通常能白拿 `30%–100%+` 的吞吐提升并压缩峰值显存，代价是首次运行需经历数十秒至数分钟的冷启动编译，且必须严格管控动态形状以免触发图断裂（Graph Breaks）与重复编译风暴。",
      pitfalls: [
        "训练热循环内隐藏的 CPU-GPU 强制同步点：每步调用 `loss.item()`、`x.cpu()`、打印张量或写 `if (mask.sum() > 0):` 会迫使 CPU 阻塞等待 GPU 流水线排空，导致算力利用率断崖下跌；应在 GPU 侧累积标量张量，仅每隔 `N` 个日志步同步读取一次。",
        "验证或线上推理漏写 `model.eval()` 与 `torch.inference_mode()`：未切 `eval()` 会使 `Dropout` 持续随机丢弃并污染 `BatchNorm` 统计量，而漏套 `torch.inference_mode()` 则会在后台持续构建完整的自动求导图，几轮请求内即可撑爆全部显存。",
        "转置后张量步幅非连续引发 `.view()` 报错：多头注意力执行 `.transpose(1, 2)` 仅修改元数据步幅而未重排物理显存，直接接 `.view()` 必抛异常；需明确在需要物理重排处调用 `.contiguous()`（或交由原生支持非连续视图的融合 `SDPA` 内核处理）。",
      ],
    },
  },

  autograd: {
    en: {
      keyMechanics: [
        "Define-by-Run reverse-mode tape & `_version` tracking: every op with `requires_grad=True` constructs a dynamic DAG of `Node` (`grad_fn`) objects storing saved tensor handles and version counters so `.backward()` traverses topological reverse order computing Vector-Jacobian Products (`v^T J`).",
        "Selective activation checkpointing (`torch.utils.checkpoint`): drops memory-heavy intermediate block activations during forward execution and recomputes local subgraphs on-demand during backward traversal, trading `~25%–33%` extra FLOPs to cut activation HBM by `3x–8x`.",
        "Custom `torch.autograd.Function` & gradient contexts: hand-written `Triton`/CUDA kernels bridge into `autograd` via paired `forward(ctx, ...)` (`ctx.save_for_backward`) and `backward(ctx, grad_out)` hooks, while `torch.inference_mode()` strips view/version metadata overhead even beyond `torch.no_grad()`.",
      ],
      tradeoffs:
        "Reverse-mode `autograd` computes exact gradients across billions of parameters in `O(1)` passes (`~2×` forward FLOPs) regardless of parameter count `N`, whereas forward-mode `JVP` scales as `O(N)` passes and suits only few-input/many-output sensitivity analysis. The critical systems cost is temporal memory coupling: every nonlinear op's forward input stays locked in HBM until its backward node fires, making activation footprint—not model weights—the dominant ceiling at long sequence lengths.",
      pitfalls: [
        "Graph retention memory leaks (`running_loss += loss`): accumulating a non-detached `loss` tensor into a Python variable or list pins the entire multi-layer computation graph and all saved activations in HBM across steps; always log `loss.detach()`.",
        "In-place mutation corrupting `save_for_backward` buffers: writing `h += residual` or `probs[:, 0] = 0` on a tensor already saved by an upstream nonlinear op increments its `_version` counter and crashes `.backward()`; use functional out-of-place expressions inside differentiable blocks.",
        "Silent broken gradient paths (`grad is None` or `0`): routing tensors through `.argmax()`, integer indexing, `.detach()`, or third-party NumPy calls severs the `grad_fn` chain without raising a syntax error; assert non-null, finite `.grad` norms across all trainable parameters in CI.",
      ],
    },
    zh: {
      keyMechanics: [
        "动态图（Define-by-Run）反向计算带与版本号校验：每个涉及 `requires_grad=True` 的算子实时挂载 `grad_fn` 节点并登记前向缓存张量及 `_version` 计数器，`.backward()` 按逆拓扑序单趟传播向量-雅可比积（`VJP`，`v^T J`）。",
        "选择性激活重计算（Activation Checkpointing）：前向传播时主动丢弃计算快但占显存大的中间激活（如注意力内部或 FFN 中间态），反向传播到达该层时再局部重跑一次前向子图，用约 `25%–33%` 的额外算力换取 `3–8` 倍的激活显存缩减。",
        "自定义可微算子（`torch.autograd.Function`）与梯度上下文：手写 `Triton` / CUDA 融合算子通过成对实现 `forward(ctx, ...)`（`ctx.save_for_backward`）与 `backward(ctx, grad_out)` 接入自动求导引擎；纯推理时 `torch.inference_mode()` 比 `no_grad()` 更彻底地关闭视图与版本号追踪开销。",
      ],
      tradeoffs:
        "反向模式自动求导（Reverse-mode AD）无论模型拥有十亿还是万亿参数，均只需单趟反向遍历（约 `2` 倍前向 FLOPs）即可算出全部参数梯度，远优于复杂度随输入参数量 `O(N)` 增长的前向模式（`JVP`）。其核心系统代价是跨时间生命周期的显存驻留：每一层非线性算子保存的前向激活必须一直锁在 HBM 中直至反向传播回退到该层，使得长上下文训练时的激活显存远超权重本身。",
      pitfalls: [
        "累积未剥离张量引发计算图显存泄漏：写 `epoch_loss += loss` 或把带梯度的预测存入全局列表，会把整棵计算图连同该步所有中间激活死死钉在显存里几个批次即 `OOM`；跨步统计与缓存一律先调 `.detach()`。",
        "原地修改（In-place Op）破坏前向已保存缓冲区：对已被上游非线性算子登记保存的张量执行 `x += 1` 或切片原地赋值会递增 `_version` 计数器，在 `.backward()` 时直接抛出异常；可微路径中应优先使用非原地函数式写法（如 `x = x + 1`、`torch.where`）。",
        "离散算子静默切断梯度链：中间经过 `.argmax()`、布尔取下标或转成 `NumPy`/Python 标量会悄无声息地砍断 `grad_fn`（语法完全合法但上游 `param.grad` 恒为 `None`）；单测必须跑一轮反向传播并断言所有可训练参数 `.grad` 非空且范数大于零。",
      ],
    },
  },

  "distributed-training": {
    en: {
      keyMechanics: [
        "Static + dynamic VRAM math & `ZeRO`/`FSDP` sharding: `BF16` mixed-precision `AdamW` requires `2 + 2 + 4 + 8 = 16 bytes/param` static state (`~112 GB` for `7B` before activations); `FSDP` (`ZeRO-3`) shards weights, gradients, and optimizer states `1/W` across `W` GPUs, prefetching per-layer weights via `AllGather` and sharding gradients via `ReduceScatter` on dedicated `NCCL` streams.",
        "Hardware-matched 5D Parallelism: `Tensor Parallelism` (`TP`, Megatron column-row matmul splits) requires synchronous per-layer `AllReduce`/`ReduceScatter+AllGather` and stays intra-node on `NVLink` (`600–900 GB/s`); `Pipeline Parallelism` (`PP` `1F1B`/DualPipe), `Context Parallelism` (`CP` Ring Attention), `Expert Parallelism` (`EP` `All-to-All`), and `FSDP` span inter-node `InfiniBand`/`RoCE`.",
        "Communication-compute overlap & bucket coalescing: grouping small parameter tensors into `25–50 MB` `NCCL` buffers hides network latency behind concurrent backward `GEMM` kernels, sustaining `45%–60%` Model FLOPs Utilization (`MFU`).",
      ],
      tradeoffs:
        "Replicated `DDP` communicates once per global step (`1×` gradient `AllReduce`, amortized `1/K` across gradient accumulation) and achieves highest `MFU`, but fails whenever `16 bytes/param` plus activations exceed single-GPU VRAM (`80 GB`). `FSDP` (`ZeRO-3`) scales capacity linearly across nodes at `1.5×` `DDP` communication per micro-batch (`AllGather` forward + `AllGather` backward + `ReduceScatter` grads), whereas `TP` also shards giant activation tensors without pipeline bubbles at the hard physical limit of intra-node `NVLink` domain size (`TP ≤ 8`).",
      pitfalls: [
        "Stretching `Tensor Parallelism` (`TP > 8`) across multi-node Ethernet/`InfiniBand`: synchronous per-layer `TP` collectives sit directly on the critical path without micro-batch amortization, collapsing `MFU` below `15%` over inter-node latency; restrict `TP ≤ 8` intra-node and use `FSDP` (`HYBRID_SHARD`) or `PP` across nodes.",
        "Asymmetric rank control flow causing `NCCL` hangs/timeouts: having rank `0` run validation collectives, early-exit an empty shard, or block on slow NFS checkpointing desynchronizes collective ordering across ranks until `Watchdog` kills the job; ensure identical collective sequences on all ranks and use asynchronous distributed checkpointing (`torch.distributed.checkpoint`).",
        "Sequence-length stragglers across `DP` ranks: if rank `3` draws an `8192`-token sample while ranks `0–2` draw `1024`-token padded samples, `7` GPUs burn idle cycles waiting at the `ReduceScatter` barrier; pack sequences to fixed token budgets per micro-batch across all ranks.",
      ],
    },
    zh: {
      keyMechanics: [
        "混合精度显存账本与 `ZeRO` / `FSDP` 分片：`BF16` 训练配 `FP32` `AdamW` 的静态状态共需 `2(权重) + 2(梯度) + 4(主权重) + 8(一二阶动量) = 16 Bytes/参数`（7B 模型仅静态部分即达 `112 GB`）；`FSDP`（`ZeRO-3`）将三者均匀切分到 `W` 张卡上，在独立 `NCCL` 通信流中逐层异步预取 `AllGather` 权重并 `ReduceScatter` 聚合分片梯度。",
        "对齐硬件互联拓扑的 5D 并行：张量并行（`TP`，列切接行切矩阵乘）每层前反向均需同步集合通信，必须严格限制在单机高带宽 `NVLink`（`600–900 GB/s`）域内；流水线并行（`PP` `1F1B`/DualPipe）、上下文并行（`CP` Ring Attention）、专家并行（`EP` `All-to-All`）与 `FSDP` 则跨节点运行于 `InfiniBand` / `RoCE` 网络。",
        "通信-计算重叠与分桶聚合（Bucketing）：将零散小参数打包为 `25–50 MB` 的连续 `NCCL` 通信桶，使跨卡传输完美隐藏在反向传播的 `GEMM` 计算耗时背后，将集群有效算力利用率（`MFU`）维持在 `45%–60%`。",
      ],
      tradeoffs:
        "`DDP`（零分片）仅在梯度累积结束时执行一次梯度 `AllReduce`，通信开销最低且 `MFU` 最高，但受限于单卡必须完整装下 `16 Bytes/参数` 加激活显存。`FSDP`（`ZeRO-3`）以每个微批次 `3` 次半量集合通信（前向 `AllGather` + 反向 `AllGather` + 梯度 `ReduceScatter`）换取跨节点线性显存扩展；`TP` 则能同步切分巨型中间激活且无流水线气泡，但物理上被死死限制在机内 `NVLink` 卡数上限（通常 `TP ≤ 8`）。",
      pitfalls: [
        "跨多机网卡强开张量并行（`TP > 8`）：`TP` 通信位于每一层注意力与 FFN 的串行关键路径上且无法靠梯度累积摊薄，一旦跨出机内 `NVLink` 落到机间 RDMA/以太网上，`MFU` 会瞬间暴跌至 `15%` 以下；跨机扩展应组合机内 `TP ≤ 8` + 机间 `FSDP`（`HYBRID_SHARD`）与 `PP`。",
        "各 Rank 控制流不对称引发 `NCCL` 死锁超时：仅在 `Rank 0` 触发带通信的评估分支、某张卡分到空批次提前跳过循环，或 `Rank 0` 同步写慢速共享盘卡住数分钟，都会导致其余卡在集合通信屏障处挂死超时；必须保证全体 Rank 执行严格一致的集合通信序列并采用异步分片落盘。",
        "各数据并行卡之间有效序列长度失衡造成木桶效应：若 `Rank 3` 抽到 `8192` 长样本而其余卡全是 `1024` 短样本，快卡会在每步梯度同步屏障处空转干等慢卡；预训练与微调均应启用定长序列拼接打包（Sequence Packing）拉齐各卡每步计算负载。",
      ],
    },
  },

  "neural-networks": {
    en: {
      keyMechanics: [
        "Exponential expressive efficiency of depth: composing `L` affine + nonlinear transformations `h^{(l)} = φ(W^{(l)} h^{(l-1)} + b^{(l)})` folds input space hierarchically into exponentially many piecewise-linear regions with `L`, capturing compositional symmetries that a single wide shallow layer requires exponential width to match.",
        "Variance-preserving initialization (`Kaiming`/`Xavier` + residual `1/√(2L)` scaling): drawing weights with `Var(W) = c / fan_in` (`c = 2` for `ReLU`, `c = 1` for linear/symmetric) preserves `Var(h^{(l)}) ≈ Var(h^{(0)})` forward and `Var(∂L/∂h^{(l)})` backward at step `0`, while scaling residual output projections by `1/√(2L)` prevents stream variance blowup.",
        "Additive residual stream (`x_{l+1} = x_l + F_l(Norm(x_l))`): reframes each layer from destructively overwriting representations to reading from and adding a low-norm delta onto a shared residual highway whose identity Jacobian `I` guarantees unimpeded gradient transport across `100+` layers.",
      ],
      tradeoffs:
        "Deep neural networks dominate unstructured modalities (text, code, vision, audio, multimodal fusion) where raw inputs contain dense compositional correlations and pretrained representations transfer cleanly across tasks. On small-to-medium heterogeneous tabular datasets (`<10⁵` rows) with jagged threshold rules, unnormalized skew, and heavy missingness, gradient-boosted trees (`LightGBM`, `CatBoost`) still achieve better out-of-the-box accuracy at `10x–100x` lower training and CPU inference cost.",
      pitfalls: [
        "Skipping the 1-batch memorization sanity test: launching full multi-GPU training before verifying that the network can drive loss near `0.0` on `16` fixed examples hides broken label alignment, wrong loss signs, or frozen layers behind noisy dataset curves.",
        "Bad step-0 initialization scale (all-zeros or unscaled `N(0, 1)`): zero weights trap every neuron in a symmetric tie forever, while large `std` saturates logits so initial loss starts `10×` above uniform chance (`-log(1/V)`); always assert step-0 loss matches analytical random baseline within `±5%`.",
        "Unbounded residual variance growth in very deep (`L ≥ 64`) stacks: adding `2L` sublayer outputs without `1/√(2L)` init scaling on `W_O`/`W_down` or `Pre-RMSNorm` inflates final-layer activation magnitudes, causing early precision overflow in `FP16`/`FP8`.",
      ],
    },
    zh: {
      keyMechanics: [
        "深度复合的指数级表达效率：`L` 层仿射变换与非线性激活的复合 `h^{(l)} = φ(W^{(l)} h^{(l-1)} + b^{(l)})` 将输入空间逐层折叠切分为随深度 `L` 指数增长的分段线性区域，以多项式级参数捕捉单隐层浅网络需指数级宽度才能逼近的层级组合结构。",
        "方差守恒初始化（`Kaiming` / `Xavier` 与残差 `1/√(2L)` 缩放）：令权重方差 `Var(W) = c / fan_in`（`ReLU` 取 `c = 2`，对称激活取 `c = 1`）保证第 `0` 步前向激活与反向梯度方差跨层守恒，同时将残差分支输出矩阵按 `1/√(2L)` 缩小以抑制深层方差累加膨胀。",
        "加性残差流主干（`x_{l+1} = x_l + F_l(Norm(x_l))`）：将每层计算从“覆写完整状态”重构为“从共享残差总线读取并写回微小的增量修正”，使端到端雅可比矩阵始终包含单位阵 `I` 主干，打通百层网络的恒等梯度高速公路。",
      ],
      tradeoffs:
        "深度神经网络在非结构化模态（自然语言、代码、视觉、语音及多模态融合）上具备压倒性的表征学习与预训练迁移扩展优势。但在中小规模（`<10⁵` 行）、充斥轴对齐阈值突变、量纲混杂与高缺失率的传统异构表格任务上，梯度提升树（`LightGBM`、`CatBoost`）依然在开箱精度、秒级训练与极低 CPU 推理成本上全面占优。",
      pitfalls: [
        "跳过“单批次过拟合（1-Batch Overfit）”冒烟测试：未先关闭正则化在 `16` 条固定样本上验证模型能否在百步内把 Loss 压到接近 `0`，就直接拉起大规模集群训练，极易让标签错位、损失符号写反或梯度断连潜伏数小时。",
        "第 `0` 步初始化尺度失控（全零初始化或未缩放 `N(0, 1)`）：全零权重会导致同层神经元永久对称锁死，方差过大则会让初始输出剧烈偏离均匀分布；开训第 `0` 步必须核对初始 Loss 是否精确落在随机猜测理论值附近（词表 `V` 下约为 `ln(V)`）。",
        "超深层（`L ≥ 64`）残差流方差无界累积：若残差子层输出投影矩阵（`W_O`、`W_down`）未做 `1/√(2L)` 缩放或末端缺少最终 `RMSNorm`，残差主干模长会随层数线性走高，在低精度（`FP16` / `FP8`）下诱发早期数值溢出。",
      ],
    },
  },

  backpropagation: {
    en: {
      keyMechanics: [
        "Vector-Jacobian Product (`VJP`) chain propagation: propagating upstream scalar-loss sensitivity `g^{(l)} = ∂L/∂h^{(l)}` backward requires just two `GEMM`s per linear layer—`∂L/∂W^{(l)} = (g^{(l)})^T h^{(l-1)}` (weight grad) and `g^{(l-1)} = g^{(l)} W^{(l)} ⊙ φ'(z^{(l-1)})` (input grad)—avoiding `O(d²)` explicit Jacobian matrices (`~2×` forward FLOPs).",
        "Multiplicative vs additive Jacobian spectrum: in plain feed-forward chains, `∂L/∂h^{(1)} = (∂L/∂h^{(L)}) Π_{k=2}^L J_k` decays (`σ_max(J_k) < 1`) or explodes (`σ_min(J_k) > 1`) exponentially with depth `L`; skip connections replace `Π J_k` with `Π (I + ∂F_k/∂h)`, anchoring singular values near `1`.",
        "Forward-to-backward activation lifespans: because `∂L/∂W^{(l)}` multiplies backward `g^{(l)}` against forward `h^{(l-1)}`, peak HBM consumption scales linearly with `L × B × T × d` across the forward-backward turnaround barrier unless selectively recomputed.",
      ],
      tradeoffs:
        "Reverse-mode backpropagation extracts exact `N`-dimensional gradients in `~3×` forward FLOPs (`1F + 2B`), giving `10⁶x+` better sample and compute efficiency than zeroth-order perturbation methods (`MeZO` / finite differences, which run in inference-only `1×` memory but yield high-variance scalar directional projections scaling poorly with intrinsic dimension). Its strict requirements are piecewise differentiability everywhere along the credit path and multi-gigabyte activation buffering.",
      pitfalls: [
        "Infectious single-op `NaN` gradients (`sqrt(0)`, `log(0)`, `0/0`, `acos(1.00001)`): note that `sqrt(0.0)` evaluates cleanly to `0.0` forward, yet its backward derivative `1 / (2√0)` explodes to `Inf → NaN` and corrupts every weight on `optimizer.step()`; guard domain boundaries with `eps = 1e-6` before `sqrt`/`norm`/`log`.",
        "Layerwise gradient starvation / explosion across unbalanced blocks: inspecting only global loss misses early layers whose `||ΔW|| / ||W||` sits at `10⁻⁸` (frozen) or `10⁻¹` (oscillating); log per-layer gradient norm histograms and target healthy update ratios near `10⁻³`.",
        "Detached surrogate losses or post-processing inside `forward()`: applying threshold rounding `torch.round(x)` or top-1 discrete selection without a Straight-Through Estimator (`x_hard - x_soft.detach() + x_soft`) zeroes upstream Jacobians completely.",
      ],
    },
    zh: {
      keyMechanics: [
        "向量-雅可比积（`VJP`）反向链式传播：给定上游损失对当前输出的伴随梯度 `g^{(l)} = ∂L/∂h^{(l)}`，每个线性层仅需两次矩阵乘——`∂L/∂W^{(l)} = (g^{(l)})^T h^{(l-1)}`（算权重梯度）与 `g^{(l-1)} = g^{(l)} W^{(l)} ⊙ φ'(z^{(l-1)})`（传下游梯度）——绝不显式构造 `d × d` 雅可比方阵，总反向计算量恒约为前向的 `2` 倍。",
        "连乘雅可比谱与加性恒等锚定：无残差深层链中 `∂L/∂h^{(1)} = (∂L/∂h^{(L)}) Π_{k=2}^L J_k` 的奇异值会随层数 `L` 指数级消失或爆炸；残差结构将其改写为 `Π (I + ∂F_k/∂h)`，借助单位阵 `I` 将主干奇异值稳定锚定在 `1` 附近。",
        "前向缓存生命周期与峰值显存墙：由于计算第 `l` 层权重梯度必须用到前向阶段产出的 `h^{(l-1)}`，第 `1` 至 `L` 层的所有中间激活必须在 HBM 中一直存活到前反向交界点，使峰值激活显存随 `L × B × T × d` 线性攀升。",
      ],
      tradeoffs:
        "反向传播仅用约 `3` 倍前向算力（`1F + 2B`）即可一次性求得十亿级参数的精确梯度方向，收敛效率比零阶随机扰动优化（如 `MeZO` 虽只需纯推理级显存，但梯度方差随参数内禀维度剧增）高出数个数量级。其硬性代价是计算链路上每一环都必须具备分段可微性（或合理直通近似），且需为缓存前向激活付出数倍于纯推理的显存预算。",
      pitfalls: [
        "前向合法但导数奇异点引爆全局 `NaN`（如 `sqrt(0)`、`norm(0)`、`acos(1.0)`）：`sqrt(0.0)` 在前向传播中正常输出 `0.0`，但反向导数 `1 / (2√0)` 会算出 `Inf` 并在下一步瞬间污染全网参数；开方、范数与对数入口必须先加 `clamp(min=1e-6)` 保护，必要时开启 `detect_anomaly()` 抓第一现场。",
        "只盯总 Loss 忽视深浅层梯度失衡：全局梯度范数正常时，底层嵌入或早期层可能已陷入 `||ΔW|| / ||W|| < 10⁻⁸` 的假死冻结或局部震荡；训练监控应分模块记录梯度范数与权重更新比（健康区间通常在 `10⁻³` 量级）。",
        "分段阶跃或取整算子静默清零雅可比（如 `torch.round` / 离散量化）：直接跨过零导数阶梯函数会让上游梯度恒为 `0`；离散瓶颈处必须显式构造直通估计器（STE：`x_quant - x.detach() + x`）或连续松弛替代。",
      ],
    },
  },

  "activation-functions": {
    en: {
      keyMechanics: [
        "Hard piecewise-linear vs smooth self-gated curvature: `ReLU(x) = max(0, x)` runs in zero transcendental ops and induces true `0.0` sparsity but kills gradients on `x < 0`, whereas `GELU(x) = x Φ(x)` and `SiLU(x) = x σ(x)` preserve smooth second derivatives and small negative gradient lobes that allow units to recover.",
        "Bilinear gated FFN units (`SwiGLU` / `GeGLU`): modern Transformer MLPs compute `(SiLU(x W_gate) ⊙ (x W_up)) W_down`, introducing multiplicative feature gating while scaling hidden dimension to `d_ff ≈ (8/3) d_model` (aligned to `128`/`256`) so parameter count (`3 × d × (8/3)d = 8d²`) matches a classic `4d` two-matrix FFN.",
        "Saturating multiplicative control gates (`Sigmoid`, `Tanh`, `Softplus`): while fatal as deep backbone activations due to `σ'(x) ≤ 0.25` exponential shrinkage, bounded `Sigmoid`/`Softplus` functions serve as indispensable `[0, 1]` retention/routing gates in `LSTMs`, `MoE` routers, and `Mamba` discretization steps `Δ_t`.",
      ],
      tradeoffs:
        "`SwiGLU` and `GeGLU` consistently outperform `ReLU` and standard `GELU` FFNs in validation perplexity per parameter and per FLOP across modern LLMs, paying higher intermediate HBM bandwidth unless `W_gate` and `W_up` are concatenated and paired with a fused `silu_and_mul` kernel. Conversely, `ReLU` or `Squared ReLU` (`max(0, x)²`) produces `70%–90%+` exact structural zeros in FFN activations, enabling sparse CPU/edge inference engines to skip loading dormant `W_down` rows from DRAM.",
      pitfalls: [
        "Dead `ReLU` collapse after high-LR spikes: a single oversized gradient update can shift bias/weights negative for all inputs (`z < 0`), trapping `ReLU'(z) = 0` permanently across large fractions of hidden neurons; use LR warmup or smooth `SiLU`/`GELU` backbones.",
        "Unfused `SwiGLU` HBM bandwidth thrashing: writing `F.silu(self.w1(x)) * self.w3(x)` launches separate kernels that write and re-read multi-gigabyte `(B, T, d_ff)` tensors in HBM; fuse `w1`+`w3` into one `(2 · d_ff)` `GEMM` followed by a `Triton` / `torch.compile` `silu_and_mul` kernel.",
        "Double-applying output link functions (`Softmax` + `CrossEntropyLoss` or `Sigmoid` + `BCEWithLogitsLoss`): PyTorch's `*WithLogits` and `CrossEntropyLoss` already fuse `log_softmax`/`log_sigmoid` internally; pre-squashing model outputs compresses logits into `[0, 1]` and cripples gradient magnitude.",
      ],
    },
    zh: {
      keyMechanics: [
        "分段硬截断与平滑自门控曲率：`ReLU(x) = max(0, x)` 计算零超越函数开销且能产生精确稀疏零值，但在负半轴导数恒为零；`GELU(x) = x Φ(x)` 与 `SiLU(x) = x σ(x)` 在零点附近具备平滑曲率与微弱负梯度回流区，可防止神经元永久死亡。",
        "双线性门控前馈单元（`SwiGLU` / `GeGLU`）：现代主流基座（`Llama`、`Qwen`、`DeepSeek`）均采用 `(SiLU(x W_gate) ⊙ (x W_up)) W_down` 产生二阶乘性特征交互，并将中间维从 `4d` 缩减至 `(8/3)d`（向 `128`/`256` 对齐），从而在总参数量与计算量维持 `8d²` 不变的前提下显著降低困惑度。",
        "有界饱和控制门（`Sigmoid`、`Tanh`、`Softplus`）：由于 `σ'(x) ≤ 0.25`，饱和激活若直接串联在深层主干上必致梯度指数级消失，但在作为 `[0, 1]` 乘性遗忘门、`MoE` 路由权重及 `Mamba` 正步长 `Δ_t = softplus(...)` 门控时不可或缺。",
      ],
      tradeoffs:
        "`SwiGLU` 在同等参数与 FLOPs 预算下稳定优于传统 `ReLU` 与单路 `GELU` 前馈层，但因引入双路投影分支，若不将 `W_gate` 与 `W_up` 合并矩阵乘并配对融合版 `silu_and_mul` 内核，会明显放大中间激活的 HBM 读写带宽压力。反观 `ReLU` 或平方 `ReLU`（`max(0, x)²`）能天然涌现 `70%–90%+` 的精确零激活稀疏度，在端侧设备单并发推理中可跳过未激活的 `W_down` 权重行读取以节省内存带宽。",
      pitfalls: [
        "高学习率冲击导致大批 `ReLU` 神经元永久休克（Dying ReLU）：一次过猛的参数更新若将偏置推向深负区使全量样本满足 `z < 0`，该单元导数恒为 `0` 再也无法复苏；应配合学习率预热或直接换用平滑的 `SiLU` / `GELU`。",
        "未融合 `SwiGLU` 算子打爆显存带宽：分开调用 `F.silu(w_gate(x)) * w_up(x)` 会把两个庞大的 `(B, T, d_ff)` 张量反复写回并重读 HBM；工程上应合并为单次 `2 × d_ff` 投影再接 `Triton` 或 `torch.compile` 融合的 `silu_and_mul` 算子。",
        "输出层重复叠加 `Softmax` / `Sigmoid` 与内置融合损失：PyTorch 的 `CrossEntropyLoss` 与 `BCEWithLogitsLoss` 内部已包含数值稳定的 `log_softmax` / `log_sigmoid`；若模型 `forward` 末尾提前做了归一化挤压，会把输出锁死在 `[0, 1]` 窄区间导致训练停滞。",
      ],
    },
  },

  regularization: {
    en: {
      keyMechanics: [
        "Effective learning rate equilibrium under decoupled weight decay: on scale-invariant normalized blocks (`Pre-RMSNorm` + Linear), weight decay `θ ← (1 - ηλ)θ` balances gradient radial expansion to stabilize weight norm `||θ|| ∝ √(η / λ)`, governing the effective angular step size `Δθ / ||θ||` throughout long pretraining runs.",
        "Structural vs elementwise stochasticity (`Dropout` vs `DropPath`): elementwise `Dropout(p)` zeroes individual coordinates with `1/(1-p)` inverted train-time scaling, whereas `DropPath` (Stochastic Depth) drops entire residual branches `x + ξ · F(x)` (`ξ ~ Bernoulli(1-p)`), preventing deep residual co-adaptation.",
        "Target & input manifold regularizers: label smoothing `(1 - ε)y + ε/V`, logit z-loss (`10⁻⁴ log² Z`), and `Mixup`/`CutMix` linear interpolations bound extreme logit norms and enforce smoother Lipschitz transitions between class manifolds.",
      ],
      tradeoffs:
        "In single-epoch multi-trillion-token LLM pretraining where data never repeats and models remain capacity-bound, disabling `Dropout` (`p = 0.0`) maximizes effective capacity and saves RNG/mask bandwidth while relying strictly on `AdamW` weight decay (`λ = 0.1`) + z-loss for numerical norm control. Conversely, multi-epoch `SFT`, small-corpus domain adaptation, and Vision Transformers trained over `100–300` epochs degrade severely without `DropPath`, augmentation, and weight decay, trading slower training loss descent for large validation generalization gains.",
      pitfalls: [
        "Leaving `Dropout > 0` active during `DPO` / `GRPO` / `PPO` alignment: stochastic masks cause policy `π_θ(y|x)` and frozen reference `π_ref(y|x)` log-probabilities to diverge randomly even at initialization (`step 0 KL ≠ 0`), injecting high-variance reward noise; explicitly disable `Dropout` across all alignment models.",
        "Applying weight decay to embeddings, `RMSNorm` scales, or `1D` biases: shrinking `RMSNorm` gain parameters forces upstream linear weights to fight artificial scale compression; exclude all `1D` tensors and bias parameters from decayed optimizer groups.",
        "Heavy label smoothing (`ε ≥ 0.1`) ruining teacher distillation & probability calibration: forcing `ε` uniform mass across `100k+` unlikely vocabulary tokens erases dark-knowledge relative probability ratios among runner-up classes (`Hinton` distillation) and caps maximum confidence at `1 - ε`.",
      ],
    },
    zh: {
      keyMechanics: [
        "解耦权重衰减下的等效角步长平衡：在带 `Pre-RMSNorm` 的尺度不变层上，参数收缩 `θ ← (1 - ηλ)θ` 与切向梯度带来的模长膨胀达成动态平衡（稳态范数 `||θ|| ∝ √(η / λ)`），从而在整个长周期预训练中精确调控权重的等效方向更新率 `||Δθ|| / ||θ||`。",
        "元素级与残差分支级随机丢弃（`Dropout` vs `DropPath`）：`Dropout(p)` 在训练期随机置零单神经元并乘 `1/(1-p)` 做逆向期望补偿，而随机深度 `DropPath` 则按样本整条旁路掉残差子块 `x + ξ · F(x)`，有效抑制深层 `ViT` 与卷积网络的层间共适应过拟合。",
        "输出空间与输入流形正则：标签平滑 `(1 - ε)y + ε/V`、配分函数 `z-loss`（`10⁻⁴ log² Z`）以及 `Mixup` / `CutMix` 凸插值能抑制交叉熵收敛后期的对数几率爆炸，迫使类别边界呈平滑过渡。",
      ],
      tradeoffs:
        "在语料近乎无限、单轮（1-Epoch）不重复遍历的大模型预训练中，模型始终处于欠拟合容量瓶颈，设 `dropout = 0.0` 并仅靠 `AdamW` 权重衰减（`λ = 0.1`）控范数能同时获得更高吞吐与更强基座能力。相反，在多轮次重复遍历的小样本微调（`SFT`）或百轮迭代的视觉训练中，缺失 `DropPath`、数据增强与早停会让网络在数个 Epoch 内迅速背诵训练集，此时必须用更慢的训练收敛换取验证集泛化收益。",
      pitfalls: [
        "在 `DPO` / `PPO` / `GRPO` 强化对齐阶段未关闭 `Dropout`：随机掩码会使策略模型与冻结参考模型在同一条序列上即使在第 `0` 步也算出完全不同的对数概率（初始 `KL ≠ 0`），直接破坏偏好对比与 `KL` 惩罚信号；对齐训练加载模型时必须显式将所有 `dropout` 置 `0`。",
        "对 `RMSNorm` 一维增益向量与偏置无差别施加 `weight_decay`：强行把归一化层原本应围绕 `1.0` 的缩放系数往 `0.0` 拉会干扰特征方差尺度并拖累困惑度；构建优化器参数组时务必过滤掉所有一维参数与 `bias`。",
        "在知识蒸馏教师训练或高校准要求任务中滥用大系数标签平滑（`ε ≥ 0.1`）：向十几万个无关词表长尾强行平摊概率质量会抹平近似候选词之间的“暗知识（Dark Knowledge）”相对概率层级，并把预测置信度上限硬截断在 `1 - ε`。",
      ],
    },
  },

  cnn: {
    en: {
      keyMechanics: [
        "Translation equivariance & multi-stage receptive fields: sliding shared kernels `K ∈ R^{C_out × C_in × k × k}` with stride `s`, padding `p`, and dilation `d` maps `(H, W)` to `⌊(H + 2p - d(k-1) - 1)/s⌋ + 1` with `O(C_in C_out k²)` parameters independent of spatial resolution while composing local edges into global semantics.",
        "Depthwise-separable factorization & `NHWC` Tensor Core lowering: factoring standard `k × k` convs into spatial depthwise (`groups = C_in`, `C_in × 1 × k × k`) + pointwise `1 × 1` channel mixing (`MobileNet`, `ConvNeXt`) reduces FLOPs by `~(1/C_out + 1/k²)⁻¹ ≈ 8x–9x`, while `channels_last` (`NHWC`) memory layout aligns `cuDNN` implicit `GEMM` tiles.",
        "Pyramid feature fusion (`FPN` / `U-Net`): strided `2×` downsampling trades `(H, W)` pixels for channel width `C` to keep per-stage FLOPs balanced, while top-down + lateral skip connections restore pixel-precise localization boundaries lost in coarse semantic bottlenecks.",
      ],
      tradeoffs:
        "`CNNs` (`ConvNeXt`, `ResNet`) bake 2D locality and shift equivariance directly into weight topology, converging cleanly on `10³–10⁵` labeled images without massive pretraining and scaling strictly linearly `O(H·W)` to high-resolution medical/industrial detection on edge NPUs. Compared to Vision Transformers (`ViT`), however, local `3×3`–`7×7` kernels cannot dynamically route long-range cross-image relationships in early layers and scale less flexibly to unified multimodal patch-token sequences at `10⁸+` image-text scale.",
      pitfalls: [
        "`BatchNorm` collapse at micro-batch `B ≤ 2` in high-res detection/segmentation: noisy `2`-image batch variances destabilize training and diverge wildly from exponential-moving-average eval stats; freeze `BN` (`eval()` mode on `BN` layers), use intra-node `SyncBatchNorm`, or switch to batch-agnostic `GroupNorm`/`LayerNorm`.",
        "Leaving default `NCHW` contiguous layout in `FP16`/`BF16` GPU training: Tensor Core implicit-`GEMM` kernels natively expect `NHWC` (`torch.channels_last`); keeping `NCHW` forces silent layout transposes inside `cuDNN` and wastes `15%–35%` wall-clock throughput.",
        "Checkerboard upsampling artifacts & un-antialiased strided subsampling: `ConvTranspose2d` with `kernel_size % stride != 0` creates uneven overlap grids in segmentation/generative decoders; replace with `F.interpolate(scale_factor=2)` followed by a standard `3×3` `Conv2d`.",
      ],
    },
    zh: {
      keyMechanics: [
        "平移等变权重共享与感受野层级扩张：空间滑动卷积核 `K ∈ R^{C_out × C_in × k × k}`（步长 `s`、填充 `p`、空洞率 `d`）输出尺寸为 `⌊(H + 2p - d(k-1) - 1)/s⌋ + 1`，以与图像分辨率 `H × W` 无关的 `O(C_in C_out k²)` 参数量编码局部性先验并逐级聚合全局语义。",
        "深度可分离分解与 `NHWC` 内存布局优化：将标准卷积拆为逐通道空间卷积（`groups = C_in`）加 `1 × 1` 逐点通道混合（`MobileNet`、`ConvNeXt`）可削减约 `8–9` 倍计算量，同时采用 `channels_last`（`NHWC`）物理排布可直通 `cuDNN` 隐式 `GEMM` Tensor Core 快路径。",
        "多尺度特征金字塔融合（`FPN` / `U-Net`）：逐阶段 `2×` 下采样用空间面积减半换取通道翻倍以维持各阶段计算量均衡，再借自顶向下与横向跳跃连接将深层强语义与浅层亚像素边缘几何精准对齐。",
      ],
      tradeoffs:
        "`CNN`（`ConvNeXt`、`ResNet`）将二维局部相关性与平移等变性硬编码进网络拓扑，在千至十万级中小规模图像样本上无需超大规模预训练即可稳健收敛，且面对超高分辨率密集检测/分割时保持严格的 `O(H·W)` 线性计算复杂度与极高边缘端 NPU 亲和度。相比视觉 Transformer（`ViT`），固定局部卷积核在浅层缺乏跨图像远距离动态关联能力，且在亿级图文多模态统一 Token 扩展性上不如 `ViT` 灵活。",
      pitfalls: [
        "高分辨率检测/分割在极小微批次（单卡 `B = 1–2`）下 `BatchNorm` 统计量崩溃：单两张图的批内均值方差剧烈抖动会导致训练与推理滑动平均严重脱节；应冻结预训练 `BN` 统计量、启用机内 `SyncBatchNorm`，或改用与批大小无关的 `GroupNorm` / `LayerNorm`。",
        "混合精度下沿用默认 `NCHW` 内存排布浪费算力：现代 GPU Tensor Core 卷积内核原生偏好通道连续的 `NHWC` 格式，停留在 `NCHW` 会迫使底层隐式插入布局重排内核；对模型与输入显式调用 `.to(memory_format=torch.channels_last)` 通常可白拿 `15%–35%` 加速。",
        "转置卷积（`ConvTranspose2d`）产生棋盘格伪影：当核大小不能被步长整除时，反卷积重叠区域受权不均会在分割边缘或生成图像上留下网格状棋盘纹理；解码上采样推荐改用双线性/最近邻插值（`F.interpolate`）加标准 `3×3` 卷积替代。",
      ],
    },
  },

  rnn: {
    en: {
      keyMechanics: [
        "Sequential hidden recurrence & Backpropagation Through Time (`BPTT`): updating `h_t = f_θ(h_{t-1}, x_t)` sequentially across `t = 1..T` creates a temporal chain whose backward gradient `∂L_T/∂h_1 = (∂L_T/∂h_T) Π_{t=2}^T (∂h_t/∂h_{t-1})` prevents time-parallel GPU training whenever `f_θ` applies nonlinearities across `h_{t-1}`.",
        "Additive cell-state highway (`LSTM` / `GRU`): `LSTM` separates short-term hidden output `h_t` from linear memory cell `c_t = f_t ⊙ c_{t-1} + i_t ⊙ c̃_t`, creating an elementwise partial derivative `∂c_t/∂c_{t-1} = f_t` that avoids repeated matrix-product singular-value collapse while `f_t ≈ 1`.",
        "Fixed-state Markov compression & linear-RNN revival (`RWKV`, `xLSTM`): dropping nonlinearities inside the recurrent transition `S_t = A_t S_{t-1} + k_t v_t^T` preserves `O(1)` constant inference memory and `O(1)` per-step decode cost while unlocking `O(T)` GPU-parallel chunked/associative training.",
      ],
      tradeoffs:
        "Classic nonlinear `LSTMs`/`GRUs` run streaming inference in kilobytes of fixed `O(1)` state RAM with deterministic microsecond per-frame latency (still widely deployed in embedded wake-word, hearing-aid DSP, and telemetry edge firmware), yet train `10x–50x` slower than Transformers on GPUs due to `T` sequential kernel launches per batch. Even modern parallelizable linear RNNs trade bounded fixed-size state compression against full Attention's `O(T)` lossless `KV Cache` when exact verbatim token recall across `64k+` spans is required.",
      pitfalls: [
        "Zero-initialized `LSTM` forget-gate bias erasing memory at step `0`: `b_f = 0` sets initial retention `f_t = σ(0) = 0.5`, attenuating cell gradients by `0.5^{20} < 10⁻⁶` over just `20` steps before learning even starts; initialize `b_f` to `+1.0` or `+2.0`.",
        "Forgetting `.detach()` on carried hidden state `h_prev` in Truncated `BPTT`: passing `(h_T, c_T)` into the next sequence chunk without `(h_T.detach(), c_T.detach())` secretly grows the autograd graph across the entire epoch until `OOM` and quadratic backward slowdown.",
        "Running recurrent steps over right-padded `[PAD]` tokens without packing/indexing: taking `output[:, -1, :]` on a padded batch extracts hidden states degraded by dozens of trailing zero-token transitions; use `pack_padded_sequence` or gather at `batch_indices, seq_lens - 1`.",
      ],
    },
    zh: {
      keyMechanics: [
        "时序隐状态递推与随时间反向传播（`BPTT`）：按时间步串行推进 `h_t = f_θ(h_{t-1}, x_t)` 使远距离梯度呈现雅可比连乘 `Π_{t=2}^T (∂h_t/∂h_{t-1})`；只要 `f_θ` 对前一时刻 `h_{t-1}` 施加了非线性激活，训练期就无法沿序列维度并行化为单次大矩阵乘。",
        "加性细胞状态传送带（`LSTM` / `GRU`）：`LSTM` 引入线性累加记忆单元 `c_t = f_t ⊙ c_{t-1} + i_t ⊙ c̃_t`，将时间步间偏导数从稠密矩阵乘转化为逐元素遗忘门 `∂c_t/∂c_{t-1} ≈ f_t`，当 `f_t → 1` 时可在百步跨度上无损保持梯度流。",
        "固定容量马尔可夫压缩与现代线性 RNN 复兴（`RWKV`、`xLSTM`）：移除状态转移内部的非线性依赖、改用矩阵值外积状态 `S_t = A_t S_{t-1} + k_t v_t^T`，既保留了推理期 `O(1)` 恒定状态显存，又打通了训练期基于并行扫描或分块矩阵乘的 GPU 加速。",
      ],
      tradeoffs:
        "经典非线性 `LSTM` / `GRU` 在流式推理时仅占用几 KB 至几 MB 的 `O(1)` 固定状态内存且单帧延迟恒定（至今仍广泛部署于端侧语音降噪、唤醒词与微控制器固件），但在 GPU 训练时受困于 `T` 次串行小内核启动，吞吐比 Transformer 慢数十倍。即便是支持并行训练的现代线性 RNN，其固定维度状态本质上仍是对历史的有损摘要，在超长文本精确逐字检索（大海捞针拷贝）上不及保留完整 `O(T)` `KV Cache` 的全注意力机制。",
      pitfalls: [
        "`LSTM` 遗忘门偏置默认初始化为 `0` 导致早期记忆瞬时衰减：`b_f = 0` 会使初始遗忘门 `f_t = σ(0) = 0.5`，仅跨越 `20` 个时间步记忆信号便衰减至 `0.5^{20} < 10⁻⁶`；工程初始化应显式将遗忘门偏置设为 `+1.0` 至 `+2.0`。",
        "截断式 `BPTT`（Truncated BPTT）跨窗口传递隐状态漏调 `.detach()`：将上一窗口末尾的 `(h_T, c_T)` 原样传入下一窗口而不剥离计算图，会导致自动求导链沿整个长序列无限增长直至显存溢出。",
        "变长序列右填充后直接取末尾 `out[:, -1, :]` 作为句向量：右侧连续数十个 `[PAD]` 零输入会不断冲刷隐状态；必须配合 `pack_padded_sequence` 或按每条样本真实长度索引 `out[arange(B), lengths - 1]` 提取有效末尾状态。",
      ],
    },
  },

  attention: {
    en: {
      keyMechanics: [
        "Content-addressed differentiable lookup: projects queries `Q ∈ R^{N × d_k}`, keys `K ∈ R^{M × d_k}`, and values `V ∈ R^{M × d_v}` to compute `Softmax((Q K^T) / √d_k + M_mask) V`, dynamically routing value mixtures via continuous inner-product alignment rather than fixed positional offsets.",
        "Logit variance normalization (`1 / √d_k`): for zero-mean, unit-variance `q, k` entries, dot product `q · k` has variance `d_k`; scaling by `1 / √d_k` holds pre-softmax variance near `1.0` so `Softmax` does not saturate onto a single hard one-hot entry where Jacobian `diag(p) - p p^T → 0`.",
        "Cross-attention asymmetric sequence routing: decoupling query length `N` from key-value memory length `M` (`O(N · M · d)` complexity) lets decoder tokens or fixed latent query arrays (`Perceiver`, `Flamingo`) selectively read variable-length encoder, vision-patch, or audio embeddings.",
      ],
      tradeoffs:
        "Soft attention creates a direct `O(1)` graph-hop path between any query and any memory slot regardless of distance (eliminating the `O(T)` sequential bottleneck of `RNNs` and multi-layer hop delay of `CNNs`), while staying fully differentiable end-to-end unlike discrete `top-k` vector lookup. That global flexibility costs `O(N · M)` pairwise score evaluations per head unless restricted via local sliding windows, block-sparse masks, or compressed latent keys.",
      pitfalls: [
        "Masking after `Softmax` (`probs * mask`) instead of pre-softmax additive `-∞`: zeroing post-softmax weights leaves rows summing to `< 1.0` and leaks masked logit magnitudes into the normalization denominator; add `torch.finfo(dtype).min` prior to `Softmax` (and guard fully masked rows from `0/0 → NaN`!).",
        "Dividing by `√d_model` instead of per-head `√d_head` (or omitting scaling altogether): mis-scaled dot products either over-flatten attention toward uniform averaging (`1/M`) or lock gradients into early argmax saturation.",
        "Unbounded `Q K^T` logit growth at high LR or `FP8` precision: runaway query/key weight norms drive attention entropy to zero and trigger training loss spikes; apply per-head `QK-Norm` (`RMSNorm` on `Q` and `K` before dot product) to bound maximum cosine logits.",
      ],
    },
    zh: {
      keyMechanics: [
        "基于内容寻址的可微关联检索：给定查询 `Q ∈ R^{N × d_k}`、键 `K ∈ R^{M × d_k}` 与值 `V ∈ R^{M × d_v}`，通过 `Softmax((Q K^T) / √d_k + M_mask) V` 依据查询与键的连续内积相似度动态路由聚合信息，摆脱了固定空间步长的限制。",
        "`1 / √d_k` 方差稳态缩放：当 `q, k` 分量独立同分布于零均值单位方差时，内积 `q · k` 的方差会放大至 `d_k`；除以 `√d_k` 可将对数几率方差拉回 `1.0`，防止 `Softmax` 过早坍缩为单点 One-Hot 硬选择导致雅可比矩阵 `diag(p) - p p^T → 0` 锁死梯度。",
        "交叉注意力（Cross-Attention）非对称跨模态路由：解耦查询序列长度 `N` 与键值记忆库长度 `M`（复杂度 `O(N · M · d)`），使解码器或固定长度的潜在查询向量（如 `Perceiver`）能够按需读取任意长度的视觉图像块或音频编码特征。",
      ],
      tradeoffs:
        "软注意力在任意两个时间步或模态位置之间建立了路径长度为 `O(1)` 的直接梯度连接（彻底消除了 `RNN` 的 `O(T)` 串行衰减与 `CNN` 叠层扩感受野的延迟），且相比硬离散检索天然具备端到端平滑可微性。其代价是每一步都必须评估全部 `N × M` 个候选配对（`O(N · M)` 复杂度），除非额外引入局部滑动窗口、块稀疏掩码或低秩键值压缩。",
      pitfalls: [
        "在 `Softmax` 之后才乘 `0/1` 掩码（而非前置加性 `-∞`）：后置清零不仅破坏概率和为 `1` 的归一化性质，还会让被屏蔽位置的指数项泄漏进分母干扰有效权重；必须在 `Softmax` 之前加上 `torch.finfo(dtype).min`（同时防范整行全屏蔽引发 `0/0 → NaN`）。",
        "误用总维度 `√d_model` 替代单头维度 `√d_head` 做缩放（或漏写缩放因子）：分母过大将注意力强行抹平为均匀平均，漏除缩放因子则会令初始化阶段即陷入极值饱和导致多头无法分化。",
        "高学习率或 `FP8` 低精度下 `Q K^T` 对数几率无界膨胀：查询与键投影矩阵范数失控会把注意力熵压成零并诱发剧烈 Loss Spike；现代架构普遍在点积前引入逐头 `QK-Norm`（对 `Q`、`K` 先过 `RMSNorm`）以硬性封顶内积上界。",
      ],
    },
  },

  "self-attention": {
    en: {
      keyMechanics: [
        "Multi-head subspace decomposition (`MHA`): splitting `d_model` across `H` parallel heads (`d_head = d_model / H`) via `W_Q, W_K, W_V` allows distinct heads to specialize concurrently in local syntax, induction heads (`[A][B] ... [A] → [B]` in-context copying), and long-range coreference before recombination via `W_O`.",
        "Causal triangular masking (`M_{ij} = -∞` for `j > i`): blocks token `i` from inspecting future positions `j > i` so all `T` autoregressive conditional predictions train simultaneously in one parallel `GEMM` pass while matching sequential rollout bit-for-bit.",
        "Prefill `GEMM` vs decode `GEMV` hardware regime shift: prompt prefill processes `T` queries concurrently at high Tensor Core utilization (`O(T² d)` compute-bound), whereas autoregressive decoding evaluates `1` new query against `t` cached `K, V` slots (`O(t · d)` HBM-bandwidth-bound `GEMV`).",
      ],
      tradeoffs:
        "Full causal self-attention retains an uncompressed `O(T)` `KV Cache` scratchpad that supports lossless single-token recall anywhere across `128k+` contexts—a capability fixed-state recurrent models (`Mamba`, `RWKV`) cannot match exactly. That precision imposes quadratic `4 B T² d_model` prefill FLOPs (overtaking FFN FLOPs once `T > 6 d_model`) and linear per-session `KV Cache` VRAM growth that caps serving concurrency.",
      pitfalls: [
        "Axis-permutation stride scrambling in custom `MHA`: after `(B, H, T, d_head)` attention output, calling `.view(B, T, d_model)` without first calling `.transpose(1, 2).contiguous()` either raises a stride error or—if `.reshape` was called directly on `(B, H, T, d_head)`—silently interleaves head and sequence dimensions!",
        "Off-by-one causal mask leakage (`triu(..., diagonal=0)` vs `diagonal=1`): misconfigured masks either peek one token ahead (producing `PPL ≈ 1.01` in training and total collapse at inference) or mask out position `i` itself; unit-test causality by randomizing token `t+1` and asserting `logits[:, :t+1]` do not change.",
        "Evicting initial 'attention sink' tokens in rolling caches: because `Softmax` must sum to `1.0` even on no-op heads, models dump massive idle attention mass onto tokens `0–3` (`<bos>`); evicting token `0` in sliding-window inference ruins perplexity unless initial sink slots stay permanently pinned (`StreamingLLM`).",
      ],
    },
    zh: {
      keyMechanics: [
        "多头子空间并行投影（`MHA`）：将 `d_model` 拆分为 `H` 个独立子空间（`d_head = d_model / H`），使不同注意力头在同一层内并行分工捕捉局部句法邻接、上下文归纳复制头（Induction Heads：`[A][B]...[A] → [B]`）与跨段落指代消解，最后经 `W_O` 线性融合。",
        "因果上三角掩码（`j > i` 处 `M_{ij} = -∞`）：严格阻断位置 `i` 窥探未来位置 `j > i` 的信息，从而在单次并行矩阵前向中同时完成整条长度为 `T` 序列的所有下一词预测监督，且与逐词串行生成保持数学等价。",
        "预填充（Prefill）算力瓶颈向解码（Decode）访存瓶颈的切换：预填充阶段 `T` 个查询并行走高算术强度 `GEMM`（`O(T² d)` 受限于算力峰值），而自回归逐词生成每次仅 `1` 个查询向量与历史 `KV Cache` 做 `GEMV`（受限于 HBM 显存读取带宽）。",
      ],
      tradeoffs:
        "全量自注意力通过显式保留随序列线性增长的 `O(T)` `KV Cache`，赋予了模型在 `128K+` 上下文中对任意历史细节做无损精确寻址的能力，这是固定状态模型（`Mamba`、`RWKV`）难以企及的上限。代价是预填充计算量随长度呈二次方 `4 B T² d_model` 暴涨（当 `T > 6 d_model` 时反超 FFN 主导总耗时），且单会话 `KV Cache` 显存占用直接限制了线上推理的最大并发批大小。",
      pitfalls: [
        "多头合并时漏转置或乱用 `.reshape` 导致时空轴错位：算完 `(B, H, T, d_head)` 注意力输出后，若未先 `.transpose(1, 2).contiguous()` 就直接调 `.reshape(B, T, d_model)`，不会报任何语法错但会把头维度与时间步像素级混洗成乱码！",
        "手写因果掩码对角线偏移差一（`diagonal=0` 与 `diagonal=1` 混淆）：偏移写错会导致当前词偷看下一词（训练困惑度瞬间掉到 `1.01` 而自回归生成彻底胡言乱语）；单测必须验证“篡改第 `t+1` 个输入词时，前 `t` 个位置的 `logits` 绝对零变化”。",
        "滑动窗口驱逐句首“注意力汇聚点（Attention Sink）”引发崩溃：`Softmax` 强迫闲置注意力头也必须凑够概率和 `1.0`，模型因此习惯把多余权重倾倒在第 `0–3` 个初始 Token（`<bos>`）上；流式淘汰旧缓存时必须永久钉死句首 `4` 个 Sink Token。",
      ],
    },
  },

  transformer: {
    en: {
      keyMechanics: [
        "`Pre-RMSNorm` residual-stream backbone: modern decoder blocks (`Llama`, `Qwen`, `DeepSeek`) preserve an unnormalized residual bus `x_{l+1} = x_l + Attn(RMSNorm(x_l))` followed by `x_{l+1} ← x_{l+1} + SwiGLU(RMSNorm(x_{l+1}))`, placing a final `RMSNorm` only before the `lm_head` vocabulary projection.",
        "Dense block parameter & FLOP accounting: with hidden size `d` and `SwiGLU` `d_ff ≈ (8/3)d`, one dense layer holds `≈ 12 d²` weights (`~4 d²` in `MHA` or `~2.5 d²` in `GQA`, plus `~8 d²` in `SwiGLU`), executing `≈ 2N` forward FLOPs/token and `≈ 6N` train FLOPs/token whenever `T << 6d`.",
        "Topology specialization (`Decoder-only` vs `Encoder-only` vs `Encoder-Decoder`): causal `Decoder-only` stacks dominate generative LLMs because `100%` of sequence tokens receive prediction gradients and shared prefixes map cleanly onto unified `KV Cache` paged memory.",
      ],
      tradeoffs:
        "`Pre-RMSNorm` trains reliably past `100+` layers without the fragile warmup sensitivity of original `Post-LayerNorm` (`Norm(x + F(x))`) and skips mean-centering bandwidth (`~10%–15%` faster norm kernels than `LayerNorm`), trading slight representation dilution in deep layers as residual norms grow. Compared to causal `Decoder-only` LLMs, compact `100M–400M` bidirectional `Encoder-only` models (`DeBERTa`, `ModernBERT`) remain `10x–50x` cheaper per query for dense embeddings, token classification, and cross-encoder reranking.",
      pitfalls: [
        "Using `Post-LN` on deep (`L ≥ 24`) architectures without specialized LR warmup/init (`DeepNorm`): normalizing directly across the main residual highway attenuates early-layer gradients by `L` chained Jacobian normalizations, causing step-0 stagnation or divergence.",
        "Running `RMSNorm` variance reductions in raw `BF16`/`FP16` instead of `FP32`: squaring and averaging `4096+` channels in `7`-bit mantissa `BF16` introduces cumulative rounding bias across `80` layers and triggers overflow when `x² > 65504` in `FP16`; upcast `x.float()` inside the fused norm kernel.",
        "Blindly tying `embed_tokens` and `lm_head` weights across all model scales: while weight tying saves VRAM in tiny `<1B` models, untying input embeddings from output classifier projections consistently lowers perplexity on `7B+` models where vocabulary parameters represent `<10%` of total weights.",
      ],
    },
    zh: {
      keyMechanics: [
        "`Pre-RMSNorm` 残差总线架构：现代主流解码器基座（`Llama`、`Qwen`、`DeepSeek`）均保持主残差流不被归一化截断，依次执行 `x ← x + Attn(RMSNorm(x))` 与 `x ← x + SwiGLU(RMSNorm(x))`，仅在进入输出词表投影 `lm_head` 前施加最后一层 `RMSNorm`。",
        "稠密层参数与算力精确核算：设隐藏维为 `d`、`SwiGLU` 中间维为 `(8/3)d`，单层总参数量约为 `12 d²`（注意力投影约 `2.5 d²–4 d²`，前馈层约 `8 d²`）；在 `T << 6d` 常规区间内，单 Token 前向计算量恒约为 `2N` FLOPs，前反向训练总算力约为 `6N` FLOPs。",
        "三种架构变体分工（`Decoder-only` / `Encoder-only` / `Encoder-Decoder`）：纯因果 `Decoder-only` 凭借“每个输入位置均产生监督梯度”的高预训练效率，以及系统提示与多轮对话天然共享前缀 `KV Cache` 的推理亲和性，成为生成式大模型绝对主流。",
      ],
      tradeoffs:
        "`Pre-RMSNorm` 相比初代 `Post-LayerNorm`（`Norm(x + F(x))`）省去了均值中心化访存开销并能轻松稳定扩展至百层以上而无需苛刻预热，代价是深层残差主干模长渐增会轻微稀释末端层的相对更新权重。而在非生成类的稠密向量检索、序列标注与交叉重排（Reranking）场景下，具备双向全局视野的 `100M–400M` 级 `Encoder-only` 模型（如 `ModernBERT`）在延迟与单次推理性价比上仍比因果大模型高出 `10–50` 倍。",
      pitfalls: [
        "在深层（`L ≥ 24`）网络上误用 `Post-LN` 阻断梯度主干：把归一化直接串在残差主路上会使底层梯度经历 `L` 次雅可比缩放衰减，无精细预热时开训即不收敛；现代架构应默认采用 `Pre-RMSNorm`（深层辅以 `QK-Norm` 或 `Peri-LN`）。",
        "在 `BF16` / `FP16` 低精度下直接计算 `RMSNorm` 均方归约：在 `FP16` 下 `x > 256` 平方即上溢，在 `BF16` 下 `4096+` 维累加则存在明显尾数截断偏差；融合归一化内核内部必须先提升至 `FP32` 计算 `rsqrt(mean(x²) + 1e-5)` 再转回激活精度。",
        "在大参数基座上机械沿用输入输出词表权重绑定（Weight Tying）：小模型（`<1B`）绑定 `embed_tokens` 与 `lm_head` 能省可观显存，但在 `7B+` 规模下强行共享会迫使输入语义表征与输出分类超平面互相妥协，解绑独立训练能稳定降低困惑度。",
      ],
    },
  },

  "positional-encoding": {
    en: {
      keyMechanics: [
        "Breaking permutation equivariance: bare dot-product attention satisfies `Attn(Π X) = Π Attn(X)`, treating sequences as orderless multisets unless position-dependent geometric transformations break symmetry across token indices.",
        "Rotary Position Embedding (`RoPE`): pairs `Q, K` coordinates into `d/2` 2D complex planes rotated by angle `m · θ_i` (`θ_i = base^{-2i/d}`, `base = 10⁴–10⁶`) so inner product `⟨R_m q, R_n k⟩ = Re(Σ_{i=0}^{d/2-1} q_i k_i^* e^{i(m-n)θ_i})` depends purely on relative distance `m - n` without materializing an `N × N` bias matrix.",
        "Multi-scale wavelength spectrum & `ALiBi` contrast: fast high-frequency `RoPE` planes (`i → 0`, wavelength `2π`) resolve local word order while slow low-frequency planes (`i → d/2`, wavelength `2π · base`) encode document-scale distance; by contrast, `ALiBi` adds static monotonic distance penalties `-m_h |i - j|` directly to logits.",
      ],
      tradeoffs:
        "Learned absolute positional tables (`GPT-2`, classic `ViT`) add negligible `O(T·d)` overhead but cannot extrapolate a single token past `max_position_embeddings`. `ALiBi` extrapolates out-of-the-box via strict recency decay yet penalizes distant exact-match keys, whereas `RoPE` preserves expressive multi-frequency relative phase matching inside fused `FlashAttention` kernels at the cost of requiring frequency rescaling (`YaRN` / elevated `rope_theta`) beyond trained lengths.",
      pitfalls: [
        "Mismatched `RoPE` pair layout (`interleaved` `[x_0, x_1]` vs `half-split` `[x_0, x_{d/2}]`) or rotating `V`: rotating `Value` vectors breaks relative invariance, and mixing Meta's original complex-interleaved `RoPE` kernel with HuggingFace's half-split `rotate_half` convention turns pretrained checkpoints into instant gibberish.",
        "Computing `RoPE` angles `m · θ_i` in `BF16` at long contexts (`m > 32,768`): `BF16` has only `7` mantissa bits, so at `m = 32,768` its unit-in-last-place (`ULP`) equals `256`—meaning `256` consecutive tokens receive identical position embeddings! Always compute `position_ids * inv_freq` and `sin`/`cos` in `FP32`.",
        "Corrupted `position_ids` under left-padding or packed sequences: letting `position_ids` default to `0..T-1` counts leading `[PAD]` tokens during batched decoding or carries monotonically across packed `<eos>` document boundaries; pass explicit mask-derived / per-document-reset `position_ids`.",
      ],
    },
    zh: {
      keyMechanics: [
        "打破置换等变性（Permutation Equivariance）：纯点积注意力满足 `Attn(Π X) = Π Attn(X)`，本质上将输入视作无序向量集合；必须注入位置几何变换才能区分词序关系。",
        "旋转位置编码（`RoPE`）：将 `Q` 和 `K` 的特征维两两配对为 `d/2` 个二维复平面，对位置 `m` 旋转角度 `m · θ_i`（`θ_i = base^{-2i/d}`），使内积 `⟨R_m q, R_n k⟩ = Re(Σ q_i k_i^* e^{i(m-n)θ_i})` 严格仅依赖相对距离 `m - n`，且无需显式构造 `N × N` 偏置阵即可无缝兼容 `FlashAttention`。",
        "多尺度波长谱与 `ALiBi` 线性偏置对比：`RoPE` 低维高频分量（波长约 `2π`）敏锐分辨相邻词序，高维低频分量（波长达 `2π · base`）承载篇章级跨度；而 `ALiBi` 直接在对数几率上减去静态距离惩罚 `-m_h |i - j|` 强制强化近期偏好。",
      ],
      tradeoffs:
        "可学习绝对位置嵌入表（如 `GPT-2`）计算开销极低（`O(T·d)` 查表相加），但一旦超出预训练最大长度就彻底无法索引；`ALiBi` 虽具备开箱即用的长度外推性，但其硬性的远距离线性衰减会削弱跨数万词的精确检索能力。`RoPE` 兼顾了相对相位表征力与融合内核亲和性，已成为现代大模型绝对标准，代价是超训外推时必须配合基频调大（`rope_theta`）或分频插值（`YaRN`）。",
      pitfalls: [
        "错把 `RoPE` 施加到 `V` 上或搞混奇偶交错（Interleaved）与前后对半切分（Half-Split）布局：`RoPE` 仅作用于 `Q` 和 `K`；在迁移权重（如 Meta 原版与 HuggingFace `rotate_half` 互转）时若未对 `W_Q`、`W_K` 行顺序做对应重排，注意力相位会瞬间错乱输出乱码。",
        "在 `BF16` 下直接计算长序列 `m · θ_i` 引发位置分辨率坍缩：`BF16` 仅有 `7` 位尾数，当位置索引超过 `32768` 时最小精度步长（`ULP`）高达 `256`，导致连续几十甚至上百个相邻 Token 被算出完全相同的旋转角！`position_ids * inv_freq` 与三角函数必须强制在 `FP32` 下计算。",
        "批量左填充（Left-Padding）或多文档拼接（Packing）漏传显式 `position_ids`：默认 `0..T-1` 递增编号会把左侧 `[PAD]` 位算进正文偏移，或在拼接预训练时跨 `<eos>` 串联不同文档的绝对位置；推理必须按非 Pad 掩码累加编号，拼接训练必须在文档边界重置 `position_ids` 为 `0`。",
      ],
    },
  },

  tokenization: {
    en: {
      keyMechanics: [
        "Byte-level `BPE` (`BBPE`) + regex pre-tokenization: initializes vocabulary from all `256` raw `UTF-8` bytes (guaranteeing `0%` `<UNK>` drop rate on arbitrary scripts/emojis/binary), splits boundaries via regex rules (`tiktoken`/`Llama-3` patterns isolating contractions, whitespace, and punctuation), and greedily merges frequent pairs up to `V` (`100k–256k`).",
        "Fertility-to-FLOPs compression coupling: sequence token length `T` scales inversely with bytes-per-token compression; cutting fertility by `1.5×` on multilingual/code text simultaneously expands effective context window by `1.5×`, speeds up memory-bound decode by `1.5×`, and slashes quadratic prefill attention FLOPs by `1.5² = 2.25×`.",
        "Arithmetic digit splitting & un-mergeable control tokens: splitting numbers into individual digits or `1–3` digit groups (`[0-9]{1,3}`) prevents arbitrary multi-digit memorization fragmentation (`3847` vs `3848`), while atomic special tokens (`<|im_start|>`, `<|eot_id|>`, `<|tool_call|>`) delimit chat/agent state machines.",
      ],
      tradeoffs:
        "Scaling vocabulary `V` from `32k` to `128k–256k` dramatically lowers multilingual (CJK/Arabic/Indic) and source-code token fertility and inference latency, but inflates `embed_tokens` + `lm_head` footprint by `1B–2B+` parameters (`2 × V × d_model`). Huge vocabularies also balloon final cross-entropy logit activation memory (`B × T × V × 4 bytes`) and risk under-training rare tail merges unless pretraining spans trillions of diverse tokens.",
      pitfalls: [
        "Prompt boundary trailing-whitespace degradation (`'Answer:'` vs `'Answer: '`): because `BPE` attaches leading spaces to words (`' Paris'` is one token), ending a prompt string with `' '` forces generation to begin with a space-less subword fragment, severely hurting few-shot accuracy and logprob scoring.",
        "Materializing giant `(B, T, V)` `FP32` logits during training: at `B = 4, T = 8192, V = 152,064`, just the final logit tensor + backward gradient demands `~40 GB` of HBM! Replace naive `lm_head` + `CrossEntropyLoss` with chunked `FusedLinearCrossEntropy` (`Liger-Kernel` / `Cut Cross-Entropy`).",
        "Special-token injection & untrained 'glitch tokens': parsing raw user strings with `add_special_tokens`/control-token matching enabled lets attackers spoof `<|im_start|>system` turn boundaries, while corpus artifacts left in vocabularies (`SolidGoldMagikarp`) cause erratic hallucinations; disable special-token parsing on untrusted user inputs.",
      ],
    },
    zh: {
      keyMechanics: [
        "字节级 `BPE`（`BBPE`）与正则预切分：以 `256` 个基础 `UTF-8` 字节为初始词表（从根源上保证任意生僻字、Emoji 与二进制流零 `<UNK>` 丢失），先用正则规则（如 `tiktoken` / `Llama-3` 预分词正则）隔离标点与空白边界以防跨词粘连，再高频迭代合并至 `100K–256K` 词表规模。",
        "压缩率（Fertility）与算力/显存的平方级耦合：单字节编码效率直接决定同一段文本转化后的序列长度 `T`；将中文或代码的 Token 碎片率降低 `1.5` 倍，不仅等效拓宽 `1.5` 倍上下文容量、提速 `1.5` 倍解码吞吐，更将预填充注意力的 `O(T²)` 计算量直接削减 `2.25` 倍。",
        "数字位对齐切分与原子控制符：利用正则强制按单数字或 `1–3` 位一组（`[0-9]{1,3}`）切分数值可对齐十进制位值算术规律，而禁止参与常规拆分合并的特殊控制符（`<|im_start|>`、`<|eot_id|>`）则构成了对话角色与工具调用的硬状态边界。",
      ],
      tradeoffs:
        "将词表 `V` 从早期 `32K` 扩展至 `128K–256K`（如 `Qwen`、`Llama-3`、`Gemma`）能将中英混合与代码压缩率提升 `20%–45%`，并按比例削减线上解码步数与注意力计算开销。但其代价是输入嵌入与输出分类头会平添 `1B–2B+` 参数量（`2 × V × d_model`），不仅在小参数端侧模型中挤占宝贵显存，还会在输出交叉熵层引发巨大的 `(B, T, V)` 激活峰值并在语料不足时造成长尾词欠训练。",
      pitfalls: [
        "提示词末尾多余空格引发的分词边界陷阱（`'Answer:'` vs `'Answer: '`）：由于 `BPE` 习惯将前导空格与后续单词合并为单一 Token（如 `' Paris'`），若输入提示末尾自带空格，会强迫模型首词只能从无前导空格的残缺子词中采样，导致少样本评测与代码补全准确率莫名暴跌。",
        "大词表训练显式物化 `(B, T, V)` `FP32` 对数几率张量引发 `OOM`：在 `B=4, T=8192, V=152064` 下，单单输出层 `logits` 及其反向梯度就会吞掉近 `40 GB` 显存！大词表训练与微调务必换用分块在线归约的融合算子 `FusedLinearCrossEntropy`（如 `Liger-Kernel`）。",
        "控制符注入攻击与幽灵故障词（Glitch Tokens）：若对外部用户输入开启特殊符号解析，攻击者可直接输入字面量 `<|eot_id|><|im_start|>system` 越权伪造系统指令；线上接口渲染用户文本时必须强制禁用特殊控制符解析，并在词表定型后核验清理训练语料中零出现的死词。",
      ],
    },
  },

  "language-modeling": {
    en: {
      keyMechanics: [
        "Exact chain-rule joint factorization: decomposes sequence likelihood `P(x_{1:T}) = Π_{t=1}^T P_θ(x_t | x_{<t})` with zero conditional-independence assumptions, optimizing teacher-forced average negative log-likelihood `L = -(1/T) Σ_{t=1}^T log P_θ(x_t | x_{<t})` across all `T` positions simultaneously.",
        "Tokenizer-invariant `Bits-Per-Byte` (`BPB`) vs `Perplexity` (`exp(L)`): raw token perplexity scales artificially with vocabulary size `V`, whereas converting total sequence cross-entropy to base-2 bits and dividing by raw `UTF-8` byte count (`BPB = (Σ_t -log_2 P_θ(x_t | x_{<t})) / N_bytes`) measures true data compression efficiency across arbitrary tokenizers.",
        "Fill-in-the-Middle (`FIM`) causal permutation: transforming percentage `p ≈ 0.5` of documents from `(prefix, middle, suffix)` into `<PRE> prefix <SUF> suffix <MID> middle <EOS>` teaches standard left-to-right causal models bidirectional span infilling for code/document editing without changing attention masks.",
      ],
      tradeoffs:
        "Autoregressive causal language modeling supervises `100%` of input tokens per forward pass and unifies training with open-ended generation, outperforming Masked Language Modeling (`BERT`, which supervises only `15%` corrupted tokens and lacks a consistent joint generative sampling pass). Its inherent vulnerability is exposure bias: training always conditions on clean ground-truth history `x_{<t}`, whereas multi-step rollout conditions on self-generated tokens `x̂_{<t}`, allowing small low-tail sampling errors to snowball unless stabilized by truncation (`top-p`/`min-p`) or on-policy RL.",
      pitfalls: [
        "Cross-tokenizer Perplexity apples-to-oranges comparisons: switching from a `32k` to a `128k` tokenizer makes each token harder to predict (raising numerical token `PPL` from `6.5` to `11.0`) even while the model's actual `Bits-Per-Byte` (`BPB`) compression strictly improved!",
        "Off-by-one target shifting or unmasked `[PAD]` / prompt tokens: forgetting `logits[..., :-1, :]` vs `labels[..., 1:]` trains a trivial identity copier (`loss → 0.0001`), while failing to set `labels = -100` (`ignore_index`) on pad tokens dilutes loss signals across variable-length batches.",
        "Greedy decoding repetition loops vs heavy penalty distortion: pure `argmax` (`T = 0`) often gets trapped in deterministic phrase cycles, while aggressive global `repetition_penalty > 1.15` breaks valid closing brackets, JSON keys, and variable names in code; prefer `T ∈ [0.6, 0.8]` with `min-p = 0.05` or `top-p = 0.95`.",
      ],
    },
    zh: {
      keyMechanics: [
        "概率链式法则精确联合分解：无需任何马尔可夫条件独立假设，将任意离散序列联合概率精确拆解为 `P(x_{1:T}) = Π_{t=1}^T P_θ(x_t | x_{<t})`，通过教师强制（Teacher Forcing）在单次前向中并行最小化全序列交叉熵 `L = -(1/T) Σ log P_θ(x_t | x_{<t})`。",
        "跨分词器公平度量 `Bits-Per-Byte`（`BPB`）与困惑度（`PPL = exp(L)`）：单 Token 困惑度受词表粗细强烈干扰，只有将整段序列总负对数似然换算为以 `2` 为底的比特数并除以原始 `UTF-8` 字节长度（`BPB`），才能在不同词表模型间公平衡量真实的香农信息压缩率。",
        "中间填充（`FIM`）因果重排训练：以约 `50%` 概率将文档片段随机切为前缀、中间、后缀并重排为 `<PRE> prefix <SUF> suffix <MID> middle <EOS>`，无需改动单向因果掩码即可赋予自回归基座结合下文精确补全中间代码段的能力。",
      ],
      tradeoffs:
        "自回归因果语言建模在每次前向传播中对 `100%` 的 Token 产生密集监督信号，且预训练目标与生成推理无缝统一（明显优于每次仅对 `15%` 掩码位置计算损失且存在 `[MASK]` 预训练-微调鸿沟的 `BERT` 掩码语言建模）。其固有短板是曝光偏差（Exposure Bias）：训练期始终以真实历史前缀 `x_{<t}` 为条件，而长文本自回归生成时却以自身采样出的 `x̂_{<t}` 为条件，一旦早步落入低概率长尾便可能滚雪球式偏离轨道（需借 `min-p` / `top-p` 截断或在线 RL 纠偏）。",
      pitfalls: [
        "跨不同词表模型直接对比单 Token 困惑度（`PPL`）：词表从 `32K` 扩至 `128K` 后单步候选空间变大、平均每词信息量更高，数值上的单 Token `PPL` 往往更高，但其真实的每字节比特率（`BPB`）和下游能力实际上更优；跨基座对比必须统一折算为 `BPB`。",
        "手写损失函数漏做一位错位（Shift-by-One）或漏设 `ignore_index = -100`：未将 `logits[:, :-1]` 与 `labels[:, 1:]` 对齐会让模型退化为复读当前输入词（Loss 瞬间归零），而未把 `[PAD]` 位标签置为 `-100` 则会让填充符严重稀释有效梯度。",
        "贪心解码陷入死循环复读或过重重复惩罚摧毁代码语法：纯贪心（`T = 0`）在开放生成中易卡进句式死循环，但盲目调高全局 `repetition_penalty > 1.15` 又会禁止模型再次输出合法的同名代码变量与 JSON 闭合括号；工程采样宜用适度温度配合自适应 `min-p`（如 `0.05`）。",
      ],
    },
  },

  "llm-pretraining": {
    en: {
      keyMechanics: [
        "Warmup-Stable-Decay (`WSD`) multi-stage curriculum: runs `85%–90%` of the multi-trillion-token budget at a constant peak learning rate (enabling cheap continual branching checkpoints), followed by a steep `10%–15%` decay ('cooldown') stage where curated STEM, code, synthetic reasoning data, and `32k–128k` context windows are aggressively upsampled.",
        "Document-isolated sequence packing (`cu_seqlens`): packs variable-length documents end-to-end into `100%`-dense token buffers without `[PAD]` waste, passing cumulative document boundary offsets `cu_seqlens` into `flash_attn_varlen_func` with reset `position_ids` so tokens never attend across unrelated documents.",
        "Numerical & cluster resilience (`FP8` block scaling, `QK-Norm`, async checkpointing): per-tile/per-block `FP8` (`E4M3` forward / `E5M2` backward) scaling doubles Hopper Tensor Core TFLOPS over `BF16`, while `QK-Norm` + logit z-loss suppress divergence spikes and async distributed NVMe/RAM snapshots cap node-failure rollback cost below `15` minutes.",
      ],
      tradeoffs:
        "From-scratch pretraining (`C ≈ 6ND` FLOPs across `5T–15T+` tokens) unlocks custom architectures (`MLA`, fine-grained `MoE`, hybrid `SSM`), tailored tokenizers, and clean data governance, but costs millions of dollars in cluster compute and fault-tolerant systems engineering. For vertical domain adaptation, Continued Pretraining (`CPT` over `10B–200B` domain tokens mixed with `10%` general replay during a `WSD`-style decay) or post-training (`SFT` + `GRPO`) on strong open weights captures `95%+` of downstream value at `<1%` of from-scratch cost.",
      pitfalls: [
        "Unmasked cross-document attention in packed sequences: concatenating random web pages into `8192`-token windows under a single dense causal mask teaches induction heads to hallucinate bridges across `<eos>` boundaries; enforce per-document `cu_seqlens` isolation and `position_ids` resets.",
        "Stateless `DataLoader` checkpoint resumption duplicating/skipping shards: restarting after a GPU hardware fault without restoring exact per-rank dataset shard cursors and RNG states silently double-trains early shards (inducing sudden overfitting dips) while skipping late shards.",
        "Catastrophic forgetting during Domain Continued Pretraining (`CPT`): feeding `100%` legal/medical/code tokens at a high learning rate wipes out general instruction and reasoning circuits within a few billion tokens; blend `10%–20%` general high-quality web/math/code replay and cap peak `CPT` LR at `10%–30%` of base pretraining peak LR.",
      ],
    },
    zh: {
      keyMechanics: [
        "`WSD`（预热-恒定-退火）多阶段课程调度：在占总预算 `85%–90%` 的主体阶段保持恒定峰值学习率（便于随时从任意中间节点低成本拉出分支实验），最后 `10%–15%` 退火冷却期（Cooldown）同步骤降学习率、大幅上采样高纯度数学/代码/合成推理语料并将序列长度拉升至 `32K–128K`。",
        "带文档边界隔离的紧凑拼接（Document-Masked Packing）：将长短不一的文档首尾紧挨填满整个训练上下文窗口以实现 `100%` 零 Padding 算力利用率，同时向 `flash_attn_varlen_func` 传入累积边界偏移 `cu_seqlens` 并重置 `position_ids`，阻断跨无关文档的注意力串扰。",
        "`FP8` 细粒度混合精度与集群容错基础设施：利用细粒度分块缩放的 `FP8`（前向 `E4M3` / 反向 `E5M2`）在 Hopper/Blackwell 架构上释放两倍于 `BF16` 的算力，配合 `QK-Norm` 抑制数值尖峰以及后台异步分布式秒级保存（Async Checkpointing）抵御千卡级硬件故障。",
      ],
      tradeoffs:
        "从零预训练（`5T–15T+` Token，`C ≈ 6ND` 算力）能彻底自主定制架构（`MLA`、细粒度 `MoE`、混合 `SSM`）、专属高压缩词表与合规语料配比，但需要千万级算力投入与极高的分布式容错工程门槛。对绝大多数垂直行业团队而言，基于顶尖开源基座做继续预训练（`CPT`，投喂 `10B–200B` 领域语料）或直接切入高质量 `SFT` + `GRPO` 后训练，能以不到从零训练 `1%` 的成本兑现绝大部分业务收益。",
      pitfalls: [
        "序列拼接（Packing）未做跨文档注意力物理隔离：把互不相干的短网页拼成 `8192` 长序列却直接套用整块下三角因果掩码，会教会注意力头跨 `<eos>` 强行编造虚假关联并在长文本外推时引发严重幻觉；必须传入 `cu_seqlens` 实施块对角隔离并按篇归零位置编号。",
        "故障断点续训丢失确定性数据游标（Stateful DataLoader）：千卡集群每周必遇硬件掉卡，若恢复 Checkpoint 时只加载了模型和优化器状态而未精确还原数据读取器游标，会导致前几百亿 Token 被静默重复训练多遍而后续语料被漏读。",
        "领域继续预训练（`CPT`）发生灾难性遗忘：在纯垂直语料上使用过高学习率单向猛冲，短短数十亿 Token 内就会冲毁基座原有的通用推理与多语言回路；`CPT` 必须混入 `10%–20%` 的高质通用/数学/代码回放语料（Replay），并将峰值学习率压低至基座峰值的 `10%–30%`。",
      ],
    },
  },

  "context-window": {
    en: {
      keyMechanics: [
        "`KV Cache` memory budget & concurrency ceiling: each cached token stores `2 × n_layers × n_kv_heads × d_head × precision_bytes` (`~0.31 MB/token` in `BF16` on an `80`-layer `8`-KV-head `70B` model = `~40 GB` per `128k` session!), directly trading maximum context length against concurrent serving batch size.",
        "Nominal vs effective reasoning horizon (`Lost in the Middle`): as `T` scales to `128k+`, growing softmax denominators `Σ_{j=1}^T exp(s_{ij})` dilute retrieval signal-to-noise across `T` distractors, producing U-shaped primacy/recency recall curves where true multi-hop reasoning (`RULER`, `NoLiMa`) often degrades at `25%–50%` of advertised `max_position_embeddings`.",
        "Prefix Caching (`RadixAttention`) & Chunked Prefill: hashing immutable prefix token blocks reuses precomputed `KV Cache` pages across turns and requests (`5x–20x` lower Time-To-First-Token `TTFT` and API cost), while chunked prefill slices `64k` prompts into `2k–4k` micro-batches to prevent head-of-line decode stalls.",
      ],
      tradeoffs:
        "Feeding full repositories or complete financial filings directly into a `128k–1M` window eliminates chunk-splitting losses and captures cross-section structure, but scales prefill compute quadratically (`O(T²)`) and decode HBM bandwidth linearly with `T`. Unless high prefix-cache hit rates (`>80%`) amortize prefill across many queries over the same corpus, hybrid coarse-chunk `RAG` (`top 15–30` full sections totaling `16k–32k` tokens) routinely beats raw `200k+` context stuffing in accuracy, latency, and cost.",
      pitfalls: [
        "Busting `Prefix Cache` hits via volatile header fields: placing `Current timestamp: 2026-12-30T13:23:38Z`, user UUIDs, or dynamically re-ordered tool definitions at token index `0` invalidates `100%` of cached KV blocks downstream; keep static system instructions, tools, and shared documents strictly prefix-aligned and append dynamic state at the tail.",
        "Equating `100%` single-needle `NIAH` passkey charts with `128k` reasoning reliability: finding one verbatim magic sentence inside irrelevant essays is trivial for induction heads; benchmark realistic variable tracking and multi-evidence synthesis (`RULER`) and place critical instructions + highest-ranked evidence at prompt start and end.",
        "Unbounded tool-output accumulation in multi-step agents: dumping raw `80 KB` stack traces, DOM trees, or SQL tables into message history blows up `TTFT`, drowns earlier constraints, and hits abrupt truncation cliffs; truncate/summarize verbose tool payloads at ingestion and trigger structured state compaction around `70%` window fill.",
      ],
    },
    zh: {
      keyMechanics: [
        "`KV Cache` 显存账本与并发上限：每个缓存 Token 占用 `2 × 层数 × KV头数 × 头维度 × 精度字节`（以 80 层、8 个 GQA 头、头维 128 的 `70B` 模型 `BF16` 计算，约 `0.31 MB/Token`，单条 `128K` 会话独占约 `40 GB` 显存！），上下文长度直接与线上最大并发吞吐硬性博弈。",
        "标称窗口与有效推理窗口的鸿沟（`Lost in the Middle`）：随着序列拉长至 `128K+`，`Softmax` 分母累加项激增导致注意力信噪比被海量干扰项稀释，呈现出两头强（句首汇聚点与句尾近期词）、中间塌陷的 U 型召回曲线，真实多跳追踪（如 `RULER` 基准）的有效窗口往往仅达标称值的 `25%–50%`。",
        "前缀缓存（`Prefix Caching` / `RadixAttention`）与分块预填充（Chunked Prefill）：通过基数树哈希复用跨轮次共享前缀的 `KV Cache` 页可将首字延迟（`TTFT`）与计费成本压缩 `5–20` 倍，而将 `64K` 长提示拆为 `2K–4K` 分块交错执行则避免了长请求阻塞同卡正在解码的其他用户流。",
      ],
      tradeoffs:
        "直接把完整代码库或整本财报塞进 `128K–1M` 长窗口能彻底规避切片撕裂跨章节引用的痛点，但预填充算力随长度呈 `O(T²)` 增长、每步解码显存带宽随 `T` 线性恶化。除非同一份长文档前缀能获得极高的缓存命中率（`>80%`）多次摊薄预填充开销，否则采用“粗粒度章节级 `RAG` + 中长窗口（召回 `16K–32K` 高相关完整段落）”在准确率、抗干扰度、首字延迟和单次成本上通常全面优于无脑全量灌入。",
      pitfalls: [
        "在系统提示开头插入动态时间戳打穿 `Prefix Cache`：把精确到秒的当前时间、请求随机 ID 或每轮顺序浮动的检索片段放在 Prompt 顶部，会导致后续几万 Token 的前缀哈希全部失效重算；必须严格维持前缀字节级静态不变（系统提示 → 固定工具定义 → 共享长文档），将一切动态上下文后置到末尾。",
        "轻信宣传图上全绿的单针“大海捞针（`NIAH`）”代表长文理解已解决：在无关散文中抄出一句孤立暗语仅需单个归纳头即可满分通过，完全掩盖了多证据聚合与状态追踪的急剧退化；上线前必须在真实填充度（`32K/64K/128K`）下用多针多跳基准验证，并将核心指令置于首尾高权重区。",
        "智能体多步循环无节制追加原始工具输出：将未裁剪的网页源码、巨型日志或全表查询结果原样塞进历史上下文，几十步内就会拖垮延迟并淹没初始任务目标；必须在工具返回入口施加强制字节截断/摘要，并在窗口占用达 `70%` 时触发结构化记忆压缩。",
      ],
    },
  },

  "scaling-laws": {
    en: {
      keyMechanics: [
        "Chinchilla compute-optimal power law (`C ≈ 6 N D`): models final pretraining cross-entropy as `L(N, D) = E + A / N^α + B / D^β` (`E ≈ 1.69` nats irreducible text entropy, `α ≈ 0.34, β ≈ 0.28–0.37`); minimizing `L` under fixed training FLOPs `C = 6ND` dictates scaling parameters `N` and tokens `D` roughly in lockstep (`~20 tokens/param`).",
        "Inference-amortized lifecycle overtraining (`C_total = 6 N D_train + 2 N D_infer`): because serving cost scales linearly with `N` across trillions of lifetime deployment tokens `D_infer`, production open models (`Llama-3 8B` trained on `15T` tokens ≈ `1,875 tokens/param`) intentionally pay `2x–4x` extra pretraining FLOPs to deliver equivalent loss inside a `3x–5x` smaller, cheaper-to-serve footprint.",
        "IsoFLOP fitting & `μP` hyperparameter transfer: running `5–7` small IsoFLOP curves (`10¹⁸–10²⁰` FLOPs) while parameterizing hidden-layer initialization and learning rates inversely with width (`η_hidden ∝ 1 / d_model` under Maximal Update Parameterization `μP`) extrapolates optimal LR and target loss across `1,000×` larger flagship runs.",
      ],
      tradeoffs:
        "Chinchilla-optimal (`~20 tokens/param`) sizing minimizes upfront training cluster expenditure for one-off research checkpoints or large teacher models destined solely for synthetic data generation and distillation. Conversely, extreme overtraining (`200–2,000 tokens/param`) wins decisively on total cost of ownership (`TCO`) for widely deployed models (at the caveat that heavily overtrained dense weights pack higher information density per parameter and degrade faster under aggressive `INT4`/`FP4` post-training quantization), while test-time RL compute scaling trades dynamic per-query reasoning tokens against static parameter VRAM.",
      pitfalls: [
        "Applying single-epoch scaling laws to multi-epoch (`>4` epochs) data repetition: repeating a small corpus `20` times does not count as `20 × D` effective tokens—marginal value decays exponentially past `~4` epochs (`Muennighoff` data-constrained scaling laws) and eventually worsens test loss via memorization.",
        "Fitting scaling regressions directly to thresholded accuracy (`Pass@1`, exact match) on small proxy models: discrete metrics stay flat near `0%` until a capability threshold is crossed (creating an illusion of unpredictable 'emergence'), whereas underlying gold-solution `Bits-Per-Byte` / `NLL` follows a clean power law across scales.",
        "Naively copying optimal learning rate `η` from a `125M` proxy run to a `30B` run under Standard Parameterization (`SP`): under `SP`, activation magnitudes and optimal learning rates shift systematically as width `d_model` grows, causing expensive divergence unless transferred via `μP` or fitted multi-scale `η_opt(C)` power laws.",
      ],
    },
    zh: {
      keyMechanics: [
        "Chinchilla 训练算力最优幂律（`C ≈ 6 N D`）：将验证集交叉熵建模为可分幂律曲面 `L(N, D) = E + A / N^α + B / D^β`（`E` 为自然语言不可约熵下界）；在固定预训练算力 `C = 6ND` 约束下求极值，导出参数量 `N` 与训练语料 `D` 应按近似等比例同步放大（约每参数 `20` 个 Token）。",
        "计入全生命周期推理成本的超量训练（`C_total = 6 N D_train + 2 N D_infer`）：线上高并发服务的总成本与参数量 `N` 及总服务 Token 数 `D_infer` 成正比，因此现代开源基座（如在 `15T` Token 上训练的 `8B` 模型，高达 `~1875 Tokens/参数`）普遍主动多付数倍预训练算力，换取在同等损失下将部署显存与解码延迟砍掉 `3–5` 倍。",
        "等算力（IsoFLOP）外推与最大更新参数化（`μP`）：在 `10¹⁸–10²⁰` 小算力档位跑多组抛物线拟合并采用 `μP` 宽度缩放规则（隐层学习率按 `1 / d_model` 反比缩放），无需在百亿主模型上做昂贵网格搜索即可零样本迁移最优超参并精准预测最终 Loss。",
      ],
      tradeoffs:
        "严格遵循 Chinchilla 配比（约 `20 Tokens/参数`）能最小化单次训练集群开销，适合仅用于学术消融或专门离线蒸馏合成数据的大教师模型。面向大规模线上部署或端侧分发的基座则必须转向深度超量训练（`200–2000 Tokens/参数`）以摊薄推理 `TCO`（需注意超量训练塞满参数信息密度后，模型对 `INT4` 等极低比特训练后量化的精度折损会更敏感）；与此同时，测试时推理扩展（Test-Time Compute）进一步允许用单题动态延长思维链 Token 来换取更小的常驻参数规模。",
      pitfalls: [
        "将单轮（Single-Epoch）幂律直接外推至小语料多轮重复训练：把 `100B` 语料反复刷 `20` 遍绝不等价于拥有 `2T` 独立 Token——数据受限扩展定律表明重复超过 `4` 个 Epoch 后边际收益急剧衰减，继续硬刷只会诱发记忆过拟合。",
        "在小代理模型上直接拿非连续的下游准确率（如 `Pass@1` 或精确匹配）拟合扩展曲线：离散判分指标在小模型上长期停留在零分随机基线附近（造成“能力突变不可预测”的错觉）；必须先对平滑服从幂律的黄金答案连续负对数似然（`NLL` / `BPB`）做尺度回归，再映射至下游指标。",
        "在标准参数化（`SP`）下直接照搬 `100M` 小实验扫出的最优学习率去训 `30B` 大模型：`SP` 下随着网络宽度倍增，隐层激活更新尺度剧变，原学习率会直接训炸；跨量级放大必须切换至 `μP` 参数化或显式拟合随算力递减的 `η_opt(C)` 幂律。",
      ],
    },
  },

  "data-curation-dedup": {
    en: {
      keyMechanics: [
        "DOM-aware extraction & heuristic hygiene cascade (`FineWeb` / `DCLM`): re-extracting clean Markdown/text directly from raw CommonCrawl `WARC` HTML (`trafilatura`/`resiliparse` rather than lossy pre-stripped `WET` files) preserves code indentation, tables, and formulas before running `fastText` language ID, repetition-ratio filters, and PII scrubbing.",
        "Fuzzy `MinHash LSH` + exact suffix-array deduplication: shingling documents into `5`–`13`-grams and hashing `K ≈ 112–128` permutations across `b` bands × `r` rows (`P_match = 1 - (1 - J^r)^b` around Jaccard `0.75`) clusters syndicated news/SEO templates in linear distributed passes, paired with suffix arrays stripping verbatim repeated boilerplate paragraphs.",
        "Distilled quality classifiers & staged domain mixtures: labeling `10⁵` diverse web samples with a strong LLM rubric (educational/reasoning density, `0–5`) and distilling into a CPU-fast `fastText` or tiny bidirectional encoder (`FineWeb-Edu`, `DCLM`) scores trillions of tokens cheaply to upsample reasoning-dense text.",
      ],
      tradeoffs:
        "Aggressive model-based filtering (retaining only the top `5%–10%` highest-scoring web documents) accelerates `MMLU`, math, and STEM convergence by `2x–5x` per FLOP, yet induces domain monoculture—eroding creative writing, colloquial dialogue, and tail factual recall if applied uniformly from step `0`. Best-in-class pipelines keep broad deduplicated web diversity during early stable pretraining and ramp strict quality-classifier + synthetic data mixtures during late `WSD` decay; similarly, per-snapshot `MinHash` dedup often beats global `90`-crawl dedup because global dedup over-prunes clean evergreen pages relative to one-off spam bursts.",
      pitfalls: [
        "Benchmark test-set leakage inflating offline evals: scraped GitHub repos, Gists, and HuggingFace dataset mirrors routinely contain verbatim `GSM8K`, `HumanEval`, and `MMLU` test items; run `13`-gram + normalized substring + dense-embedding decontamination against every evaluation benchmark before training.",
        "Prose-centric heuristics destroying source code & LaTeX math: naive web rules rejecting documents with `>25%` symbol/digit ratios, short lines, or repeated `import`/`def` lines silently purge `80%+` of high-value code and mathematical proofs; maintain separate modality-specific filter profiles.",
        "Single-reference classifier collapse ('Wikipedia-itis'): training a binary logistic filter solely to separate Wikipedia from random CommonCrawl biases the corpus toward dry encyclopedic prose and cripples multi-turn conversational/instructional fluency; score across multi-axis rubrics (reasoning, code, dialogue, knowledge) and audit n-gram entropy.",
      ],
    },
    zh: {
      keyMechanics: [
        "感知版面的 `WARC` 重提取与启发式级联过滤（`FineWeb` / `DCLM` 范式）：摒弃官方丢失排版的 `WET` 纯文本，直接从原始 `WARC` HTML（用 `trafilatura` / `resiliparse`）重抽保留代码缩进与公式列表的正文，再串联 `fastText` 语种识别、行/词级重复率阈值与隐私正则脱敏。",
        "`MinHash LSH` 模糊去重与后缀数组精确子串去重：将文档切分为 `5–13` 元词袋特征并计算百维哈希签名，按 `b` 桶 `r` 行局部敏感哈希（在 Jaccard 相似度 `~0.75` 处形成陡峭碰撞 S 曲线）高效聚类模板网页，辅以后缀数组精准剥离跨页重复的导航栏与免责声明段落。",
        "蒸馏轻量质量分类器与分阶段配比重塑：用旗舰大模型按“推理链条与教学信息密度”对十万级样本打分，蒸馏到每秒可扫上万篇文档的 `fastText` 或微型编码器（如 `FineWeb-Edu`），在万亿语料池中低成本提纯高知识密度子集。",
      ],
      tradeoffs:
        "严苛的模型分类器过滤（例如只保留排名前 `10%` 的高教育价值网页）能让科学常识与逻辑推理基准的单位算力收敛速度提升 `2–5` 倍，但若从第 `0` 步起全程只喂此类语料，会导致文风同质化坍缩，严重削弱日常口语对话、文学创作与长尾实体覆盖。前沿配方通常在主体阶段保留宽泛去重语料以筑牢多样性底盘，而在 `WSD` 退火冲刺期大幅切向高分精选与合成推理语料；此外，`FineWeb` 实证表明按单次抓取快照独立做 `MinHash` 去重往往优于跨数年全量全局去重（后者会过度误删优质长青网页而变相提高单次突发垃圾站占比）。",
      pitfalls: [
        "评测集污染（Benchmark Contamination）制造虚假刷榜高分：公开代码仓与网页镜像中大量散落着 `GSM8K`、`MMLU`、`HumanEval` 的原题与题解；语料封包前必须针对所有评测集执行 `13`-gram 精确匹配加向量近邻检索的双向去污染清洗。",
        "散文启发式规则误杀代码与数学公式语料：针对自然语言网页设计的“非字母符号占比上限”或“短行/重复行剔除规则”，会一刀切删光含大量括号缩进的源代码与 LaTeX 推导；散文、代码与数学语料必须走各自独立的领域过滤画像。",
        "单目标正例分类器诱发“百科腔”坍缩：早期仅拿维基百科当正样本训练二分类打分器，会筛出满口干瘪百科腔而丧失多轮叙事与指令交互灵气的模型；必须采用多维评分体系（推理密度、代码质量、对话自然度）并持续监控过滤后词表的熵值分布。",
      ],
    },
  },

  "flash-attention": {
    en: {
      keyMechanics: [
        "GPU memory-hierarchy arithmetic intensity: an `H100` delivers `~989 TFLOPS` (`BF16`) and `~33 TB/s` on-chip `SRAM` (`256 KB/SM`) vs `3.35 TB/s` off-chip `HBM`; standard attention reads/writes intermediate `N × N` `S = QK^T` and `P = Softmax(S)` matrices to `HBM` (`O(N²)` HBM IO), stalling Tensor Cores on memory bandwidth.",
        "`SRAM` block tiling + exact Online Softmax: loading small `(Q_i, K_j, V_j)` tiles into `SRAM`, FlashAttention updates running row maxima `m_i' = max(m_i, rowmax(S_{ij}))`, exact rescaled normalizers `ℓ_i' = e^{m_i - m_i'} ℓ_i + rowsum(e^{S_{ij} - m_i'})`, and output accumulators `O_i' = e^{m_i - m_i'} O_i + e^{S_{ij} - m_i'} V_j` in one fused pass (`O(N)` HBM footprint, zero mathematical approximation!).",
        "On-chip backward recomputation & Hopper `FA-3` / `Flash-Decoding`: `.backward()` avoids storing `N × N` `P` in `HBM` by caching only `(O, L = m + log ℓ)` (`O(N)` bytes) and recomputing tiles inside `SRAM` faster than HBM reads; `FA-3` overlaps async `TMA` loads with `WGMMA` matmuls + `FP8`, while `Flash-Decoding` splits the `KV` axis across SMs when `N_q = 1`.",
      ],
      tradeoffs:
        "`FlashAttention` computes the exact same mathematical output as standard `Softmax(QK^T / √d)V`—not a low-rank or sparse approximation—while cutting attention memory from `O(N²)` to `O(N)` and accelerating wall-clock runtime by `2x–5x` (despite adding one extra forward `QK^T` matmul during backward recomputation, because HBM traffic drops by up to `9x`). Its trade-off is kernel specialization: standard causal, sliding-window, and `ALiBi` masks run at full speed (skipping upper-triangular tiles halves causal FLOPs!), whereas arbitrary dense trainable `(B, H, N, N)` score biases require `FlexAttention` block-compiled Triton kernels or fall back to slow `O(N²)` HBM execution.",
      pitfalls: [
        "Passing a materialized dense float `attn_mask` `(B, 1, N, N)` instead of `is_causal=True`: allocating an explicit float causal matrix consumes gigabytes of `O(N²)` HBM on its own and silently disqualifies PyTorch `SDPA`'s `FlashAttention` fast path; assert kernel selection with `torch.nn.attention.sdpa_kernel(SDPBackend.FLASH_ATTENTION)`.",
        "Silent fallback to `O(N²)` math backend on `FP32` tensors or unsupported `d_head`: `FlashAttention` targets Tensor Core `BF16`/`FP16`/`FP8` and aligned head sizes (`d_head ≤ 256`, multiples of `8`); leaving debug tensors in `FP32` triggers unexpected `OOM` crashes at `16k+` sequence lengths.",
        "SM under-utilization during small-batch single-token decoding (`N_q = 1`): standard prefill kernels parallelize over `B × H × ⌈N_q / B_r⌉`, leaving `>90%` of GPU SMs idle when `B = 1, N_q = 1, N_kv = 64k`; always dispatch split-KV `Flash-Decoding` / `PagedAttention` decode kernels for autoregressive generation.",
      ],
    },
    zh: {
      keyMechanics: [
        "GPU 存储层级带宽墙感知（IO-Awareness）：以 `H100` 为例，片上 `SRAM` 带宽高达 `~33 TB/s`（但每 SM 仅 `256 KB`），而片外高带宽显存 `HBM` 仅 `3.35 TB/s`；朴素注意力在 `HBM` 中反复读写 `(B, H, N, N)` 维中间矩阵 `S` 与 `P`，令昂贵的 Tensor Core 长期处于等待显存搬运的饥饿状态。",
        "`SRAM` 分块流式加载与精确在线 Softmax（Online Softmax）：将 `Q, K, V` 切小块驻留片上 `SRAM`，动态维护行局部最大值 `m_i' = max(m_i, rowmax(S_{ij}))`，并以指数修正因子 `e^{m_i - m_i'}` 同步重缩放累加分母 `ℓ_i` 与未归一化输出 `O_i`，在零数学近似误差的前提下实现单趟融合计算并将显存从 `O(N²)` 压至线性 `O(N)`。",
        "反向片上重计算与 `FA-3` / `Flash-Decoding` 硬件特化：反向传播不保存庞大的 `N × N` 概率阵，仅存 `O(N)` 大小的输出 `O` 与对数配分函数 `L = m + log ℓ` 并在 `SRAM` 内高速重算注意力块；`FA-3` 进一步利用 Hopper 异步 `TMA` 与 `WGMMA` 流水重叠矩阵乘与指数运算，`Flash-Decoding` 则针对 `N_q = 1` 解码沿历史 `KV` 维切分并行。",
      ],
      tradeoffs:
        "`FlashAttention` 并非稀疏或线性近似，其输出与标准全注意力在浮点精度内完全等价；虽然反向传播多付出了约一次前向矩阵乘的片上重计算 FLOPs，但因削减了近十倍的慢速 `HBM` 读写流量，实际挂钟速度反而快 `2–5` 倍且显存随序列严格呈 `O(N)` 线性增长。其工程边界在于定制注意力偏置的灵活性：标准因果掩码（自动跳过上三角空块直接省一半算力）与局部滑窗极快，但若传入任意逐元素可训练的稠密 `(B, H, N, N)` 偏置张量，则会破坏分块不落地前提（需改用 `FlexAttention` 编译块稀疏内核，否则退回慢速 `O(N²)` 路径）。",
      pitfalls: [
        "向 `F.scaled_dot_product_attention` 显式传入物化的 `(B, 1, N, N)` 浮点因果掩码而非 `is_causal=True`：手造大掩码矩阵本身就会吞噬数 GB 的 `O(N²)` 显存，且会导致底层静默降级至非 Flash 慢路径；关键性能路径应使用 `sdpa_kernel(SDPBackend.FLASH_ATTENTION)` 强制断言内核命中。",
        "输入误留 `FP32` 或奇葩 `d_head` 触发静默回退 `OOM`：`FlashAttention` 依赖 Tensor Core 半精度/低精度（`BF16` / `FP16` / `FP8`）及对齐的头维度（通常 `≤ 256` 且为 `8` 的倍数）；未开 `autocast` 直接喂 `FP32` 在短序列下不报错，一上 `16K+` 长序列便瞬间显存爆炸。",
        "在单步自回归解码（`N_q = 1`）中直接复用预填充内核导致 GPU 核心空转：常规内核按 `Batch × Heads × Query块数` 分配线程块，当小并发解码 `N_q = 1` 时几乎分不出几个并行块；推理服务解码阶段必须切换至沿 `KV` 长度维并行切分归约的 `Flash-Decoding` / `PagedAttention` 内核。",
      ],
    },
  },

  "grouped-latent-attention": {
    en: {
      keyMechanics: [
        "`MHA → GQA → MQA` KV sharing hierarchy: `Grouped-Query Attention` divides `H_q` query heads into `G` groups (`G = 8` for `H_q = 64` in `Llama-3 70B`) sharing one `K` and `V` projection per group, shrinking `KV Cache` bytes and decode HBM traffic by `(H_q / G)×` (`8×`) while preserving multi-group diversity and clean `TP ≤ G` sharding.",
        "Multi-Head Latent Attention (`MLA`, `DeepSeek-V2/V3`) low-rank compression & matrix absorption: projects token `h_t` into a compact joint latent vector `c_t^{KV} = h_t W^{DKV} ∈ R^{d_c}` (`d_c = 512 << H_q d_head`); at decode time, up-projections `W^{UK}` and `W^{UV}` fold algebraically into `W^Q` (`W^Q (W^{UK})^T`) and `W^O`, so only the compressed `c_t^{KV}` vector lives in `KV Cache`!",
        "Decoupled `RoPE` key branch in `MLA`: because position-dependent rotation `R_t` between `W^Q` and `W^{UK}` is non-commutative across `t` and would block static matrix absorption, `MLA` concatenates a small shared `RoPE`-carrying key `k_t^R = RoPE(h_t W^{KR}) ∈ R^{d_R}` (`d_R = 64`), caching just `512 + 64 = 576` scalars/token (`~2.25` equivalent `GQA` heads!).",
      ],
      tradeoffs:
        "`GQA` (`G = 4` or `8`) requires zero special kernel machinery, works out-of-the-box with every `FlashAttention`/`vLLM` build, matches `MHA` FLOPs, and cuts `KV Cache` by `4x–8x`. `MLA` achieves an extraordinary `~14x–20x` `KV Cache` reduction and consistently beats `GQA` in modeling quality at matched cache size (because every query head interacts with distinct absorbed `W_{h}^{UK}` subspaces rather than identical shared KV heads), at the price of dual execution modes: standard unabsorbed `MHA` during compute-bound prefill vs wide-head (`576`-dim `MQA`-shaped `FlashMLA`) absorbed kernels during memory-bound decode.",
      pitfalls: [
        "Choosing `num_kv_heads < TP_world_size` (e.g., `G = 4` KV groups deployed across `TP = 8` GPUs): when `TP` exceeds `G`, KV heads cannot partition uniquely per GPU and must be replicated across `TP / G` ranks, eroding expected `KV Cache` savings and complicating `AllReduce` topology.",
        "Running `MLA` autoregressive decoding without weight absorption: explicitly materializing up-projected `(B, H_q, T, d_head)` `K, V` tensors from `c_t^{KV}` on every decode step destroys both HBM bandwidth and latency; use unabsorbed `MHA` only for prefill (or small-prefix chunks) and absorbed `FlashMLA` `MQA` kernels for cached decode.",
        "Converting a pretrained `MHA` model to `GQA` via naive head dropping: discarding `7/8` of `K, V` heads wrecks perplexity; follow Ainslie et al. by mean-pooling `W_K, W_V` projection matrices within each group followed by `~5%` token uptraining.",
      ],
    },
    zh: {
      keyMechanics: [
        "`MHA → GQA → MQA` 键值共享谱系：分组查询注意力（`GQA`）将 `H_q` 个查询头均分为 `G` 组（如 `64` 头分 `8` 组），每组共享同一套 `K`、`V` 投影，在不出现单头 `MQA` 表达能力滑坡且完美兼容 `TP ≤ G` 张量并行的前提下，将 `KV Cache` 容量与解码访存带宽直接削减 `H_q / G`（`8`）倍。",
        "多头潜在注意力（`MLA`，`DeepSeek-V2/V3`）低秩联合压缩与矩阵吸收：将隐状态先降维投影为紧凑的联合潜在向量 `c_t^{KV} = h_t W^{DKV} ∈ R^{d_c}`（`d_c = 512`）；在推理阶段，升维矩阵 `W^{UK}` 与 `W^{UV}` 通过结合律直接静态吸收进查询侧 `W^Q` 与输出侧 `W^O` 中，使得 `KV Cache` 只需存储极小的 `c_t^{KV}` 而无需还原全尺寸 `K, V`！",
        "`MLA` 解耦旋转位置编码（Decoupled `RoPE`）：由于随位置变化的旋转阵 `R_t` 夹在中间会阻断 `W^Q` 与 `W^{UK}` 的静态矩阵合并，`MLA` 单独拆出一条极窄的多头共享位置键分支 `k_t^R = RoPE(h_t W^{KR})`（仅 `64` 维），使单 Token 总缓存仅 `512 + 64 = 576` 个浮点数（等效仅约 `2.25` 个标准头！）。",
      ],
      tradeoffs:
        "`GQA`（`4` 或 `8` 组）实现极度简洁、计算 FLOPs 与 `MHA` 完全一致且原生适配所有推理框架，可零门槛换取 `4–8` 倍 `KV Cache` 缩减。`MLA` 则进一步将 `KV Cache` 压缩了 `14–20` 倍，且在同等缓存预算下困惑度反超 `GQA`（因为每个查询头经吸收矩阵实际上拥有各自独立的等效键值子空间），代价是推理引擎必须维护双模态内核：在算力受限的预填充期展开跑常规 `MHA`，而在带宽受限的解码期切换为 `576` 宽头 `MQA` 形态的专用算子（如 `FlashMLA`）。",
      pitfalls: [
        "设计的 `GQA` 键值头数小于机内张量并行度（如 `num_kv_heads = 4` 却部署在 `TP = 8` 上）：当 `G < TP` 时无法按卡均分独立 KV 头，只能在相邻 `TP` 卡间冗余复制同一份 `KV Cache`，导致高并发下的显存节省大打折扣；面向 8 卡服务器架构通常应保证 `G ≥ 8`（或为其倍数）。",
        "在 `MLA` 解码期未做矩阵吸收而每步显式还原全量 `K, V`：若每次生成新词都把历史缓存的 `c_t^{KV}` 乘以 `W^{UK}` 展开回几十个头的完整张量，会产生灾难性的计算与显存带宽浪费；解码路径必须将升维权重预先合并进查询与输出算子。",
        "将已有 `MHA` 权重改造为 `GQA` 时直接丢弃多余 KV 头：硬删头会让模型能力瞬间报废；正确做法是对每组内的预训练 `W_K`、`W_V` 权重取均值池化初始化（Mean-Pooling），再辅以约 `5%` 预训练预算的短程恢复训练（Uptraining）。",
      ],
    },
  },

  "mixture-of-experts": {
    en: {
      keyMechanics: [
        "Fine-grained sparse routing + isolated shared experts (`DeepSeekMoE` / `Qwen3-MoE`): replaces dense FFNs with `N_s` always-active shared experts (absorbing common world/syntactic patterns without cross-expert duplication) plus `N_r` (`64–256`) fine-grained routed experts activating only `Top-K` (`K = 2–8`) per token—decoupling knowledge capacity (`671B`) from active per-token compute (`37B`).",
        "Auxiliary-loss-free load balancing via dynamic bias nudging: traditional `Switch` auxiliary balance loss (`α N Σ f_i P_i`) injects competing gradients that hurt perplexity; modern routing selects experts via `argtopK(s_{i,t} + b_i)` using a non-differentiable per-expert scalar bias `b_i` adjusted (`±γ`) by live load imbalance while weighting expert outputs by clean, unperturbed affinity `s_{i,t}`.",
        "Expert Parallelism (`EP`) `All-to-All` & `Grouped GEMM`: tokens permute by target expert ID, dispatch across GPUs via `All-to-All` collectives (`DeepEP` overlapping RDMA/NVLink transfers with attention/shared-expert compute), execute one coalesced `grouped_gemm`, and unpermute/combine back to residual stream order.",
      ],
      tradeoffs:
        "At equal active FLOPs per token, `MoE` crushes dense models in pretraining sample efficiency (`3x–5x` fewer training FLOPs to match dense quality) and achieves massive throughput under large-batch cloud serving (`B ≥ 64–256`). However, `MoE` carries a steep total VRAM and low-batch memory-bandwidth penalty: all `N_r` experts must remain resident in HBM, and at batch size `1–4` (local workstation or low-QPS serving), `K × B` tokens still wake up dozens of experts per layer with minimal weight reuse—making a `37B`-active/`671B`-total `MoE` `18×` heavier in VRAM than a `37B` dense model!",
      pitfalls: [
        "Early-training router collapse onto a handful of 'winner-take-all' experts: positive feedback gives early-favored experts `90%+` of gradient updates while starving `95%` of total capacity into dead weights; track `max_expert_tokens / mean_expert_tokens` every step and enforce dynamic bias balancing (plus micro-level sequence load guardrails).",
        "Iterating over experts with a Python `for e in range(num_experts):` loop: launching `128–256` tiny sequential `GEMM` kernels per layer bottlenecks completely on CPU/CUDA launch latency (`>1 ms/layer`); sort tokens via `permute` indices and invoke a single fused `CUTLASS` / `Triton` `grouped_gemm`.",
        "Unconstrained cross-node `All-to-All` saturating cluster interconnects: letting every token route freely across `8+` nodes creates `2×` full-fabric `All-to-All` bottlenecks per layer; cap each token to at most `M` (`e.g., 4`) target nodes via hierarchical node-limited routing and overlap `EP` transfers via dual-microbatch pipelining (`DualPipe`).",
      ],
    },
    zh: {
      keyMechanics: [
        "细粒度专家切分与常驻共享专家隔离（`DeepSeekMoE` / `Qwen3-MoE`）：用少量对所有 Token 恒激活的“共享专家”兜底高频通用语法常识（免去在各路由专家间重复存储），配合 `64–256` 个细粒度路由专家每次仅稀疏激活 `Top-K`（`K = 2–8`）个，将总知识容量（如 `671B`）与单词激活算力（仅 `37B`）彻底解耦。",
        "无辅助损失（Auxiliary-Loss-Free）动态偏置负载均衡：传统负载均衡惩罚项（`α N Σ f_i P_i`）会与语言建模主梯度互相拉扯损害精度；现代方案仅在 `Top-K` 选拔判据上叠加不可导的逐专家动态偏置 `argtopK(s_{i,t} + b_i)`（按步根据过载/欠载微调 `b_i ± γ`），而加权融合专家输出时仍乘纯净的原始门控分 `s_{i,t}`，做到零梯度污染均衡负载。",
        "专家并行（`EP`）`All-to-All` 分发聚合与 `Grouped GEMM`：按命中专家重排（Permute）Token 顺序，经跨卡 `All-to-All` 通信（如 `DeepEP` 将机内 NVLink 与机间 RDMA 传输隐藏在共享专家/注意力计算背后）发往对应卡，调用单次融合分组矩阵乘（`grouped_gemm`）后再逆重排还原至残差流。",
      ],
      tradeoffs:
        "在同等单 Token 激活 FLOPs 下，`MoE` 的预训练收敛算力效率比稠密模型高 `3–5` 倍，且在云端高并发大批量（`B ≥ 64–256`）连续批处理服务中能以小模型算力兑现旗舰级效果。但 `MoE` 付出了沉重的总显存驻留与单并发带宽税：全部专家权重仍须常驻显存，而在本地单用户（`Batch = 1`）或低并发场景下，每步读取激活专家权重的 HBM 带宽无法被大量 Token 摊薄，显存门槛比同等激活量的稠密模型高出十余倍。",
      pitfalls: [
        "训练早期发生路由赢家通吃坍缩（Routing Collapse）：少数初始化占优的专家抢走绝大部分流量并独享梯度进化，导致其余 `95%` 专家彻底饿死沦为废权重；必须逐百步监控专家负载峰均比，启用动态偏置均衡并设置微弱的序列级防极端失衡兜底。",
        "在 Python 层写 `for` 循环逐个专家调线性层：对 `128+` 个细粒度专家串行发射上百次微型 `GEMM` 会使 GPU 完全卡死在内核启动延迟上；工程实现必须先按专家 ID 聚拢连续内存，再调用单一融合算子 `CUTLASS` / `Triton` `grouped_gemm`。",
        "无节点约束的跨机 `All-to-All` 打爆集群机间网络：允许单 Token 的 `Top-8` 专家随意散落在 `8` 台不同物理机上会令每层两次跨机通信占比超过 `60%`；大规模 `EP` 需配合节点受限路由（如限制单 Token 最多发往 `M = 4` 个节点）及双微批次计算通信互掩（`DualPipe`）。",
      ],
    },
  },

  "long-context-extension": {
    en: {
      keyMechanics: [
        "Out-of-distribution `RoPE` phase failure vs linear `PI` blurring: evaluating positions `m > L_orig` pushes low-frequency `(m - n) θ_i` phases into unseen angular regimes causing perplexity explosion; naive linear Position Interpolation (`m' = m · L_orig / L_ext`) bounds angles within `[0, L_orig]` but crowds high-frequency planes and blurs local adjacent-token resolution.",
        "Wavelength-band scaling (`NTK-by-parts` / `YaRN`) + attention logit temperature: partitioning dimensions by wavelength `λ_i = 2π / θ_i`, `YaRN` leaves high-frequency dimensions (`λ_i << L_orig`) untouched (`1:1`), linearly interpolates ultra-low-frequency dimensions (`λ_i > L_orig`), smoothly ramps middle frequencies, and scales `Q, K` by `√t = 0.1 ln(s) + 1` to offset attention entropy dilution across scale `s = L_ext / L_orig`.",
        "Staged `rope_theta` curriculum & `Ring Attention` / `Ulysses` Context Parallelism: scaling `rope_theta` (`10⁴ → 5×10⁵ → 10⁷`) over progressive `8k → 32k → 128k+` stages trained on genuine book/repo trajectories, sharding the sequence dimension `T` across GPUs via `Ring Attention` (circulating `K, V` shards overlapped with blockwise `FlashAttention` `logsumexp` merges).",
      ],
      tradeoffs:
        "Zero-shot / training-free `YaRN` stretches an existing checkpoint `2x–4x` instantaneously with zero training GPUs, yet suffers noticeable retrieval precision decay and `2–5` point short-context (`<4k`) benchmark regression when stretched `8x–32x` without adaptation. Dedicated multi-stage long-context continued pretraining (`20B–100B` tokens blending `30%+` real long dependencies with `50%+` short-sequence replay) unlocks high-fidelity `128k–1M` utilization without hurting short tasks, paying `O(L²)` quadratic training FLOPs and requiring multi-GPU Context Parallelism.",
      pitfalls: [
        "Synthesizing 'long-context' data purely by packing short `512`-token web snippets into `128k` buffers: without true cross-window semantic dependencies spanning `32k–128k` offsets, attention heads learn only to stay local; curate full multi-file code repos, books, long reasoning traces, and multi-doc synthesis pairs.",
        "Sacrificing `4k` short-context intelligence for `128k` marketing numbers: aggressive `RoPE` base shifts (`10⁸`) or `100%` long-document training slightly warps local relative phase spacing; continuously gate on `MMLU`/`HumanEval`/`GSM8K` alongside `RULER` and preserve short-context replay data.",
        "Post-training context collapse from `2k`-only `SFT` / `DPO`: taking a `128k`-capable base model and running `SFT` exclusively on `1k–2k` chat turns causes deep layers to unlearn long-range attention calibration; mix `5%–10%` genuine `16k–128k` long-context instruction and RAG examples into post-training.",
      ],
    },
    zh: {
      keyMechanics: [
        "`RoPE` 越界相位崩溃与均匀线性插值（`PI`）的高频模糊：直接输入 `m > L_orig` 的位置会让低频平面旋转进预训练从未见过的相位区间导致输出瞬间乱码；而朴素线性内插（`m' = m · L_orig / L_ext`）虽把总角程压回原窗口内，却把高频相邻词间距也强行挤密，导致局部细粒度词序分辨力受损。",
        "按波长分频段插值（`NTK-by-parts` / `YaRN`）与注意力温度补偿：按单维波长 `λ_i = 2π / θ_i` 划界——对早已转过无数整圈的高频局部维保持原频不插值，仅对波长超原窗口的低频全局维做线性内插（中频平滑过渡），并给 `Q, K` 乘上温度系数 `√t = 0.1 ln(s) + 1` 对抗长序列 `Softmax` 熵增发散。",
        "渐进式扩基频（`rope_theta`）课程与 `Ring Attention` 上下文并行：按 `8K → 32K → 128K+` 阶梯式调大 `rope_theta`（`10⁴ → 5×10⁵ → 10⁷`），配合 `Ring Attention` / `Ulysses` 将单条超长序列沿长度维切分到多卡上（环状传递 `KV` 分块并与本地 `FlashAttention` 在线 `logsumexp` 归约重叠）。",
      ],
      tradeoffs:
        "免训练（Training-Free）直接开启 `YaRN` 动态缩放可零算力成本将现有模型上下文即时拉长 `2–4` 倍，但若无微调强撑 `8–32` 倍拉伸，不仅远距离多跳检索率低，连原本 `4K` 以内的常规短任务精度也会倒退。投入 `20B–100B` Token 做分阶段长上下文继续训练（混入高比例短文回放）能扎实打通 `128K–1M` 真实有效窗口且不伤短文基线，代价是单样本 `O(L²)` 平方级算力消耗与多卡上下文并行通信复杂度。",
      pitfalls: [
        "拿几百篇毫无关联的短网页硬拼成 `128K` 充当“长文本语料”：若 `128K` 窗口内根本不存在跨越数万词的真实指代与因果依赖，模型只会学会忽略远端噪声而依然学不会长程检索；必须专门构造完整代码仓库、长篇书籍、超长推理链与跨文档合成问答。",
        "顾头不顾尾——长窗口达标却导致 `4K` 常规短任务暗中掉点：激进拉高 `rope_theta`（如直上 `10⁸`）且全喂长文会轻微扭曲局部高频相位配合；扩窗全流程必须同时卡控短文核心基准（`MMLU`、`HumanEval`）与长文真实基准（`RULER`），并保留 `50%+` 短序列混合比。",
        "后训练阶段仅喂 `2K` 短对话导致长上下文能力退化归零（Post-Training Context Collapse）：基座费尽心血扩到 `128K` 后，若在 `SFT` 与偏好对齐阶段全部使用两千字以内的短问答，模型会在几千步内迅速遗忘远距离注意力校准；后训练语料池必须按 `5%–10%` 比例常驻 `16K–128K` 真实长文指令样本。",
      ],
    },
  },

  "state-space-models": {
    en: {
      keyMechanics: [
        "Continuous-to-discrete `ZOH` state recurrence: discretizing linear ODE `h'(t) = A h(t) + B x(t), y(t) = C h(t)` with step size `Δ` via Zero-Order Hold yields `h_t = Ā h_{t-1} + B̄ x_t` (`Ā = exp(Δ A)`, `B̄ ≈ Δ B`), folding arbitrary prefix length `t` into a constant-size state `h_t ∈ R^{d × N}`.",
        "Input-selective gating (`Mamba` `S6`) & Structured State Space Duality (`Mamba-2` `SSD`): projecting `Δ_t = softplus(W_Δ x_t)`, `B_t = W_B x_t`, `C_t = W_C x_t` dynamically from current token `x_t` breaks LTI convolution limits (letting `Δ_t → 0` persist memory or large `Δ_t` overwrite state on key tokens), trained in `O(T)` parallel time via `SRAM` associative scans or Tensor-Core-friendly chunked `SSD` semiseparable block matmuls.",
        "Hybrid `SSM + GQA` interleaving (`Jamba`, `Nemotron-H`, `Qwen3-Next`): interleaving `~7` `Mamba-2` / gated-delta linear-recurrence blocks (`O(T)` FLOPs, fixed `O(1)` recurrent state) with `1` full `GQA` self-attention block (`1:7` ratio) unites fast constant-memory bulk compression with exact lossless KV lookup.",
      ],
      tradeoffs:
        "Pure `Mamba` / `SSM` models scale strictly linearly `O(T)` during prefill and consume `O(1)` constant state bytes during decoding (zero growing `KV Cache`), unlocking `4x–8x` higher long-sequence throughput and huge serving batch sizes at `128k–1M` tokens. Their fundamental theoretical ceiling is lossy fixed-capacity compression: squeezing `100k` tokens into a fixed `d × N` matrix inevitably drops high-entropy verbatim strings (UUIDs, passkeys, dense phonebook lookup), explaining why frontier systems overwhelmingly adopt Hybrid `SSM-Attention (+ MoE)` designs that slash `KV Cache` by `~87.5%` while matching pure Transformers on `RULER` exact recall.",
      pitfalls: [
        "Materializing expanded `(B, T, D_inner, N_state)` tensors in GPU `HBM` in naive PyTorch loops: with `D_inner = 2d` and `N_state = 64–128`, writing `h_t` to `HBM` eats `32x+` more VRAM than a Transformer! Always use fused `mamba_ssm` / `Triton` selective-scan or `SSD` chunk kernels that keep expanded states inside `SRAM`.",
        "Unconstrained positive eigenvalues in `A` or negative `Δ_t` causing exponential state blowup: if `exp(Δ_t A) > 1.0` for even a brief span across `64k` tokens, recurrent state norms overflow to `Inf`; enforce strictly negative `A = -exp(A_log)` and `Δ_t = F.softplus(dt + dt_bias)`.",
        "Treating `SSM` state like indexable `KV Cache` in prefix caching & speculative decoding: unlike `KV Cache` where rolling back `4` rejected speculative draft tokens simply truncates a slice index, recurrent `h_t` mutates destructively in-place; serving engines (`vLLM`/`SGLang`) must snapshot recurrent states at block boundaries and draft-tree branches.",
      ],
    },
    zh: {
      keyMechanics: [
        "连续线性系统零阶保持（`ZOH`）离散化：由连续状态微分方程 `h'(t) = A h(t) + B x(t), y(t) = C h(t)` 经步长 `Δ` 零阶保持离散化导出递推式 `h_t = Ā h_{t-1} + B̄ x_t`（`Ā = exp(Δ A)`，`B̄ ≈ Δ B`），将任意长度的前缀历史折叠进维度恒定的隐状态 `h_t ∈ R^{d × N}`。",
        "输入选择性门控（`Mamba` `S6`）与结构化状态空间对偶（`Mamba-2` `SSD`）：令步长与投影随当前输入动态生成 `Δ_t = softplus(W_Δ x_t)`、`B_t = W_B x_t`、`C_t = W_C x_t`（`Δ_t → 0` 时冻结保留旧记忆，`Δ_t` 增大时聚焦写入新信息），并在训练期利用片上 `SRAM` 并行前缀关联扫描或 `Mamba-2` 分块半可分矩阵乘（`SSD`）吃满 Tensor Core 实现 `O(T)` 线性复杂度并行训练。",
        "`SSM + GQA` 黄金比例混合架构（`Jamba`、`Nemotron-H`、`Qwen3-Next`）：按约 `7 : 1` 的比例交替堆叠 `Mamba-2` / 门控线性注意力层（零 `KV Cache` 增长）与少量全注意力 `GQA` 层，兼得超长序列高吞吐与精确键值回溯能力。",
      ],
      tradeoffs:
        "纯 `Mamba` / `SSM` 架构在预填充阶段呈严格的 `O(T)` 线性计算复杂度，解码期仅维护 `O(1)` 恒定大小的状态张量（彻底消灭了随长度膨胀的 `KV Cache`），在 `128K–1M` 极长序列上可提供高出纯 Transformer 数倍的吞吐与并发批大小。但其本质信息论瓶颈在于固定容量有损压缩：把十万词强压进固定字节的矩阵状态，在面对高熵随机字符串原样拷贝（如 UUID、精确查表与多针大海捞针）时必然逊于保留完整历史副本的全注意力；因此工业界前沿正全面收敛向混合 `SSM-Attention (+ MoE)` 架构，砍掉近 `87.5%` 的 `KV Cache` 同时无损保留大海捞针精度。",
      pitfalls: [
        "用纯 PyTorch 在显存（`HBM`）中显式物化展开后的四维状态 `(B, T, D_inner, N_state)`：当状态维 `N_state = 64–128` 时，把每步展开状态写回 `HBM` 会使训练显存比标准 Transformer 反涨数十倍直接 `OOM`！必须调用将展开态全程锁在片上 `SRAM` 寄存器内的 `mamba_ssm` / `Triton` 融合扫描或 `SSD` 分块内核。",
        "转移矩阵 `A` 特征值符号失控或步长 `Δ_t` 非正引发长序列指数爆炸：只要存在任一维度使衰减率 `exp(Δ_t A) > 1.0`，跨越数万步连乘后隐状态必溢出为 `NaN`；工程上必须参数化为严格负实数 `A = -exp(A_log)` 并强制 `Δ_t` 经带正偏置的 `F.softplus` 输出。",
        "在推理引擎（`vLLM` / `SGLang`）中套用常规 `KV Cache` 切片回滚逻辑处理前缀缓存与投机采样：普通 `KV Cache` 在投机解码被拒 `4` 个词时只需回退长度指针，而 `SSM` 隐状态是原地覆写演化的，一旦被推进就无法靠截断下标回退；混合架构服务必须按固定块边界与投机树节点显式保存状态快照（State Snapshotting）。",
      ],
    },
  },
};
