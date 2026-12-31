# Handoff

Start here if you are new to this repository, whether you are a developer or an AI session. It says where
things stand, what was decided and what comes next, and links to the documents that hold the detail.

**Last updated:** 2026-12-31. The section [Right now](#right-now) goes out of date fastest. See
[Keeping this file current](#keeping-this-file-current).

## The project in one minute

Aetherstack is the monorepo for **Aether UI**, an open-code design system: React components that people
install from npm, or copy into their project with a CLI from a public registry. The items carry metadata so AI
tools can find and use them. The goal is a professional library for building many kinds of platform.

- Docs: https://aether-ui.dev
- Registry: https://registry.aether-ui.dev
- npm: [`@aetherstack/*`](https://www.npmjs.com/org/aetherstack); the CLI is `npx @aetherstack/cli`

## Right now

**M0 is still open.** On 2026-12-31, `main` reached `85ae6fb` with **160 registry items**.
Production last served 151. See the [execution state](docs/roadmap/execution-state.md) for the checks.

### Integration status

- PRs #39–42 landed on main. #37 closed without merging.
- [#46](https://github.com/bogdanmartinescu/aetherstack/pull/46) brought Wave 1, Tailwind 4 (#43),
  the audit fixes (#44) and the theme work from [#45](https://github.com/bogdanmartinescu/aetherstack/pull/45)
  into main. There are nine new registry entries.
- [#47](https://github.com/bogdanmartinescu/aetherstack/pull/47) merged into the theme branch
  after #45 had landed. Its tests and docs are missing from `7241ed7`. The follow-up branch
  `fix/int-046-complete-stack` includes those changes and corrects the packed CLI test to check
  the configured output path. [PR #48](https://github.com/bogdanmartinescu/aetherstack/pull/48)
  merged into main as `85ae6fb` after passing [CircleCI verify 116](https://app.circleci.com/workflow/ad935955-be3f-4f27-8132-78ae04e6b8d5/job/0c5aeb8e-b5f6-4abe-a64f-8fc8fcbd7c92) at `c999aa9`.
- [PR #49](https://github.com/bogdanmartinescu/aetherstack/pull/49) on `feat/library-review-commerce`
  builds on #48. CircleCI passed at `005116e` before the LIB-006 deployment review.
  The branch manifest has **168 items** across
  83 primitives, 43 patterns and 42 blocks. See the [library review](docs/roadmap/audits/library-review.md)
  for MCP discovery, the new charts, landing and commerce examples, preview controls and verification.
  LIB-004 restores the homepage layout from `14dd73a` with accent controls in the hero.
  Syntax highlighting uses Prism in the docs app. LIB-005 adds Plan Pricing Table and Usage
  Pricing Table with sample prices. The tables display offers supplied by the host.
- LIB-006 fixes broken dashboard and auth preview links, registry response headers and
  Feature Tabs compatibility with the published UI package. All eight new guides use local
  imports from CLI output. Check the latest CircleCI revision before merging.
  After owner approval, [deploy the registry first](docs/deployment/README.md)
  and confirm the 168-item manifest and new source files before deploying the docs at the
  same revision. The Worker preview and custom domain serve the same deployment.
  No version bumps, production upload or npm publication were made.

Navigation now lives in `apps/docs/src/lib/docs-nav.ts`. Preserve the Wave 1 examples in the
accessibility suites. Resolve registry changes in source and run `build-registry` to regenerate the public files.

### Only the owner can do these

- Merge pull requests, and approve any npm release.
- Add npm trusted publishers just before the first automatic release. Each one expires after two days if unused, and
  npm plans to restrict the current token method around January 2027. Steps are in the
  [release runbook](docs/deployment/NPM-RELEASE-RUNBOOK.md).
- Decide what a paid tier would contain. The `/pricing` page describes products that don't exist, and is hidden from
  search engines until this is settled.

### Release checks still open

- Both production smoke scripts passed on 2026-12-31. The live registry still has 151 entries and
  `data-table` lacks the `@aetherstack/ui` dependency present on main. After approved deployments,
  rerun both smoke scripts and compare the deployed manifest and item dependencies with the release.
- The latest npm CLI is 0.1.3. UI 0.5.1 still declares React 18 only and lacks seven subpaths.
  Icons, themes and registry-schema still point to TypeScript. The fixes on main need a version bump.
- After an approved release, install the published CLI in a clean app against the live registry.
  Check the configured directory, dependencies and build for Button, Dialog and Data Table.
  Record results in M0-08 and M0-10, then run `pnpm m0-rc-verify` before closing M0.

## Decisions already made

| Decision                                                                               | Why, or where                                                                                    |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Build out the product before a public launch or paid tier: finish M0, then M1 in order | Owner, 2026-12-31                                                                                |
| Build shared components first, then the rest of the plan below                         | Owner, 2026-12-31                                                                                |
| Merging a version bump to `main` publishes to npm                                      | Owner, 2026-12-31; enabled by PR #42                                                             |
| Theme and component polish stays together in PR 45                                     | Owner, 2026-12-31                                                                                |
| CircleCI is the only CI, and Cloudflare Workers host both sites                        | [Deployment guide](docs/deployment/README.md)                                                    |
| Data Grid uses only TanStack Virtual                                                   | TanStack Table 9 is ESM-only, and `patterns` also ships CommonJS                                 |
| Support React 18 and 19, and Tailwind CSS 3 and 4                                      | [Versions](docs/architecture/supported-versions.md), [Tailwind](docs/architecture/tailwind-4.md) |

## Working in the repository

```bash
pnpm install
pnpm --filter @aetherstack/docs dev    # docs on localhost:3000
pnpm format:check && pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

Code is layered: `tokens`, then `ui`, `patterns` and `blocks`. A layer may import only from the ones before it. The
[README](README.md#repository-structure) lists every package and app.

**To add a component:**

1. Add the source and tests to the right layer, and export it.
2. Add its entry to `registry/public/registry.json`, with a real description and the `ai` block.
3. Add a docs page.
4. Run `pnpm --filter @aetherstack/scripts validate-registry`, then `build-registry`.
5. Add a changeset with `pnpm changeset`.
6. Run `pnpm consumer-install`, which installs the packages in new projects.

**Rules that are easy to miss:**

- Use theme colours only (`primary`, `success`, `muted-foreground`), never palette colours such as `emerald-500`,
  and never fade text with opacity.
- Avoid `dark:` classes in shared components, because a consumer can't override them.
- Edit colours only in `packages/tokens/src/colors.ts`, then run
  `pnpm --filter @aetherstack/scripts sync-theme` and `build-registry`.
- Components must work by keyboard, on phones, in right-to-left languages and with reduced motion.
- Never edit generated files in `apps/registry-public/public` by hand.

The full rules are in the [engineering standards](docs/architecture/engineering-standards.md) and
[contributing guide](CONTRIBUTING.md). AI sessions must also follow [AGENTS.md](AGENTS.md).

## Component plan

71 new components in seven waves, from 151 to 222. Each wave is its own set of pull requests.

| Wave                           | Milestone | Count | Components                                                                                                                                                                                                                                                                   |
| ------------------------------ | --------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Shared foundations (PR 46)  | M1        | 9     | Data Grid, Filter Builder, Bulk Action Bar, Number Input, Time Picker, Autocomplete, Tree, Description List, Breadcrumb                                                                                                                                                      |
| 2. SaaS, admin and CRM         | M1        | 12    | Account Recovery, Two-Factor Setup, Permission Matrix, Audit Log, API Keys, Invoice History, Record Detail, File Browser, Comment Thread, Plan Picker, Connected Apps, Active Sessions                                                                                       |
| 3. AI apps                     | M1        | 10    | Inline Citation, Agent Plan, Approval Request, Questionnaire, Diff Viewer, Terminal Output, Subagent Run, Checkpoint, Output Panel, Knowledge Sources                                                                                                                        |
| 4. Landing pages               | M1        | 17    | Section, Announcement Bar, Device Frame, Background Pattern, Marquee, Bento Grid, Feature Tabs, How It Works, Integrations Section, Comparison Section, Case Study Section, Video Dialog, Price Calculator, Newsletter Section, Team Section, Contact Section, Cookie Banner |
| 5. Online stores               | M2        | 14    | Store Header, Category Grid, Price, Rating, Product Card, Product Gallery, Variant Picker, Facet Filter, Product Reviews, Cart Drawer, Order Summary, Checkout Form, Order History, Shipment Tracker                                                                         |
| 6. Booking                     | M2        | 4     | Event Calendar, Availability Editor, Booking Flow, Time Zone Select                                                                                                                                                                                                          |
| 7. Content and developer sites | M2        | 5     | Article Layout, Blog Index, Table of Contents, Docs Layout, Log Viewer                                                                                                                                                                                                       |

The owner brought six entries forward for this review. Announcement Bar, Feature Tabs and How It
Works belong to Wave 4. Product Card, Variant Picker and Order Summary belong to Wave 5. Count each
once toward the 222 target. The two compact charts extend the existing chart item. With these changes
56 entries remain, including 14 landing and 11 store entries.

Wave 4 also gives the existing landing blocks more layouts: hero, navigation, features, pricing, testimonials,
logos, stats, call to action, FAQ and footer.

Payment fields in Wave 5 stay an empty slot for a payment provider, so the library never handles card details.

## What comes next

1. Review #48 first. Then confirm the library review diff against main and verify CircleCI before merging.
2. Complete the approved deployments, npm release and M0 verification above.
3. Build Wave 2, then Waves 3 and 4.
4. Continue M1 in the [backlog](docs/roadmap/platform-backlog.md), starting with M1-04.

## Where the detail lives

| Question                                    | Document                                                                   |
| ------------------------------------------- | -------------------------------------------------------------------------- |
| What is the goal, and in what order?        | [GOAL.md](GOAL.md), [ROADMAP.md](ROADMAP.md)                               |
| What are the tasks and acceptance criteria? | [Backlog](docs/roadmap/platform-backlog.md)                                |
| What was done, and what is the evidence?    | [Execution state](docs/roadmap/execution-state.md), newest checkpoint last |
| How do releases and deployments work?       | [docs/deployment](docs/deployment/README.md)                               |
| What must pass before a release?            | [Quality and release](docs/roadmap/quality-and-release.md)                 |

## Keeping this file current

Update it when a pull request merges or opens, the owner decides something, or a wave finishes. Change the date at
the top and edit the lines in place. Put evidence and history in the execution state, not here.

These show the current state:

```bash
gh api 'repos/bogdanmartinescu/aetherstack/pulls?state=open' --jq '.[] | [.number, .base.ref, .title] | @tsv'
jq '.items | length' registry/public/registry.json
tail -40 docs/roadmap/execution-state.md
```
