# CUP // PROTOCOL

A non-commercial, mobile-first Telegram Mini App for intentional pauses. The app has three screens:

- **Core** — choose Silence, Loop, or Night; run and stop a pause timer; see saved minutes and session stamps.
- **Card** — generate a monochrome session card locally and share it through Telegram.
- **Log** — browse or clear locally stored sessions.

## Development

```bash
npm ci
npm run dev
npm run build
npm run check
```

## Telegram Mini App

The Telegram WebApp SDK is loaded in `index.html`. Startup calls `ready()` and `expand()`, applies the CUP theme to Telegram chrome, and synchronizes Telegram safe-area insets into CSS variables. Haptic feedback is used for primary interactions.

The app is intentionally client-only. Session records are stored in `localStorage`. There is no account system, backend, order API, checkout, or payment integration. The Telegram share action opens Telegram's native share flow with the current Mini App URL.

## Logo

Place the final cup logo at `public/cup-logo.svg` (or replace the SVG asset with a PNG and update the image source in `src/pages/CupProtocol.jsx`). Until then, the shipped SVG is the temporary cup-mark fallback and favicon.

## Design system

The starter's reusable UI primitives, motion utilities, spacing/radius tokens, and SPA rewrite are retained. CUP's dark monochrome palette and warm cup accent live in `design/themes/cup-protocol.css`.

## Mobile QA

Test at **390×844** in portrait:
- Core mode selection, timer start/stop, duration BottomSheet, and animated cup mark.
- Card content, date/mode/minutes, and Telegram share.
- Log persistence after reload, session ordering, and clear action.
- Bottom TabBar, BottomSheet, 44px+ touch targets, keyboard focus, and safe-area spacing.
- Reduced-motion preference and direct route reloads (Vercel SPA rewrite).

`/audit` is no longer a product screen; the SPA rewrite serves the app shell for unknown paths.
