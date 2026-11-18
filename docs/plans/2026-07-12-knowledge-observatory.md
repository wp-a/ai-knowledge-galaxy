# Knowledge Observatory Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Evolve the AI Knowledge Galaxy into a Knowledge Observatory with clearer concept tabs, curated reading, and polished desktop/mobile interactions while preserving the existing graph and route.

**Architecture:** Keep the existing Next static-export app and Three.js scene. Add editorial metadata to the existing resource model, then render a shared tabbed concept surface in both the immersive brief and the desktop inspector. Use the existing GSAP wrapper for panel and tab transitions, CSS variables for the visual system, and explicit responsive markup for the mobile bottom sheet.

**Tech Stack:** Next 16 App Router, React 19, TypeScript, Tailwind CSS v4, Three.js/react-three-fiber, Zustand, GSAP, Vitest, Testing Library, Playwright, Hexo static sync.

---

### Task 1: Establish failing coverage for featured reading and observatory tabs

**Files:**
- Modify: `tests/graph/schema.test.ts`
- Modify: `tests/graph/search.test.ts`
- Modify: `tests/ui/NodeInspector.test.tsx`
- Modify: `e2e/knowledge-galaxy.spec.ts`

**Step 1: Write the failing tests**

- Assert that the graph contains an `on-policy-distillation` node.
- Assert that its featured resource points to the supplied NReHiew article.
- Assert that search can find `OPD` and `On-Policy Distillation`.
- Assert that the inspector renders `Overview`, `Featured reading`, and `Learning path` tabs and switches content.
- Assert that mobile observatory content exposes the same tab controls and remains within the viewport.

**Step 2: Run tests to verify they fail**

Run: `npm test -- --run tests/graph/schema.test.ts tests/graph/search.test.ts tests/ui/NodeInspector.test.tsx`

Expected: FAIL because the node, editorial metadata, and tab UI do not exist yet.

### Task 2: Extend the resource model and add the OPD concept

**Files:**
- Modify: `lib/graph/schema.ts:20-80`
- Modify: `content/ai-knowledge.nodes.ts` in the Fine-tuning and Alignment seeds
- Modify: `content/ai-knowledge.edges.ts` around the post-training edges
- Modify: `lib/i18n/knowledge.ts`
- Test: `tests/graph/schema.test.ts`
- Test: `tests/graph/search.test.ts`

**Step 1: Add minimal editorial metadata**

Add optional `featured` and `editorialNote` fields to `LearningResourceSchema`. Keep normal resources valid when the fields are absent.

**Step 2: Add the node and edges**

Add `on-policy-distillation` with localized title support, a short summary, two outcomes, one practice prompt, and the supplied article as a featured expert resource. Connect it to `supervised-fine-tuning`, `reinforcement-learning`, and `rlhf` with truthful relation labels.

**Step 3: Run focused validation**

Run: `npm run validate:graph && npm test -- --run tests/graph/schema.test.ts tests/graph/search.test.ts`

Expected: PASS with the new node and resource quality metadata accepted.

### Task 3: Add shared observatory copy and tab state labels

**Files:**
- Modify: `lib/i18n/dictionary.ts`
- Modify: `lib/i18n/knowledge.ts`
- Test: `tests/ui/NodeInspector.test.tsx`

**Step 1: Define locale copy**

Add English and Chinese labels for `Overview`, `Featured reading`, `Learning path`, empty featured reading state, reading metadata, and the mobile sheet control. Keep visible copy functional and concise.

**Step 2: Run component tests**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx`

Expected: FAIL only on the not-yet-rendered tab labels.

### Task 4: Build the shared featured reading and tab primitives

**Files:**
- Create: `components/inspector/ObservatoryTabs.tsx`
- Create: `components/inspector/FeaturedReading.tsx`
- Modify: `components/inspector/ResourceList.tsx`
- Test: `tests/ui/NodeInspector.test.tsx`

**Step 1: Implement the smallest shared tab model**

Use a typed tab key and accessible `role="tablist"`, `role="tab"`, `aria-selected`, and `role="tabpanel"`. Keep the selected tab local to each concept surface so the graph store does not grow unnecessary global state.

**Step 2: Implement featured reading**

Filter `node.resources` by `featured`. Render source, type, reading time, editorial note, and one external-link action. Fall back to a concise empty state without breaking normal resources.

**Step 3: Verify focused UI tests**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx`

