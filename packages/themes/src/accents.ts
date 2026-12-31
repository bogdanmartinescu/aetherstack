import type { Theme } from "./default"
import { brandVariables, type ThemeBrand } from "./brand"

export interface AccentColor {
  id: string
  label: string
  light: ThemeBrand
  dark: ThemeBrand
}

const WHITE = "0 0% 100%"

/**
 * Builds the tinted fill and its text from the two brand colours. The tints are
 * light in light mode and deep in dark mode, whatever the hue.
 */
function accent(id: string, label: string, hue: number, light: string, dark: string): AccentColor {
  return {
    id,
    label,
    light: {
      primary: `${hue} ${light}`,
      primaryForeground: WHITE,
      accent: `${hue} 60% 94%`,
      accentForeground: `${hue} 75% 22%`,
    },
    dark: {
      primary: `${hue} ${dark}`,
      primaryForeground: `${hue} 55% 8%`,
      accent: `${hue} 32% 20%`,
      accentForeground: `${hue} 80% 90%`,
    },
  }
}

/**
 * Accent colours that work on every theme preset. An accent changes buttons,
 * links, selection and focus rings, and leaves greys, status colours, shadows
 * and radius as they are. There is no red: it would look like `destructive`.
 */
export const accentColors: readonly AccentColor[] = [
  accent("violet", "Violet", 264, "67% 50%", "88% 78%"),
  accent("indigo", "Indigo", 238, "62% 52%", "92% 80%"),
  accent("blue", "Blue", 221, "80% 48%", "94% 75%"),
  accent("sky", "Sky", 201, "92% 32%", "86% 62%"),
  accent("teal", "Teal", 178, "84% 24%", "58% 50%"),
  accent("green", "Green", 146, "80% 25%", "56% 52%"),
  accent("lime", "Lime", 84, "82% 23%", "58% 52%"),
  accent("amber", "Amber", 36, "96% 28%", "92% 56%"),
  accent("orange", "Orange", 22, "92% 35%", "92% 65%"),
  accent("pink", "Pink", 332, "76% 42%", "88% 75%"),
  accent("cobalt", "Cobalt", 230, "88% 45%", "95% 78%"),
  accent("jade", "Jade", 161, "88% 23%", "64% 55%"),
  accent("copper", "Copper", 17, "66% 33%", "82% 72%"),
  accent("plum", "Plum", 283, "52% 38%", "74% 78%"),
  accent("fuchsia", "Fuchsia", 300, "66% 39%", "78% 73%"),
  {
    id: "neutral",
    label: "Neutral",
    light: {
      primary: "240 6% 13%",
      primaryForeground: WHITE,
      accent: "240 5% 92%",
      accentForeground: "240 6% 13%",
    },
    dark: {
      primary: "240 5% 93%",
      primaryForeground: "240 6% 10%",
      accent: "240 4% 21%",
      accentForeground: "240 5% 96%",
    },
  },
]

/** Returns the theme with its brand colour replaced, in both modes. */
export function applyAccent(theme: Theme, color: Pick<AccentColor, "light" | "dark">): Theme {
  return {
    light: { ...theme.light, ...brandVariables(color.light) },
    dark: { ...theme.dark, ...brandVariables(color.dark) },
  }
}

/**
 * CSS that lets one page switch accent while it runs. Place it after the theme's
 * own rules, then set `data-accent="teal"` on the `html` element, or on any
 * element to recolour only that part.
 */
export function generateAccentCss(
  colors: readonly Pick<AccentColor, "id" | "light" | "dark">[] = accentColors,
): string {
  const rule = (selector: string, brand: ThemeBrand) => {
    const lines = Object.entries(brandVariables(brand)).map(
      ([name, value]) => `  ${name}: ${value};`,
    )
    return `${selector} {\n${lines.join("\n")}\n}`
  }
  return colors
    .flatMap(({ id, light, dark }) => [
      rule(`[data-accent="${id}"]`, light),
      rule(`.dark[data-accent="${id}"],\n.dark [data-accent="${id}"]`, dark),
    ])
    .join("\n\n")
}
