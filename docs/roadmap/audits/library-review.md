# Public library review · 2026-12-31

LIB-001 through LIB-006 cover the public catalog on `feat/library-review-commerce` based on PR #48.
The owner requested the selected marketing and store components ahead of the remaining waves.
M0 still needs release and production evidence.

## Inventory and contracts

| Layer    |   Items | What was checked                                                                                      |
| -------- | ------: | ----------------------------------------------------------------------------------------------------- |
| UI       |      83 | Guide, preview, install command, registry files, keyboard and accessibility suites                    |
| Patterns |      43 | Same checks, including date ranges, profile menus and AI response actions                             |
| Blocks   |      42 | Same checks, including fixed-height previews, mobile navigation and the eight new entries             |
| MCP      | 4 tools | Stdio handshake, packaged server, multi-term search, command output, invalid inputs and empty results |

Registry generation owns the public JSON and both copies of llms.txt. Forty-six descriptions
and intents now explain the actual use case. The MCP server returns scoped CLI commands and
rejects ambiguous duplicate names. Existing integrations parsing the command text should read
the [migration note](../../../packages/mcp-server/README.md).

The charts module adds Sparkline and HorizontalBarChart with text values, formatting and no-data
states. The home page uses sample sales data, a local cart and scripted chat. The store blocks
take prices from the host. There is no payment handling, inventory service or order submission.

## Browser review

All registry guides use a common preview. Narrow constrains its container to 360 CSS pixels.
Viewport media queries still follow the browser. RTL supplies HTML and Radix direction. Reset
remounts the example and preserves the preview settings. Host-managed state can survive a remount.

The first Chrome pass covered the 166 guides at 390 × 844 and 1366 × 900. It found eight previews
that needed changes. Running axe on mobile as well uncovered a ninth. Loading the statically
exported Notification Center after a delay exposed a tenth, a disagreement between server and
browser text during hydration.

| Finding                                                                                          | Change                                                                                                         |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Keyboard scrolling in AI Usage Dashboard, Billing Overview, Compare Output and Scroll Area       | Removed redundant scrollers, exposed focusable preview regions and named the viewport in Scroll Area examples. |
| Visible labels missing from accessible names in Calendar, Date Range Picker and Profile Dropdown | Kept numeric days in static cell labels, included the displayed date range and included avatar initials.       |
| AI Response Card and Pagination overflow at 390 px                                               | Wrapped actions and links, used compact step buttons and mirrored directional icons in RTL.                    |
| Time drift on a statically generated Notification Center                                         | Render a stable UTC date with machine-readable time, then show the relative time after hydration.              |

Landing and interaction checks cover widths of 320, 390, 768, 1024 and 1440 pixels. The focused
flow exercises reporting periods, arrow-key tabs, license price, cart add/remove, chat loading,
denied clipboard access and the Variant Picker preview settings and reset.

## LIB-003 follow-up

The expanded Chrome suite resizes the browser from 320 × 568 to 3840 × 2160. It covers portrait
and landscape phones, tablets, the pixels on either side of the five default Tailwind breakpoints,
desktop and UHD. It checks all 166 previews and the landing page at 22 viewport sizes. The light
390 × 844 and dark 1366 × 900 runs include axe on each default preview and four new block examples. The remaining sizes check
layout and rendering. The loop also checks horizontal scrolling in the added block variations.

The first 320-pixel pass found overflow in Calendar, Input OTP and Label. The revised padding
exposed a fourth issue in Carousel. Its example now reserves the full width of the previous and
next controls. The landing interaction test checks all 16 swatch colors, selection across reload,
reset, switching between channel shares and amounts and the store and preview flows above.

The chart guides now include distribution, range, waterfall and area sparkline examples. The
block guides show the split hero, horizontal product card, announcement styles and pill tabs.
The four additional accent presets are cobalt, jade, copper and plum.

Public registry validation now rejects duplicate names and references to missing related items.
Two stale links referenced sidebar-nav and toolbar. They now resolve to nav and table-toolbar.
MCP search includes slots. Exact names win in both generators, partial install requests return an
error, and incomplete recipes no longer suggest code that imports unavailable items. After a
build, `node scripts/verify-cli-docs.mjs` also compares both generators' five starter templates and
compiles them against the built declarations. This caught obsolete metric, toolbar and settings
props and an unused import.

The final follow-up passed all 3,652 preview and viewport combinations and 340 axe scans
(166 default previews plus four additional examples at two sizes). All 7,010 workspace tests
passed, including 29 MCP tests. Registry validation covered 166 unique names and 211 related-item
references. The packaged MCP manifest matched the source byte for byte.

