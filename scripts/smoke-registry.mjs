import assert from "node:assert/strict"
import { setTimeout as sleep } from "node:timers/promises"
import { readFile } from "node:fs/promises"
import { assertRegistryBuild } from "./deployed-build.mjs"

const expectBuild = process.argv.includes("--expect-build")
const input =
  process.argv.slice(2).find((arg) => arg !== "--expect-build") ??
  process.env.REGISTRY_SMOKE_BASE_URL
assert.ok(input, "Pass the registry preview URL or set REGISTRY_SMOKE_BASE_URL")

const base = new URL(input)
const host = base.hostname.toLowerCase()
assert.equal(base.protocol, "https:", "Smoke tests require HTTPS")
assert.ok(
  host === "registry.aether-ui.dev" || host.endsWith(".workers.dev"),
  "Only the registry custom domain or a workers.dev preview is permitted",
)
assert.equal(base.username, "", "Do not embed credentials in the URL")
assert.equal(base.password, "", "Do not embed credentials in the URL")
assert.equal(base.pathname, "/", "Use the origin URL without a path")
assert.equal(base.search, "", "Remove query parameters from the origin URL")
assert.equal(base.hash, "", "Remove URL fragments from the origin URL")

async function check(path, expectedStatus = 200) {
  let lastError
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(new URL(path, base), {
        signal: AbortSignal.timeout(15_000),
        redirect: "error",
      })
      if (response.status === expectedStatus) return response
      lastError = new Error(`${path}: expected ${expectedStatus}, received ${response.status}`)
    } catch (error) {
      lastError = error
    }
    if (attempt < 3) await sleep(2_000)
  }
  throw lastError
}

const manifestResponse = await check("/r/registry.json")
assert.match(
  manifestResponse.headers.get("content-type") ?? "",
  /application\/json/i,
  "Registry manifest must be JSON",
)
assert.equal(manifestResponse.headers.get("access-control-allow-origin"), "*")
assert.match(manifestResponse.headers.get("cache-control") ?? "", /max-age=60/)
const manifest = await manifestResponse.json()
assert.equal(manifest.name, "aether-ui")
assert.ok(Array.isArray(manifest.items) && manifest.items.length > 0)

const buttonResponse = await check("/r/button.json")
assert.equal(buttonResponse.headers.get("access-control-allow-origin"), "*")
assert.equal((await buttonResponse.json()).name, "button")
const llmsResponse = await check("/llms.txt")
const discovery = await llmsResponse.text()
assert.match(discovery, /Aether UI/)
if (expectBuild) {
  const schemaResponse = await check("/schema.json")
  assert.match(schemaResponse.headers.get("content-type") ?? "", /application\/json/i)
  assert.equal(schemaResponse.headers.get("access-control-allow-origin"), "*")
  assert.equal(schemaResponse.headers.get("x-robots-tag"), "noindex")
  assert.match(schemaResponse.headers.get("cache-control") ?? "", /max-age=300\b/)
  assert.deepEqual(
    await schemaResponse.json(),
    JSON.parse(await readFile("apps/registry-public/out/schema.json", "utf8")),
    "Deployed CLI editor schema differs from the build",
  )
  for (const response of [manifestResponse, buttonResponse, llmsResponse, schemaResponse]) {
    assert.equal(response.headers.get("x-content-type-options"), "nosniff", response.url)
  }
  assertRegistryBuild(
    manifest,
    JSON.parse(await readFile("apps/registry-public/out/r/registry.json", "utf8")),
  )
  // Check the individual files fetched by the CLI as well as the search index.
  for (const name of ["data-table", "feature-tabs", "plan-pricing-table", "usage-pricing-table"]) {
    const response = await check(`/r/${name}.json`)
    assert.equal(response.headers.get("access-control-allow-origin"), "*")
    assert.deepEqual(
      await response.json(),
      manifest.items.find((item) => item.name === name),
      `Stale registry item: ${name}`,
    )
  }
  assert.ok(
    discovery === (await readFile("apps/registry-public/out/llms.txt", "utf8")),
    "Deployed registry discovery text differs from the build",
  )
}
await check("/")
await check("/r/aether-ui-nonexistent-component.json", 404)

console.log(`Registry smoke passed: ${base.origin}, ${manifest.items.length} items`)
