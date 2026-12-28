# mobile-ui-core

A project-agnostic mobile-first UI starter for React/Vite sites and Telegram Mini Apps. It contains a restrained dark design system, reusable primitives, motion and haptic utilities, a visual showcase, an audit grid, and strict agent guardrails.

## Publish this repository and enable Template Repository

The archive includes `scripts/publish-template.sh`. After extracting it, install Git and GitHub CLI, authenticate with `gh auth login`, then run `bash scripts/publish-template.sh tix7y`. The script initializes Git, creates the public repository, pushes the starter, and enables GitHub Template Repository mode. It refuses to overwrite an existing repository.

## Create a project from this template

After publishing, open `tix7y/mobile-ui-core` and choose **Use this template → Create a new repository**.
2. Clone the new repository and run:

```bash
npm install
npm run dev
```

3. Open `/` for the component showcase or `/audit` for layout guides.
4. Run `npm run check` before committing and `npm run build` for a production build.

## Switch accent theme in 2 minutes

Open `src/styles.css`. Keep the first import (`../design/tokens.css`) and replace the second import with one of:

```css
@import "../design/themes/monochrome.css";
@import "../design/themes/espresso.css";
@import "../design/themes/slate.css";
```

Only one theme import should be active. The neutral palette stays unchanged.

## Telegram Mini App integration

The Telegram WebApp script is loaded in `index.html`. `telegramReady()` calls `ready()` and `expand()` when the SDK is present. The wrapper safely no-ops outside Telegram and provides a development mock. The mock is not authenticated and does not create valid `initData`. Validate `initData` on your backend before trusting user identity or payment state.

## Project structure

```text
mobile-ui-core/
├── AGENTS.md
├── .cursorrules
├── design/
│   ├── tokens.css
│   ├── color-grading.md
│   ├── motion.tokens.css
│   ├── motion.md
│   ├── composition.md
│   └── themes/
├── references/
│   ├── manifest.json
│   └── README.md
├── docs/
│   ├── lessons-learned.md
│   └── capability-hacks.md
├── scripts/verify-ui.sh
└── src/
    ├── lib/telegram.js
    ├── lib/motion.js
    ├── components/ui/
    └── pages/Showcase.jsx
```

## Mobile verification checklist

- Set viewport to **390x844**, device scale factor 1, and CPU throttling to 4× or 6×.
- Check `/` and `/audit`, portrait and landscape, and browser back/forward behavior.
- Verify 16px gutters, safe-area spacing, and 44px minimum hit targets.
- Test press feedback, tab indicator, sheet drag/cancel, and keyboard focus.
- Enable `prefers-reduced-motion: reduce`; transitions should become immediate without losing state feedback.
- Test in Telegram Android/iOS where available; verify viewport changes and real haptic behavior.
- Run `npm run check` and `npm run build`.

## Scope rules

This template must not acquire a product identity. Build project-specific screens in new files and preserve the UI core unless a task explicitly targets it. Read `AGENTS.md` before using an AI coding agent.
