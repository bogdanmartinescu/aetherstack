/**
 * Stdio handshake + tool smoke against a published-like artifact (dist/).
 */
import { execFileSync } from "node:child_process"
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { resolve } from "node:path"
import { afterEach, beforeAll, describe, expect, it } from "vitest"

const PKG_ROOT = resolve(__dirname, "../..")
const DIST_ENTRY = resolve(PKG_ROOT, "dist/index.js")
const CANONICAL = resolve(PKG_ROOT, "../../registry/public/registry.json")

const FIXTURE = {
  name: "aether-ui",
  homepage: "https://aether-ui.dev",
  version: "0.0.1",
  items: [
    {
      name: "button",
      type: "registry:ui",
      title: "Button",
      author: "aetherstack",
      description: "A button",
      ai: { intent: "clickable action", prompts: ["add a button"] },
      files: [{ path: "button.tsx", type: "registry:ui", target: "ui/button.tsx" }],
    },
    {
      name: "card",
      type: "registry:ui",
      title: "Card",
      author: "aetherstack",
      files: [{ path: "card.tsx", type: "registry:ui", target: "ui/card.tsx" }],
    },
  ],
}

let fixtureFile: string
let tmp: string

beforeAll(() => {
  // Always rebuild so this file does not depend on suite order (vitest may
  // run stdio before pack-smoke).
  execFileSync("pnpm", ["exec", "tsup"], {
    cwd: PKG_ROOT,
    stdio: "pipe",
    env: process.env,
  })
  if (!existsSync(DIST_ENTRY)) {
    throw new Error("MCP build did not produce dist/index.js")
  }
}, 60_000)

afterEach(() => {
  if (tmp) rmSync(tmp, { recursive: true, force: true })
})

async function withClient(
  env: Record<string, string>,
  fn: (client: Client) => Promise<void>,
): Promise<void> {
  const childEnv: Record<string, string> = {}
  for (const [key, value] of Object.entries(process.env)) {
    if (value !== undefined) childEnv[key] = value
  }
  delete childEnv["AETHER_REGISTRY_URL"]
  delete childEnv["AETHER_REGISTRY_FILE"]
  Object.assign(childEnv, env)

  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [DIST_ENTRY],
    env: childEnv,
    stderr: "pipe",
  })

  const client = new Client({ name: "aether-mcp-test", version: "0.0.0" })
  await client.connect(transport)
  try {
    await fn(client)
  } finally {
    await client.close()
  }
}

describe("MCP stdio handshake (M0-05)", () => {
  it("lists tools and answers list_components against a fixture registry", async () => {
    tmp = mkdtempSync(resolve(tmpdir(), "aether-mcp-stdio-"))
    fixtureFile = resolve(tmp, "registry.json")
    writeFileSync(fixtureFile, JSON.stringify(FIXTURE))

    await withClient({ AETHER_REGISTRY_FILE: fixtureFile }, async (client) => {
      const tools = await client.listTools()
      const names = tools.tools.map((t) => t.name).sort()
      expect(names).toEqual([
        "compose_block",
        "get_component",
        "install_component",
        "list_components",
      ])

      const listed = await client.callTool({
        name: "list_components",
        arguments: { type: "all" },
      })
      const text = JSON.stringify(listed)
      expect(text).toContain("button")
      expect(text).toContain("card")
      expect(text).toContain("npx @aetherstack/cli add button")
      const search = await client.callTool({
        name: "list_components",
        arguments: { query: "  AcTion  BUTTON " },
      })
      expect(JSON.stringify(search)).toContain("1 item")
      const install = await client.callTool({
        name: "install_component",
        arguments: { names: ["button", "button", "card"] },
      })
      expect(JSON.stringify(install)).toContain("npx @aetherstack/cli add button card")
      for (const [name, args] of [
        ["install_component", { names: [] }],
        ["install_component", { names: ["unknown"] }],
        ["install_component", { names: ["button", "unknown"] }],
        ["compose_block", { description: "   " }],
        ["compose_block", { description: "xyzzy" }],
      ] as const) {
        const result = await client.callTool({ name, arguments: args })
        expect(result.isError).toBe(true)
        expect(JSON.stringify(result)).not.toContain("cli add")
      }

      const missing = await client.callTool({
        name: "get_component",
        arguments: { name: "does-not-exist" },
      })
      expect(missing.isError).toBe(true)
    })
  }, 30_000)

  it("serves the bundled registry when no env overrides are set", async () => {
    if (!existsSync(CANONICAL)) {
      throw new Error("canonical registry missing")
    }
    const expected = JSON.parse(readFileSync(CANONICAL, "utf-8")) as { items: unknown[] }

    await withClient({}, async (client) => {
      const listed = await client.callTool({
        name: "list_components",
        arguments: { type: "all" },
      })
      const content = listed.content as Array<{ type: string; text?: string }>
      const text = content.map((c) => c.text ?? "").join("\n")
      expect(text).toMatch(new RegExp(`${expected.items.length} items?`))
      const charts = await client.callTool({
        name: "list_components",
        arguments: { query: "range-chart valueFormatter" },
      })
      expect(JSON.stringify(charts)).toContain("npx @aetherstack/cli add chart")
      for (const [description, names] of [
        ["build a pricing table", ["plan-pricing-table", "usage-pricing-table"]],
        ["build an e-commerce storefront", ["product-card", "variant-picker", "order-summary"]],
        ["build a product landing page", ["announcement-bar", "feature-tabs", "how-it-works"]],
      ] as const) {
        const plan = await client.callTool({ name: "compose_block", arguments: { description } })
        expect(plan.isError).not.toBe(true)
        const command = JSON.stringify(plan)
        expect(command).toContain("npx @aetherstack/cli add")
        for (const name of names) expect(command).toContain(name)
      }
    })
  }, 30_000)
})
