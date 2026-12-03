# Azion API v4 TypeScript SDK

TypeScript client for the [Azion API v4](https://api.azion.com/), generated with
[OpenAPI Generator](https://openapi-generator.tech/docs/generators/typescript/) from the
`azion-api.yaml` spec in this repository.

The generated SDK lives in [`azion-api/`](./azion-api) and is published to npm as
`@aziontech/azion-api-v4-sdk`.

## Repository layout

| Path | Description |
| --- | --- |
| `azion-api.yaml` | OpenAPI spec for the Azion API v4 (source of truth for the SDK) |
| `azion-api/` | Generated TypeScript SDK — do not edit by hand |
| `templates/typescript/` | Overrides for the generator's built-in templates |
| `scripts/` | `generate-sdk.sh` (runs the generator, used by CI and locally) and `fix-spec-patterns.mjs` |
| `openapitools.json` | Pins the OpenAPI Generator version used by `openapi-generator-cli` |
| `docs/` | Documentation: [generation and release flow](./docs/generation-and-release.md) and [generator notes](./docs/OPENAPI_GENERATOR_NOTES.md), the known issues when generating from `azion-api.yaml` |

## Prerequisites

- Node.js 22 or later
- Java 11 or later (OpenAPI Generator runs on the JVM)
- OpenAPI Generator CLI:

  ```sh
  npm install -g @openapitools/openapi-generator-cli
  ```

  The CLI reads `openapitools.json` and downloads the generator version pinned there
  (currently `7.26.0`), so everyone generates with the same version.

## Generating the SDK

From the repository root, run:

```sh
scripts/generate-sdk.sh            # needs Java 11+ and openapi-generator-cli
scripts/generate-sdk.sh --docker   # or Docker, with the official generator image
scripts/generate-sdk.sh --no-fix   # generate from the spec as it is, without the fixes below
```

[`generate.yaml`](.github/workflows/generate.yaml) runs the same script, so a local run and
the CI produce the same output. The script runs the generator like this:

```sh
openapi-generator-cli generate -i <patched copy of azion-api.yaml> -g typescript -o ./azion-api \
  -t templates/typescript \
  --git-user-id aziontech --git-repo-id azionapi-v4-typescript-sdk \
  --additional-properties=npmName=@aziontech/azion-api-v4-sdk,npmVersion=<current version>,licenseName=MIT,useObjectParameters=true,disallowAdditionalPropertiesIfNotPresent=false
```

The script generates into a staging directory and only replaces the contents of `azion-api/`
when the generation succeeds, so a failed run leaves it untouched. On success it first deletes
the files the previous run produced (the list in `azion-api/.openapi-generator/FILES`), because
the generator never removes the APIs and models a new spec drops: they would stay, be compiled
and be published. Hand-maintained files such as `LICENSE` and `package-lock.json` are not in that
list and are kept.

`azion-api.yaml` is committed exactly as the schema processor delivers it. The generator reads
a temporary copy in which [`scripts/fix-spec-patterns.mjs`](./scripts/fix-spec-patterns.mjs)
rewrites the regexes it cannot parse (see
[OPENAPI_GENERATOR_NOTES.md](./docs/OPENAPI_GENERATOR_NOTES.md)).

What each option does:

| Option | Purpose |
| --- | --- |
| `-i` | Input OpenAPI spec: a temporary copy of `azion-api.yaml` with the regexes fixed |
| `-g typescript` | Use the `typescript` generator (fetch-based client) |
| `-o ./azion-api` | Output directory for the generated SDK |
| `-t templates/typescript` | Template overrides (see [Custom templates](#custom-templates)) |
| `--git-user-id` / `--git-repo-id` | Builds the `repository.url` in `package.json` (`https://github.com/aziontech/azionapi-v4-typescript-sdk.git`) |
| `npmName=@aziontech/azion-api-v4-sdk` | Package `name` in the generated `package.json` |
| `npmVersion=<current version>` | Package `version` in the generated `package.json`. Keep the current value: the published version comes from the release tag (see [Releasing](#releasing)) |
| `licenseName=MIT` | `license` in the generated `package.json` (matches [LICENSE](./LICENSE)) |
| `disallowAdditionalPropertiesIfNotPresent=false` | Allows extra properties on objects whose schema does not declare `additionalProperties`, so new fields returned by the API don't break the client |

The generator overwrites the files it produces. Files listed in
`azion-api/.openapi-generator-ignore` are left untouched.

### Custom templates

`templates/typescript/` overrides templates from the `typescript` generator. Any file
placed there replaces the built-in template of the same name; all other templates are
used as shipped.

| Template | Why it is overridden |
| --- | --- |
| `package.mustache` | Sets `"author": "aziontech"` — the built-in template hardcodes `OpenAPI-Generator Contributors` and has no option to change it. Also excludes the source maps from the published package (`"!dist/**/*.map"` in `files`): they point to `.ts` files that are not published |
| `README.mustache` | Replaces the generic generator README, which is what npm shows for the package, with install and usage instructions for the SDK. It is not a copy of the built-in template, so it does not need refreshing on a generator upgrade |
| `auth/auth.mustache` | Names each auth class after the security scheme exactly as written. The spec defines both `TokenAuth` and `tokenAuth`; the built-in template PascalCases both into `TokenAuthAuthentication`, a duplicate class that fails the build |

`package.mustache` and `auth/auth.mustache` are copies of the templates from generator version `7.26.0`. When you bump
the version in `openapitools.json`, refresh them from the new release so they pick up
upstream changes, then re-apply the edits:

```sh
openapi-generator-cli author template -g typescript -o /tmp/ts-templates
cp /tmp/ts-templates/package.mustache templates/typescript/package.mustache
cp /tmp/ts-templates/auth/auth.mustache templates/typescript/auth/auth.mustache
# package.mustache: set "author" to "aziontech" and add "!dist/**/*.map" to "files"
sed -i '' 's#{{\#lambda.pascalcase}}{{name}}{{/lambda.pascalcase}}Authentication#{{name}}Authentication#g' \
  templates/typescript/auth/auth.mustache
```

### Updating the spec

1. Replace `azion-api.yaml` with the new spec.
2. Check it for regex patterns the generator can't handle (see
   [OPENAPI_GENERATOR_NOTES.md](./docs/OPENAPI_GENERATOR_NOTES.md)):

   ```sh
   grep -nE "pattern: .+\^" azion-api.yaml
   ```

3. Commit it with the message `chore: updated YAML files` and open a PR. The
   [`generate.yaml`](.github/workflows/generate.yaml) workflow regenerates `azion-api/`,
   refreshes `package-lock.json`, checks that it builds and pushes the result to the PR
   branch. To regenerate locally instead, run the command above.
4. Review the diff in `azion-api/`, including files that were removed or added in
   `azion-api/.openapi-generator/FILES`.

## Releasing

For the full picture, from a spec update to the npm package, see
[docs/generation-and-release.md](./docs/generation-and-release.md).

Releases are automated by [`release.yaml`](.github/workflows/release.yaml). When a merge to
`main` changes `azion-api/`:

1. A `vX.Y.Z` tag is created. The bump is `minor` by default. Add `#major`, `#minor`,
   `#patch` or `#none` to the merge commit message to choose it.
2. The tagged commit is built with Node 22 and published to npm as `X.Y.Z`. Versions with a
   prerelease suffix (`X.Y.Z-rc.1`) are published under the `next` dist-tag.
3. Once npm accepts the version, a [GitHub Release](https://github.com/aziontech/azionapi-v4-typescript-sdk/releases)
   is created for the tag. Its notes list the API classes and models added, changed or removed
   since the previous tag (built by
   [`.github/scripts/release-notes.sh`](.github/scripts/release-notes.sh)), the commits that
   touched the package and a link to the npm version. [CHANGELOG.md](./CHANGELOG.md) points
   there.

To preview the notes of a release locally, run
`.github/scripts/release-notes.sh <old_tag> <new_tag>` with both tags fetched.

Publishing uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers) (OIDC),
so the workflow needs no npm token and every version gets a provenance attestation. The
`version` in `azion-api/package.json` is a placeholder: the tag is the source of truth.

## Building and testing locally

```sh
cd azion-api
npm install
npm run build
```

The compiled output is written to `azion-api/dist/`. To try the package in another project
before publishing:

```sh
cd azion-api
npm pack
# then, in the other project:
npm install /path/to/aziontech-azion-api-v4-sdk-0.1.0.tgz
```

## Usage

```ts
import { createConfiguration, ApplicationsApi } from "@aziontech/azion-api-v4-sdk";

const config = createConfiguration({
  authMethods: {
    TokenAuth: `Token ${process.env.AZION_TOKEN}`,
  },
});

const applications = new ApplicationsApi(config);
const page = await applications.listApplications();
```

See the per-API docs in [`azion-api/docs/`](./azion-api/docs) for the available APIs and
models. [`azion-api/README.md`](./azion-api/README.md) is the README published on npm.

## Troubleshooting

- **`Before caret only new line is allowed!`** — a `pattern` in the spec has a `^` that
  isn't at the start of the regex. See
  [OPENAPI_GENERATOR_NOTES.md](./docs/OPENAPI_GENERATOR_NOTES.md) for the cause and fix.

## License

See [LICENSE](./LICENSE).
