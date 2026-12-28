#!/usr/bin/env bash
set -euo pipefail
OWNER="${1:-tix7y}"
REPO="mobile-ui-core"
REMOTE="$OWNER/$REPO"

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI first: https://cli.github.com/" >&2
  exit 1
fi
if ! command -v git >/dev/null 2>&1; then
  echo "Git is required." >&2
  exit 1
fi
gh auth status >/dev/null

if [[ ! -d .git ]]; then
  git init -b main
fi
git add -A
if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  git -c user.name="mobile-ui-core bootstrap" -c user.email="bootstrap@users.noreply.github.com" commit -m "Initial mobile-ui-core starter template"
else
  if ! git diff --cached --quiet; then
    git -c user.name="mobile-ui-core bootstrap" -c user.email="bootstrap@users.noreply.github.com" commit -m "Add mobile-ui-core starter foundation"
  fi
fi

if gh repo view "$REMOTE" >/dev/null 2>&1; then
  echo "Repository $REMOTE already exists. Refusing to overwrite it." >&2
  echo "Review the repository and push manually, or choose another owner/name." >&2
  exit 1
fi

gh repo create "$REMOTE" --public --source . --remote origin --push --description "Reusable mobile-first UI and Telegram Mini App foundation"
gh api --method PATCH "/repos/$REMOTE" -f is_template=true >/dev/null
echo "Created https://github.com/$REMOTE and enabled Template Repository."
