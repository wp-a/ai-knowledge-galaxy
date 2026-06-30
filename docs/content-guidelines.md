# Content Guidelines

Prefer durable, high-signal material:

- Official docs and courses
- Respected technical blogs
- Visual explainers that clarify hard concepts
- Canonical papers or paper pages
- Practice-oriented tutorials

Avoid low-quality SEO pages, shallow summaries, and duplicate links. Each core node should include at least one course or docs resource, one explainer, and one practice-oriented reference when possible.

Every resource needs a short `why` field explaining why it belongs in the learning card.

For fast-moving AI topics such as reinforcement learning for LLMs, reasoning models, RAG, agent systems, and inference serving, prefer this order:

- Primary papers for the method or claim
- Official framework docs for implementation details
- University courses or maintained open courses for learning sequence
- Expert technical blogs only when they add concrete examples, failure modes, or production tradeoffs

Avoid generic introductions on specialist nodes. For example, `RLHF` should point to the InstructGPT paper, PPO/RLHF implementations, or reward-modeling material; it should not reuse a general Transformer introduction. `vLLM` should point to vLLM docs or source examples; it should not point to a broad MLOps article.

## Resource Quality Gates

Every resource must include:

- `qualityTier`: `S`, `A`, or `B`
- `qualityScore`: 8.0-10.0
- `reviewedAt`: `YYYY-MM-DD`
- `qualityReason`: why the source is trustworthy
- `topics`: at least the owning node cluster or node id

`npm run validate:graph` rejects resources below 8.0 and resources whose `topics` do not match the node. This is meant to catch mistakes such as attaching a PyTorch tutorial to a hallucination/evaluation concept.

Use `topics` deliberately:

- Broad cluster resource: `topics: ["Evaluation"]`
- Node-specific resource: `topics: ["Evaluation", "hallucination"]`
- Framework-specific resource: `topics: ["Python and PyTorch", "pytorch"]`

Do not reuse a general cluster library if the source does not actually teach the selected node. Add a more specific resource library or a node-level `resources` override instead.

## Contribution Review

For pull requests that change `content/ai-knowledge.nodes.ts` or `content/ai-knowledge.edges.ts`, reviewers should check:

- The node summary and `whyItMatters` are accurate.
- Neighbor edges describe a real conceptual relationship.
- Resource URLs teach the node, not merely a nearby topic.
- The resource `why` field states what the reader can actually learn or do after opening it.
- Resource quality metadata is filled honestly.
- `npm run validate:graph`, `npm run test`, and relevant e2e tests pass.

Useful review questions:

- Would a motivated learner know what to read first and what to practice next?
- Is this source official, primary, or clearly expert-authored?
- Does the node explain when the method is useful and when another method might be better?
- Could a maintainer catch a wrong or hallucinated link from the title, source, and topics alone?
