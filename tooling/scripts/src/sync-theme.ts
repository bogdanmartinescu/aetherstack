/**
 * Copies the theme variables from packages/tokens into every stylesheet that
 * declares them. A test in this package fails when a copy is out of date.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { format, resolveConfig } from "prettier"
import { THEME_STYLESHEETS, syncThemeCss } from "./lib/theme-css"

const ROOT = resolve(__dirname, "../../..")

async function main() {
  for (const file of THEME_STYLESHEETS) {
    const path = join(ROOT, file)
    const before = readFileSync(path, "utf-8")
    const options = await resolveConfig(path)
    const after = await format(syncThemeCss(before), { ...options, filepath: path })
    if (after !== before) writeFileSync(path, after)
    console.log(`  ${after === before ? "=" : "✓"} ${file}`)
  }
}

void main()
