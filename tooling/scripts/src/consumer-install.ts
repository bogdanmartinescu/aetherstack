#!/usr/bin/env node
/**
 * M0-07: Pack publishable artifacts and prove they install/build in isolated
 * Next.js and Vite fixtures on every supported React major (M1-01). Also smoke-tests `aether-ui add` against a local
 * registry static server.
 *
 * Usage (from repo root):
 *   pnpm --filter @aetherstack/scripts consumer-install
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { execFileSync, spawn, type ChildProcess } from "node:child_process"
import {
  assertEngines,
  collectWorkspaceVersions,
  packPublishable,
  type PackedArtifact,
} from "./lib/pack-publishable"

const REPO_ROOT = resolve(__dirname, "../../..")
const FIXTURES_DIR = join(REPO_ROOT, "tooling/fixtures")
const REGISTRY_DIR = join(REPO_ROOT, "apps/registry-public/public/r")

const PACKAGES_TO_PACK = ["utils", "icons", "ui", "patterns", "blocks", "cli"] as const
const FIXTURE_PACKAGES = ["utils", "icons", "ui", "patterns", "blocks"].map(
  (name) => `@aetherstack/${name}`,
)

interface FixtureVariant {
  label: string
  template: "next-app" | "vite-app"
  reactMajor: "18" | "19"
  tailwindMajor: "3" | "4"
  /** Dependency ranges that replace the ones in the fixture's package.json. */
  versions: Record<string, string>
}

/** Keep in step with docs/architecture/supported-versions.md. */
const REACT_18 = {
  react: "^18.3.1",
  "react-dom": "^18.3.1",
  "@types/react": "^18.3.1",
  "@types/react-dom": "^18.3.0",
}
const REACT_19 = {
  react: "^19.0.0",
  "react-dom": "^19.0.0",
  "@types/react": "^19.0.0",
  "@types/react-dom": "^19.0.0",
}
const FIXTURE_VARIANTS: FixtureVariant[] = [
  {
    label: "next14-react18-tailwind3",
    template: "next-app",
    reactMajor: "18",
    tailwindMajor: "3",
    versions: { ...REACT_18, next: "^14.2.0" },
  },
  {
    label: "next16-react19-tailwind4",
    template: "next-app",
    reactMajor: "19",
    tailwindMajor: "4",
    versions: { ...REACT_19, next: "^16.0.0" },
  },
  {
    label: "vite5-react18-tailwind3",
    template: "vite-app",
    reactMajor: "18",
    tailwindMajor: "3",
    versions: { ...REACT_18, vite: "^5.4.0", "@vitejs/plugin-react": "^4.3.0", vitest: "^3.2.0" },
  },
  {
    label: "vite8-react19-tailwind4",
    template: "vite-app",
    reactMajor: "19",
    tailwindMajor: "4",
    versions: { ...REACT_19, vite: "^8.0.0", "@vitejs/plugin-react": "^6.0.0", vitest: "^5.0.0" },
  },
]

function log(message: string): void {
  process.stdout.write(`${message}\n`)
}

function run(command: string, args: string[], cwd: string, env?: NodeJS.ProcessEnv): void {
  log(`$ ${command} ${args.join(" ")}  (cwd=${cwd})`)
  execFileSync(command, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, ...env },
  })
}

function buildPackages(): void {
  run("pnpm", ["--filter", "@aetherstack/utils", "build"], REPO_ROOT)
  run("pnpm", ["--filter", "@aetherstack/icons", "build"], REPO_ROOT)
  run("pnpm", ["--filter", "@aetherstack/ui", "build"], REPO_ROOT)
  run("pnpm", ["--filter", "@aetherstack/patterns", "build"], REPO_ROOT)
  run("pnpm", ["--filter", "@aetherstack/blocks", "build"], REPO_ROOT)
  run("pnpm", ["--filter", "@aetherstack/cli", "build"], REPO_ROOT)
  run("pnpm", ["--filter", "@aetherstack/scripts", "build-registry"], REPO_ROOT)
}

function packArtifacts(outDir: string): PackedArtifact[] {
  const versions = collectWorkspaceVersions(REPO_ROOT)
  mkdirSync(outDir, { recursive: true })
  const packed: PackedArtifact[] = []
  for (const dir of PACKAGES_TO_PACK) {
    packed.push(packPublishable(join(REPO_ROOT, "packages", dir), outDir, versions))
  }
  return packed
}

function assertNoWorkspaceSpecs(tarballDir: string, artifacts: PackedArtifact[]): void {
  for (const artifact of artifacts) {
    const extract = mkdtempSync(join(tmpdir(), "aether-inspect-"))
    try {
      execFileSync("tar", ["-xzf", artifact.tarball, "-C", extract], { stdio: "pipe" })
      const pkg = JSON.parse(readFileSync(join(extract, "package/package.json"), "utf-8")) as {
        main?: string
        dependencies?: Record<string, string>
        publishConfig?: unknown
      }
      if (pkg.publishConfig) {
        throw new Error(`${artifact.name}: packed package.json still has publishConfig`)
      }
      // icons has no build step yet and ships its TypeScript source.
      if (pkg.main?.endsWith(".ts") && artifact.name !== "@aetherstack/icons") {
        throw new Error(
          `${artifact.name}: packed main still points at TypeScript source (${pkg.main})`,
        )
      }
      for (const [name, spec] of Object.entries(pkg.dependencies ?? {})) {
        if (spec.startsWith("workspace:")) {
          throw new Error(`${artifact.name}: packed dependency ${name} is still ${spec}`)
        }
      }
      log(`✓ ${artifact.name}@${artifact.version} publish-ready (${artifact.tarball})`)
    } finally {
      rmSync(extract, { recursive: true, force: true })
    }
  }
  void tarballDir
}

