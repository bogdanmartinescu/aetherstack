/**
 * Aether UI color tokens.
 *
 * Raw HSL values (without the `hsl()` wrapper) so they can be used directly
 * as CSS variable values. The Tailwind config consumes these via
 * `hsl(var(--token-name))`.
 *
 * Scale: 50–950, following Radix / Tailwind conventions.
 */

export const palette = {
  neutral: {
    0: "0 0% 100%",
    50: "0 0% 98%",
    100: "0 0% 96%",
    200: "0 0% 90%",
    300: "0 0% 83%",
    400: "0 0% 64%",
    500: "0 0% 43%",
    600: "0 0% 32%",
    700: "0 0% 25%",
    800: "0 0% 15%",
    900: "0 0% 9%",
    950: "0 0% 4%",
  },
  violet: {
    50: "262 100% 97%",
    100: "264 100% 95%",
    200: "262 96% 90%",
    300: "263 93% 83%",
    400: "265 89% 74%",
    500: "267 84% 65%",
    600: "269 74% 57%",
    700: "270 67% 47%",
    800: "271 61% 39%",
    900: "272 57% 32%",
    950: "274 66% 19%",
  },
  blue: {
    50: "214 100% 97%",
    100: "214 95% 93%",
    200: "213 97% 87%",
    300: "212 96% 78%",
    400: "213 94% 68%",
    500: "217 91% 60%",
    600: "221 83% 53%",
    700: "224 76% 48%",
    800: "226 71% 40%",
    900: "224 64% 33%",
    950: "226 57% 21%",
  },
  green: {
    50: "138 76% 97%",
    100: "141 84% 93%",
    200: "141 79% 85%",
    300: "142 77% 73%",
    400: "142 69% 58%",
    500: "142 71% 45%",
    600: "142 76% 36%",
    700: "142 72% 29%",
    800: "143 64% 24%",
    900: "144 61% 20%",
    950: "145 80% 10%",
  },
  red: {
    50: "0 86% 97%",
    100: "0 93% 94%",
    200: "0 96% 89%",
    300: "0 94% 82%",
    400: "0 91% 71%",
    500: "0 84% 60%",
    600: "0 72% 51%",
    700: "0 74% 42%",
    800: "0 70% 35%",
    900: "0 63% 31%",
    950: "0 75% 15%",
  },
  amber: {
    50: "48 100% 96%",
    100: "48 96% 89%",
    200: "48 97% 77%",
    300: "46 97% 65%",
    400: "43 96% 56%",
    500: "38 92% 50%",
    600: "32 95% 44%",
    700: "26 90% 37%",
    800: "23 83% 31%",
    900: "22 78% 26%",
    950: "21 92% 14%",
  },
} as const

/**
 * Semantic CSS variable names mapped to their Aether UI HSL values.
 *
 * Text is near-black ink (near-white in dark mode) rather than brand violet;
 * violet is kept for actions, selection and focus. Greys carry a slight violet
 * tint so they sit with the brand colour in both modes. The page is one step
 * off the card surface, so cards read as raised without heavy borders.
 *
 * Contrast is enforced by __tests__/contrast.test.ts (WCAG 2.2 AA): 4.5:1 for
 * text on every surface it is used on, 3:1 for input borders and focus rings.
 *
 * The chart colours are an ordered set: neighbours stay apart for colour-blind
 * readers and reach 3:1 on cards. They do not follow the theme's brand colour.
 *
 * globals.css and tailwind.css in packages/ui, and each app's globals.css, hold
 * these values in their `:root` and `.dark` rules. Run
 * `pnpm --filter @aetherstack/scripts sync-theme` after changing them.
 */
