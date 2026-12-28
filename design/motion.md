# Motion and tactile physics

## Principles
Motion communicates cause and state. It must be short, directional, interruptible, and subordinate to content. Prefer transform and opacity; do not animate layout, shadows, or large blur regions.

## Press response
Use `PressSurface` for actual interactive surfaces. On pointer down, settle to scale `0.965–0.975` and translateY `1–2px` over `90–130ms`. On release, return with `cubic-bezier(0.22, 1, 0.36, 1)`. Cancel cleanly on pointer cancellation and preserve keyboard activation. Do not apply to static containers.

## Screen and tab changes
Use a short directional translation plus crossfade, normally `180–260ms`. Keep travel distance small (8–16px). Never bounce a full screen or slide it across half the viewport. Shared tab indicators should interpolate position and width, not re-mount for every tab.

## Sheets and modals
A bottom sheet originates at the viewport bottom edge, respects safe-area padding, and follows the drag distance. Dismiss only after a deliberate distance/velocity threshold; otherwise settle back. Backdrop opacity should be subtle. Avoid large animated backdrop blur. Lock background scroll while open and restore it on close.

## Shared elements and micro-detents
Use shared-layout motion only when two states clearly represent the same object (for example, active tab marker to selected tab). Micro-detents are small resting positions with clear semantics; avoid arbitrary intermediate stops. If a shared transition cannot be implemented reliably, use a short crossfade rather than faking continuity.

## Lists and metrics
Stagger only the first 4–6 meaningful elements with 25–40ms intervals. Do not replay on every render. Use tabular numerals. Animate numeric changes only when the value change is meaningful and width remains stable.

## Accessibility
Respect `prefers-reduced-motion`. In reduced mode, remove travel and stagger while keeping immediate state feedback. All state changes must remain understandable without animation.
