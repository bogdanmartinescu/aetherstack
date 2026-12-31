import { readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { THEME_STYLESHEETS, themeVariables } from "../lib/theme-css"

const ROOT = resolve(__dirname, "../../../..")
const collapse = (value: string) => value.replace(/\s+/g, " ").trim()

describe("theme stylesheets", () => {
  it.each(THEME_STYLESHEETS)("%s matches packages/tokens (run sync-theme)", (file) => {
    const css = collapse(readFileSync(join(ROOT, file), "utf-8"))
    for (const mode of ["light", "dark"] as const) {
      const block = css.slice(css.indexOf(mode === "light" ? ":root {" : ".dark {"))
      const rule = block.slice(0, block.indexOf("}"))
      for (const [name, value] of themeVariables(mode)) {
        expect(rule).toContain(`${name}: ${value};`)
      }
    }
  })
})
