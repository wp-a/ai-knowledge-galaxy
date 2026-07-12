# Spatial Editorial Observatory Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Recompose the Knowledge Observatory so the 3D graph remains dominant and the selected concept surface becomes a compact, editorial, stateful instrument.

**Architecture:** Preserve the existing graph store, Next static export, Three.js scene, and shared inspector components. Add a small visual-focus state derived from hover/selection, then reshape the immersive and workspace surfaces around a compact identity strip, a reading-sequence tab bar, and spatial relation actions. Use existing GSAP helpers for short state transitions and CSS for stable responsive geometry.

**Tech Stack:** Next 16 App Router, React 19, TypeScript, Tailwind CSS v4, Three.js/react-three-fiber, Zustand, GSAP, Vitest, Testing Library, Playwright, Hexo static sync.

---

### Task 1: Establish failing coverage for the spatial interaction contract

**Files:**
- Modify: `tests/ui/NodeInspector.test.tsx`
- Modify: `e2e/knowledge-galaxy.spec.ts`

**Step 1: Write the failing tests**

- Assert the selected surface exposes a compact identity strip with node status counts and one primary next-step action.
- Assert tab labels use the editorial sequence and the selected tab has a directional transition marker.
- Assert clicking a relation control calls the graph selection path and closes an expanded mobile sheet.
- Assert the mobile peek state does not render the full reading body until explicitly expanded.

**Step 2: Run tests to verify they fail**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx`

Expected: FAIL because the current inspector has the old metrics/header and does not expose the new interaction hooks.

### Task 2: Add compact observatory identity and focus affordances

**Files:**
- Modify: `components/inspector/NodeInspector.tsx`
- Modify: `components/inspector/ImmersiveBrief.tsx`
- Modify: `lib/i18n/dictionary.ts`
- Test: `tests/ui/NodeInspector.test.tsx`

**Step 1: Add locale copy for compact status labels and next-step action**

Keep labels short in both English and Chinese. Avoid duplicating resource descriptions already shown in the tabs.

**Step 2: Implement the identity strip**

Render title, cluster/difficulty, resource count, featured count, relation count, and a single `Explore next` action. Keep progress and collapse controls secondary.

**Step 3: Run focused tests**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx`

Expected: PASS for identity content and the mobile peek contract.

### Task 3: Reframe tabs as editorial sequence and direction-aware transitions

**Files:**
- Modify: `components/inspector/ObservatoryTabs.tsx`
- Modify: `app/globals.css`
- Test: `tests/ui/NodeInspector.test.tsx`

**Step 1: Add a typed direction state**

Track the previous tab index locally and expose a `data-direction` attribute for the content panel. Keep the tab API backward-compatible for both inspector surfaces.

**Step 2: Update visual treatment**

Use a restrained active rail, small ordinal markers, and direction-aware opacity/transform transitions. Avoid three large equal buttons.

**Step 3: Verify reduced motion**

Use the existing `shouldAnimate` helper and CSS reduced-motion rule so tab changes remain immediate for users who request less motion.

**Step 4: Run focused tests and typecheck**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx && npm run typecheck`

Expected: PASS with no TypeScript errors.

### Task 4: Turn relations into spatial navigation controls

**Files:**
- Modify: `components/inspector/NeighborChips.tsx`
- Modify: `components/scene/NodeCloud.tsx`
- Modify: `components/scene/NodeLabelLayer.tsx`
- Modify: `components/scene/EdgeField.tsx`
- Test: `tests/graph/search.test.ts`
- Test: `e2e/knowledge-galaxy.spec.ts`

**Step 1: Add relation intent metadata**

Expose relation direction and a short action label without changing the graph schema. Keep the existing edge IDs and selection behavior.

**Step 2: Add hover/focus emphasis**

Use the existing selected/hovered IDs to dim unrelated labels and edges, strengthen the local neighborhood, and add a stable focus ring to the active node.

**Step 3: Add direct relation selection behavior**

Clicking or pressing Enter on a relation selects the neighbor and triggers the existing camera focus path. Do not introduce a second navigation store.

**Step 4: Run focused checks**

Run: `npm test -- --run tests/graph/search.test.ts tests/ui/NodeInspector.test.tsx && npm run validate:graph`

Expected: PASS with the existing 106-node/212-edge graph validation.

### Task 5: Redesign featured reading as an editorial primary action

**Files:**
- Modify: `components/inspector/FeaturedReading.tsx`
- Modify: `app/globals.css`
- Modify: `lib/i18n/dictionary.ts`
- Test: `tests/ui/NodeInspector.test.tsx`

**Step 1: Write the failing card assertions**

- Featured card exposes source, reading time, editorial reason, and one primary article action.
- Empty state remains concise and does not create a dead-end.

**Step 2: Implement the editorial card**

Use an asymmetric title/metadata layout, a small source index, and a single external-link action. Keep the card readable at 375px without nested-card styling.

**Step 3: Verify focused tests**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx`

Expected: PASS with no overflow or duplicate actions.

### Task 6: Recompose desktop and mobile geometry

**Files:**
- Modify: `components/app-shell/AppShell.tsx`
- Modify: `components/inspector/ImmersiveBrief.tsx`
- Modify: `components/inspector/NodeInspector.tsx`
- Modify: `app/globals.css`
- Modify: `components/ui/IconButton.tsx`
- Modify: `components/ui/SegmentedControl.tsx`
- Test: `e2e/knowledge-galaxy.spec.ts`

**Step 1: Constrain the desktop edge surface**

Keep the canvas central and limit the observatory rail to a readable width. Move nonessential controls into a quiet floating dock.

**Step 2: Refine the mobile peek/expanded states**

Show identity, one-line summary, and a next-step control in peek mode. Reveal the reading sequence only after expansion. Keep the sheet below 68dvh and preserve safe-area padding.

**Step 3: Add stable control geometry**

Use explicit min-heights, aspect ratios, and wrapping rules so labels never resize the layout.

**Step 4: Run browser flow tests**

Run: `npx playwright test e2e/knowledge-galaxy.spec.ts --grep "mobile|immersive|selects a searched node"`

Expected: PASS where the local Playwright browser is installed; otherwise record the browser-binary gap and use the in-app browser QA.

### Task 7: Verify the full local deliverable

**Files:**
- Generated: `/Users/wangpeng/博客/Hexo_Blog_Source/source/galaxy/`

**Step 1: Run source checks**

Run: `npm run validate:graph && npm run lint && npm run typecheck && npm test && npm run build:hexo`

Expected: all commands exit 0.

**Step 2: Regenerate Hexo locally**

Run from `/Users/wangpeng/博客/Hexo_Blog_Source`: `npm run build:prod`

Expected: Galaxy static files are generated without changing unrelated source pages.

**Step 3: Browser QA**

Check `http://localhost:4000/galaxy/` at 1440x900 and 390x844. Verify the scene remains visible, selected-node focus is obvious, relation clicks work, featured reading opens directly, mobile peek/expand works, and `scrollWidth <= innerWidth`.

**Step 4: Check the diff**

Run: `git diff --check && git status --short`

Do not push or deploy.
