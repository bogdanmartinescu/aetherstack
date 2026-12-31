# Execution state — persistent agent checkpoint

Initialized 2026-11-20. Historical checkpoint entries below preserve prior observations; the most recent status is recorded at the end of this file.

- Active milestone: M0 — truth, stability and public distribution.
- PRs #48 and #49 merged into main. Both production Workers now serve `9852615`. See LIB-007 for deployment and consumer evidence.
- M0-08 passed its production HTTP and published CLI checks. M0-10 remains open for the separately authorized versioned npm release. Repeat the published package matrix after that release.
- Commercial status: M4 discovery only; paid kit implementation and M6 require explicit owner approval and demand evidence.
- Publishing status: no release or external submission authority granted by this plan.

## Task ledger

The rows below preserve the November 20 baseline snapshot for audit purposes,
including superseded Vercel deployment entries. For the current Cloudflare
status, use the latest checkpoint at the end of this file.

| Task    | Status                                | Branch/commit/PR                          | Verification evidence                                         | Blocker / next action                                          |
| ------- | ------------------------------------- | ----------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------- |
| M0-01   | DONE                                  | PR #8 → `main` (via #17)                  | baseline audit committed                                      | —                                                              |
| M0-02   | DONE                                  | PR #9 → `main`                            | LICENSE + provenance                                          | optional owner entity rename                                   |
| M0-03   | DONE                                  | PR #10 → `main` (via #17)                 | registry 151; graph checks                                    | —                                                              |
| M0-04   | DONE                                  | PR #11 → `main` (via #17)                 | CLI path/schema/dry-run tests                                 | —                                                              |
| M0-05   | DONE                                  | PR #12 → `main` (via #17)                 | MCP pack/stdio; publish still gated                           | authorized npm release                                         |
| M0-06   | DONE                                  | PR #13 → `main` (via #17)                 | counts/versions reconciled                                    | docs route gaps closed in follow-up (context-menu, code-block) |
| M0-07   | DONE                                  | PR #14 → `main` (via #17)                 | consumer-install fixtures + CI                                | —                                                              |
| M0-08   | BLOCKED                               | runbook + `vercel.json` + deploy workflow | live still 404; GHA deploy gated on `ENABLE_REGISTRY_DEPLOY`  | Owner: Vercel project + secrets/var + smoke                    |
| REL-001 | IN PROGRESS                           | `publish_npm` in `.circleci/config.yml`   | 2026-11-21 release ran on CircleCI; now publishes on PR merge | Owner: npm trusted publishers; first automatic release         |
| M0-09   | DONE                                  | PR #15 → `main` (via #17)                 | governance docs + repo metadata                               | Sponsors enablement owner action                               |
| M0-10   | VERIFIED (local) / BLOCKED (external) | PR #16 → stack; stack → `main` PR #17     | local RC 8 PASS; CDN + npm BLOCKED                            | Owner CDN + release authority; re-run `pnpm m0-rc-verify`      |

All other tasks in platform-backlog.md are TODO unless gated. Add/update a row per task as work proceeds; never delete evidence for previous completed tasks. Use linked issue/PR and exact command/results, not just "tests pass."

## Checkpoint format (append per session)

- Date/time and agent/session:
- Milestone and task ID:
- Base and working branch:
- Changes and affected paths:
- Acceptance criteria and evidence (command, result, artifact):
- Required checks not run / blockers:
- Commit/PR and remote verification:
- Status: TODO / IN_PROGRESS / BLOCKED / VERIFIED / DONE / DEFERRED
- Next smallest action and prerequisites:

### Checkpoint 2026-11-20 — M0-01

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-01.
- Base and working branch: `main` 6942f57 → `chore/m0-01-baseline-audit`.
- Changes and affected paths: `tooling/scripts/src/audit-inventory.ts` (read-only inventory), `tooling/scripts/package.json` (`audit-inventory` script), `docs/roadmap/audits/m0-01-baseline-audit.md`, this file.
- Acceptance criteria and evidence: checked-in audit with commit hash, reproducible commands, per-layer counts (ui 78/44, patterns 39/17, blocks 34/10 source modules vs registry items; 80 modules not installable) and gap list. Command results recorded in the audit.
- Required checks not run / blockers: clean consuming-project install (M0-07 scope). `format:check` fails on pre-existing files; not weakened, recorded as a gap.
- Commit/PR and remote verification: PR #8 open.
- Status: VERIFIED.
- Next smallest action and prerequisites: merge PR #8; then M0-02 (started in parallel on top of `ebabd81`).

### Checkpoint 2026-11-20 — M0-02

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-02.
- Base and working branch: `ebabd81` (M0-01) → `chore/m0-02-licenses`.
- Changes and affected paths: root `LICENSE`; `packages/*/LICENSE` (14); package `files` arrays; `license` on root, apps, tooling; `docs/roadmap/audits/m0-02-license-provenance.md`; README license link; this file.
- Acceptance criteria and evidence: provenance report; MIT text consistent; no retroactive relicensing (packages already declared MIT); copyright holder from sole git authorship; `pnpm --filter @aetherstack/utils exec npm pack --dry-run` includes LICENSE.
- Required checks not run / blockers: none for acceptance. Full workspace typecheck/test not required for license-only files. Entity-name copyright remains an optional owner edit.
- Commit/PR and remote verification: PR #9 → https://github.com/bogdanmartinescu/aetherstack/pull/9 (base `chore/m0-01-baseline-audit`).
- Status: VERIFIED.
- Next smallest action and prerequisites: merge PR #8 then #9 (or retarget #9 to main after #8); start M0-03 registry completeness.

### Checkpoint 2026-11-20 — M0-03

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-03.
- Base and working branch: `chore/m0-02-licenses` → `chore/m0-03-registry-completeness`.
- Changes and affected paths: `register-missing-modules.ts`; validate-registry cycle/dangling enforcement; `findDependencyCycles` in registry-build; `registry/public/registry.json` 71→151; generated `r/*` + llms.txt.
- Acceptance criteria and evidence: `validate-registry` public 151 valid; `build-registry` wrote 151 items; `audit-inventory` `sourceModulesNotInRegistry` empty for ui/patterns/blocks; registry-build tests include cycle cases (21 pass).
- Required checks not run / blockers: docs route naming mismatches left for M0-06; consumer install M0-07; CDN M0-08.
- Commit/PR and remote verification: PR #10 → https://github.com/bogdanmartinescu/aetherstack/pull/10
- Status: VERIFIED.
- Next smallest action: merge #8→#9→#10 into main; start M0-04 CLI hardening.

### Checkpoint 2026-11-20 — M0-04

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-04.
- Base and working branch: `chore/m0-03-registry-completeness` → `chore/m0-04-cli-hardening`.
- Changes and affected paths: `packages/cli` — `commands/generate.ts`, `init.ts`, `add.ts`, `list.ts`; `lib/installer.ts`, `lib/paths.ts`; config alias path refine; tests; changeset; this file.
- Acceptance criteria and evidence: `pnpm --filter @aetherstack/cli test` — 62 passed (network fail, malformed manifest, traversal, absolute paths, existing files, dry-run, rollback); typecheck pass.
- Required checks not run / blockers: live registry still 404 (M0-08); clean consumer fixture installs (M0-07); no published CLI release in this task.
- Commit/PR and remote verification: PR #11 → https://github.com/bogdanmartinescu/aetherstack/pull/11
- Status: VERIFIED.
- Next smallest action: merge #8→#11; start M0-05 MCP packaging.

