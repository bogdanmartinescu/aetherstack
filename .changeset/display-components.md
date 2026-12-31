---
"@aetherstack/ui": minor
---

Fill the gaps in cards, tables, navigation, feedback and charts. Existing props keep working.

- `Card`: `variant`, `size`, `interactive` and `CardAction`.
- `TabsList`: `variant` (`underline`, `outline`), `size`, `fullWidth` and `scrollable`. Vertical tabs now lay out as a column.
- `Accordion`: `variant`. `AccordionTrigger`: `icon`, `iconPosition`, `headingLevel` and a focus ring. `CollapsibleContent`: `animated`.
- `Alert`: `onDismiss` and `AlertActions`. `Badge`: `size`, `dot` and `asChild`.
- `Avatar`: `size` and `shape`. `AvatarGroup`: `size` and `total`.
- `Pagination`: `getPaginationRange`, `asChild`, `label` and `compact`. A link with only `onClick` is now a real button that works from the keyboard.
- `Progress` and `ProgressRing`: `variant`, `size`, `showValue`, and `indeterminate` for the bar.
- `Table`: `density`, `striped`, `stickyHeader`, `containerClassName` and `TableEmpty`.
- `Sidebar`: `side`, `collapsible`, a sheet on small screens (`mobileBreakpoint`), a keyboard `shortcut`, `SidebarMenuBadge` and `SidebarMenuSub`. Collapsed items no longer show cut-off text.
- Charts: `xKey`, `valueFormatter`, series `label`, `stacked`, horizontal bars, `curve`, `showDots`, `centerValue` and `emptyMessage`.
- `CarouselDots`, `SkeletonText`, `KbdGroup`, and new options for `Skeleton`, `Separator`, `Kbd`, `ScrollArea`, `StatusDot`, `PriorityBars`, `FloatingDock`, `Heatmap`, `UptimeBar` and `TimelineScrubber`.
- `AnimatedNumber` now counts to a new value, and does not when people ask for less motion.
- `UptimeBar` responds to clicks and rounds its percentage down, so 99.7% no longer reads as 100%.
- `Carousel` leaves the arrow keys to fields inside a slide. Vertical `ResizablePanelGroup` handles draw as horizontal lines.
