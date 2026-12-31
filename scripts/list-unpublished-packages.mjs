#!/usr/bin/env node
/**
 * Lists public workspace packages whose current version is not on npm yet.
 *
 * stdout: one `name@version` per line, empty when there is nothing to release.
 * stderr: human-readable log.
 *
 * CircleCI runs this on every `main` build to decide whether to publish.
 * It uses only Node built-ins so it can run before dependencies are installed,
 * and it never publishes. A registry error fails the run instead of being
 * mistaken for "nothing to release".
 */
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join, resolve } from "node:path"

const registry = (process.env.NPM_REGISTRY_URL ?? "https://registry.npmjs.org").replace(/\/$/, "")
const packages = resolve(import.meta.dirname, "../packages")

async function isPublished(name, version) {
  const url = `${registry}/${encodeURIComponent(name)}/${version}`
  const response = await fetch(url, { signal: AbortSignal.timeout(15_000) })
  if (response.status === 200) return true
  if (response.status === 404) return false
  throw new Error(`npm returned HTTP ${response.status} for ${name}@${version}`)
}

const manifests = readdirSync(packages)
  .map((directory) => join(packages, directory, "package.json"))
  .filter((path) => existsSync(path))
  .map((path) => JSON.parse(readFileSync(path, "utf8")))
  .filter((manifest) => !manifest.private)

for (const { name, version } of manifests) {
  const published = await isPublished(name, version)
  console.error(`${published ? "on npm     " : "UNPUBLISHED"} ${name}@${version}`)
  if (!published) console.log(`${name}@${version}`)
}
