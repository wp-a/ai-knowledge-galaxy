# Spatial Editorial Observatory Design

## Goal

Recompose the Knowledge Observatory so the 3D graph is an active spatial index, while the selected concept surface behaves like a compact editorial instrument rather than a large modal card.

## Visual Diagnosis

The current mobile screenshot exposes four issues:

1. The selected surface occupies most of the viewport and turns the scene into background decoration.
2. The global controls are visually oversized and read as a utility toolbar.
3. Three equal-width tabs communicate navigation but not an information sequence.
4. Long-form content is rendered as a vertical list of similarly weighted blocks, so the eye has no clear next action.

## Chosen Direction

Use a Spatial Editorial Observatory pattern for the existing Next/React/Three.js app:

- Keep the canvas as the dominant first-viewport object.
- Make node selection produce a visible focus state: selected node halo, nearby relation emphasis, and camera motion.
- Replace the large immersive panel header with a compact identity strip containing the node title, cluster, and small status metrics.
- Reframe the three views as a reading sequence: `Overview`, `Evidence`, and `Next path`. Keep the existing locale labels but make the selected state quieter and more editorial.
- Present featured articles as a primary horizontal editorial card with source, reading time, reason to read, and one action.
- Make relation chips behave as spatial navigation controls: hover previews the relation, click selects the next concept, and the camera transition reinforces the move.
- Keep the mobile sheet in a peek state by default; show only identity, one-line summary, and a next-step control until the user expands it.

## Interaction Contract

- Hovering a node or relation strengthens only the local neighborhood.
- Selecting a node animates camera focus and swaps the observatory content with a short directional transition.
- The active content view is keyboard reachable and exposes `aria-selected`/`aria-controls`.
- Featured article cards have one obvious external-link action and preserve normal focus behavior.
- Mobile drawer expansion is explicit, bounded by the viewport, and never requires a fragile swipe gesture.
- Reduced-motion users receive instant state changes with no continuous decorative motion.

## Responsive Contract

- Desktop: canvas remains the primary field; the observatory surface is constrained to a narrow edge rail and never blocks the central graph.
- Tablet: edge rail becomes a floating surface with tighter padding and fewer secondary controls.
- Mobile: bottom sheet defaults to a short peek, expands to at most 68dvh, and keeps the graph visible above it.
- At 375px, 390px, 768px, and 1440px there must be no horizontal overflow or clipped control labels.

## Anti-Slop Constraints

- Do not add a new gradient palette, decorative orbs, or a glass-card stack.
- Do not use equal-weight dashboard cards for every concept field.
- Do not hide the 3D scene behind a full-screen panel.
- Do not make motion continuous unless it communicates focus, navigation, or state change.
- Do not repeat the same metadata in the header, tabs, and cards.

## Verification

- Add regression coverage for spatial focus state, directional tab changes, featured reading action, and mobile sheet bounds.
- Verify real browser screenshots at 1440x900 and 390x844.
- Verify canvas pixels are nonblank and that unrelated nodes/edges are visually quieter after selection.
- Run source tests, typecheck, lint, static export, and Hexo generation locally. Do not deploy.