export const semanticColors = {
  light: {
    "--background": "260 20% 98.5%",
    "--foreground": "262 30% 10%",
    "--card": "0 0% 100%",
    "--card-foreground": "262 30% 10%",
    "--popover": "0 0% 100%",
    "--popover-foreground": "262 30% 10%",
    "--primary": "264 67% 50%",
    "--primary-foreground": "0 0% 100%",
    "--secondary": "260 16% 93%",
    "--secondary-foreground": "262 28% 16%",
    "--muted": "260 18% 95.5%",
    "--muted-foreground": "261 9% 39%",
    "--accent": "263 60% 95%",
    "--accent-foreground": "265 62% 34%",
    "--destructive": "354 72% 44%",
    "--destructive-foreground": "0 0% 100%",
    "--success": "158 86% 24%",
    "--success-foreground": "0 0% 100%",
    "--warning": "30 92% 31%",
    "--warning-foreground": "0 0% 100%",
    "--info": "212 86% 39%",
    "--info-foreground": "0 0% 100%",
    "--border": "260 14% 88%",
    "--input": "260 8% 56%",
    "--ring": "264 67% 50%",
    "--sidebar-background": "260 18% 97%",
    "--sidebar-foreground": "262 14% 28%",
    "--sidebar-primary": "264 67% 50%",
    "--sidebar-primary-foreground": "0 0% 100%",
    "--sidebar-accent": "263 50% 93.5%",
    "--sidebar-accent-foreground": "265 62% 34%",
    "--sidebar-border": "260 14% 88%",
    "--sidebar-ring": "264 67% 50%",
    "--chart-1": "262 83% 58%",
    "--chart-2": "175 84% 32%",
    "--chart-3": "21 90% 48%",
    "--chart-4": "221 83% 53%",
    "--chart-5": "333 71% 51%",
  },
  dark: {
    "--background": "262 24% 6.5%",
    "--foreground": "260 20% 96%",
    "--card": "261 20% 10%",
    "--card-foreground": "260 20% 96%",
    "--popover": "261 18% 12.5%",
    "--popover-foreground": "260 20% 96%",
    "--primary": "263 88% 75%",
    "--primary-foreground": "264 50% 10%",
    "--secondary": "261 14% 19%",
    "--secondary-foreground": "260 20% 96%",
    "--muted": "261 15% 15.5%",
    "--muted-foreground": "260 9% 71%",
    "--accent": "263 32% 21%",
    "--accent-foreground": "263 90% 91%",
    "--destructive": "356 88% 71%",
    "--destructive-foreground": "356 60% 9%",
    "--success": "156 58% 52%",
    "--success-foreground": "158 60% 7%",
    "--warning": "39 92% 60%",
    "--warning-foreground": "32 70% 8%",
    "--info": "210 92% 70%",
    "--info-foreground": "214 60% 9%",
    "--border": "261 13% 21%",
    "--input": "260 8% 47%",
    "--ring": "263 88% 75%",
    "--sidebar-background": "261 21% 8.5%",
    "--sidebar-foreground": "260 10% 80%",
    "--sidebar-primary": "263 88% 75%",
    "--sidebar-primary-foreground": "264 50% 10%",
    "--sidebar-accent": "263 30% 19%",
    "--sidebar-accent-foreground": "263 90% 91%",
    "--sidebar-border": "261 13% 19%",
    "--sidebar-ring": "263 88% 75%",
    "--chart-1": "262 82% 68%",
    "--chart-2": "172 68% 38%",
    "--chart-3": "23 75% 52%",
    "--chart-4": "217 90% 63%",
    "--chart-5": "332 69% 61%",
  },
} as const

/**
 * Elevation. Dark mode shadows are deeper and carry a hairline of light on the
 * top edge, because a drop shadow alone does not show on a dark surface.
 */
export const semanticShadows = {
  light: {
    "--shadow-raised": "0 1px 2px 0 hsl(262 30% 10% / 0.06)",
    "--shadow-floating":
      "0 1px 2px 0 hsl(262 30% 10% / 0.05), 0 6px 16px -4px hsl(262 30% 10% / 0.12)",
    "--shadow-overlay":
      "0 2px 4px 0 hsl(262 30% 10% / 0.05), 0 20px 40px -12px hsl(262 30% 10% / 0.24)",
  },
  dark: {
    "--shadow-raised": "inset 0 1px 0 0 hsl(0 0% 100% / 0.04), 0 1px 2px 0 hsl(0 0% 0% / 0.4)",
    "--shadow-floating":
      "inset 0 1px 0 0 hsl(0 0% 100% / 0.05), 0 8px 20px -4px hsl(0 0% 0% / 0.55)",
    "--shadow-overlay":
      "inset 0 1px 0 0 hsl(0 0% 100% / 0.06), 0 24px 48px -12px hsl(0 0% 0% / 0.75)",
  },
} as const

export type ColorPalette = typeof palette
export type SemanticColors = typeof semanticColors
export type SemanticShadows = typeof semanticShadows
