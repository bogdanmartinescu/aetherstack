import { readFileSync, readdirSync } from "node:fs"
import { join, resolve } from "node:path"
import { compile } from "@tailwindcss/node"
import postcss, { type AtRule, type Container } from "postcss"
import tailwindcss3, { type Config } from "tailwindcss"
import { beforeAll, describe, expect, it } from "vitest"
import baseConfig from "@aetherstack/tailwind-config"

const ROOT = resolve(__dirname, "../../../..")
const STYLES = join(ROOT, "packages/ui/src/styles")
const globalsCss = readFileSync(join(STYLES, "globals.css"), "utf-8")
const tailwind4Css = readFileSync(join(STYLES, "tailwind.css"), "utf-8")

/** Every whitespace-separated token in a component string literal. */
function collectCandidates(): string[] {
  const candidates = new Set<string>()
  for (const name of ["ui", "patterns", "blocks"]) {
    const dir = join(ROOT, "packages", name, "src/components")
    for (const file of readdirSync(dir, { recursive: true, encoding: "utf-8" })) {
      if (!file.endsWith(".tsx")) continue
      const source = readFileSync(join(dir, file), "utf-8")
      for (const [, literal] of source.matchAll(/["'`]([^"`\n]*)["'`]/g)) {
        for (const token of literal!.split(/[\s'"`]+/)) if (token) candidates.add(token)
      }
    }
  }
  return [...candidates]
}

function classNames(css: string): Set<string> {
  const names = new Set<string>()
  postcss.parse(css).walkRules((rule) => {
    for (const [, name] of rule.selector.matchAll(/\.((?:\\[0-9a-f]{1,6} |\\.|[\w-])+)/g)) {
      names.add(
        name!
          .replace(/\\([0-9a-f]{1,6}) /g, (_, hex: string) =>
            String.fromCodePoint(Number.parseInt(hex, 16)),
          )
          .replace(/\\(.)/g, "$1"),
      )
    }
  })
  return names
}

function customProperties(css: string, selector: string): Record<string, string> {
  const properties: Record<string, string> = {}
  postcss.parse(css).walkRules(selector, (rule) => {
    rule.walkDecls(/^--/, (decl) => {
      if (!decl.prop.startsWith("--aether-")) properties[decl.prop] = decl.value
    })
  })
  return properties
}

function themeProperties(css: string): Record<string, string> {
  const properties: Record<string, string> = {}
  postcss.parse(css).walkAtRules("theme", (theme: AtRule) => {
    ;(theme as Container).each((node) => {
      if (node.type === "decl") properties[node.prop] = node.value
    })
  })
  return properties
}

describe("Tailwind CSS 4 styles", () => {
  const candidates = collectCandidates()
  let tailwind3Classes: string[]
  let tailwind4Classes: Set<string>

  beforeAll(async () => {
    const content = [{ raw: candidates.map((name) => `"${name}"`).join("\n") }]
    const v3 = await postcss([tailwindcss3({ ...baseConfig, content })]).process(globalsCss, {
      from: undefined,
    })
    const generated = classNames(v3.css)
    tailwind3Classes = candidates.filter((name) => generated.has(name))

    const v4 = await compile(`@import "tailwindcss" source(none);\n${tailwind4Css}`, {
      base: STYLES,
      onDependency: () => {},
      // This package tests against Tailwind 3, so resolve v4 from @tailwindcss/node.
      customCssResolver: async (id) =>
        id === "tailwindcss"
          ? require.resolve("tailwindcss/index.css", {
              paths: [require.resolve("@tailwindcss/node")],
            })
          : undefined,
    })
    tailwind4Classes = classNames(v4.build(candidates))
  })

  it("generates every component class that Tailwind CSS 3 generates", () => {
    expect(tailwind3Classes.length).toBeGreaterThan(500)
    expect(tailwind3Classes.filter((name) => !tailwind4Classes.has(name))).toEqual([])
  })

  it.each([":root", ".dark"])("defines the same %s variables as globals.css", (selector) => {
    const expected = customProperties(globalsCss, selector)
    expect(Object.keys(expected).length).toBeGreaterThan(20)
    expect(customProperties(tailwind4Css, selector)).toEqual(expected)
  })

  it("defines the colors, radii, shadows and animations of the shared Tailwind CSS 3 config", () => {
    const { colors, borderRadius, boxShadow, animation } = baseConfig.theme!.extend as {
      colors: Record<string, string | Record<string, string>>
      borderRadius: Record<string, string>
      boxShadow: Record<string, string>
      animation: Record<string, string>
    }
    const expected: Record<string, string> = {}
    for (const [name, value] of Object.entries(colors)) {
      const shades = typeof value === "string" ? { DEFAULT: value } : value
      for (const [shade, color] of Object.entries(shades)) {
        expected[`--color-${name}${shade === "DEFAULT" ? "" : `-${shade}`}`] = color
      }
    }
    for (const [name, value] of Object.entries(borderRadius)) expected[`--radius-${name}`] = value
    for (const [name, value] of Object.entries(boxShadow)) expected[`--shadow-${name}`] = value
    for (const [name, value] of Object.entries(animation)) expected[`--animate-${name}`] = value

    expect(themeProperties(tailwind4Css)).toMatchObject(expected)
  })
})

// The migration guide tells Tailwind CSS 3 users to copy these configs.
describe("documented Tailwind CSS 3 config", () => {
  it.each(["next-app", "vite-app"])("matches the shared config in %s", async (fixture) => {
    const path = join(ROOT, "tooling/fixtures", fixture, "tailwind.config.ts")
    const { default: config } = (await import(path)) as { default: Config }
    const { fontFamily: _fonts, ...extend } = baseConfig.theme!.extend!
    expect(config.theme).toEqual({ ...baseConfig.theme, extend })
    expect(config.darkMode).toEqual(baseConfig.darkMode)
  })
})
