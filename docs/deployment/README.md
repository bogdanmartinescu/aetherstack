# Cloudflare Workers + CircleCI deployment operations

Operational snapshot: **2026-12-31**. This is the starting point for current
deployment operations. Historical Vercel procedures are retained only in
[`m0-08-cdn-runbook.md`](../roadmap/audits/m0-08-cdn-runbook.md) for audit
purposes; do not use them to deploy.

## Current deployment inventory

**Public registry.** Worker `aether-ui-registry` serves the preview at
`https://aether-ui-registry.hi-5be.workers.dev` and the canonical
`https://registry.aether-ui.dev`. [Pipeline #103](https://app.circleci.com/workflow/754ca95c-4993-4d22-80ff-6da7b9b8f7d2/job/214dcc3f-b05b-4e75-a1ec-c04531b24d18)
deployed `9852615`. The catalog contains 168 entries. All 169 JSON files matched the release,
including the corrected Data Table dependencies. CLI 0.1.3 installed 14 items in a clean project.

**Documentation.** Worker `aether-ui-docs` serves the preview at
`https://aether-ui-docs.hi-5be.workers.dev` and the canonical
`https://aether-ui.dev`. [Pipeline #104](https://app.circleci.com/workflow/f8bcde1f-2ecd-4ec1-a541-778672e2bff8/job/f7e9cc71-9677-489a-9945-5553b621675e)
deployed the same revision. All 189 routes matched the deployed build ID. The
[deployment record](../roadmap/execution-state.md#lib-007--pr-49-production-rollout)
lists the exact Worker versions and rollback targets.

**Demo.** `demo.aether-ui.dev` is planned under CF-03, not provisioned.

**Studio.** `studio.aether-ui.dev` is planned under CF-04, not provisioned;
it must be restricted with Cloudflare Access until explicitly approved for
public access.

Both deployed applications use **Workers Static Assets**: Next.js generates files
during CI, and Wrangler publishes the `out/` directory. Static hosting does
not require D1, R2, KV, a runtime API, or Cloudflare Workers Builds.

## Source of truth

- [CircleCI configuration](../../.circleci/config.yml) — build, deployment
  parameters, approvals, and credentials contexts.
- [Registry Wrangler config](../../apps/registry-public/wrangler.jsonc) —
  `aether-ui-registry` with exported `./out` assets.
- [Docs Wrangler config](../../apps/docs/wrangler.jsonc) —
  `aether-ui-docs` with exported `./out` assets.
- [Registry runbook](./REGISTRY-RUNBOOK.md) and
  [docs runbook](./DOCS-RUNBOOK.md) — application-specific verification.
- [Migration plan](./CLOUDFLARE-CIRCLECI-MIGRATION.md) and
  [execution state](../roadmap/execution-state.md) — remaining milestones.

GitHub stores source and pull requests. CircleCI is the exclusive build,
validation, publishing, and deploy runner. The npm publish job is separate
from Cloudflare Workers deploys and runs automatically on `main`.

## CircleCI settings

The restricted context `aether-cloudflare-deploy` must contain the
following names (store sensitive values **only** in CircleCI):

The context contains `CLOUDFLARE_ACCOUNT_ID` and
`CLOUDFLARE_API_TOKEN`, plus the two deployment smoke URLs:

- `REGISTRY_SMOKE_BASE_URL=https://aether-ui-registry.hi-5be.workers.dev`
- `DOCS_SMOKE_BASE_URL=https://aether-ui-docs.hi-5be.workers.dev`

The separate `aether-npm-release` context owns `NPM_TOKEN`. Do not copy
Cloudflare credentials into the npm release context, commit secrets, or enable
GitHub Actions/Cloudflare Workers Builds.

Pull requests only run `verify`. Pushes to `main` also run `publish_npm`, which
stops early unless a package version is missing from npm. Neither deploys
Workers.

To deploy a reviewed change, start a **new** CircleCI pipeline on `main` with
one of these Boolean parameters, then approve the hold job after `verify`:

- Registry: set `deploy_registry=true`, approve `approve_registry_preview`,
  then verify the `deploy_registry` job.
- Documentation: set `deploy_docs=true`, approve `approve_docs_preview`,
  then verify the `deploy_docs` job.

Leave unrelated Boolean parameters `false`. The npm job uses a dedicated
context and is **not** part of a website deploy. A deployment passes only
when its deploy job and HTTP smoke test succeed.

For a docs change that uses new registry entries, deploy the registry first.
Confirm the expected files on the canonical registry before approving the docs
pipeline for the same revision. If the registry check fails, hold the docs.
The preview and custom domain serve the same Worker, so either approval
can affect public traffic. Record the current Worker version before each rollout.

The deploy jobs pass `--expect-build` to the smoke scripts. Run that option
only with the outputs from the deployment job. It compares the registry
manifest, selected CLI files and AI discovery text, or checks the Next build
ID on the homepage and the pricing and feature guides. A separate local
rebuild can produce a different ID even at the same commit. The commands
below without that flag check availability independently of the build.

## DNS cutover and recovery

Workers Custom Domains must be attached under each Worker's **Domains &
Routes**. Cloudflare manages the DNS and certificate for the selected
hostname; do not create a manual CNAME pointing at `workers.dev`.

If adding `aether-ui.dev` or `registry.aether-ui.dev` reports
"Hostname already has externally managed DNS records", do the following:

1. Inspect **Cloudflare → aether-ui.dev → DNS → Records**.
2. Identify only A/AAAA/CNAME records for the **exact** conflicting
   hostname (`@` for the apex, or `registry` for the registry).
3. Confirm the intended replacement Worker is healthy on its preview URL.
4. Remove only obsolete host records for that same hostname, then attach
   the Worker Custom Domain and let Cloudflare create the new mapping.
5. Preserve MX, SPF/DKIM/DMARC and verification TXT, CAA, nameservers,
   and records for other hostnames. Do not bulk-delete DNS.
6. Check HTTPS, HTML/JSON, assets, deep links, redirects, SEO files,
   caches and 404s; log the result in the execution state.

In the observed DNS view, `registry.aether-ui.dev` appeared as a Cloudflare
Worker record. The domain also contains a separate old
`_domainconnect` CNAME referring to Vercel; this is **not** the apex
website record and is not an instruction to remove unrelated records.
Review legacy records only as a separately approved cleanup.

## Verify and roll back

From the monorepo root after building the respective application:

```bash
node scripts/verify-registry-output.mjs
node scripts/verify-docs-output.mjs

node scripts/smoke-registry.mjs https://aether-ui-registry.hi-5be.workers.dev
node scripts/smoke-registry.mjs https://registry.aether-ui.dev

node scripts/smoke-docs.mjs https://aether-ui-docs.hi-5be.workers.dev
node scripts/smoke-docs.mjs https://aether-ui.dev
```

Record the HTTP results, Worker deployment version and commit SHA. Validate
interactive documentation separately in a real browser. If a Worker release
regresses, restore the last known-good version through Cloudflare and
recheck both hostnames. DNS recovery is a separate action: restore the
previous verified route only if a cutover fails.

## npm publication

npm releases are **not** part of a Workers deployment and need no pipeline
parameter. When a version bump reaches `main` and `verify` passes, the
`publish_npm` job builds the packages, checks the tarballs and versions, and
publishes whatever npm does not have yet. Reviewing the version bump is the
release approval. See [NPM-RELEASE-RUNBOOK.md](./NPM-RELEASE-RUNBOOK.md).

The packaging check can also run without credentials via
`node scripts/verify-npm-packages.mjs --offline` after `pnpm build`.

## Outstanding release gates

- Resolve the missing CLI editor schema and Calendar guide hydration error.
- Verify the next approved npm release.
- Complete manual screen-reader and cross-browser checks.
- Demo and Studio Worker migration, including Studio access restrictions.
- Test rollback in a controlled environment and record the results before closing CF-07.
