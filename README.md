# AI Knowledge Atlas (AI Knowledge Galaxy)

An interactive, editorial-grade **AI Engineering Skill-Tree, Roadmap Canvas & Curated Research Library** built with Next.js, Tailwind CSS v4, and TypeScript.

All **140 AI concepts**, tools, and production architectures are structured across **7 progressive architectural layers**, **342 directed dependency edges**, and **8 career learning tracks**—backed by **100% bilingual (EN/ZH) deep-dive engineering handbooks** (core mechanics, architectural tradeoffs, and production pitfalls) and a **normalized 421-source Canonical Resource Library** (**123 verified papers**, **110 engineering & research blogs**, **65 university courses & open textbooks**, and **123 official docs/labs**).

Repository: https://github.com/wp-a/ai-knowledge-galaxy

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To preview the same static export shape used by tests and deployment:

```bash
npm run build
npm run preview:static
```

Open `http://127.0.0.1:3001`.

## Scripts

```bash
npm run validate:graph
npm run lint
npm run typecheck
npm run test
npm run e2e
npm run build
npm run preview:static
npm run deploy:hexo
```

## Content & Architecture

The knowledge graph and curated sources are organized into modular, schema-validated layers:

- `content/ai-knowledge.nodes.ts` & `content/ai-knowledge.frontier.ts` — 140 core & 2024–2026 frontier AI concepts across 17 domains.
- `content/ai-knowledge.edges.ts` — 342 directed prerequisite, extension, application, evaluation, and architectural contrast edges.
- `content/deep-dives/` — 140 bilingual (`en` + `zh`) engineering deep dives (`keyMechanics`, `tradeoffs`, `pitfalls`).
- `content/resources/` — Normalized many-to-many Canonical Resource Registry (`papers-part1.ts`, `papers-part2.ts`, `blogs-part1.ts`, `blogs-part2.ts`, `blogs-part3.ts`, `courses-and-books.ts`, `index.ts`) feeding `lib/graph/library.ts` (421 deduplicated primary sources).
- `lib/graph/tracks.ts` — 7 progressive architectural layers (`L01`–`L07`) and 8 career learning tracks.

Resource & graph quality is enforced programmatically via `npm run validate:graph` and Vitest (`tests/graph/schema.test.ts`):

- Every resource requires `qualityTier`, `qualityScore >= 8.0`, `reviewedAt`, `qualityReason`, and aligned `topics`.
- Every one of the 140 concepts requires complete bilingual `keyMechanics` (3), `tradeoffs`, and `pitfalls` (3).
- The canonical library enforces `>= 100` unique verified papers, `>= 100` unique blogs, and `>= 50` courses/books.

See `docs/content-guidelines.md` before changing graph content. In-app resource reports open GitHub issues at https://github.com/wp-a/ai-knowledge-galaxy/issues.

## Blog Deployment

`npm run deploy:hexo` exports the app as static files under `/galaxy/` and syncs the result into `/Users/wangpeng/博客/Hexo_Blog_Source/source/galaxy/`. The Hexo blog then deploys it with the rest of `wp-a.github.io`.

Use `NEXT_PUBLIC_BASE_PATH=/galaxy` when building for the blog subpage. Local development keeps the app at `/`.

## Interface & Design System

- **Three-Mode Editorial Workspace**:
  - **Skill-Tree Roadmap (`技能树画布`)**: 7-layer architectural swimlanes and 8 sequential career tracks (`All · 140`, `RAG & LLM Apps`, `AI Agents & MCP`, `LLM Architecture`, `Post-Training & RL`, `Inference & Infra`, `Multimodal & Safety`, `ML Foundations`) with animated directional SVG Bezier dependency curves.
  - **Structured Directory (`全景目录`)**: High-density scannable matrix view with 1-click mastery check-offs and direct featured reading links.
  - **Curated Library (`精选文献库`)**: Dedicated publication browser across 421 deduplicated sources (`Papers 123`, `Blogs 110`, `Courses & Books 65`, `Docs & Labs 123`) with instant search, tier/featured/saved/layer filters, and concept-to-handbook linking.
- **Editorial Reading Handbook (`520px` Study Pane)**: Dual-language (`EN` / `中文`) monograph drawer featuring *Why it matters*, *Core mechanics*, *Engineering tradeoffs*, *Production pitfalls*, *Learning outcomes*, *Hands-on practice*, category-filtered primary resources, featured editorial notes, and directional skill lineage.
- **Warm Paper & Obsidian Dual Themes**: Calibrated warm-paper light mode and Linear-inspired obsidian dark mode pairing `Newsreader` editorial serifs, `Geist Sans`, and `Geist Mono`.
- **Command Search (`⌘K` / `/`) & Deep Linking**: Fuzzy search across concepts, aliases, authors, venues, years, and resources, plus shareable `?node=<id>&lang=zh|en` URLs and persisted local progress.
