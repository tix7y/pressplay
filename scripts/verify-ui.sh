#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
fail=0
report() { printf '%s\n' "$1"; }

if grep -RInE '#[0-9A-Fa-f]{3,8}|rgba?\(|hsla?\(' src --include='*.css' --include='*.jsx' --include='*.js' | grep -v 'AuditGrid.jsx' | grep -v 'audit-stage--on' ; then
  report 'FAIL: raw color literals found in src. Move colors to design tokens/themes.'; fail=1
else report 'PASS: no raw color literals in application source.'; fi

if grep -RInE 'linear-gradient|radial-gradient|conic-gradient|box-shadow' src --include='*.css' --include='*.jsx' | grep -v 'audit-stage--on'; then
  report 'REVIEW: gradients/shadows found in src. Audit against AGENTS.md; AuditGrid guide overlays are allowed.'
else report 'PASS: no gradients or box shadows in src.'; fi

if grep -nE '(\.ui-button|\.tab-bar__tab|\.icon-button|\.audit-toggle)[^{]*\{[^}]*min-height:[[:space:]]*([0-3]?[0-9]|4[0-3])px' src/styles.css; then
  report 'FAIL: a primary interactive control has a declared min-height below 44px.'; fail=1
else report 'PASS: primary interactive controls declare at least 44px minimum height.'; fi

if grep -RInE 'TODO|FIXME|PLACEHOLDER|lorem ipsum' src design references docs --exclude='lessons-learned.md' --exclude='capability-hacks.md'; then
  report 'FAIL: unresolved TODO or placeholder marker found.'; fail=1
else report 'PASS: no unresolved TODO/placeholder markers in implementation.'; fi

if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  changed="$(git status --short -- src/components/ui design/tokens.css)"
  if [[ -n "$changed" ]]; then report "REVIEW: protected core has local changes:\n$changed"; fi
else report 'INFO: git metadata unavailable; protected-core diff check skipped.'; fi

if [[ "$fail" -ne 0 ]]; then exit 1; fi
report 'UI static audit complete. Human visual review is still required.'
