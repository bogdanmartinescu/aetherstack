# MCP server and registry review

Checkpoint from 2026-12-31, covering the review side of M1-04 to M1-06. Nothing below is fixed yet unless it says so.

Tested with the published `@aetherstack/mcp-server@0.1.2` through a real stdio client, and with `shadcn@4.24.1`
against a local copy of the registry built from PR 40. The live registry could not be reached from the cloud
container, so its headers, caching and deployed content are untested. `ui.shadcn.com` was also blocked, so the
shadcn CLI ran against a stand-in for shadcn's own base colours.

## Findings, most serious first

1. **The shadcn CLI rejects every pattern.** All 39 use the type `registry:pattern`, which shadcn does not have. The
   aggregate manifest fails shadcn's schema for the same reason.
2. **The shadcn CLI installs the wrong dependencies.** Plain names in `registryDependencies` resolve to shadcn's own
   registry, so `dashboard-shell` asks for shadcn's `input`, not ours.
3. **`compose_block` finds nothing for common requests.** Pricing, AI chat, CRM and landing pages all return an empty
   `aether-ui add` command. An empty description returned a command naming a long list of unrelated items.
4. **46 of 151 items have placeholder metadata**, such as "Use the Chat Layout component.", so agents can't tell what
   they do. PRs 45 and 46 don't change this.
5. **Install commands use `aether-ui`,** which is not on the path for people who run the CLI with `npx`.
6. **Installs through shadcn fail on React 19** for the three items tried that use `@aetherstack/ui`. The published
   0.5.1 allows only React 18. PR 41 addresses React 19, and needs a release.
7. **The CLI does not install registry dependencies.** It prints them, so `date-picker` has broken imports until the
   user adds `button`, `calendar` and `popover`.
8. **The docs are wrong in places.** `/llms` lists names that don't exist, such as `ai-chat-layout`, and chat, agent
   and landing page recipes that the generator doesn't have. It also says `AETHER_REGISTRY_FILE` overrides the URL,
   but the code does the opposite. The MCP README says `get_component` returns source, and it doesn't.
9. **Known vulnerabilities in dependencies.** `pnpm audit --prod` lists 148 advisories, 7 of them critical: five in
   `next`, one in `proxy-addr` and one in `cross-spawn`. Whether each is reachable has not been checked.
10. **Smaller gaps.** `aether.json` points to a `schema.json` that nothing in the repository creates, the recipe code
    is duplicated in the CLI and MCP server, and the MCP tools have no read-only annotations.

## What works

- All four MCP tools respond, and the published server returns 151 items.
- A prototype that changes the types and points dependencies at our own registry installed a form field, dashboard
  shell, chat layout and date picker with the shadcn CLI. The new React 18 project then passed its type check.

## What remains

1. Publish shadcn-compatible copies of the items beside the native ones, checked against shadcn's schema in CI.
2. Fix the MCP commands, matching, empty results and annotations, and return component source.
3. Share one recipe module between the CLI and MCP server, and type-check its starter code.
4. Install registry dependencies from the CLI.
5. Write real metadata for the 46 items, and reject placeholders in validation.
6. Correct the docs, and add setup steps for Claude Code and Codex.
7. Triage the advisories, and update the MCP SDK and `next` where needed.
8. Prepare the MCP registry manifest (M1-05) and agent skills (M1-06).
9. Test the live registry from a machine that can reach it.