function installFixture(
  variant: FixtureVariant,
  workRoot: string,
  artifacts: PackedArtifact[],
): string {
  const dest = join(workRoot, variant.label)
  cpSync(join(FIXTURES_DIR, variant.template), dest, { recursive: true })

  const manifestPath = join(dest, "package.json")
  const manifest = JSON.parse(readFileSync(manifestPath, "utf-8")) as {
    dependencies: Record<string, string>
    devDependencies: Record<string, string>
  }
  for (const [name, range] of Object.entries(variant.versions)) {
    const group = [manifest.dependencies, manifest.devDependencies].find((deps) => name in deps)
    if (!group) throw new Error(`${variant.label}: ${name} is not in the fixture's package.json`)
    group[name] = range
  }
  if (variant.tailwindMajor === "4") {
    useTailwind4(variant, dest, manifest.devDependencies)
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n")

  const tarballs = FIXTURE_PACKAGES.map((name) => {
    const artifact = artifacts.find((a) => a.name === name)
    if (!artifact) throw new Error(`Missing packed ${name} artifact`)
    return artifact.tarball
  })

  // Use npm for fixture installs so local pnpm 10+/12 "ignored builds" policies
  // (e.g. esbuild) cannot block CI-equivalent consumer verification. npm also
  // fails on peer dependency conflicts, which is part of what this verifies.
  run("npm", ["install", "--no-fund", "--no-audit", ...tarballs], dest)

  const installed = JSON.parse(
    readFileSync(join(dest, "node_modules/react/package.json"), "utf-8"),
  ) as { version: string }
  if (installed.version.split(".")[0] !== variant.reactMajor) {
    throw new Error(
      `${variant.label}: expected React ${variant.reactMajor}, got ${installed.version}`,
    )
  }
  return dest
}

/** Swap the fixture's Tailwind 3 setup for the CSS-only Tailwind 4 one. */
function useTailwind4(
  variant: FixtureVariant,
  dest: string,
  devDependencies: Record<string, string>,
): void {
  cpSync(join(FIXTURES_DIR, "tailwind-4", variant.template), dest, { recursive: true })
  rmSync(join(dest, "tailwind.config.ts"))
  delete devDependencies["autoprefixer"]
  delete devDependencies["tailwindcss-animate"]
  devDependencies["tailwindcss"] = "^4.1.0"

  if (variant.template === "next-app") {
    devDependencies["@tailwindcss/postcss"] = "^4.1.0"
  } else {
    rmSync(join(dest, "postcss.config.mjs"))
    delete devDependencies["postcss"]
    devDependencies["@tailwindcss/vite"] = "^4.1.0"
  }
}

function verifyFixture(variant: FixtureVariant, dir: string): void {
  run("npm", ["run", "build"], dir, { NEXT_TELEMETRY_DISABLED: "1" })

  if (variant.template === "vite-app") {
    run("npm", ["test"], dir, { VITE_EXPECTED_REACT_MAJOR: variant.reactMajor })
  } else {
    assertServerRendered(dir)
  }
  assertStyled(variant, dir)
  log(`✓ ${variant.label}`)
}

/** Component classes only reach the CSS when Tailwind scans the packages. */
function assertStyled(variant: FixtureVariant, dir: string): void {
  const outDir = join(dir, variant.template === "vite-app" ? "dist" : ".next/static")
  const css = readdirSync(outDir, { recursive: true, encoding: "utf-8" })
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(join(outDir, file), "utf-8"))
    .join("\n")

  // One class each from the login block, switch and shell, then animation and theme output.
  const expected = [".peer", "bg-input", ".min-h-screen", "@keyframes enter", "--sidebar-ring"]
  for (const text of expected) {
    if (!css.includes(text)) throw new Error(`${variant.label}: built CSS is missing "${text}"`)
  }
}

/** The page is prerendered, so its HTML proves the server render succeeded. */
function assertServerRendered(dir: string): void {
  const html = readFileSync(join(dir, ".next/server/app/index.html"), "utf-8")
  for (const text of [
    "Server-styled link",
    "Server badge",
    "First panel",
    "Server metric",
    "Server starter",
    "Free digital delivery",
    "Choose a license",
    "Team license",
    "Online orders",
    "Open dialog",
  ]) {
    if (!html.includes(text)) throw new Error(`Prerendered page is missing "${text}"`)
  }
}

/**
 * Serve registry JSON from a **child process**. A same-process HTTP server cannot
 * answer while `execFileSync` blocks the event loop (CLI fetch would time out).
 */
