#!/usr/bin/env bash
# techtreespace.com 리뉴얼 프리뷰 — GitHub Pages 배포
# 사용법: bash scripts/deploy.sh [owner/repo] [basePath]
#   예)  bash scripts/deploy.sh techtreespace/techtreespace-web-preview /techtreespace-web-preview
set -euo pipefail

REPO_SLUG="${1:-techtreespace/techtreespace-web-preview}"
BASE_PATH="${2:-/techtreespace-web-preview}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="/workspace/tools/node/node-v22.14.0-linux-x64/bin:$PATH"

cd "$HERE"

echo "== 1. build (basePath: $BASE_PATH)"
rm -rf .next out
NEXT_PUBLIC_BASE_PATH="$BASE_PATH" npm run build
touch out/.nojekyll

echo "== 2. push source (main) to $REPO_SLUG"
if [ ! -d .git ]; then
  git init -q
  git config user.email "fairway911@techtreespace.com"
  git config user.name "techtreespace"
fi
git add -A
git commit -qm "techtreespace.com renewal prototype ($(date -u +%FT%TZ))" || echo "   (no changes)"
git remote remove origin >/dev/null 2>&1 || true
git remote add origin "https://github.com/$REPO_SLUG.git"
git branch -M main
git push -u origin main

echo "== 3. push out/ to gh-pages"
TMP="$(mktemp -d)"
cp -a out/. "$TMP"/
(
  cd "$TMP"
  git init -q
  git checkout -q -b gh-pages
  git config user.email "fairway911@techtreespace.com"
  git config user.name "techtreespace"
  git add -A
  git commit -qm "deploy $(date -u +%FT%TZ)"
  git remote add origin "https://github.com/$REPO_SLUG.git"
  git push -f origin gh-pages
)
rm -rf "$TMP"

echo "== 4. enable GitHub Pages (gh-pages branch)"
if ! gh api "repos/$REPO_SLUG/pages" >/dev/null 2>&1; then
  gh api -X POST "repos/$REPO_SLUG/pages" \
    -f "source[branch]=gh-pages" -f "source[path]=/" >/dev/null
else
  gh api -X PUT "repos/$REPO_SLUG/pages" \
    -f "source[branch]=gh-pages" -f "source[path]=/" >/dev/null
fi

URL="https://$(echo "$REPO_SLUG" | cut -d/ -f1).github.io/$(echo "$REPO_SLUG" | cut -d/ -f2)/"
echo "== 5. status"
for i in $(seq 1 20); do
  ST="$(gh api "repos/$REPO_SLUG/pages" --jq '.status' 2>/dev/null || echo unknown)"
  echo "   [$i] $ST"
  [ "$ST" = "built" ] && break
  sleep 10
done

echo "== live: $URL"
