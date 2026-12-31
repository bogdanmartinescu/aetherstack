import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const DIRECTIVE = '"use client"'

interface Metafile {
  outputs: Record<string, { inputs: Record<string, unknown> }>
}

/**
 * Restores `"use client"` in a tsup build.
 *
 * Bundling drops module-level directives, so React Server Components would treat
 * client components as server code. Every emitted file that contains at least one
 * `"use client"` source module gets the directive back. Files built only from
 * unmarked modules stay usable, and callable, on the server.
 *
 * Requires `metafile: true`. Call it from tsup's `onSuccess` with the package
 * directory as the working directory. The metafiles are removed afterwards.
 */
export function restoreClientDirectives(outDir = "dist"): void {
  const metafiles = readdirSync(outDir).filter((name) => /^metafile-\w+\.json$/.test(name))
  if (metafiles.length === 0) {
    throw new Error(`No tsup metafile in ${outDir}. Set "metafile: true" in the tsup config.`)
  }

  const isClientModule = memoize((path: string) => /^["']use client["']/.test(readSource(path)))

  for (const name of metafiles) {
    const metafilePath = join(outDir, name)
    const { outputs } = JSON.parse(readFileSync(metafilePath, "utf-8")) as Metafile

    for (const [output, { inputs }] of Object.entries(outputs)) {
      if (!/\.[cm]?js$/.test(output) || !Object.keys(inputs).some(isClientModule)) continue
      const code = readFileSync(output, "utf-8")
      if (code.startsWith(DIRECTIVE)) continue
      // Same line, so source map line numbers stay correct.
      writeFileSync(output, `${DIRECTIVE};${code}`)
    }
    rmSync(metafilePath)
  }
}

function readSource(path: string): string {
  return readFileSync(path, "utf-8").trimStart()
}

function memoize(fn: (key: string) => boolean): (key: string) => boolean {
  const cache = new Map<string, boolean>()
  return (key) => {
    const cached = cache.get(key)
    if (cached !== undefined) return cached
    const value = fn(key)
    cache.set(key, value)
    return value
  }
}
