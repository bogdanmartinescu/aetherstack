import assert from "node:assert/strict"
import { isDeepStrictEqual } from "node:util"

// Next embeds the build ID in the exported App Router HTML. Check the same
// identifier before upload and over HTTPS, allowing HTML rewrites at the edge.
export function assertDocsBuild(html, buildId) {
  assert.ok(buildId.trim(), "Missing Next build ID")
  assert.ok(html.includes(buildId.trim()), "HTML does not match the docs build ID")
}

export function assertRegistryBuild(manifest, expected) {
  assert.ok(
    isDeepStrictEqual(manifest, expected),
    "Deployed registry differs from the built manifest, including component source",
  )
}
