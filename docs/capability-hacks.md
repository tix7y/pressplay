# Capability workarounds

| Missing capability | Fastest safe workaround | Required disclosure |
|---|---|---|
| GitHub/MCP/push | Supply one patch file or exact-path script; apply with `git apply` or run the script locally | State that no push/commit occurred and identify the missing permission |
| Live browser/render | Run `npm run dev`; use `/` and `/audit`; follow the 390x844 checklist; keep dev assertions | State that visual rendering was not observed by the agent |
| Telegram client or `initData` | Use the dev mock in `src/lib/telegram.js`; `?theme=light` toggles mock color scheme; mock haptics log to console | State that mock mode is not Telegram authentication and contains no valid `initData` |
| External fonts/assets | Use system fallback stacks and dimension-preserving placeholders | State which assets are placeholders and avoid claiming final visual parity |
| Deployment access | Provide build output and exact Vercel/GitHub deployment steps | State that no deployment was made |

Never fabricate integration status, test results, deployment URLs, or authenticated Telegram state.