### Checkpoint 2026-11-20 — M0-05

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-05.
- Base and working branch: `chore/m0-04-cli-hardening` → `chore/m0-05-mcp-packaging`.
- Changes and affected paths: `packages/mcp-server` tsup/registry/version/index; pack + stdio tests; README; changeset; this file.
- Acceptance criteria and evidence: `pnpm --filter @aetherstack/mcp-server test` — 24 passed (registry errors, pack item count = 151, stdio list_tools + list_components); typecheck pass after env typing fix.
- Required checks not run / blockers: publishing a new npm version requires release authority (AGENTS.md); live CDN still M0-08.
- Commit/PR and remote verification: PR #12 → https://github.com/bogdanmartinescu/aetherstack/pull/12
- Status: VERIFIED.
- Next smallest action: merge #8→#12; then M0-06 docs/count reconcile.

### Checkpoint 2026-11-20 — M0-06

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-06.
- Base and working branch: `chore/m0-05-mcp-packaging` → `chore/m0-06-docs-counts`.
- Changes and affected paths: root README; `packages/ui/README.md`; `CLAUDE.md`; `apps/docs` introduction/installation; `docs/roadmap/build-plan.md` inventory note; this file.
- Acceptance criteria and evidence: public copy uses 78/39/34 (151) and live package versions; docs intro/install read `REGISTRY_STATS`; no remaining "65+" / "0.1.0 for all packages" claims in primary surfaces.
- Required checks not run / blockers: live link crawl of aether-ui.dev deferred to deploy; CONTRIBUTING Node/scripts belong to M0-09.
- Commit/PR and remote verification: PR #13 → https://github.com/bogdanmartinescu/aetherstack/pull/13
- Status: VERIFIED.
- Next smallest action: merge #8→#13; start M0-07 clean-install fixtures (blocked on merge for CI against tip; can begin on stack tip).

### Checkpoint 2026-11-20 — M0-07

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-07.
- Base and working branch: `chore/m0-06-docs-counts` → `chore/m0-07-consumer-install`.
- Changes and affected paths: `tooling/scripts` pack + consumer-install; `tooling/fixtures/{next,vite}-app`; CI consumer-install job; `packages/ui/tsup.config.ts` flat exports; CLI engines>=20; changesets; this file.
- Acceptance criteria and evidence: `pnpm consumer-install` exit 0 — Next build, Vite build, CLI `add button` against local registry; packed manifests have no `workspace:*` / no `.ts` main; Node engines asserted.
- Required checks not run / blockers: Remix fixture deferred (backlog only requires Next/Vite); live CDN M0-08; npm publish still gated.
- Commit/PR and remote verification: PR #14 → https://github.com/bogdanmartinescu/aetherstack/pull/14
- Status: VERIFIED.
- Next smallest action: merge #8→#14; M0-08 needs owner for CDN; M0-09 governance is next code-ready P0.

### Checkpoint 2026-11-20 — M0-09 (+ M0-08 readiness docs)

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-09 (M0-08 runbook only).
- Base and working branch: `chore/m0-07-consumer-install` → `chore/m0-09-governance`.
- Changes and affected paths: CONTRIBUTING, SECURITY, CODE_OF_CONDUCT, docs/governance/\*, README links, PR template, m0-08 CDN runbook; GitHub description/topics via `gh repo edit`.
- Acceptance criteria and evidence: CONTRIBUTING matches engines/scripts; no FUNDING.yml; sponsorship proposal documents owner gate; `gh repo view` shows description + topics.
- Required checks not run / blockers: M0-08 live deploy; Sponsors account; M0-10 full RC suite after merges.
- Commit/PR and remote verification: PR #15 → https://github.com/bogdanmartinescu/aetherstack/pull/15
- Status: M0-09 VERIFIED; M0-08 BLOCKED on owner deploy.
- Next smallest action: merge #8→#15; owner deploys registry CDN; then M0-10 RC gate.

### Checkpoint 2026-11-20 — M0-10 (+ M0-08 vercel.json)

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-10 (M0-08 deploy config hardening only).
- Base and working branch: `chore/m0-09-governance` → `chore/m0-10-rc-verification`.
- Changes and affected paths: `tooling/scripts/src/m0-rc-verify.ts` + package scripts; `apps/registry-public/vercel.json`; m0-08 runbook deploy steps; unused `dirname` import fix in `pack-publishable.ts`; audit `docs/roadmap/audits/m0-10-rc-verification.md`; this file.
- Acceptance criteria and evidence: `pnpm m0-rc-verify` exit 0 with **0 required local FAIL**; 8 PASS; live-registry + npm-publish recorded BLOCKED (owner). First run failed typecheck on unused `dirname` — fixed before re-run.
- Required checks not run / blockers: production CDN smoke (M0-08); authorized `changeset publish` / npm; Sponsors account. `format:check` still fails pre-existing (not CI-enforced).
- Commit/PR and remote verification: PR #16 → https://github.com/bogdanmartinescu/aetherstack/pull/16 (base `chore/m0-09-governance`).
- Status: VERIFIED locally; BLOCKED externally — **do not mark M0 or M0-10 DONE**.
- Next smallest action: merge #8→#16 stack; owner deploys CDN per runbook; grant release authority; re-run `pnpm m0-rc-verify`.