function startRegistryServer(workRoot: string): { child: ChildProcess; baseUrl: string } {
  if (!existsSync(REGISTRY_DIR)) {
    throw new Error(`Registry output missing at ${REGISTRY_DIR}. Run build-registry first.`)
  }

  const portFile = join(workRoot, "registry-port")
  const script = `
const http = require("http");
const fs = require("fs");
const path = require("path");
const dir = ${JSON.stringify(REGISTRY_DIR)};
const portFile = ${JSON.stringify(portFile)};
const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  const match = url.pathname.match(/^\\/r\\/([\\w.-]+\\.json)$/);
  if (!match) { res.statusCode = 404; res.end("not found"); return; }
  const file = path.join(dir, match[1]);
  if (!fs.existsSync(file)) { res.statusCode = 404; res.end("not found"); return; }
  res.setHeader("Content-Type", "application/json");
  res.end(fs.readFileSync(file));
});
server.listen(0, "127.0.0.1", () => {
  const addr = server.address();
  fs.writeFileSync(portFile, String(addr.port));
});
`

  const child = spawn(process.execPath, ["-e", script], {
    stdio: ["ignore", "ignore", "inherit"],
    detached: false,
  })

  const started = Date.now()
  while (Date.now() - started < 10_000) {
    if (existsSync(portFile)) {
      const listenPort = readFileSync(portFile, "utf-8").trim()
      if (/^\d+$/.test(listenPort)) {
        return { child, baseUrl: `http://127.0.0.1:${listenPort}` }
      }
    }
    execFileSync(process.execPath, [
      "-e",
      "Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,50)",
    ])
  }

  child.kill("SIGTERM")
  throw new Error("Registry server did not publish a port file in time")
}

function cliAddSmoke(workRoot: string, artifacts: PackedArtifact[], registryUrl: string): void {
  const cli = artifacts.find((a) => a.name === "@aetherstack/cli")
  if (!cli) throw new Error("Missing packed CLI artifact")

  const project = join(workRoot, "cli-consumer")
  const components = "src/components/ui"
  mkdirSync(project, { recursive: true })
  writeFileSync(
    join(project, "package.json"),
    JSON.stringify({ name: "aether-cli-consumer", private: true, version: "0.0.0" }, null, 2) +
      "\n",
  )
  writeFileSync(
    join(project, "aether.json"),
    JSON.stringify(
      {
        registry: registryUrl,
        aliases: {
          components,
          utils: "src/lib",
        },
      },
      null,
      2,
    ) + "\n",
  )

  run("npm", ["install", "--no-fund", "--no-audit", cli.tarball], project)

  // Probe registry before invoking CLI (surfaces server issues clearly).
  execFileSync(
    process.execPath,
    [
      "-e",
      `
      (async () => {
        const r = await fetch(${JSON.stringify(`${registryUrl}/r/button.json`)});
        if (!r.ok) throw new Error("probe status " + r.status);
        const j = await r.json();
        if (j.name !== "button") throw new Error("bad item");
        console.log("registry ok");
      })().catch((e) => { console.error(e); process.exit(1); });
      `,
    ],
    { stdio: "inherit" },
  )

  const cliBin = join(project, "node_modules", "@aetherstack", "cli", "dist", "index.js")
  run(process.execPath, [cliBin, "add", "button", "--registry", registryUrl], project)

  const installed = join(project, components, "button.tsx")
  if (!existsSync(installed)) {
    throw new Error(`CLI add button did not write ${installed}`)
  }
  if (existsSync(join(project, "components/ui/button.tsx"))) {
    throw new Error("CLI add button also wrote outside the configured components directory")
  }
  log(`✓ CLI add button wrote ${installed}`)
}

function main(): void {
  assertEngines()
  log(`Node ${process.version}; repo ${REPO_ROOT}`)

  const workRoot = mkdtempSync(join(tmpdir(), "aether-consumer-"))
  const tarballDir = join(workRoot, "tarballs")
  log(`Work root: ${workRoot}`)

  try {
    buildPackages()
    const artifacts = packArtifacts(tarballDir)
    assertNoWorkspaceSpecs(tarballDir, artifacts)

    for (const variant of FIXTURE_VARIANTS) {
      verifyFixture(variant, installFixture(variant, workRoot, artifacts))
    }

    const { child, baseUrl } = startRegistryServer(workRoot)
    try {
      cliAddSmoke(workRoot, artifacts, baseUrl)
    } finally {
      child.kill("SIGTERM")
    }

    log("")
    log("consumer-install: all checks passed.")
  } finally {
    // Keep artifacts on failure for debugging when KEEP_CONSUMER_WORK=1.
    if (process.env["KEEP_CONSUMER_WORK"] === "1") {
      log(`KEEP_CONSUMER_WORK=1 — left ${workRoot}`)
    } else {
      rmSync(workRoot, { recursive: true, force: true })
    }
  }
}

try {
  main()
} catch (err: unknown) {
  process.stderr.write(
    `consumer-install failed: ${err instanceof Error ? err.message : String(err)}\n`,
  )
  process.exit(1)
}
