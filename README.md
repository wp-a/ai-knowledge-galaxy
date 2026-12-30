# AI Knowledge Galaxy

A 3D-first AI learning galaxy. Each point is a concept, tool, or system pattern; selecting a point opens a compact learning card with curated courses, docs, blogs, neighbors, and progress controls.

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

## Content

Knowledge data lives in:

- `content/ai-knowledge.nodes.ts`
- `content/ai-knowledge.edges.ts`

Every non-starter node should include durable learning resources. Run `npm run validate:graph` after editing graph data.

Resource quality is enforced in code:

- Every resource needs `qualityTier`, `qualityScore`, `reviewedAt`, `qualityReason`, and `topics`.
- `qualityScore` must be at least `8.0`.
- `topics` must include the owning node cluster or node id, so unrelated links cannot be attached accidentally.

See `docs/content-guidelines.md` before changing graph content. Use the GitHub content correction issue template when a node, edge, or resource is wrong.

In-app resource reports open GitHub issues at https://github.com/wp-a/ai-knowledge-galaxy/issues.

## Blog Deployment

`npm run deploy:hexo` exports the app as static files under `/galaxy/` and syncs the result into `/Users/wangpeng/博客/Hexo_Blog_Source/source/galaxy/`. The Hexo blog then deploys it with the rest of `wp-a.github.io`.

Use `NEXT_PUBLIC_BASE_PATH=/galaxy` when building for the blog subpage. Local development keeps the app at `/`.

## Interface

- **3D knowledge universe**: orbit, pan, zoom, hover, select, and fly to 106 curated AI concepts across 17 distinct color-coded clusters.
- **Interactive 2D minimap**: accessible SVG orientation layer synchronized with cluster/difficulty/progress filters and active learning paths.
- **Observatory inspector & immersive brief**: full EN/ZH bilingual summaries, why-it-matters notes, concrete learning outcomes, practice exercises, 74+ featured editorial readings, and neighboring concepts.
- **Command search (`⌘K` / `/`)**: fuzzy-searches both concepts and learning resources in English and Chinese with full keyboard navigation.
- **Deep linking & learning progress**: shareable `?node=<id>&lang=zh|en` URLs, local bookmarks, `Todo / Learning / Done` status rings in 3D, and multi-dimensional filtering.
