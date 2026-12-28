# Color grading specification

## Neutral foundation
The canvas is `#09090b`, surfaces are `#121215` and elevated layers are `#19191d`. These are intentionally deep neutral charcoal values, not absolute black. Text hierarchy uses `#f4f4f5`, `#8e8e93`, and `#52525b`. Borders are restrained white alpha values.

## Accent themes
Only `design/themes/*.css` may define `--accent` and `--accent-ink`. Switch the theme by changing the single theme import in `src/main.jsx`. Do not add accent hex values to components, pages, or inline styles.

## Media
Use `filter: var(--media-grade)` for cover art and photography. Default grade is `contrast(1.04) saturate(0.84)`. Avoid neon saturation, glow, colored haze, and decorative gradients.

## Contrast and hierarchy
- Primary text must remain clearly readable on all surfaces.
- Secondary text is for supporting information, not essential actions.
- Muted text is for metadata only.
- Borders separate adjacent surfaces; they must not become decorative outlines around every element.
- Never use color as the only state indicator; pair it with text, shape, or iconography.