### Checkpoint 2026-11-20 — post-merge maintenance (format)

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / maintenance while M0-08 BLOCKED.
- Base and working branch: `main` `030dd2a` → `chore/m0-format-and-ledger-sync`.
- Changes: Prettier across tracked sources; `.prettierignore` excludes `.worktrees` + generated registry artefacts; CI enforces `format:check`; ledger marks M0-01..09 DONE after PR #17.
- Evidence: `pnpm format:check` exit 0; `pnpm typecheck` exit 0; live registry still 404 `DEPLOYMENT_NOT_FOUND`.
- Status: DONE (PR #19 merged). Side effect: REG-001 stale registry artefacts.
- Next: owner M0-08 deploy; do not start M1 until M0 exit gate clears.

### Checkpoint 2026-11-20 — REG-001 stale registry after Prettier

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / REG-001 (release-blocking CI regression).
- Base and working branch: `main` `81fb6c3` → `fix/m0-ci-registry-fonts`.
- Changes: rebuild `apps/registry-public/public/r` from formatted sources; CI build retries for flaky `next/font/google` 502s.
- Evidence: `pnpm --filter @aetherstack/scripts build-registry`; local stale check clean after commit; CI Registry was failing on main.
- Commit/PR: https://github.com/bogdanmartinescu/aetherstack/pull/21
- Status: DONE (PR #21 merged).
- Next: owner CDN still BLOCKED.

### Checkpoint 2026-11-20 — M0-08 deploy workflow + REL-001 publish gate

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-08 readiness + REL-001.
- Base and working branch: `main` `13f4c46` → `chore/m0-08-deploy-and-release-gate`.
- Changes: `deploy-registry.yml` (gated on `ENABLE_REGISTRY_DEPLOY`); `release.yml` publish only on `workflow_dispatch`; runbook Option A + npm note; ledger REL-001.
- Evidence: Release failure log E404 PUT `@aetherstack/*`; npm view ui=0.4.0 vs workspace ahead; live registry still 404.
- Commit/PR: https://github.com/bogdanmartinescu/aetherstack/pull/22
- Status: IN_PROGRESS until PR merges; M0-08/REL-001 remain BLOCKED on owner.
- Next: owner configures Vercel + npm org; enable var; dispatch workflows; smoke; `pnpm m0-rc-verify`.

### Checkpoint 2026-11-20 — docs route gaps (context-menu / code-block)

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-06 follow-up (docs routes).
- Base and working branch: `main` `1a687b9` → `chore/m0-docs-route-gaps`.
- Changes: add `/components/context-menu`; move docs from `code-block-ai` → `code-block` with redirect; sidebar + preview.
- Evidence: `pnpm --filter @aetherstack/docs typecheck` exit 0. CDN still 404; no Vercel CLI/secrets in environment.
- Commit/PR: https://github.com/bogdanmartinescu/aetherstack/pull/24
- Status: IN_PROGRESS until PR merges.
- Next: owner CDN/npm gates unchanged.

### Checkpoint 2026-11-20 — M0-08 deploy attempted (secrets missing)

- Date/time and agent/session: 2026-11-20, Cursor agent session.
- Milestone and task ID: M0 / M0-08.
- Evidence: Variable `ENABLE_REGISTRY_DEPLOY=true` set. Deploy workflow run 44831134934 failed preflight — missing `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`. Live registry still 404.
- Status: BLOCKED on owner Vercel secrets + project/DNS.
- Next: owner creates Vercel project for registry, adds three secrets, Actions → Deploy public registry → Run workflow.

## Phase gate log

Record milestone, all required task IDs, exact suite/results, known limitations, remaining blockers and owner decisions. No milestone marked completed until all applicable requirements are verified. On restart inspect git history and reconcile this file rather than blindly redoing work.

### Phase gate — M0 (partial, 2026-11-20)

- Required tasks M0-01..M0-10: local engineering on `main` via PR #17; M0-08 live deploy BLOCKED; M0-10 external npm/CDN BLOCKED.
- Suite: see `docs/roadmap/audits/m0-10-rc-verification.md` (HEAD at run: `eb3628c`; report regenerated after typecheck fix).
- Milestone exit: **not satisfied** until live `registry.aether-ui.dev` returns 200 for `/r/registry.json` and authorized publish path is verified.

### Checkpoint 2026-11-21 — Cloudflare + CircleCI migration plan

- Milestone: M0 infrastructure pivot (CF-00..CF-07); previous Vercel/CDN instructions are historical.
- Changes: CircleCI validation and manual-gated npm release config; removed GitHub Actions workflow files in PR; added docs/deployment/CLOUDFLARE-CIRCLECI-MIGRATION.md; linked roadmap and README.
- Status: CI migration PREPARED, NOT VERIFIED. CircleCI project connection, pipeline run, Cloudflare worker deployments, domain cutover and npm release have **not** been performed.
- Next: Connect repository to CircleCI, validate config, obtain green PR run, enable CircleCI required check, merge PR; implement CF-01 registry Worker preview and deployment with protected CircleCI context. Never label M0-08 complete until live endpoint tests pass.

### Checkpoint 2026-11-21 — CF-01 Cloudflare registry deployment preparation

- Branch: `feat/cf-01-cloudflare-registry-preview`, based on `ac18373e6306` on `main`.
- Scope: registry Worker Static Assets configuration, Cloudflare `_headers`, local export and remote HTTP smoke checks, manual CircleCI approval and deployment job, owner runbook. Remove obsolete Vercel registry config.
- Acceptance: normal CircleCI verification green; generated output matches manifest, deploy job is gated behind `deploy_registry=true` on `main`, restricted context and manual approval; preview and production HTTP smoke pass when owner has configured the account.
- Current state: PREPARED FOR PR, NOT DEPLOYED. No Cloudflare credentials, domain attachment, Worker version or smoke result has been confirmed. The PR's CI result must be recorded after it completes.
- Owner gate: set `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and `REGISTRY_SMOKE_BASE_URL` in restricted CircleCI context; authorize preview deployment and custom-domain attachment separately. npm organization publishing remains blocked until validated.
- Next: merge after green CI; trigger protected preview pipeline, approve it, verify Cloudflare Worker URL, then attach `registry.aether-ui.dev` and smoke-check production.

### Checkpoint 2026-11-21 — CF-01 registry Worker preview deployed

- Milestone: M0 / CF-00 verified, CF-01 preview deployment operational (production domain still pending).
- Source: PR #29 merged to `main` at `1d227aff020738513cdfc70e33216d69fdcdeb55`.
- Deployment evidence: CircleCI [pipeline #11](https://app.circleci.com/pipelines/gh/bogdanmartinescu/aetherstack/11/details?useNewPipelines=true) ran `verify`, `approve_registry_preview`, and `deploy_registry` after explicit operator approval. The user reported the pipeline green.
- Live preview: [`https://aether-ui-registry.hi-5be.workers.dev/`](https://aether-ui-registry.hi-5be.workers.dev/). The browser rendered the public Aether UI Registry homepage. The deployment workflow includes `node scripts/smoke-registry.mjs` for JSON, CORS, cache-control, `llms.txt`, root, and 404 assertions. These checks were not independently re-run from this documentation session.
- State: **CF-01 preview deployed**, not complete. `registry.aether-ui.dev` Custom Domain not yet verified; published npm CLI installation from the production URL and M0-08 external acceptance remain pending.
- Next: inspect existing DNS records before adding the `registry.aether-ui.dev` Worker Custom Domain; verify TLS, JSON, headers, 404, live CLI installation and rollback. Avoid enabling independent Cloudflare Builds or GitHub Actions.

### Checkpoint 2026-11-21 — Cloudflare Worker Custom Domains observed

- Infrastructure: Cloudflare Workers Static Assets + CircleCI; no Vercel or GitHub Actions deployment path. Operational instructions: [deployment README](../deployment/README.md).
- CF-01: PR #29 merged at `1d227aff`; approved [CircleCI pipeline #11](https://app.circleci.com/pipelines/gh/bogdanmartinescu/aetherstack/11/details?useNewPipelines=true) deployed `aether-ui-registry`; preview homepage loaded, owner confirmed JSON, and Cloudflare DNS showed a Worker mapping for `registry.aether-ui.dev`.
- CF-02: PR #31 merged at `dd9e3c6`; approved [CircleCI pipeline #20](https://app.circleci.com/pipelines/gh/bogdanmartinescu/aetherstack/20/details?useNewPipelines=true) deployed `aether-ui-docs`; Cloudflare's Worker dashboard listed `aether-ui.dev` as a Custom Domain and the production `/components/tooltip/` page rendered in the browser.
- CI: deployment jobs are opt-in (`deploy_registry`/`deploy_docs` default `false`), require passing `verify` and distinct manual approval, use the restricted `aether-cloudflare-deploy` context and Wrangler 4.165.0. The separate npm release gate remains restricted.
- DNS: previous custom-domain attachment error from externally managed A/AAAA/CNAME was resolved by the latest visible dashboard state; the exact DNS changes were not executed or audited in this documentation session. Do not remove unrelated DNS records, especially mail authentication or validation entries.
- Verified observation boundaries: connected browser loaded one production docs page; Cloudflare dashboard displayed the Custom Domain / Worker mapping. Complete independent production smoke output, published CLI clean-install result, Worker version IDs, performance/accessibility, and rollback evidence have **not** been supplied.
- Next actions: record production `node scripts/smoke-registry.mjs https://registry.aether-ui.dev`, `node scripts/smoke-docs.mjs https://aether-ui.dev`, and an actual published CLI install/build; only then re-evaluate M0-08/M0-10. CF-03 demo and CF-04 Studio are not deployed.

### Checkpoint 2026-11-21 — npm release preparation (CLI 0.1.3)

- Branch: `chore/release-cli-0.1.3`, based on `main` at `e345dc6` (PR #33 merged, CircleCI `verify` green).
- Changes: applied the pending Changeset by hand (the Changesets CLI was not runnable in this session): `@aetherstack/cli` 0.1.2 → 0.1.3, changelog entry, Changeset file removed. No other package versions changed.
- Static review (no install/build/test run in this session): all 151 registry items have unique names, AI metadata and existing source files; no source imports lack a declared dependency; CLI and MCP server bundle `@aetherstack/registry-schema` inline. Notes: `icons`, `registry-schema` and `themes` publish raw TypeScript (no build, no `publishConfig`), so consumers need a transpiler; `ui` declares `clsx`, `tailwind-merge` and `date-fns` without importing them.
- Required checks not run here: `verify-npm-packages.mjs --offline/--online`, consumer install, external published-CLI install. CircleCI `verify` on this PR is the first run.
- Status: PREPARED, NOT PUBLISHED. Publishing needs owner approval of `approve_npm_release`.
- Next: merge after green `verify`, run `publish_npm=true` on `main`, then record versions, job URL and an external clean-consumer install.

### Checkpoint 2026-11-21 — docs command and manual-source correction

- Branch: `docs/scoped-cli-and-manual-source`, based on `main` at `8ebb025`.
- Finding: about 156 docs pages, the package READMEs, `docs/components.md` and the `llms.txt` generator told users to run `npx aether-ui ...`, but the CLI is published only as `@aetherstack/cli` (see the npm release runbook). All occurrences now read `npx @aetherstack/cli ...`; the two checked-in `llms.txt` copies were edited to match the generator and should be confirmed by CI's artifact-currency check.
- Finding: 13 component pages (carousel, chart, date-picker, dialog, dropdown-menu, input-group, input-otp, menubar, navigation-menu, resizable, sheet, sidebar, toast) showed truncated "manual install" source. They now use the item's real source from `apps/registry-public/public/r/<name>.json` through the existing static-import module `apps/docs/src/lib/registry-source.ts` (works in client pages; imports of `@aetherstack/utils` are rewritten to `@/lib/utils` for display).
- Added accessibility notes for `model-badge` and `prompt-suggestion`.
- Not verified here: `pnpm build`, lint, typecheck and the docs output check have not run in this session; CircleCI `verify` on the PR is the first run.
- Open: runtime messages in `@aetherstack/cli` and `@aetherstack/mcp-server` still print bare `aether-ui add ...`; changing them needs a package release. Six patterns (filter-toolbar, form-field, metric-card, section-header, settings-section, table-toolbar) have no accessibility notes.

### Checkpoint 2026-11-21 — technical SEO pass (docs and registry sites)

- Branch: `seo/technical-seo-metadata`, based on `main` at `8ebb025`.
- Findings from the live site: 62 pages (57 of them client components, which cannot export metadata) inherited the default title "Aether UI" and one generic description; no canonical, Open Graph, Twitter or JSON-LD data; sitemap URLs lacked the trailing slash the site enforces and carried identical file-mtime `lastmod` values; all seven font families were preloaded on every page; the components index said "65 components" (registry: 78).
- Changes: `apps/docs/src/lib/seo.ts` builds metadata from the registry manifest; one `layout.tsx` per docs route (171) supplies a unique title, description, canonical, Open Graph and Twitter data plus BreadcrumbList JSON-LD; home page gets WebSite and SoftwareSourceCode JSON-LD; `metadataBase`, viewport and theme colour in the root layout; `og.png` and `icon.svg`; sitemap uses canonical trailing-slash URLs without `lastmod`; non-default fonts no longer preload; security headers on both Workers; registry site gets metadata, `robots.txt`, a sitemap and `X-Robots-Tag: noindex` on `/r/*`; `scripts/verify-docs-output.mjs` now fails the build on missing, duplicate or malformed metadata.
- Owner decision needed: `/pricing` advertises paid Pro tiers and prices ($49–$199) for products that do not exist and contradicts the MIT licence. It is set to `noindex` and removed from the sitemap; its body copy is unchanged.
- Not verified here: no install, build or test could run; CircleCI `verify` (including the new metadata assertions against the exported HTML) is the first real check. A Content-Security-Policy was not added because the site relies on inline scripts.

### Checkpoint 2026-12-31 — docs site usability pass

- Branch: `claude/project-thread-h9an52`, based on `main` at `68c0df8`. Requested by the owner; no backlog ID.
- Component fix: Combobox, MultiSelect and CommandPalette options were dimmed and ignored mouse clicks, because cmdk 1.x renders `data-disabled="false"` and `data-[disabled]:` matched it. Regression tests, changeset and regenerated registry items included; needs an npm release to reach package users.
- Docs fixes: current page is highlighted in the sidebar (trailing slash mismatch); phones get search, all sections and theme settings; props tables stack on phones (they were cut off on about 95 pages); index pages gain a filter, the 33 missing AI items and registry-derived counts; new on-this-page and previous/next navigation; install command moved to the top of each page.
- Corrected install commands for breadcrumb, filter-toolbar and settings-section, which named items the registry does not have.
- Evidence: format, typecheck, lint, test, build, `verify-docs-output` (172 routes) and `verify-registry-output` pass locally. A Playwright sweep of all 172 routes at 390px found no page overflow, clipped table or console error.
- Open: select, drawer and combobox pages still show abridged manual-install source.

### Checkpoint 2026-12-31 — light and dark themes, contrast and visual refresh

- Requested by the owner; no backlog ID. Built on PRs 39, 42, 43 and 44.
- Tokens: new light and dark values in `packages/tokens/src/colors.ts`, plus status colours and elevation shadows. Edit colours there and run `pnpm --filter @aetherstack/scripts sync-theme`, which copies them into the six stylesheets. A test fails when a stylesheet is out of date.
- Contrast: tests in `packages/tokens` and `packages/themes` hold text to 4.5:1, and field borders and focus rings to 3:1, for all five presets in both modes.
- Components: hardcoded palette colours replaced by `success`, `warning`, `info` and `destructive`; faded text removed; small controls raised to 24px; Sonner follows dark mode.
- New `/themes` docs page and `themePresets` in `@aetherstack/themes`.
- Rule for new components: use the theme colours only, never a Tailwind palette colour such as `emerald-500`, and never fade text with opacity.

### Checkpoint 2026-12-31 — published CLI clean install (M0-10)

- Branch: `claude/project-thread-wgt982`, based on `main` at `68c0df8`.
- Correction: the "PREPARED, NOT PUBLISHED" status in the 2026-11-21 CLI 0.1.3 checkpoint is superseded. `npm view` shows `@aetherstack/cli@0.1.3` was published 2026-11-21T18:00:45Z, and all 10 public packages on npm match the versions on `main`.
- Method: installed `@aetherstack/cli@0.1.3` from npm in a new Vite React TypeScript app (React 19.3), then ran `init` and `add button dialog data-table`. The registry was `main`'s committed `apps/registry-public/public` served from localhost, because this session's network policy denies `registry.aether-ui.dev`. This is not a production registry test.
- Works: `--version`, `init`, and `add` all exit 0. Imported `button` and `dialog` produced no type errors after installing the listed dependencies.
- Finding 1: `aliases.components` is ignored. All 151 items set `target`, and `resolveTarget` in `packages/cli/src/lib/installer.ts` returns it unchanged, so files land in `components/...` at the project root although `aether.json` says `src/components/ui`.
- Finding 2: `data-table` imports `@aetherstack/ui`, but its declared dependencies omit it, so the printed install command is incomplete and the build fails with TS2307. A scan of import lines found the same class of gap in 12 of 151 items (10 missing `@aetherstack/ui`, 1 `react-dom`, 1 with both `class-variance-authority` and `@radix-ui/react-toggle`). This contradicts the 2026-11-21 static review.
- Finding 3: `npm install @aetherstack/ui` fails with ERESOLVE on React 19 because its peer range is `^18.0.0`. The app built with `--legacy-peer-deps`; runtime behaviour was not tested. Tracked by M1-01.
- Not run: production smoke tests for `registry.aether-ui.dev` and `aether-ui.dev`, and a React 18 clean install outside the existing fixtures.
- Status: M0-08 and M0-10 stay open.
- Next: fix findings 1 and 2 with regression tests, release the CLI with owner approval, then repeat this install against the production registry.

### Checkpoint 2026-12-31 — M1 component gaps, Wave 1: shared foundations

- Branch: `claude/project-thread-o7fcrm`, based on `claude/m1-03-component-fixes` (PR #44).
- Changes: new patterns `data-grid`, `filter-builder` and `bulk-action-bar`, with docs pages, registry entries and tests (registry 151 → 154). Then `number-input`, `time-picker`, `autocomplete`, `tree`, `description-list` and a standalone `breadcrumb` (154 → 160), which completes Wave 1. `data-table` headers sort from the keyboard, `checkbox` has an indeterminate look, and `table` checkbox columns keep their padding in right-to-left layouts.
- Decision: `data-grid` depends only on `@tanstack/react-virtual`. TanStack Table 9 is ESM-only, and `@aetherstack/patterns` also ships CommonJS.
- Next: Wave 2, SaaS, admin and CRM components.

### Checkpoint 2026-12-31 — INT-046 / M0-08 / M0-10

- Live checks passed with Node 26.15.1. `node scripts/smoke-registry.mjs https://registry.aether-ui.dev` reported 151 items. `node scripts/smoke-docs.mjs https://aether-ui.dev` checked nine HTML routes, JS, discovery, redirect and 404.
- Public JSON still differs from main. Live `data-table` omits `@aetherstack/ui`. npm latest metadata shows CLI 0.1.3, UI 0.5.1 (React 18 only, seven missing subpaths) and source entry points for icons 0.0.1, themes 0.0.3 and registry-schema 0.0.2. PRs #40–42 fixed the source. No deployment, release or live clean install in this check.
- #46 integrates main into `43d0daa`. Retained both checkpoint histories and moved Wave 1 links into the shared docs navigation. Corrected the standalone Breadcrumb install command. Registry validation initially failed on the missing `time-slots` dependency. Declared `@aetherstack/utils` and regenerated public files.
- Node 22.24.0 and pnpm 9.1.0. Passed `pnpm install --frozen-lockfile`, `pnpm --filter @aetherstack/scripts validate-registry` (160 public items, existing Pro warnings), `pnpm --filter @aetherstack/scripts build-registry`, `pnpm typecheck` (16 tasks), `node scripts/verify-cli-docs.mjs`, targeted Prettier and a nine-entry navigation/route/manifest check. Included the icons build from #45 so standalone consumer checks can pack the compiled entry point. Check CircleCI on each new head for the full release matrix.
- #46 follow-up at `6e04c80`: `pnpm lint` (4 tasks) and `pnpm test` (18 tasks including dependency builds) passed. Converted the patterns inventory to a Markdown list to preserve line breaks without trailing whitespace.

### Checkpoint 2026-12-31 — INT-046 / PR #45

- Integrated #46 (`072cd6e`) into #45 (`dd52bb0`). Kept the shared docs source imports, sortable header buttons, density options, logical padding, checkbox sizes and indeterminate icon. Preserved both toggle-group dependencies and regenerated the public registry from source.
- Added axe examples for Breadcrumb, Bulk Action Bar, Data Grid and Filter Builder. Passed `pnpm install --frozen-lockfile`, `pnpm --filter @aetherstack/scripts validate-registry` (160 public items), `pnpm --filter @aetherstack/scripts build-registry`, `pnpm --filter @aetherstack/patterns test` (341 tests, including 44 accessibility suite cases) and `pnpm typecheck` (16 tasks). Full CI is required on the updated PR.

### Checkpoint 2026-12-31 — INT-046 / PR #47

- Integrated #45 (`d4ce03a`) into #47 (`51b3195`). The review order is #46 against main, #45 against #46, then #47 against #45. Retarget each child to main after the owner merges its parent with a merge commit.
- Retained LoadingState size variants and status text, Stepper actions and screen-reader labels, and all four new pattern examples. Added UI axe examples for Autocomplete, Description List, Number Input, Time Picker and Tree.
- `pnpm --filter @aetherstack/scripts validate-registry` and `pnpm --filter @aetherstack/scripts build-registry` passed. The generated registry matches #45 byte for byte. All 160 JSON items match the aggregate manifest. All relative file links in the changed Markdown guides resolve.
- `pnpm --filter @aetherstack/ui test` initially passed 575 of 580 tests, including all 84 accessibility suite cases. Four carousel cases needed the new Embla snap methods in the test double. The chart test now checks the visible tooltip value after keyboard navigation independently of font styling. `pnpm --filter @aetherstack/ui test -- display.test.tsx navigation.test.tsx` passed all 46 cases after the fixes.
- Check the latest CircleCI verify job on each PR before merging. Deployment and published CLI verification remain separate M0 gates.

### Checkpoint 2026-12-31 — INT-046 integration checks

- GitHub reported all three PRs mergeable after pushes to #46 (`072cd6e`), #45 (`d4ce03a`) and #47 (`a52d477`). Each base is an ancestor of its child. `git diff --check` passed for all three ranges. No changes were pushed to main.
- At `a52d477`, Node 22.24.0 and pnpm 9.1.0, `pnpm typecheck` (16 tasks), `pnpm lint` (4), `pnpm test` (5,690 tests across 11 packages) and `pnpm build` (14 tasks) passed. The first `pnpm format:check` overlapped the Next.js build and flagged its generated semicolon in `next-env.d.ts`. After restoring the generated files to their committed formatting the full check passed.
- Passed `node scripts/verify-registry-output.mjs` (160 items), `node scripts/verify-docs-output.mjs` (181 routes), `node scripts/verify-cli-docs.mjs` and `node scripts/verify-npm-packages.mjs --offline` (10 tarballs).
- INT-047 (IN_PROGRESS) on `fix/int-046-complete-stack`. Pulling main at `7241ed7` showed #45 and #46 landed, but #47 was merged separately into the theme branch at `b26e2ba`. Its tree matches the tested `a52d477`. Integrate that branch with main and refresh HANDOFF.md.
- M0-10-CLI-01 (IN_PROGRESS). All four `pnpm consumer-install` framework fixtures passed. The CLI wrote `src/components/ui/button.tsx` as configured but the test still asserted the old root path. Update `tooling/scripts/src/consumer-install.ts` to require the configured path and reject a duplicate at the old location. Repeat the full matrix without changing CLI behaviour.
- INT-047 and M0-10-CLI-01 — VERIFIED locally. The rerun of `pnpm consumer-install` passed Next 14 and Vite 5 with React 18/Tailwind 3, Next 16 and Vite 8 with React 19/Tailwind 4, and packed CLI installation from a local registry. Button landed in `src/components/ui` with no duplicate at the old location. Also passed `pnpm --filter @aetherstack/scripts typecheck`, `pnpm --filter @aetherstack/scripts test` (176 tests), targeted Prettier, relative Markdown links and `git diff --check`. Registry regeneration left no diff.
- Next gate is CircleCI on the follow-up branch and owner review against main. M0-08 and M0-10 remain open pending the release and production checks above.

### Checkpoint 2026-12-31 — LIB-001 / LIB-002 (IN_PROGRESS)

- Owner requested a library-wide review and polish including registry, MCP, blocks, charts, landing and commerce. Work on `feat/library-review-commerce` based on PR #48 (`c999aa9`). M0 production acceptance remains open. This public work brings selected Wave 4 and 5 components forward without opening payment or release work.
- LIB-001 covers registry metadata, MCP discovery and installation guidance. Baseline 160 items, 46 generic descriptions. Require meaningful search results, scoped CLI examples, invalid input handling, generated artifact parity and stdio tests.
- LIB-002 covers shared docs controls, responsive previews, app homepage, charts, marketing and commerce blocks. Update source, exports, docs, registry, changesets, interaction and axe cases together. Check theme, keyboard, small screens, production output and clean installs. Record remaining manual coverage separately.
- PR #48 at `c999aa9` passed [CircleCI verify 116](https://app.circleci.com/workflow/ad935955-be3f-4f27-8132-78ae04e6b8d5/job/0c5aeb8e-b5f6-4abe-a64f-8fc8fcbd7c92), including the previously failing CLI path assertion.
- LIB-001 VERIFIED locally. Two new regression checks failed before implementation. Replaced 46 generic descriptions and intents with purpose statements from the corresponding guides. Removed a repeated dependencies key on time-slots. Scoped CLI commands, multi-term search, empty matches, duplicate names and registry URL redaction covered. Passed `pnpm --filter @aetherstack/scripts validate-registry`, `pnpm --filter @aetherstack/scripts build-registry`, `pnpm --filter @aetherstack/mcp-server typecheck` and `pnpm --filter @aetherstack/mcp-server test` (27 tests including stdio and pack).
- LIB-002 browser baseline. The first local build passed the output checks but the rendered examples exposed additional issues. LIB-002-A11Y covers eight findings in the initial catalog scan plus the Compare Output mobile scroll region. LIB-002-SSR covers React hydration error 418 in the Notification Center when the browser clock had advanced relative to the build. Require the full browser scan and an SSR test with a one-day offset. The new server-rendering test passed in the 21-case settings suite. See the [review and reproduction steps](audits/library-review.md).
- LIB-002 distribution checks. Added assertions to the Next server-rendered HTML fixture for the marketing blocks, order summary and horizontal bars. The Vite fixture checks the sparkline text equivalent and price updates from the variant picker on a product card. The initial local matrix passed, including the expanded Vite tests and the configured CLI output path. Rerun the complete matrix for the final packed sources and updated Next fixture.
- LIB-002-A11Y and LIB-002-SSR VERIFIED locally. The repeat Chrome check passed 332 preview cases across all 166 entries (390 px light and 1366 px dark), including axe WCAG 2.0/2.1 A/AA tags, no horizontal overflow and no page exceptions. Landing widths 320, 390, 768, 1024 and 1440 px, keyboard tabs, reporting periods, local cart, chat loading, manual copy fallback, RTL, narrow and reset passed. Manual assistive-technology and every-state review remain open.
- LIB-002 final source checks passed `pnpm typecheck`, `pnpm lint`, `pnpm test` (5,717), `pnpm build`, registry validation and regeneration, `node scripts/verify-registry-output.mjs` (166 items), `node scripts/verify-docs-output.mjs` (187 routes and 166 guides with previews and scoped commands), `node scripts/verify-cli-docs.mjs` and `node scripts/verify-npm-packages.mjs --offline` (10 tarballs). Existing cross-registry warnings on the two Pro entries remain outside public scope.
- LIB-001 and LIB-002 VERIFIED locally. The final `pnpm consumer-install` passed both Next HTML checks (Next 14 / React 18 / Tailwind 3 and Next 16 / React 19 / Tailwind 4), both Vite interaction suites (Vite 5 and 8, six tests each) and the packed CLI smoke test. All 166 per-item descriptions and intents are present. The packaged MCP manifest matches the canonical file byte for byte. `pnpm format:check`, relative Markdown links and `git diff --check` passed. Next gate is remote verification and owner review after #48. No release, production deployment or change to M0 acceptance.

### LIB-003 · Responsive coverage and design variants · VERIFIED

- Resume PR #49 at `14dd73a` with 166 items, 332 preview checks, two compact charts, 12 accents and 5,717 tests. The owner requested broader resolution testing, variants, charts, accent colors, landing improvements and another MCP and registry review.
- Exercise all registered previews from small phones to UHD and around the responsive breakpoints in `scripts/check-library-previews.cjs`. Record and correct regressions in the component or demo that owns them. Preserve the existing axe checks. Review the library and landing at actual viewport sizes.
- Add documented chart and block options and contrast-tested colors in UI, blocks, themes and docs. Review discovery, composition, generated public artifacts and MCP stdio behavior. Require regenerated metadata, release-policy checks and packed installs. M0 production acceptance remains open.
- GitHub and local fetch confirm #48 merged at `85ae6fb`, with no tree changes from `c999aa9`. CircleCI job 117 passed the original #49 revision `14dd73a`. Track the new revision separately.
- The baseline expanded Chrome run found three overflowing previews at 320 pixels. The first adjustment exposed a fourth in Carousel. See the [audit](audits/library-review.md) for reproduction. Registry validation identified two stale composition links. A new compile check reproduced seven starter diagnostics across the dashboard, settings and users table. All five CLI and MCP templates now typecheck against the built declarations.

- Local checks passed for LIB-003. `pnpm typecheck`, `pnpm lint`, `pnpm test` (7,010 including 29 MCP), `pnpm build`, public registry validate and build (166 distinct names, 211 composition references), `node scripts/verify-registry-output.mjs`, `node scripts/verify-docs-output.mjs` (187 routes), `node scripts/verify-cli-docs.mjs` and `node scripts/verify-npm-packages.mjs --offline` (10 tarballs). The MCP bundled manifest matches the source. Existing Pro cross-registry warnings remain.
- The corrected static export passed `node scripts/check-library-previews.cjs` in Chrome with reduced motion. All 166 guides passed at 22 sizes (3,652 checks), including the four corrected 320-pixel examples. The two axe sizes covered 166 defaults and four extra examples each (340 scans). Landing layout, sales views, cart, accent persistence and reset, keyboard navigation, chat, clipboard fallback and preview control checks passed. This is representative coverage. Other engines and manual assistive technology remain unverified.
- `pnpm consumer-install` passed the Next 14 and 16 builds and HTML checks, Vite 5 and 8 builds and interactions (seven tests each), and the packed CLI install. `pnpm format:check`, modified Markdown link checks and `git diff --check` passed. npm warned that Recharts 2.15.4 is deprecated. Assess v3 separately for compatibility with the current chart API and React 18. Verify the new CircleCI revision on PR #49 before merge. No publication or deployment in this task.

### LIB-004 · Restore the former homepage and highlight code · VERIFIED

- Owner request on PR #49 at `314bffd`. Restore the homepage from the comparison's Before view at `14dd73a` with its analytics, store and chat tabs. Preserve library and registry work. Polish the layout and place color selection outside the hero.
- Update the docs homepage, demo and code examples. Require light and dark syntax colors for TSX, JSON and shell, readable plain text fallback, accurate copied text, mobile overflow checks, keyboard focus, docs build and browser evidence.

### LIB-005 · Homepage colors and pricing tables · VERIFIED

- Owner requested visible accent choices on the restored homepage and reusable pricing table elements. Keep the restored headline, checklist and analytics demo. Add a subscription plan table with billing periods and a usage rate table with explicit volume boundaries. Show illustrative data, no actual offers or checkout.
- Extend blocks, docs guides, public registry metadata and fixtures. Verify keyboard interaction, tier boundaries, missing or invalid values, responsive previews, MCP discovery and packed consumers. LIB-004 found static guide verification assumes unstyled install commands. Check exact visible command content including commands split across syntax spans.

- LIB-004 and LIB-005 integration. The docs-only Prism dependency colors TSX, JSON, CSS and common shell commands. Static verification now compares exact code text across markup. Mobile examples wrap and copy without line numbers. Homepage checks found mismatches between accessible and visible names on Search and All colors. Corrected both and reran the focused axe checks in both themes. All 20 internal landing destinations resolved. The plan link now includes the period and readable spacing. Accessibility inventory contains all 42 blocks.
- Passed `pnpm typecheck`, `pnpm lint`, `pnpm test` (7,030 including 227 block tests), `pnpm build`, registry validation and generation (168 items), exported registry and docs checks (189 routes), starter and CLI checks and offline verification of 10 tarballs. Reran docs typecheck, lint, build and export checks after the phone and label fixes. MCP stdio tests verify discovery of both tables. Warnings for existing Pro references remain outside this public work.
- The final Chrome run of `scripts/check-library-previews.cjs` passed 3,696 preview combinations (168 × 22) and 344 axe scans across the default previews and four variations, plus the focused homepage checks. See [the audit](audits/library-review.md). `pnpm format:check` and `git diff --check` passed. No commercial terms or live payment flow were introduced.
- `pnpm consumer-install` passed both Next HTML checks, Vite 5 and 8 (eight interaction tests each, including both pricing exports), and the packed CLI smoke test. The bundled MCP manifest matched the source byte for byte. CircleCI passed `314bffd`. Check the next PR #49 revision separately. No release or production deployment.

### LIB-006 · Homepage and component deployment review · VERIFIED (local)

- Review PR #49 at `005116e` against `main` at `85ae6fb`. GitHub reports CircleCI verify passing and the PR mergeable. Scope covers the landing page, component and block examples, exported docs, registry parity and approval-gated Cloudflare delivery.
- Check browser behavior, built assets, live baseline drift and both Worker configurations. Require pinned Wrangler dry runs, local route and header checks, catalog coverage, and a recorded deploy and rollback path. No merge, live upload or package release.
- Reproduced 12 broken preview links, duplicate `nosniff` on 170 local responses and a strict TypeScript failure in copied Feature Tabs with UI 0.5.1. Fixed all three and switched the eight new guides to CLI source imports. CLI 0.1.3 installed these blocks and the chart module from the local Worker. The copied sources and 11 rendered examples compiled with strict TypeScript. See [the review](audits/library-review.md#deployment-review--lib-006).
- Passed public registry validation and generation, `pnpm build`, `pnpm typecheck`, `pnpm lint`, `pnpm test` (7,030), 189 docs routes and all 168 registry entries, starter and CLI checks, ten offline tarball checks and `node --test scripts/deployed-build.test.mjs` (2). The existing Pro reference warnings are outside this public deploy.
- Both Wrangler 4.165.0 dry runs passed. All 493 local Worker requests, both smoke checks against local responses and focused light and dark axe checks passed. Health checks passed for both Workers on the custom domains and workers.dev. The new build checks rejected the older live site and 151-item registry as expected. No production changes.
- The initial 22-size Chrome sweep found a signup link issue at both axe widths. Added visible underlines and regression assertions for both links. Rebuilt and verified keyboard activation, expanded help, computed underlines and axe at 320, 390 and 1366 pixels. The final published-CLI consumer also compiled login and signup. Independently installed the final blocks tarball offline and server-rendered SignupBlock and all three Feature Tabs variants in React 18.
- Excluded local Wrangler temporary bundles from Git and Prettier after the first format check reported six generated files. `pnpm format:check` passed. All 169 registry JSON files match the Worker export byte for byte.
- Final `scripts/check-library-previews.cjs` passed the landing, demo authentication and preview flows, 3,696 combinations (168 previews × 22 sizes) and 344 automated axe checks. Chrome with reduced motion only. Other engines and manual screen-reader testing remain open.
- `pnpm consumer-install` passed Next 14/16, Vite 5/8 (eight tests each) and packed CLI installation. That matrix packed the blocks before the final link underline adjustment, which was covered by the separate final tarball, CLI and browser checks. Staged registry regeneration produced no diff. `git diff --check` passed.
- Wait for CI on the new PR #49 revision before merge. The owner can then approve the registry rollout, verify its files on the canonical domain and approve docs at the same revision. Record both Worker versions and keep the previous versions available for rollback. See [the runbook](../deployment/README.md). Live acceptance and versioned npm exports remain open.

### LIB-007 · PR #49 production rollout

- **DONE** for the authorized deployment. Production verification identified two follow-ups, LIB-008 and LIB-009.
- Owner authorized the merge, registry and documentation deployments and production verification. PR #49 passed [CircleCI](https://app.circleci.com/workflow/b14055ee-7794-4ffb-af77-fab6b1ba84b3/job/73d82f2e-8f1f-404a-832f-aee32d660f4e) at `503eef9` and squash-merged as `9852615` on 2026-12-31 UTC. The trees matched. `node scripts/list-unpublished-packages.mjs` confirmed all ten versions were already published.
- Evidence goes in HANDOFF.md, this record and the deployment runbooks. Require separate main pipelines, a green verify before each approval, a match for the public registry before approving the docs, canonical and workers.dev smoke, CLI installation and live browser checks. No new package versions or DNS changes.
- Wrangler reported the pre-release versions at 100% traffic. Registry `e1451547-7e8d-4ea1-adfc-a58194f0c28b` and docs `a913daf9-73e3-4af7-a4d2-400ff8f705f6` are the rollback targets.
- [Main #102](https://app.circleci.com/pipelines/gh/bogdanmartinescu/aetherstack/102/details) and the verification jobs for [#103](https://app.circleci.com/pipelines/gh/bogdanmartinescu/aetherstack/103/details) and [#104](https://app.circleci.com/pipelines/gh/bogdanmartinescu/aetherstack/104/details) passed. No version bump, DNS change or npm release.
- 22:23:36 UTC on 2026-12-31. The [first registry job](https://app.circleci.com/workflow/c5c0fe45-7027-4111-abd7-fc38f19a3f65/job/59f87bb0-8472-4da0-af62-8236a3df674f) deployed `e13b7d09-5c12-41fa-bf7f-889d8d78a1a2` and immediately detected stale Data Table source without the UI dependency. Strict smoke subsequently passed on both hosts. All 169 canonical JSON files matched. The docs hold was approved separately while the registry check was being investigated.
- 22:26:16 UTC. [Docs #104](https://app.circleci.com/workflow/f8bcde1f-2ecd-4ec1-a541-778672e2bff8/job/f7e9cc71-9677-489a-9945-5553b621675e) passed. Wrangler reported 100% traffic on `41e53b55-9f1e-48af-9091-882564ad4434`. Both smoke tests passed. The 189 canonical routes shared preview build ID `_AMULkaBCoLDnI5GEuvHB` and matched local titles, descriptions and canonical links. Checked all 168 guide previews and commands, 120 linked JS/CSS assets, 188 sitemap URLs, discovery, social image, redirect, robots and 404 handling.
- 22:28:01 UTC. [Registry #103 retry](https://app.circleci.com/workflow/754ca95c-4993-4d22-80ff-6da7b9b8f7d2/job/214dcc3f-b05b-4e75-a1ec-c04531b24d18) passed at the same commit, with 100% traffic on `7ed90470-ab37-4d7c-b922-bc9807316257`. Rechecked both hostnames with `scripts/smoke-registry.mjs --expect-build` against the matching export. Zod validated 168 entries. All 169 canonical JSON files matched the release again, with CORS, cache and indexing headers checked. Both pre-release versions are recorded above. No rollback performed.
- M0-08. CLI 0.1.3 ran init, list, dry-run and add against the canonical registry in a clean React 18.3.1 consumer configured for `components/ui`. Button, Dialog, Data Table, Chart, Login, Signup and eight new blocks matched the source files. Strict TypeScript compilation and a server-render test passed. Compiled all 11 usage and variation examples extracted from the eight new block guides on production.
- Chrome with reduced motion on the canonical domain passed landing and pricing checks, accent selection, copy, demo form validation and preview controls. The 168 guides passed 3,696 layout checks across 22 sizes and 344 automated axe checks. The full browser command exited nonzero on one additional page error, recorded as LIB-009. Other engines, manual screen readers and a controlled rollback rehearsal remain open.
- LIB-008. The optional CLI editor schema at `https://registry.aether-ui.dev/schema.json` returned 404 before and after deployment. CLI installs still worked.
- LIB-009. At 22:32 UTC on December 31 the static Calendar guide rendered December 2026. Chrome in Bucharest and Auckland rendered January 2027 on hydration and reported React error 418. New York and UTC matched the export. Month navigation worked in all four cases.
- The [M0-10 report](audits/m0-10-rc-verification.md) from `pnpm m0-rc-verify` started at `9852615` records ten passes. Registry freshness, typecheck, lint, 7,030 workspace tests, package builds, consumer installs, formatting and live registry availability passed. Fresh installs covered Next 14/16, Vite 5/8 and the packed CLI. The final formatting pass included follow-up work. The separate npm publication gate remains blocked. Both public domains and both workers.dev hosts passed smoke checks again after rollout.

### LIB-008 · CLI editor schema

- **VERIFIED** locally. Added the missing static configuration schema and headers in the private registry app. The export check reproduced the missing file on the original build. The strict deployment smoke now compares the served schema with the local export and verifies headers. The CLI and registry manifest are unchanged.
- Registry app build, typecheck, lint, `node scripts/verify-registry-output.mjs`, 74 CLI tests and two deployed-build tests passed. Ajv validated the Draft 7 schema and 29 inputs including the CLI-generated project, omitted settings, nested aliases, invalid URLs, absolute paths and traversal. Local Wrangler returned 200 with CORS, cache and noindex headers. Strict smoke against loopback and Wrangler dry-run passed. Pending separate approval and live verification.

### LIB-009 · Calendar guide hydration

- The Calendar guide uses a fixed local example date for the preview and code samples. The reusable Calendar is unchanged. The browser test sets the clock to January 2031 and checks navigation from the sample month into June. Production recheck requires a separately approved release.
- The docs build, typecheck, lint, `node scripts/verify-docs-output.mjs` and strict local Worker smoke passed. At the same instant that failed on production, Chrome in UTC, Bucharest, New York and Auckland kept the May 2026 grid through hydration and advanced a month without errors.
- **VERIFIED** locally. The complete `scripts/check-library-previews.cjs` rerun on the local Worker passed all 168 previews at 22 sizes, 344 axe checks, landing and preview controls, the new clock regression test and demo form flows. No page errors were reported.
