# mobile-ui-core — Agent Manifest

Read this file before changing code. This repository is a reusable foundation for mobile-first web products and Telegram Mini Apps. It must remain project-agnostic: do not add product-specific flows, branding, business rules, data models, or copy.

## Operating mode and capability disclosure
At the beginning of every repository-task response, state in 1–3 lines: (1) integrations actually available and unavailable (GitHub, browser/rendering, tests, deployment, Telegram client); (2) the fastest workaround for any missing capability; and (3) the minimum user action needed if a finished commit/deployment is impossible. Never imply that a command, test, push, or deployment ran unless its result was observed.

## Design-system invariants
- The canonical neutral palette lives in `design/tokens.css`; accent values live only in one selected `design/themes/*.css` file.
- Components and screens must consume `var(--...)`. Do not introduce ad-hoc hex, RGB, HSL, or named color values in component/page styles. Exceptions: documented transparent/white/black values inside tokens, themes, and audit overlays only.
- Do not use purple, blue-violet, neon cyan, aurora, mesh, or generic AI gradients.
- No `box-shadow` on ordinary cards. Build hierarchy with surface contrast and 1px borders.
- Keep media grading restrained: `contrast(1.04) saturate(0.84)` unless a specific asset requires a documented adjustment.
- Use the 4px spacing scale, 10/16/24px radii, safe-area variables, and at least 16px horizontal screen gutters.
- Interactive targets must be at least 44px. Use `-webkit-tap-highlight-color: transparent` and `font-variant-numeric: tabular-nums` for metrics.
- One primary visual focus per screen. Avoid decorative badges, emoji headings, filler copy, and repeated identical-card grids.

## Protected core
Do not rewrite or casually refactor `src/components/ui/*` or `design/tokens.css`. Change them only when the task explicitly targets that file or the defect is demonstrated to originate there. Keep the change radius to the target module plus a necessary test/check. Do not change adjacent files “while here”.

## Motion and animation prohibitions
- Use `design/motion.tokens.css` as the source of timing and easing values.
- Press feedback: scale 0.965–0.975, translateY 1–2px, 90–130ms entry; release uses a restrained spring-like cubic-bezier.
- Screen changes: directional translation and opacity, 180–260ms. Sheets move from the actual edge and follow drag; backdrop dimming is subtle.
- Stagger at most the first 4–6 items with 25–40ms steps. Avoid animating all content on every render.
- Respect `prefers-reduced-motion: reduce`; retain immediate state feedback without long travel.
- Never use `animate-bounce`, infinite pulse, hover scale >=1.15, 800–1500ms card pop-outs, large-container blur animation, animated box-shadow, particles, sparks, glitch, rainbow outlines, or ubiquitous pseudo-3D tilt.
- Haptics must be semantic and rate-limited. Never call them for each scroll pixel or hover.

## Reference and composition protocol
Before building a screen, select a matching reference type from `references/manifest.json` when a reference is supplied or relevant. Follow `design/composition.md`. Do not invent a reference or claim visual matching without comparing a real screenshot. Maintain one visual language across dashboard, onboarding, empty state, share card, and promotion surfaces.

## Anti-slop audit before final code
Explicitly report these five checks in the response:
1. Colors/gradients: tokens and active theme only; no prohibited palette.
2. Surfaces: no card shadows or repetitive card salad.
3. Mobile: safe-area respected, >=44px targets, >=16px gutters.
4. Motion: tokenized and reduced-motion safe.
5. Reference: selected reference type and composition match, or state “not supplied”.

## Anti-Nagging & Error Loop Protocol
- Two-miss rule: if the same defect is not fixed after the second attempt, STOP. Do not guess or make another speculative code change. List 2–3 hypotheses and request the exact evidence needed: screenshot at 390x844, console/network log, computed styles, DOM fragment, Telegram `initData`/platform info, or reproduction steps.
- Before changing code, state the target file and the invariant being restored. Keep the diff minimal.
- After every confirmed bug fix, append a concise record to `docs/lessons-learned.md` using: `- Symptom: ... | Root: ... | Rule: ... | Check: ...`.
- Do not offer an apology-only fix. State what changed in the diff and which invariant is now protected.
- Never claim a fix is verified unless a test, browser render, or user-provided evidence confirms it.

## Capability & Hack Disclosure
- No GitHub/MCP/push: provide one patch or script with exact paths; do not rewrite the repository wholesale. A user can run `git apply` or the supplied bootstrap script.
- No live browser/render: use the self-contained Vite preview and the 390x844 manual checklist; use dev assertions for invariants.
- No Telegram client or `initData`: use the local mock in `src/lib/telegram.js`; expose theme, haptic, and safe-area preview toggles without pretending to be authenticated.
- No external fonts/assets: use local system fallback stacks and dimension-preserving placeholders.
- If access blocks a commit or deployment, disclose the precise missing permission and the smallest user action required.

## Incident Protocol
Do not change code before completing diagnosis and evidence review.
1. Diagnosis and mode: list 1–3 plausible causes. On iteration 2+ with insufficient evidence, stop and request the precise artifacts. State the capability workaround.
2. Targeted fix: touch only the target module and necessary test. Do not alter protected core unless the cause is proven to be there. Provide a precise diff or complete file.
3. Error memory: provide and append a lessons-learned record after a confirmed fix.
4. Pre-delivery audit: report tokens, surfaces, safe-area/tap targets, motion, and reference checks.
