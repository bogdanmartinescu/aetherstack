# Public library review · 2026-12-31

LIB-001 and LIB-002 cover the public catalog on `feat/library-review-commerce` based on PR #48.
The owner requested the selected marketing and store components ahead of the remaining waves.
M0 still needs release and production evidence.

## Inventory and contracts

| Layer    |   Items | What was checked                                                                                      |
| -------- | ------: | ----------------------------------------------------------------------------------------------------- |
| UI       |      83 | Guide, preview, install command, registry files, keyboard and accessibility suites                    |
| Patterns |      43 | Same checks, including date ranges, profile menus and AI response actions                             |
| Blocks   |      40 | Same checks, including fixed-height previews, mobile navigation and the six new entries               |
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

## Verified locally

The final Chrome run passed all 332 default-preview checks across 166 registry guides. The
landing and Variant Picker interaction checks passed. The exported site had 187 routes.
All 5,717 workspace tests passed, including 27 MCP tests. The packaged server returned
plans covering the three store components for “build an e-commerce storefront” and the three
marketing components for “build a product landing page”.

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

The audit checks preview rendering, horizontal overflow, page exceptions, presence of the three
controls and axe WCAG 2.0 and 2.1 A/AA rules on the default preview in a light mobile and dark
desktop layout with reduced motion. A pass cannot establish full WCAG compliance. Manual review
of every state, assistive technology testing, other browser engines and production performance
measurements remain outside this run.
