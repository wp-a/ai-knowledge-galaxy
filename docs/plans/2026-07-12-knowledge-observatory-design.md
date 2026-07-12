# Knowledge Observatory Design

## Goal

Turn the existing AI Knowledge Galaxy into a premium knowledge observatory: the 3D graph remains the primary visual, while concept summaries, featured reading, and learning paths become easier to discover and use.

This is a local-only redesign. The `/galaxy/` route, static export workflow, core graph model, search, progress state, and 3D navigation remain intact.

## Audience And First Viewport

The page serves readers exploring AI, reinforcement learning, post-training, research workflows, and engineering practice. They need to understand what a node means, judge whether a resource is worth opening, and move to the next concept without learning a dense control-panel interface.

The first viewport should communicate three things:

1. This is an interactive map of AI knowledge.
2. The selected concept is the current focus.
3. A reader can continue through an overview, a featured article, or a learning path.

The 3D scene remains full bleed and inspectable. UI surfaces frame the scene instead of covering it.

## Design Direction

Reading this as a redesign of an interactive technical editorial product for AI learners, with a refined observatory language built from native React, Tailwind, Three.js, and the project's existing GSAP layer.

- `DESIGN_VARIANCE: 7`: asymmetry comes from the full-bleed scene and offset information surfaces.
- `MOTION_INTENSITY: 6`: node focus, tab transitions, and panel changes should feel fluid and intentional.
- `VISUAL_DENSITY: 5`: enough information for serious study, with progressive disclosure instead of permanent cockpit density.

The page keeps a single dark theme. The existing blue family is reduced to one cool cobalt accent. Purple glows, decorative grid noise, and repeated micro-labels are minimized.

## Information Architecture

### Global Header

The header remains one line on desktop and becomes a compact two-zone layout on mobile.

- Brand and point count identify the product.
- Search remains the primary command.
- Language, path view, and immersive controls are grouped as secondary tools.
- Controls use consistent icon buttons, clear focus rings, and 44px mobile targets.

### Observatory Mode

The default immersive scene keeps the 3D map visible. The current concept surface becomes an observatory brief with three views:

- `Overview`: summary, why it matters, and immediate concept neighbors.
- `Featured reading`: one or more editorially selected resources with source, reading time, language, and a concrete reason to read.
- `Learning path`: prerequisite and follow-up concepts in a deliberate sequence.

Desktop places this surface at the right edge with enough room for the scene. Mobile renders the same content as a bottom sheet with collapsed and expanded states. The bottom sheet uses tabs instead of one long scroll.

### Workspace Mode

The left topic rail stays available for deliberate browsing. The right node inspector uses the same three-view model as observatory mode, replacing the current metric-heavy header and jump-chip stack.

The minimap and advanced scene controls remain secondary. They should not compete with reading actions.

## Featured Reading Model

Featured reading is a curated subset of normal node resources, not a separate page or duplicate content store.

`LearningResource` receives optional editorial metadata:

- `featured`: marks the resource for the featured-reading view.
- `editorialNote`: explains why the article is worth the reader's time.

The first curated addition is:

- `SFT, RL, and On-Policy Distillation Through a Distributional Lens`
- Source: `wh`
- URL: `https://nrehiew.github.io/blog/sft_rl_opd/`
- Placement: a new `On-Policy Distillation` node in `Fine-tuning and Alignment`

The node connects to supervised fine-tuning, reinforcement learning, and RLHF. The article is treated as an expert long-form explanation, not a primary paper.

## Visual System

- Page theme: dark only, matching the existing 3D visual identity.
- Accent: one cool cobalt derived from the current palette.
- Surfaces: opaque enough for reading, with restrained blur and one inner highlight.
- Radius: 8px for panels and controls; full radius only for compact tab indicators where shape communicates selection.
- Type: Geist Sans for interface and reading copy; Geist Mono only for numerical or graph metadata.
- Shadows: low-spread, blue-tinted depth; no outer neon glow.
- Scene: fewer visible labels and lower edge brightness until a node is hovered or selected.

## Interaction Model

- Hover previews a node and strengthens only its immediate context.
- Selection flies the camera to the node and transitions the observatory content without a layout jump.
- Tabs animate with opacity and a small directional transform.
- Featured resources expose one clear external-link action and preserve normal keyboard focus.
- The mobile sheet opens through a visible handle and explicit expand control. It does not require a fragile custom swipe gesture.
- All automatic motion respects `prefers-reduced-motion` and falls back to instant state changes.

## Responsive Behavior

### Desktop

- The 3D canvas remains full viewport.
- The observatory surface uses a constrained right-side width.
- Workspace side panels do not exceed the space needed for readable labels and article metadata.
- Search remains usable at 1024px without forcing a second header row.

### Mobile

- The header prioritizes the brand mark, search, and language control.
- The scene remains visible above the bottom sheet.
- The bottom sheet defaults to a compact state and can expand to at most 68dvh.
- Overview, featured reading, and relations are separate tabs.
- No horizontal overflow, clipped labels, or controls below the safe area.

## Error And Empty States

- A node with no featured resources shows a concise reading-empty state and continues to expose normal resources in workspace mode.
- External resources remain normal links; no fetch is required to render the page.
- If WebGL is unavailable, existing scene fallbacks remain responsible for the visual error state.

## Verification

- Unit tests validate featured resource metadata, the On-Policy Distillation node, and searchability.
- Component tests validate tabs, empty states, and external resource links.
- Playwright checks desktop and mobile observatory flows, canvas pixels, tab changes, and no horizontal overflow.
- Run `npm run validate:graph`, `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build:hexo`, and relevant E2E tests.
- Sync the static export into the Hexo source only after the app checks pass. Do not push or deploy.
