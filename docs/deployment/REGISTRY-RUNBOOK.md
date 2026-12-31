# CF-01: Registry Worker runbook

On 2026-12-31 UTC, [CircleCI pipeline #103](https://app.circleci.com/workflow/754ca95c-4993-4d22-80ff-6da7b9b8f7d2/job/214dcc3f-b05b-4e75-a1ec-c04531b24d18)
deployed `9852615` on both registry hostnames. The final version is
`7ed90470-ab37-4d7c-b922-bc9807316257`. The pre-rollout version was
`e1451547-7e8d-4ea1-adfc-a58194f0c28b`. Check current versions before any future rollback.

See the [deployment operations guide](./README.md) for shared CircleCI,
Custom Domain, and rollback procedures.

## Configuration and build

- Source: `apps/registry-public`; Next.js static export to `out/`.
- Worker: `aether-ui-registry`; config: `apps/registry-public/wrangler.jsonc`.
- Preview URL: `https://aether-ui-registry.hi-5be.workers.dev`.
- Production URL: `https://registry.aether-ui.dev`.
- Public assets: `/r/registry.json`, `/r/button.json`, `/llms.txt`.
- LIB-008 adds `/schema.json` for editors that read the CLI's `aether.json`.
  This asset is missing from `9852615`. Verify its contents and CORS on both
  hosts with `--expect-build` at the next registry deployment.
- Headers: `apps/registry-public/public/_headers` (JSON CORS and cache policies).
- Validation: `scripts/verify-registry-output.mjs` and `scripts/smoke-registry.mjs`.
- Wrangler: exactly `4.165.0` installed by CI into a user-owned prefix.
  Move Wrangler to the pnpm lockfile as future dependency maintenance.

## CircleCI deployment

The restricted `aether-cloudflare-deploy` context supplies:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
- `REGISTRY_SMOKE_BASE_URL=https://aether-ui-registry.hi-5be.workers.dev`

The normal `verify` job builds and checks registry artifacts but **does not deploy**.
For a registry redeploy:

1. Merge a reviewed change after CircleCI verification.
2. Trigger a new pipeline on `main` with `deploy_registry=true`;
   leave `deploy_docs=false`.
3. Approve `approve_registry_preview`.
4. Confirm the Wrangler `deploy_registry` job and preview HTTP smoke test pass.
5. Run the production smoke command, check the Custom Domain, and record the
   commit, Worker version, headers, and exact result.

```bash
node scripts/smoke-registry.mjs https://aether-ui-registry.hi-5be.workers.dev
node scripts/smoke-registry.mjs https://registry.aether-ui.dev
```

The smoke script checks aggregate and component JSON, AI discovery content,
CORS, caching, and 404 behavior. Do not expose secret values in logs.

## DNS and failure recovery

Cloudflare manages the Worker Custom Domain record. If Cloudflare rejects a
hostname because it has externally managed A/AAAA/CNAME records, first
inspect the _exact_ hostname and old provider, then remove only the conflicting
records. Preserve unrelated DNS, including MX, TXT, and nameservers. A manual
CNAME to the `workers.dev` preview is not required.

If an update breaks the registry, roll back to the last known-good Worker
deployment in Cloudflare and verify preview and production routes. Treat DNS
rollback separately from deployment rollback.

## Latest production verification

The first smoke check saw an older `data-table.json` alongside the new manifest.
If this happens again, compare both hostnames to the exact release before
deciding whether to retry. Check the per-item files even when the item count matches.
The retry passed, and both endpoints matched the release. The published CLI
installed and compiled Button, Dialog, Data Table and eleven other items in a clean
React project. See [LIB-007](../roadmap/execution-state.md#lib-007--pr-49-production-rollout).
