import { contrastRatio, mix, semanticColors } from "@aetherstack/tokens"
import { describe, expect, it } from "vitest"
import {
  accentColors,
  applyAccent,
  generateAccentCss,
  generateCssVariables,
  themePresets,
} from "../index"

const SURFACES = ["background", "card", "popover", "muted"] as const
const STATUS = ["destructive", "success", "warning", "info"] as const
const cases = themePresets.flatMap((preset) =>
  (["light", "dark"] as const).map((mode) => ({ id: preset.id, mode, theme: preset.theme })),
)

// Every accent has to hold on the surfaces of every preset.
const accentCases = themePresets.flatMap((preset) =>
  accentColors.flatMap((accent) =>
    (["light", "dark"] as const).map((mode) => ({
      id: `${accent.id} on ${preset.id}`,
      mode,
      theme: applyAccent(preset.theme, accent),
    })),
  ),
)

describe.each([...cases, ...accentCases])("$id theme, $mode mode", ({ mode, theme }) => {
  const color = (name: string) => theme[mode][`--${name}`] ?? ""

  it("defines every colour the components use", () => {
    expect(Object.keys(theme[mode])).toEqual(
      expect.arrayContaining(Object.keys(semanticColors[mode])),
    )
  })

  it.each(SURFACES.flatMap((s) => ["foreground", "muted-foreground"].map((t) => [t, s])))(
    "%s text is readable on %s",
    (text, surface) => {
      expect(contrastRatio(color(text), color(surface))).toBeGreaterThanOrEqual(4.5)
    },
  )

  it.each(["primary", "secondary", "accent", "sidebar-primary", "sidebar-accent", ...STATUS])(
    "%s-foreground is readable on %s",
    (name) => {
      expect(contrastRatio(color(`${name}-foreground`), color(name))).toBeGreaterThanOrEqual(4.5)
      // Hover states fade the fill to 90% over the page
      const hovered = mix(color(name), color("background"), 0.9)
      expect(contrastRatio(color(`${name}-foreground`), hovered)).toBeGreaterThanOrEqual(4.5)
    },
  )

  it.each(["primary", ...STATUS])("%s text is readable on surfaces and its own tint", (name) => {
    for (const surface of SURFACES) {
      expect(contrastRatio(color(name), color(surface))).toBeGreaterThanOrEqual(4.5)
      const tint = mix(color(name), color(surface), 0.1)
      if (surface !== "muted") expect(contrastRatio(color(name), tint)).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each(["muted-foreground", "sidebar-foreground"])("%s is readable in the sidebar", (name) => {
    expect(contrastRatio(color(name), color("sidebar-background"))).toBeGreaterThanOrEqual(4.5)
  })

  it.each([1, 2, 3, 4, 5])("chart colour %i stands out on cards", (index) => {
    expect(contrastRatio(color(`chart-${index}`), color("card"))).toBeGreaterThanOrEqual(3)
  })

  it.each(["input", "ring"])("%s stands out from every surface it is drawn on", (name) => {
    for (const surface of ["background", "card", "popover"]) {
      expect(contrastRatio(color(name), color(surface))).toBeGreaterThanOrEqual(3)
    }
  })
})

describe("accents", () => {
  it("changes only the brand colours", () => {
    const { theme } = themePresets[2]!
    const teal = accentColors.find((accent) => accent.id === "teal")!
    const result = applyAccent(theme, teal)
    expect(result.light["--primary"]).toBe(teal.light.primary)
    expect(result.dark["--ring"]).toBe(teal.dark.primary)
    for (const name of ["--background", "--border", "--success", "--radius", "--chart-1"]) {
      expect(result.light[name]).toBe(theme.light[name])
    }
  })

  it("writes a light rule and a stronger dark rule for each accent", () => {
    const css = generateAccentCss()
    for (const { id, light, dark } of accentColors) {
      expect(css).toContain(`[data-accent="${id}"] {\n  --primary: ${light.primary};`)
      expect(css).toContain(`.dark [data-accent="${id}"] {\n  --primary: ${dark.primary};`)
    }
  })
})

describe("generateCssVariables", () => {
  it("writes light and dark rules with colours, radius and shadows", () => {
    const css = generateCssVariables(themePresets[0]!.theme)
    expect(css).toMatch(/:root \{[^}]*--primary:[^}]*--shadow-raised:[^}]*--radius:/)
    expect(css).toMatch(/\.dark \{[^}]*--primary:/)
  })
})
