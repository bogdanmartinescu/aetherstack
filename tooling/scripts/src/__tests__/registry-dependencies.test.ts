import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

const ROOT = join(__dirname, "../../../..")

interface Item {
  name: string
  dependencies?: string[]
  registryDependencies?: string[]
  files: { path: string }[]
}

const { items } = JSON.parse(
  readFileSync(join(ROOT, "registry/public/registry.json"), "utf-8"),
) as { items: Item[] }

/** Every item copies alone, so an undeclared import breaks the project it lands in. */
describe("registry dependencies", () => {
  it.each(items.map((item) => [item.name, item] as const))(
    "%s declares what it imports",
    (_, item) => {
      const files = item.files.map((file) => file.path)
      const own = new Set(
        files.map((path) =>
          path
            .split("/")
            .pop()!
            .replace(/\.tsx?$/, ""),
        ),
      )
      const packages = new Set<string>()
      const siblings = new Set<string>()

      for (const path of files) {
        const source = readFileSync(join(ROOT, path), "utf-8")
        for (const [, specifier = ""] of source.matchAll(
          /^(?:import |(?:import|export|\}) (?:.* )?from )"([^"]+)"$/gm,
        )) {
          if (specifier.startsWith(".")) siblings.add(specifier.split("/").pop()!)
          else {
            const parts = specifier.split("/")
            packages.add(parts.slice(0, specifier.startsWith("@") ? 2 : 1).join("/"))
          }
        }
      }

      const missingPackages = [...packages].filter(
        (name) => !["react", "react-dom", ...(item.dependencies ?? [])].includes(name),
      )
      const missingItems = [...siblings].filter(
        (name) => !own.has(name) && !(item.registryDependencies ?? []).includes(name),
      )
      expect({ missingPackages, missingItems }).toEqual({ missingPackages: [], missingItems: [] })
    },
  )
})
