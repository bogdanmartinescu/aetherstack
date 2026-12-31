import { defaultTheme, type Theme } from "./default"

/** The colours that carry a brand, for one mode. Values are raw HSL, such as `"212 90% 42%"`. */
export interface ThemeBrand {
  primary: string
  primaryForeground: string
  /** Tinted fill for hover, selection and active navigation */
  accent: string
  accentForeground: string
}

export interface ThemePreset {
  id: string
  label: string
  /** The kind of product the preset suits */
  description: string
  theme: Theme
}

/** Greys in the default theme, which `createTheme` re-tints to sit with the brand colour. */
const NEUTRALS = [
  "--background",
  "--foreground",
  "--card",
  "--card-foreground",
  "--popover",
  "--popover-foreground",
  "--secondary",
  "--secondary-foreground",
  "--muted",
  "--muted-foreground",
  "--border",
  "--input",
  "--sidebar-background",
  "--sidebar-foreground",
  "--sidebar-border",
]

function tint(hsl: string, hue: number, strength: number): string {
  const [, saturation = "0%", lightness = "0%"] = hsl.split(" ")
  return `${hue} ${Math.round(parseFloat(saturation) * strength * 10) / 10}% ${lightness}`
}

function brandVariables(brand: ThemeBrand): Record<string, string> {
  return {
    "--primary": brand.primary,
    "--primary-foreground": brand.primaryForeground,
    "--accent": brand.accent,
    "--accent-foreground": brand.accentForeground,
    "--ring": brand.primary,
    "--sidebar-primary": brand.primary,
    "--sidebar-primary-foreground": brand.primaryForeground,
    "--sidebar-accent": brand.accent,
    "--sidebar-accent-foreground": brand.accentForeground,
    "--sidebar-ring": brand.primary,
  }
}

/**
 * Builds a complete light and dark theme from a brand colour. Greys take the
 * hue of the brand, and status colours and elevation come from the default theme.
 */
export function createTheme(options: {
  /** Hue of the greys, 0 to 360 */
  neutralHue: number
  /** How strongly the greys are tinted. 0 is pure grey, 1 matches the default theme. */
  neutralStrength?: number
  light: ThemeBrand
  dark: ThemeBrand
  radius?: string
}): Theme {
  const build = (mode: "light" | "dark"): Record<string, string> => {
    const base: Record<string, string> = { ...defaultTheme[mode] }
    for (const name of NEUTRALS) {
      base[name] = tint(base[name] ?? "", options.neutralHue, options.neutralStrength ?? 1)
    }
    return {
      ...base,
      ...brandVariables(options[mode]),
      ...(options.radius === undefined ? {} : { "--radius": options.radius }),
    }
  }
  return { light: build("light"), dark: build("dark") }
}

export const themePresets: readonly ThemePreset[] = [
  {
    id: "aether",
    label: "Aether",
    description: "The default violet. Suits SaaS, AI and creative tools.",
    theme: defaultTheme,
  },
  {
    id: "graphite",
    label: "Graphite",
    description: "Neutral and quiet. Suits developer tools and content-heavy products.",
    theme: createTheme({
      neutralHue: 240,
      neutralStrength: 0.25,
      radius: "0.5rem",
      light: {
        primary: "240 6% 13%",
        primaryForeground: "0 0% 100%",
        accent: "240 5% 93%",
        accentForeground: "240 6% 13%",
      },
      dark: {
        primary: "240 5% 93%",
        primaryForeground: "240 6% 10%",
        accent: "240 4% 21%",
        accentForeground: "240 5% 96%",
      },
    }),
  },
  {
    id: "ocean",
    label: "Ocean",
    description: "Dependable blue. Suits finance, health and enterprise platforms.",
    theme: createTheme({
      neutralHue: 215,
      light: {
        primary: "217 84% 44%",
        primaryForeground: "0 0% 100%",
        accent: "214 80% 95%",
        accentForeground: "218 80% 30%",
      },
      dark: {
        primary: "212 94% 70%",
        primaryForeground: "216 60% 9%",
        accent: "215 42% 20%",
        accentForeground: "212 95% 91%",
      },
    }),
  },
  {
    id: "forest",
    label: "Forest",
    description: "Grounded green. Suits commerce, sustainability and wellbeing.",
    theme: createTheme({
      neutralHue: 155,
      neutralStrength: 0.6,
      light: {
        primary: "160 84% 23%",
        primaryForeground: "0 0% 100%",
        accent: "152 45% 93%",
        accentForeground: "162 80% 17%",
      },
      dark: {
        primary: "156 56% 55%",
        primaryForeground: "160 60% 7%",
        accent: "158 30% 18%",
        accentForeground: "152 65% 88%",
      },
    }),
  },
  {
    id: "ember",
    label: "Ember",
    description: "Warm and energetic. Suits marketplaces, food and community products.",
    theme: createTheme({
      neutralHue: 25,
      neutralStrength: 0.8,
      radius: "0.75rem",
      light: {
        primary: "16 84% 38%",
        primaryForeground: "0 0% 100%",
        accent: "22 80% 94%",
        accentForeground: "16 80% 27%",
      },
      dark: {
        primary: "20 92% 66%",
        primaryForeground: "18 65% 8%",
        accent: "18 34% 20%",
        accentForeground: "24 95% 90%",
      },
    }),
  },
]