Expected: PASS for tab semantics, featured resource rendering, empty state, and link accessibility.

### Task 5: Recompose the desktop node inspector

**Files:**
- Modify: `components/inspector/NodeInspector.tsx`
- Modify: `components/inspector/NeighborChips.tsx`
- Modify: `components/inspector/ResourceList.tsx`
- Test: `tests/ui/NodeInspector.test.tsx`

**Step 1: Replace jump chips with the shared observatory tabs**

Keep the current node header, save/todo actions, and metrics only where they help orientation. The three views should be Overview, Featured reading, and Learning path. The Overview view contains why-it-matters and outcomes. Featured reading uses the new component. Learning path contains neighbor chips and the practice prompt.

**Step 2: Preserve selection and progress behavior**

Do not change the graph store, resource report links, bookmark state, or external-link target behavior. Keep the inspector scroll container stable when switching tabs.

**Step 3: Add scoped GSAP transitions**

Animate only opacity and transform when the selected node or tab changes. Use the existing `shouldAnimate` and `useGSAP` helpers and provide an instant reduced-motion path.

**Step 4: Run focused tests and typecheck**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx && npm run typecheck`

Expected: PASS with no TypeScript errors.

### Task 6: Recompose the immersive brief into a mobile observatory sheet

**Files:**
- Modify: `components/inspector/ImmersiveBrief.tsx`
- Modify: `components/app-shell/AppShell.tsx`
- Modify: `components/ui/SegmentedControl.tsx` if required for the tab treatment
- Test: `tests/ui/NodeInspector.test.tsx`
- Test: `e2e/knowledge-galaxy.spec.ts`

**Step 1: Share the three views with the desktop inspector**

Use the same tab labels and content components. The immersive view remains compact by default, with an explicit expand button and an accessible sheet handle.

**Step 2: Improve mobile layout**

Keep the canvas visible above the sheet, reserve safe-area padding, ensure the sheet never exceeds 68dvh, and make tab controls horizontally stable at 390px.

**Step 3: Verify interaction paths**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx && npx playwright test e2e/knowledge-galaxy.spec.ts --grep "mobile|immersive|selects a searched node"`

Expected: PASS with no horizontal overflow and correct tab state after node selection.

### Task 7: Refine the global observatory visual system and scene feedback

**Files:**
- Modify: `app/globals.css`
- Modify: `components/app-shell/AppShell.tsx`
- Modify: `components/scene/NodeCloud.tsx`
- Modify: `components/scene/NodeLabelLayer.tsx`
- Modify: `components/scene/EdgeField.tsx`
- Modify: `components/scene/SceneControls.tsx`
- Modify: `components/search/CommandPalette.tsx`
- Test: `e2e/knowledge-galaxy.spec.ts`

**Step 1: Tighten tokens and hierarchy**

Keep the current dark blue family and one cobalt accent. Reduce decorative grid and outer glow, preserve readable panel contrast, standardize the 8-10px radius rule, and keep all controls at accessible target sizes.

**Step 2: Improve scene emphasis**

Dim unrelated labels and edges, strengthen hover/selected node state, and preserve canvas pixel activity. Do not add permanent animation loops that do not communicate state.

**Step 3: Improve command and scene controls**

Group secondary controls, add explicit focus-visible states and compact labels/tooltips, and keep the desktop header on one line at 1024px.

**Step 4: Run visual smoke tests**

Run: `npm run lint && npm run typecheck && npx playwright test e2e/knowledge-galaxy.spec.ts`

Expected: PASS with no runtime errors and stable canvas rendering.

### Task 8: Export and browser QA without deployment

**Files:**
- Generated: `/Users/wangpeng/博客/Hexo_Blog_Source/source/galaxy/`
- No direct edits to generated Hexo output.

**Step 1: Build the static export**

Run: `npm run validate:graph && npm test && npm run build:hexo && npm run typecheck && npm run lint`

Expected: all source checks pass and the `/galaxy/` export is regenerated locally.

**Step 2: Verify the Hexo preview**

Keep the existing local Hexo server running and check `http://localhost:4000/galaxy/` at `1440x900` and `390x844`. Confirm canvas pixels, tab changes, selected-node transitions, bottom-sheet bounds, external resource links, and `scrollWidth <= innerWidth`.

**Step 3: Check the source diff**

Run: `git diff --check && git status --short`

Do not push, deploy, or alter unrelated dirty worktree files.
