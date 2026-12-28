# Lessons learned

Append a concise record after every confirmed bug fix. Format: `- Symptom: ... | Root: ... | Rule: ... | Check: ...`

- Symptom: Content hides behind the device notch or home indicator | Root: viewport safe-area insets were ignored | Rule: apply `--safe-top` and `--safe-bottom` to the outer layout and bottom-fixed surfaces | Check: inspect 390x844 and a device with non-zero safe-area insets.
- Symptom: A list scrolls the page and an inner panel unpredictably | Root: nested overflow containers lacked bounded height and touch behavior | Rule: define one primary scroll owner and explicit `min-height: 0` for nested flex children | Check: swipe from the top, middle, and bottom of the list on a narrow viewport.
- Symptom: Components drift into slightly different colors | Root: local hex/RGB values bypassed the token palette | Rule: use only `var(--...)` outside token/theme files | Check: run `npm run check` and inspect computed colors.
- Symptom: A small feature fix breaks multiple screens | Root: shared UI primitives were rewritten to solve a page-level issue | Rule: patch the target page first; modify core only with evidence and explicit scope | Check: review changed paths and run the showcase.
- Symptom: The whole app falls back to default accent or loses contrast | Root: theme stylesheet import was missing or ordered before tokens incorrectly | Rule: import tokens first and exactly one theme after them | Check: inspect `--accent` and `--accent-ink` in computed styles.
- Symptom: Telegram content is clipped under the bottom bar | Root: fixed controls did not include Telegram safe-area/viewport behavior | Rule: include safe-area bottom padding and observe viewport changes | Check: test inside Telegram on Android and iOS where available.
- Symptom: Taps trigger twice or haptics feel noisy | Root: feedback was attached to pointer movement/re-render instead of semantic actions | Rule: trigger one rate-limited haptic per meaningful action | Check: tap once, drag, cancel, and keyboard-activate; verify no repeated haptics.
