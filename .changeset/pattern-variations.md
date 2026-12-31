---
"@aetherstack/patterns": minor
---

Add variations to the state, header, stat, feed, stepper, navigation and toolbar patterns. Existing props keep working.

- `EmptyState`, `ErrorState` and `LoadingState`: `variant` and `size`. `ErrorState` also takes `details`, and `LoadingState` has `table`, `cards` and `inline` placeholders.
- `MetricCard`: `size`, `variant`, `goodTrend`, `changeLabel`, `href`, `loading` and room for a small chart. `StatGroup`: `joined` and `plain` looks, `size` and `align`.
- `PageHeader`, `SectionHeader` and `SettingsSection`: sizes, icons, badges, dividers, a `split` layout and a `danger` tone.
- `ActivityFeed`: `list` and `compact` looks, `groupByDay`, avatars and details. `TimelineFeed`: `status` on entries and an `alternate` layout.
- `Stepper`: `bar` and `dots` looks, `size`, clickable steps, and steps that are optional or need attention.
- `SidebarNav`: `indicator` and `pill` looks, `size`, `horizontal`, and `linkComponent` for a router's link.
- `TableToolbar`, `FilterToolbar` and `FilterPill`: `variant`, filter values and a result count.
