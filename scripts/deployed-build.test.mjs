import assert from "node:assert/strict"
import test from "node:test"
import { assertDocsBuild, assertRegistryBuild } from "./deployed-build.mjs"

test("the homepage must include this build's nonempty ID", () => {
  const html = '<script>self.__next_f.push([1,"current-build-id"])</script>'
  assertDocsBuild(html, "current-build-id\n")
  assert.throws(() => assertDocsBuild(html, "old-build-id"), /does not match/)
  assert.throws(() => assertDocsBuild(html, "\n"), /Missing/)
})

test("a stale source file fails even if the registry names and count match", () => {
  const catalog = (content) => ({ items: [{ name: "button", files: [{ content }] }] })
  assertRegistryBuild(catalog("new"), catalog("new"))
  assert.throws(() => assertRegistryBuild(catalog("old"), catalog("new")), /differs/)
})
