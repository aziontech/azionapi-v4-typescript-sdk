# SDK generation and release flow

This document explains how a change to the Azion API spec becomes a new version of
[`@aziontech/azion-api-v4-sdk`](https://www.npmjs.com/package/@aziontech/azion-api-v4-sdk) on
npm, and which workflow is responsible for each step.

## Overview

```mermaid
flowchart TD
    A[Spec update PR<br/>azion-api.yaml + commit<br/>'chore: updated YAML files'] --> B[generate.yaml]
    B -->|regenerate azion-api/, npm run build| C[Bot commit on the PR branch<br/>'chore: regenerate sdk from azion-api.yaml']
    C --> D[Review and approvals<br/>ci.yml + OSSF Scorecard]
    D -->|merge to main| E[release.yaml: tag job]
    E -->|vX.Y.Z| F[release.yaml: publish job]
    F -->|npm publish + provenance| G[(npm)]
    F --> H[release.yaml: github-release job]
    H --> I[GitHub Release with notes]
```

| Stage | Workflow | Trigger | Result |
| --- | --- | --- | --- |
| Generate | [`generate.yaml`](../.github/workflows/generate.yaml) | PR opened or updated | `azion-api/` regenerated and committed to the PR branch |
| Validate | [`ci.yml`](../.github/workflows/ci.yml) | PR to `main` | Build and `npm pack --dry-run` |
| Gate | [`ossf-scorecard.yml`](../.github/workflows/ossf-scorecard.yml) | PR to `main`, weekly | Required status check |
| Release | [`release.yaml`](../.github/workflows/release.yaml) | Push to `main` that changes `azion-api/**` | Tag, npm version, GitHub Release |

## 1. Spec update

The source of truth is [`azion-api.yaml`](../azion-api.yaml). A spec update arrives as a pull
request, usually opened by the `azionapi-v4-processor` automation, which syncs the spec as
`openapi.yaml`. The workflow renames it to `azion-api.yaml` before generating.

For the PR to trigger generation, **all** of these must be true:

- The PR comes from a branch in this repository, not from a fork. The workflow pushes to the PR
  branch and has `contents: write`.
- The **last commit** of the PR contains `chore: updated YAML files`. Any later commit with
  another message makes the workflow skip generation.
- `azion-api.yaml` (or `openapi.yaml`) differs from `origin/main`.

When one of them is false the workflow ends with a warning and does nothing.

## 2. Generation (`generate.yaml`)

On a matching PR the `generate-sdk` job:

1. Checks out the exact commit that triggered the event (`pull_request.head.sha`).
2. Installs Node 22, Java 11 and `@openapitools/openapi-generator-cli`. The CLI downloads the
   generator version pinned in [`openapitools.json`](../openapitools.json) (`7.26.0`).
3. Runs [`scripts/generate-sdk.sh`](../scripts/generate-sdk.sh), which runs the `typescript`
   generator into `azion-api/` with the overrides in
   [`templates/typescript/`](../templates/typescript) and the current `version` from
   `azion-api/package.json`, so generation never changes the version. The generator reads a
   temporary copy of the spec with the regexes it cannot parse rewritten, so `azion-api.yaml`
   stays as delivered. It generates into a staging directory and, only if that succeeds, deletes
   the files of the previous generation (listed in `azion-api/.openapi-generator/FILES`) and
   copies the new ones, so APIs and models dropped from the spec disappear from the SDK instead
   of lingering and breaking the build.
4. Refreshes `azion-api/package-lock.json` and runs `npm ci` and `npm run build`. If the
   generated code does not compile, the job fails **before** anything is committed.
5. Commits the result as `chore: regenerate sdk from azion-api.yaml` and pushes it to the PR
   branch. If nothing changed, it only logs a warning.

After the job, `notify-slack` posts a message to Slack when `SLACK_WEBHOOK` is set. It is a
separate job so the webhook never reaches the runner that executes PR content.

Because the bot pushes with `GITHUB_TOKEN`, GitHub does not start other workflows for that
commit. That is why the build runs inside `generate.yaml`, and it also prevents a loop.

> The generated code in `azion-api/` must not be edited by hand. Fix the spec, the
> [templates](../templates/typescript) or the generator options instead, and regenerate.
> Known generator issues are in [OPENAPI_GENERATOR_NOTES.md](./OPENAPI_GENERATOR_NOTES.md).

## 3. Review

The PR is protected by the `lifecycle-public` ruleset: two approvals, code owner review (and
review by the workflow reviewers' team for changes under `.github/`), linear history and the
`OSSF Scorecard` status check. `ci.yml` also builds the package and checks its contents with
`npm pack --dry-run`.

Review the diff of `azion-api/`, in particular the files added to or removed from
`azion-api/.openapi-generator/FILES`. Removed APIs or models are breaking changes for SDK
users.

## 4. Release (`release.yaml`)

Merging to `main` starts the release when the merge changes `azion-api/**`. Changes that only
touch CI, docs or the spec itself do not create a version. Runs are serialized
(`concurrency: release`) and never cancelled midway.

### `tag` job

Runs only on `main`. Uses [`github-tag-action`](https://github.com/anothrNick/github-tag-action)
to create the next `vX.Y.Z` tag on the merge commit, starting from the highest `vX.Y.Z` tag in
the repository.

The action reads the messages of **all commits since the previous tag** (not only the last
one) and looks for a keyword in them. If several keywords are present, the highest one wins
(`#major`, then `#minor`, then `#patch`). With no keyword the bump is **minor**. Since the
spec update PRs always have the same title and the bot commit has a fixed message, a release
is minor unless someone adds a keyword, for example by editing the squash commit message when
merging:

| Keyword | Bump |
| --- | --- |
| `#major` | `X+1.0.0` |
| `#minor` | `X.Y+1.0` (default) |
| `#patch` | `X.Y.Z+1` |
| `#none` | No tag, no release |

Use `#major` when the review finds removed APIs or models. While the package is below `1.0.0`,
agree with the team whether breaking changes bump `minor` or `major`.

### `publish` job

Runs only when a new tag was created. It checks out the tag, installs dependencies with
`npm ci --ignore-scripts`, sets the version from the tag (`npm version ... --no-git-tag-version`),
builds and runs `npm publish --access public`.

- **The tag is the source of truth for the version.** The `version` in
  `azion-api/package.json` is only a placeholder and is not changed in the repository.
- **Dist-tag:** versions with a prerelease suffix (`X.Y.Z-rc.1`) go to `next`; everything else
  goes to `latest`.
- **Authentication and provenance:** the job uses
  [npm trusted publishing](https://docs.npmjs.com/trusted-publishers) (OIDC) with
  `id-token: write`. There is no npm token in the repository, and every version gets a
  provenance attestation. This needs npm >= 11.5.1, which the job installs.

### `github-release` job

Runs only after `publish` succeeded, so a GitHub Release never exists for a version that is
not on npm. It creates a release for the tag with notes built by
[`.github/scripts/release-notes.sh`](../.github/scripts/release-notes.sh): the API classes and
models added, changed and removed since the previous tag, the commits that touched the package
and a link to the npm version. Prerelease versions are marked as prereleases. If the release
already exists, the job does nothing.

[`CHANGELOG.md`](../CHANGELOG.md) points to the GitHub Releases. The workflow does not commit a
changelog file because `main` only accepts changes through reviewed pull requests.

## What is published

The package contains only what consumers need: the compiled `dist/` (`.js` and `.d.ts`),
`package.json`, `README.md` and `LICENSE`. The TypeScript sources, `docs/`, the templates and
the spec stay in the repository, and source maps are left out because they point to sources
that are not published (`"files"` in the
[`package.mustache`](../templates/typescript/package.mustache) override).

The README on npm is rendered from
[`README.mustache`](../templates/typescript/README.mustache), not from the generator's
built-in template. To see exactly what a version will contain, build and list the package:

```sh
cd azion-api && npm ci --ignore-scripts && npm run build && npm pack --dry-run --ignore-scripts
```

## Setup and permissions

Needed once, outside the repository files:

- **npm trusted publisher:** an admin of the package on npmjs.com registers this repository
  and the workflow file name `release.yaml` for `@aziontech/azion-api-v4-sdk`. The file name
  must match exactly, or the publish fails with an authentication error.
- **`SLACK_WEBHOOK` secret:** optional. Without it the notification step logs that it failed
  to reach Slack, and the job still succeeds, so the SDK generation is not affected.

Every workflow sets `permissions: {}` at the top level and grants only what each job needs:

| Job | Permissions |
| --- | --- |
| `generate-sdk` | `contents: write` (pushes the generated SDK to the PR branch) |
| `notify-slack` | none |
| `tag` | `contents: write` (pushes the tag) |
| `publish` | `contents: read`, `id-token: write` |
| `github-release` | `contents: write` (creates the release) |

Third-party actions are pinned by commit SHA and kept up to date by Dependabot
([`dependabot.yml`](../.github/dependabot.yml)).

## Manual operations

**Run the generation locally.** Run `scripts/generate-sdk.sh` (or with `--docker`, see the
[README](../README.md#generating-the-sdk)), then build with `cd azion-api && npm ci && npm run
build`. Run it without changing the spec first: `git status` should stay clean. A diff means
the generation is not reproducible.

**Preview release notes.** With both tags fetched:

```sh
.github/scripts/release-notes.sh v0.4.0 v0.5.0
```

**Recover from a failed publish.** The tag is created before the publish. If the publish fails,
the tag exists but the version is not on npm. Fix the cause (for example, the trusted
publisher setup) and re-run the failed workflow run from the Actions tab. The commit is
already tagged, so the `tag` job creates nothing and the `publish` job publishes that same
tag, followed by the GitHub Release. Do not delete the tag: re-running is enough, and npm does
not allow republishing a version that was already published. GitHub only lets you re-run a
workflow for a limited time, so do it soon after the failure.

There is no manual trigger: a release only starts from a push to `main` that changes
`azion-api/**`.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| Workflow ends with "Commit message does not match" | The last commit of the PR is not `chore: updated YAML files` |
| Workflow ends with "azion-api.yaml not modified" | The spec is identical to `main`, or the PR changes another file |
| `Before caret only new line is allowed!` | A `pattern` in the spec has a `^` that is not at the start; see [OPENAPI_GENERATOR_NOTES.md](./OPENAPI_GENERATOR_NOTES.md) |
| Generation fails at `npm run build` | The generated code does not compile; check the spec and the template overrides |
| `publish` fails with `ENEEDAUTH` or `E404` | The trusted publisher is not registered on npm, or the workflow file name does not match |
| No release after a merge | The merge did not touch `azion-api/**`, or the commit message has `#none` |
| The new commit on the PR has no checks | Expected: pushes made with `GITHUB_TOKEN` do not trigger workflows |
