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

The active milestone is **M0** (a working public release), with **M1** (compatibility and component gaps)
well under way in open pull requests. `main` is at `51d25ec` and has 151 registry items. PR 46 brings it to 160.

### Open pull requests

| PR                                                            | What it does                                                  | Built on     | State                 |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------ | --------------------- |
| [37](https://github.com/bogdanmartinescu/aetherstack/pull/37) | Code colours in the docs                                      | `main`       | Ready                 |
| [39](https://github.com/bogdanmartinescu/aetherstack/pull/39) | Docs navigation, phone layout, component pages                | `main`       | Ready                 |
| [40](https://github.com/bogdanmartinescu/aetherstack/pull/40) | CLI installs into the configured folder, with all packages    | `main`       | Ready                 |
| [41](https://github.com/bogdanmartinescu/aetherstack/pull/41) | React 19 and Server Components                                | `main`       | Ready                 |
| [42](https://github.com/bogdanmartinescu/aetherstack/pull/42) | Automatic npm publishing, and fixes for broken packages       | `main`       | Ready                 |
| [43](https://github.com/bogdanmartinescu/aetherstack/pull/43) | Tailwind CSS 4 beside Tailwind CSS 3                          | 41           | Ready                 |
| [44](https://github.com/bogdanmartinescu/aetherstack/pull/44) | The six most serious component audit findings                 | 43           | Ready                 |
| [46](https://github.com/bogdanmartinescu/aetherstack/pull/46) | Nine new components (Wave 1 of the plan), and this file       | 44           | Ready                 |
| [45](https://github.com/bogdanmartinescu/aetherstack/pull/45) | Light and dark themes, accent colours, component polish       | 39, 41 to 44 | Still being worked on |
| no PR yet                                                     | Tests for every component, on branch `claude/component-tests` | 45           | Still being worked on |

### Merge order

1. **40 and 42**, at any time. They don't conflict with the others.
2. **41, 43, 44, 46**, in that order. Each is built on the one before, so change the next one's base to `main`
   after each merge.
3. **39**, then **37**.
4. **45**, then the component tests.

Use merge commits, as the repository has done so far. Squashing a pull request that others are built on makes the
later ones conflict.

Conflicts to expect:

- **39 after 44 or 46:** generated registry files, plus `docs-sidebar.tsx` and `execution-state.md` with 46.
- **37 after 39:** `doc-tabs.tsx` and `landing/install-command.tsx`. Keep the layout from 39 and the
  `HighlightedCode` component from 37.
- **45 after 46:** `checkbox.tsx`, `table.tsx`, `data-table.tsx`, `docs-sidebar.tsx`, `registry-source.ts` and
  `execution-state.md`. Keep the behaviour from both and the visual styles from 45.
- **Any file under `apps/registry-public/public`:** don't merge it by hand. Resolve the sources, then run
  `build-registry`.
- **Component tests after 46:** its accessibility tests fail until each new component has an example there.

### Only the owner can do these

- Merge pull requests, and approve any npm release.
- Add npm trusted publishers just before the first automatic release. Each one expires after two days if unused, and
  npm plans to restrict the current token method around January 2027. Steps are in the
  [release runbook](docs/deployment/NPM-RELEASE-RUNBOOK.md), once 42 merges.
- Decide what a paid tier would contain. The `/pricing` page describes products that don't exist, and is hidden from
  search engines until this is settled.

### Known problems

- The npm versions live today have faults that 42 fixes, but only after the next release: `icons`, `themes` and
  `registry-schema` can't be imported by Node, and seven `ui` component paths are missing.
- M0-08 and M0-10 stay open until someone runs `scripts/smoke-registry.mjs` and `scripts/smoke-docs.mjs` against the
  live sites and installs with the published CLI. Cloud sessions couldn't reach those sites.

## Decisions already made

| Decision                                                                               | Why, or where                                                                                    |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Build out the product before a public launch or paid tier: finish M0, then M1 in order | Owner, 2026-12-31                                                                                |
| Build shared components first, then the rest of the plan below                         | Owner, 2026-12-31                                                                                |
| Merging a version bump to `main` publishes to npm                                      | Owner, 2026-12-31; takes effect with PR 42                                                       |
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
- After 45 merges, edit colours only in `packages/tokens/src/colors.ts`, then run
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

Wave 4 also gives the existing landing blocks more layouts: hero, navigation, features, pricing, testimonials,
logos, stats, call to action, FAQ and footer.

Payment fields in Wave 5 stay an empty slot for a payment provider, so the library never handles card details.

## What comes next

1. Merge the open pull requests in the order above.
2. Release to npm, then finish the M0 checks against the live sites.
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
