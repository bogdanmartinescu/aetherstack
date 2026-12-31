# npm releases — REL-001

**Merging a version bump to `main` publishes it.** After `verify` passes, the
CircleCI `publish_npm` job builds the packages and publishes every version that
npm does not have yet. When npm already has them all, the job stops early.

## Scope

Public packages live in `packages/*` and are published in the
`@aetherstack` npm organization. The public CLI is `@aetherstack/cli`,
whose executable is `aether-ui`. Do **not** publish `aether-ui` as an
unscoped package. The internal `@aetherstack/registry-build` package is
marked `private: true`, consistent with its tooling-only role.

## Release a new version

1. Each user-facing change lands on `main` with a Changeset (`pnpm changeset`).
   This does not publish anything.
2. When you want to release, run `pnpm version-packages` on a branch. It applies
   all pending Changesets: new versions, changelogs and dependent packages.
3. Open a pull request with the result. Its diff is the exact release: review
   the versions and changelogs.
4. Merge it. CircleCI publishes after `verify` passes, then checks that npm
   serves every version.

A version published to npm cannot be fully withdrawn, so treat merging the
version pull request as the release approval.

## Optional local preflight

1. Run `pnpm install --frozen-lockfile` using Node.js 22 and pnpm 9.1.0.
2. Run `pnpm format:check && pnpm typecheck && pnpm lint && pnpm test`.
3. Run `pnpm --filter @aetherstack/scripts build-registry && pnpm build`.
4. Run `node scripts/verify-cli-docs.mjs`.
5. Run `node scripts/verify-npm-packages.mjs --offline`. It packs **all
   non-private workspace packages**, checks archive entrypoints and resolved
   workspace dependencies; it does not publish or access npm.
6. Run `pnpm consumer-install` (Next.js and Vite pack/install fixtures).
7. Check the canonical production registry URL using
   `node scripts/smoke-registry.mjs https://registry.aether-ui.dev`.
8. Install the **currently published** CLI from npm in a fresh external
   consumer and verify `init`, `list`, `add button`, and a successful
   consumer build. Note published/working versions separately.

Do not call M0-08/M0-10 complete before the external consumer works.

## npm authentication

`publish_npm` runs with the `aether-npm-release` CircleCI context. For each
package npm first tries **trusted publishing** (CircleCI proves its identity, no
stored secret) and falls back to `NPM_TOKEN` when the package has no trusted
publisher.

npm plans to stop tokens that bypass 2FA from publishing directly around
[January 2027](https://github.blog/changelog/2026-07-31-restricting-npm-bypass-2fa-granular-access-tokens),
so every package needs a trusted publisher. On npmjs.com, open the package's
**Settings → Trusted publisher → CircleCI** and enter:

- Organization ID and project ID: CircleCI organization and project settings
- Pipeline definition ID: CircleCI project settings, under pipelines
- VCS origin: `github.com/bogdanmartinescu/aetherstack`
- Context ID: the ID of the `aether-npm-release` context
- Allowed actions: allow `npm publish`

A [trusted publisher](https://docs.npmjs.com/trusted-publishers) expires unless
the package is published through it within two days. Add it just before merging a
version pull request, only for the packages that pull request bumps. Trusted
publishing cannot create a package, so the first version of a new package needs
a token or a manual publish.

Remove `NPM_TOKEN` from the context once every package has published this way.

## When a release fails

- **Some packages were published:** rerun `publish_npm` from CircleCI. Versions
  already on npm are skipped.
- **`ENEEDAUTH` or `E404` on publish:** neither the trusted publisher nor
  `NPM_TOKEN` was accepted for that package. Fix the settings above and rerun.
- **"Apply and review pending Changesets":** another Changeset reached `main`
  before the release was published. Rerun `publish_npm` on the version bump
  commit, or merge a new version pull request.
- **"Refusing to publish downgrade":** npm has a newer version than the
  repository. Reconcile the versions; do not retry.

Record released versions, job URL and Git SHA in
`docs/roadmap/execution-state.md`.

## Remaining external gates

- GitHub `main` branch protection must require the actual CircleCI `verify`
  status (and preferably review approval). This is set in GitHub Settings,
  not inferred from a successful build.
- Because merging a version bump publishes it, branch protection on `main` is
  also what protects npm.
- The first public release must prove a clean consumer can install and build;
  local workspace tests alone are insufficient.
