import { baseRadius, semanticColors, semanticShadows } from "../../../../packages/tokens/src"

/** Stylesheets that hold a copy of the theme variables, relative to the repo root. */
export const THEME_STYLESHEETS = [
  "packages/ui/src/styles/globals.css",
  "packages/ui/src/styles/tailwind.css",
  "apps/demo/src/app/globals.css",
  "apps/docs/src/app/globals.css",
  "apps/registry-public/src/app/globals.css",
  "apps/studio/src/app/globals.css",
]

export function themeVariables(mode: "light" | "dark"): [string, string][] {
  return [
    ...Object.entries(semanticColors[mode]),
    ...(mode === "light" ? [["--radius", baseRadius] as [string, string]] : []),
    ...Object.entries(semanticShadows[mode]),
  ]
}

/** Rewrites the first `:root` and `.dark` rules of a stylesheet from the tokens. */
export function syncThemeCss(css: string): string {
  let result = css
  for (const [selector, mode] of [
    [":root", "light"],
    [".dark", "dark"],
  ] as const) {
    const rule = new RegExp(`^([ \\t]*)${selector.replace(".", "\\.")} \\{[^}]*\\}`, "m")
    if (!rule.test(result)) throw new Error(`No "${selector}" rule found`)
    result = result.replace(rule, (_match, indent: string) => {
      const lines = themeVariables(mode).map(([name, value]) => `${indent}  ${name}: ${value};`)
      return `${indent}${selector} {\n${lines.join("\n")}\n${indent}}`
    })
  }
  return result
}
