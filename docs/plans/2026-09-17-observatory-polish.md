# Observatory UI Polish Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Polish the existing Knowledge Observatory UI for tablet/mobile reachability, complete search interactions, stabilize the mobile control dock, and improve inspector readability without changing graph data or core 3D behavior.

**Architecture:** Reuse the existing Zustand graph store, inspector components, CSS observatory tokens, and selection path. Add a small responsive panel launcher in `AppShell`, make `CommandPalette` a keyboard-accessible combobox/listbox, constrain mobile controls with safe-area-aware CSS, and add ARIA semantics to existing reusable controls.

**Tech Stack:** Next 16 App Router, React 19, TypeScript, Tailwind CSS v4, Zustand, Lucide, Vitest, Testing Library, Playwright.

---

### Task 1: Add regression coverage for search and responsive controls

**Files:**
- Modify: `tests/ui/NodeInspector.test.tsx`
- Modify: `e2e/knowledge-galaxy.spec.ts`

**Step 1: Write failing tests**

- Assert empty CommandPalette shows a concise hint rather than an empty results panel.
- Assert ArrowDown/ArrowUp updates the active result and Enter selects it.
- Assert the tablet shell exposes buttons to open the cluster and inspector panels.
- Assert segmented controls expose `aria-pressed` and minimap node buttons expose labels.

**Step 2: Run focused tests**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx`

Expected: FAIL for the new semantics and behaviors.

### Task 2: Complete CommandPalette interaction

**Files:**
- Modify: `components/search/CommandPalette.tsx`
- Modify: `app/globals.css`
- Test: `tests/ui/NodeInspector.test.tsx`

**Step 1: Implement combobox semantics**

Add `role="combobox"`, `aria-expanded`, `aria-controls`, a listbox result container, and option IDs. Keep the existing Fuse search and selection callback.

**Step 2: Implement keyboard and outside-click behavior**

Track an active result index, handle Escape/ArrowUp/ArrowDown/Enter, and close on pointer down outside. Render a quiet empty-query hint and only render result rows when a query exists.

**Step 3: Verify focused tests**

Run: `npm test -- --run tests/ui/NodeInspector.test.tsx`

Expected: PASS.

### Task 3: Add tablet panel launchers and stable mobile geometry

**Files:**
- Modify: `components/app-shell/AppShell.tsx`
- Modify: `app/globals.css`
- Modify: `components/scene/SceneControls.tsx`

**Step 1: Add responsive panel launchers**

Expose compact Cluster and Inspector buttons at `max-xl` widths when side panels are hidden. Reuse existing store open/close actions and labels.

**Step 2: Preserve mobile sheet behavior**

Keep the current immersive brief and bottom inspector flow below `lg`; ensure tablet launchers do not render simultaneously with expanded desktop rails.

**Step 3: Stabilize dock layout**

Add safe-area bottom padding, prevent uncontrolled wrapping, and add a compact layout at narrow widths so controls do not cover the learning sheet.

**Step 4: Verify**

Run: `npm run typecheck && npm run lint`

Expected: PASS.

### Task 4: Improve accessibility and inspector readability

**Files:**
- Modify: `components/ui/SegmentedControl.tsx`
- Modify: `components/ui/Slider.tsx`
- Modify: `components/minimap/MiniMap2D.tsx`
- Modify: `components/inspector/NodeInspector.tsx`
- Modify: `app/globals.css`

**Step 1: Add stateful ARIA**

Expose `aria-pressed` for segmented buttons, a readable value for sliders, and `aria-label`/`aria-current` for minimap node targets.

**Step 2: Constrain title and tab geometry**

Add long-title wrapping rules, modestly larger tab text at small widths, and stable hero spacing without changing desktop visual direction.

**Step 3: Verify**

Run: `npm run typecheck && npm run lint && npm test`

Expected: PASS.

### Task 5: Browser and build verification

**Files:**
- No source changes expected.

**Step 1: Run source checks**

Run: `npm run validate:graph && npm run lint && npm run typecheck && npm test && npm run build`

Expected: all commands exit 0.

**Step 2: Run e2e checks**

Run: `npx playwright test e2e/knowledge-galaxy.spec.ts`

Expected: PASS where browser binaries are available; otherwise record the exact environment limitation.

**Step 3: Inspect diff**

Run: `git diff --check && git status --short`

Expected: no whitespace errors and only files related to this polish plus the pre-existing working tree changes.
