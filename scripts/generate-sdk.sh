#!/usr/bin/env bash
# Generates azion-api/ from azion-api.yaml with the OpenAPI Generator version pinned in
# openapitools.json. generate.yaml runs this script, and so can you.
#
# Usage: scripts/generate-sdk.sh [--docker] [--no-fix]
#
#   --docker   use the official Docker image instead of openapi-generator-cli (needs Docker
#              instead of Java 11+)
#   --no-fix   give the generator the spec exactly as it is, without the fixes of
#              scripts/fix-spec-patterns.mjs. Use it to check whether the spec still needs them:
#              it fails while the generator cannot parse a regex of the spec, and azion-api/ is
#              left untouched when it does.
#
# The spec comes from another repository and is committed as delivered. By default the
# generator reads a patched temporary copy (see scripts/fix-spec-patterns.mjs), so
# azion-api.yaml is not modified.
set -euo pipefail

usage() {
  sed -n '2,/^set -euo/p' "${BASH_SOURCE[0]}" | sed -e '/^set -euo/d' -e 's/^# \{0,1\}//'
}

USE_DOCKER=false
APPLY_FIXES=true
for arg in "$@"; do
  case "$arg" in
    --docker) USE_DOCKER=true ;;
    --no-fix) APPLY_FIXES=false ;;
    -h|--help) usage; exit 0 ;;
    *) echo "unknown option: $arg" >&2; usage >&2; exit 1 ;;
  esac
done

cd "$(dirname "${BASH_SOURCE[0]}")/.."

# Inside the repository so that the Docker mount can see it. Removed on exit, so a later
# "git add -A" never picks it up.
TMP_DIR=.spec-tmp
trap 'rm -rf "$TMP_DIR"' EXIT
rm -rf "$TMP_DIR"
mkdir -p "$TMP_DIR"

if $APPLY_FIXES; then
  node scripts/fix-spec-patterns.mjs azion-api.yaml "$TMP_DIR/azion-api.yaml"
else
  echo "Skipping the spec fixes: generating from azion-api.yaml as it is"
  cp azion-api.yaml "$TMP_DIR/azion-api.yaml"
fi

# The published version comes from the release tag (release.yaml), so keep whatever version is
# on disk to avoid churn in package.json.
if [ ! -f azion-api/package.json ]; then
  echo "azion-api/package.json not found: restore it first (git restore azion-api/package.json)" >&2
  exit 1
fi
VERSION=$(node -p "require('./azion-api/package.json').version")
GENERATOR_VERSION=$(node -p "require('./openapitools.json')['generator-cli'].version")

if $USE_DOCKER; then
  GENERATOR=(docker run --rm -v "$PWD":/local -w /local --user "$(id -u):$(id -g)"
    "openapitools/openapi-generator-cli:v${GENERATOR_VERSION}")
else
  if ! command -v openapi-generator-cli >/dev/null 2>&1; then
    echo "openapi-generator-cli not found: install it (needs Java 11+) or run with --docker" >&2
    exit 1
  fi
  GENERATOR=(openapi-generator-cli)
fi

# Generate into a staging directory first, so that a failed run leaves azion-api/ as it was.
# The generator reads .openapi-generator-ignore from the output directory, so keep it there.
STAGE_DIR="$TMP_DIR/out"
mkdir -p "$STAGE_DIR"
if [ -f azion-api/.openapi-generator-ignore ]; then
  cp azion-api/.openapi-generator-ignore "$STAGE_DIR/"
fi

"${GENERATOR[@]}" generate -i "$TMP_DIR/azion-api.yaml" -g typescript -o "./$STAGE_DIR" \
  -t templates/typescript \
  --git-user-id aziontech --git-repo-id azionapi-v4-typescript-sdk \
  --additional-properties="npmName=@aziontech/azion-api-v4-sdk,npmVersion=${VERSION},licenseName=MIT,useObjectParameters=true,disallowAdditionalPropertiesIfNotPresent=false"

# The generator overwrites files but never removes the ones a new spec no longer produces, so
# APIs and models dropped from the spec would stay, be compiled and be published. Delete what the
# previous run generated, as listed in its manifest, so the output matches the spec exactly.
# Hand-maintained files (LICENSE, package-lock.json) are not in the manifest and are kept.
MANIFEST=azion-api/.openapi-generator/FILES
if [ -f "$MANIFEST" ]; then
  while IFS= read -r file; do
    case "$file" in
      ''|.openapi-generator-ignore|/*|*..*) continue ;;
    esac
    rm -f "azion-api/$file"
  done < "$MANIFEST"
fi

cp -R "$STAGE_DIR/." azion-api/