## Original local verification at 14dd73a

The initial two-size Chrome run passed all 332 default-preview checks across 166 registry guides. The
landing and Variant Picker interaction checks passed. The exported site had 187 routes.
All 5,717 workspace tests passed, including 27 MCP tests. The packaged server returned
plans covering the three store components for “build an e-commerce storefront” and the three
marketing components for “build a product landing page”.

## Homepage and pricing · LIB-004 and LIB-005

The hero follows the Before screenshot at `14dd73a`, including the large headline, checklist,
line chart and interactive tabs. Five swatches and All colors expose the 16 accent choices.
The docs app uses Prism to highlight examples. The package and registry source stay independent
of the docs renderer. The shell grammar targets common installation commands. Unrecognized
languages use plain text. The TSX and JSON examples wrap on small screens and use CSS numbers
so copying preserves the source.

The homepage features examples for `plan-pricing-table` and `usage-pricing-table`. Both have
their own guides, public registry manifests and exported block types. The first uses native radio
controls for monthly and annual offers. The second applies a single rate to the full quantity.
All amounts are examples. Neither block calculates invoices or processes payments.

The focused browser checks cover both themes, mobile code wrapping, token contrast, copying
with and without clipboard access, switching the billing period with arrow keys and moving the
usage slider with Home and End. Chrome resolved the 20 internal landing destinations locally.
The first full-page axe pass flagged Search and All colors. After the label fixes both example
states and both pricing guides passed at 390 × 844 and 1366 × 900.

The complete LIB-005 scan passed 3,696 preview checks across the 168 guides at 22 sizes. The
two axe sizes covered 168 defaults and four additional examples each for 344 scans. Full-page
and syntax-specific checks on the homepage are separate. All 7,030 workspace tests passed.

## Deployment review · LIB-006

- The docs export now rejects missing root-relative link destinations. The dashboard preview
  opens seven existing examples. The login and signup guides link to each other and explain how
  to supply password reset, terms and privacy destinations. The browser flow verifies validation
  errors, recovery and local demo feedback that clears when the form changes.
- The signup preview exposed a color-only distinction for inline legal links in both themes.
  SignupBlock now underlines both links. Activation by keyboard, computed underlines and axe
  checks passed on the expanded help states at 320, 390 and 1366 pixels.
- The published CLI 0.1.3 installed the eight new blocks and chart module from the local
  registry in an isolated React 18 consumer. With UI 0.5.1 the first Feature Tabs copy failed
  typechecking because it passed newer props to TabsList. The corrected copy uses className
  and a client boundary. All 11 usage and variation examples extracted from those eight block
  guides compiled with strict TypeScript 5.9.3, React 18.3.1, utils 0.1.1 and Recharts 2.15.4.
  The examples assume `@/` resolves to the parent of the CLI's actual `components/` directory.
  CLI 0.1.3 wrote the files under the project root even when configured for `src/`.
- Wrangler 4.165.0 dry runs read 216 registry files and 2,243 docs files. Local Worker testing
  made 493 requests covering docs routes, scripts, stylesheets, the public catalog, redirects,
  discovery, sitemap, robots and missing paths. All passed after removing duplicate header
  rules. Both strict smoke tests passed against these local responses.
- The health checks passed on both public hostnames for each Worker. Build matching correctly
  rejected the previous docs build and the live 151-item registry. The deployment jobs now
  use `--expect-build` with their own build outputs. See [deployment and rollback](../../deployment/README.md)
  before approval. Production acceptance remains open.

## Repeating the checks

After a workspace build, `node scripts/verify-docs-output.mjs` requires a guide, controls and matching
CLI command for every manifest item. For a local Chrome audit, serve the export from the repo root.

```sh
python3 -m http.server 4391 --bind 127.0.0.1 --directory apps/docs/out
```

With Google Chrome installed, run the following in a second terminal at the repo root.

```sh
tools_dir="$(mktemp -d)"
npm install --prefix "$tools_dir" --no-audit --no-fund playwright-core@1.66.1 axe-core@4.14.1
NODE_PATH="$tools_dir/node_modules" node scripts/check-library-previews.cjs
```

Append `--landing` for the focused homepage and preview controls flow.

The audit checks preview rendering, horizontal overflow, page exceptions, presence of the three
controls and axe WCAG 2.0 and 2.1 A/AA rules on the default preview and new block examples in a light mobile and dark
desktop layout with reduced motion. A pass cannot establish full WCAG compliance. Manual review
of every state, assistive technology testing, other browser engines and production performance
measurements remain outside this run.
