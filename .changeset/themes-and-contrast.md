---
"@aetherstack/tokens": minor
"@aetherstack/themes": minor
"@aetherstack/ui": minor
"@aetherstack/patterns": minor
"@aetherstack/blocks": minor
---

New light and dark look for every component, with text held to WCAG AA contrast.

- New color values. Text is near-black instead of purple, field borders reach 3:1, and dark mode uses one consistent set of tinted greys.
- New variables: `--success`, `--warning`, `--info` (each with a `-foreground`), `--shadow-raised`, `--shadow-floating` and `--shadow-overlay`.
- `Badge` gains `success`, `warning` and `info` variants. Static badges no longer change color on hover.
- `CardTitle` is now `text-lg` instead of `text-2xl`. Pass `className="text-2xl"` to keep the old size.
- `@aetherstack/themes` gains `themePresets` (Aether, Graphite, Ocean, Forest, Ember) and `createTheme`.
- `@aetherstack/themes` gains twelve `accentColors` that work on every preset in both modes, with `applyAccent` and `generateAccentCss` to use them.
- New `--chart-1` to `--chart-5` variables. Charts without a `color` used them before they existed, so their marks had no color of their own.
- `@aetherstack/tokens` exports `contrastRatio` and `mix`.
- Sonner toasts now follow dark mode.

**To upgrade:** if you copied the variables or the Tailwind theme into your project, add the new variables (including `--chart-1` to `--chart-5`), the `success`, `warning` and `info` colors, and the `boxShadow` entries from the installation guide. Without them, status colors and shadows do not show.
