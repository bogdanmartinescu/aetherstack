import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { restoreClientDirectives } from "../lib/client-directives"

let root: string

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "aether-directives-"))
  mkdirSync(join(root, "dist"))
})

afterEach(() => rmSync(root, { recursive: true, force: true }))

const write = (path: string, content: string) => writeFileSync(join(root, path), content)
const read = (path: string) => readFileSync(join(root, path), "utf-8")

function writeMetafile(outputs: Record<string, string[]>): void {
  const entries = Object.entries(outputs).map(([output, inputs]) => [
    join(root, output),
    { inputs: Object.fromEntries(inputs.map((input) => [join(root, input), {}])) },
  ])
  write("dist/metafile-esm.json", JSON.stringify({ outputs: Object.fromEntries(entries) }))
}

describe("restoreClientDirectives", () => {
  it("marks only files that contain a client module, without adding a line", () => {
    write("client.tsx", '"use client"\n\nexport const a = 1\n')
    write("server.tsx", 'export const text = "use client"\n')
    write("dist/client.mjs", "export const a = 1;\n")
    write("dist/server.mjs", "export const b = 1;\n")
    write("dist/client.mjs.map", "{}")
    writeMetafile({
      "dist/client.mjs": ["server.tsx", "client.tsx"],
      "dist/server.mjs": ["server.tsx"],
      "dist/client.mjs.map": ["client.tsx"],
    })

    restoreClientDirectives(join(root, "dist"))

    expect(read("dist/client.mjs")).toBe('"use client";export const a = 1;\n')
    expect(read("dist/server.mjs")).toBe("export const b = 1;\n")
    expect(read("dist/client.mjs.map")).toBe("{}")
    expect(readdirSync(join(root, "dist"))).not.toContain("metafile-esm.json")
  })

  it("fails when the build produced no metafile", () => {
    expect(() => restoreClientDirectives(join(root, "dist"))).toThrow(/metafile/)
  })
})
