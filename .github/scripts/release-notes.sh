#!/usr/bin/env bash
# Builds the Markdown release notes for a release and prints them to stdout.
#
# Usage: release-notes.sh <old_tag> <new_tag>
#
# The SDK is generated, so commit subjects alone say little ("chore: updated YAML files").
# The notes list what changed in the public surface instead: the API classes (azion-api/apis)
# and models (azion-api/models) that were added, changed or removed between the two tags.
set -euo pipefail

OLD_TAG="${1:?old tag is required}"
NEW_TAG="${2:?new tag is required}"
PACKAGE="@aziontech/azion-api-v4-sdk"
REPO="${GITHUB_REPOSITORY:-aziontech/azionapi-v4-typescript-sdk}"
MAX_ITEMS=50 # keeps the body far below GitHub's 125000 character limit

# Lists the files with the given git status letter (A, M or D) under a directory, without the
# directory prefix and the .ts extension, e.g. "DNSZonesApi" or "Zone".
changed() {
  local status="$1" dir="$2"
  git diff --name-status --no-renames "$OLD_TAG" "$NEW_TAG" -- "azion-api/${dir}" |
    awk -v s="$status" '$1 == s { print $2 }' |
    sed -e "s#^azion-api/${dir}/##" -e 's#\.ts$##' |
    grep -v '^baseapi$' | # generator plumbing, not part of the Azion API
    sort || true
}

# Prints "### <title> (<count>)" followed by a bullet list, or nothing when the list is empty.
section() {
  local title="$1" items="$2"
  [ -n "$items" ] || return 0
  local count
  count=$(printf '%s\n' "$items" | wc -l | tr -d ' ')
  printf '### %s (%s)\n\n' "$title" "$count"
  # shellcheck disable=SC2016 # the backticks are literal Markdown
  printf '%s\n' "$items" | head -n "$MAX_ITEMS" | sed 's/.*/- `&`/'
  if [ "$count" -gt "$MAX_ITEMS" ]; then
    printf -- '- ... and %s more\n' "$((count - MAX_ITEMS))"
  fi
  printf '\n'
}

if ! git rev-parse -q --verify "refs/tags/${OLD_TAG}" >/dev/null; then
  echo "::error::tag ${OLD_TAG} not found: fetch tags (fetch-depth: 0) before running" >&2
  exit 1
fi

apis_added=$(changed A apis)
apis_removed=$(changed D apis)
apis_changed=$(changed M apis)
models_added=$(changed A models)
models_removed=$(changed D models)
models_changed=$(changed M models)

printf '## What'"'"'s changed\n\n'

if [ -z "${apis_added}${apis_removed}${apis_changed}${models_added}${models_removed}${models_changed}" ]; then
  printf 'No API or model changes in this release.\n\n'
else
  section 'Removed APIs' "$apis_removed"
  section 'Removed models' "$models_removed"
  section 'New APIs' "$apis_added"
  section 'New models' "$models_added"
  section 'Changed APIs' "$apis_changed"
  section 'Changed models' "$models_changed"
fi

commits=$(git log --no-merges --format='- %s (%h)' "${OLD_TAG}..${NEW_TAG}" -- azion-api azion-api.yaml)
if [ -n "$commits" ]; then
  printf '### Commits\n\n%s\n\n' "$commits"
fi

printf -- '---\n\n'
printf 'npm: https://www.npmjs.com/package/%s/v/%s\n\n' "$PACKAGE" "${NEW_TAG#v}"
printf '**Full changelog**: https://github.com/%s/compare/%s...%s\n' "$REPO" "$OLD_TAG" "$NEW_TAG"
