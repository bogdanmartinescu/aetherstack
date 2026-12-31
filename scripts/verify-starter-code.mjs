import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import ts from "typescript"

const root = resolve(import.meta.dirname, "..")
// Inspect literal recipe templates without evaluating generator or registry code.
function starters(path) {
  const source = ts.createSourceFile(
    path,
    readFileSync(resolve(root, path), "utf8"),
    ts.ScriptTarget.Latest,
  )
  const results = []
  function collect(node) {
    if (
      ts.isPropertyAssignment(node) &&
      node.name.getText(source) === "starterCode" &&
      ts.isNoSubstitutionTemplateLiteral(node.initializer)
    ) {
      results.push(node.initializer.text)
    }
    ts.forEachChild(node, collect)
  }
  collect(source)
  return results
}
const templates = starters("packages/cli/src/lib/generate.ts")
assert.equal(templates.length, 5, "Expected all five starter pages")
assert.deepEqual(
  templates,
  starters("packages/mcp-server/src/generate.ts"),
  "MCP and CLI examples diverged",
)

// Virtual pages use the docs app's React types and the libraries' shipped declarations.
const pages = new Map(
  templates.map((code, i) => [resolve(root, "apps/docs", "starter-" + i + ".tsx"), code]),
)
const options = {
  strict: true,
  noUnusedLocals: true,
  skipLibCheck: true,
  noEmit: true,
  target: ts.ScriptTarget.ES2022,
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  paths: {
    "@/components/ui/*": [resolve(root, "packages/ui/dist/*.d.ts")],
    "@/components/patterns/*": [resolve(root, "packages/patterns/dist/components/*.d.ts")],
    "@/components/blocks/*": [resolve(root, "packages/blocks/dist/components/*.d.ts")],
  },
}
const host = ts.createCompilerHost(options)
const read = host.readFile
host.readFile = (path) => pages.get(path) ?? read(path)
const program = ts.createProgram([...pages.keys()], options, host)
const diagnostics = ts.getPreEmitDiagnostics(program)
if (diagnostics.length) throw new Error(ts.formatDiagnostics(diagnostics, host))
console.log("Verified CLI and MCP starter pages against built component types.")
