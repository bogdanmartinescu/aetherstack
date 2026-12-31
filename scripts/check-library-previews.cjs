// Optional local browser audit. See docs/roadmap/audits/library-review.md for setup.
const assert = require("node:assert/strict")
const { chromium } = require("playwright-core")
const { items } = require("../registry/public/registry.json")

const base = "http://127.0.0.1:4391/"
const sections = {
  "registry:ui": "components",
  "registry:pattern": "patterns",
  "registry:block": "blocks",
}
const screens = [
  { width: 390, height: 844, theme: "light" },
  { width: 1366, height: 900, theme: "dark" },
]

async function inspect(page, item) {
  const path = sections[item.type] + "/" + item.name + "/"
  await page.goto(base + path, { waitUntil: "domcontentloaded" })
  const preview = page.locator("[data-doc-preview]").first()
  await preview.waitFor()
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") })
  const findings = []
  for (const { width, height, theme } of screens) {
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ colorScheme: theme })
    await page.waitForFunction((mode) => document.documentElement.classList.contains(mode), theme)
    await page.evaluate(() => document.fonts.ready)
    const result = await preview.evaluate(async (frame) => {
      const area = frame.querySelector("[dir]")?.firstElementChild
      const { violations } = await window.axe.run(frame, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        resultTypes: ["violations"],
      })
      const problems = violations.map((v) => v.id + " " + v.nodes[0].target.join(" "))
      if (document.documentElement.scrollWidth > innerWidth) problems.push("Document overflows")
      if (!area?.childElementCount) problems.push("Empty preview")
      if (area && area.scrollWidth > area.clientWidth + 1)
        problems.push("Preview scrolls horizontally")
      if (frame.querySelectorAll('[aria-label="Preview controls"] button').length !== 3)
        problems.push("Missing preview controls")
      return problems
    })
    for (const issue of result) findings.push(path + " " + width + " " + issue)
  }
  return findings
}

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true })
  const failures = []
  const pending = items.slice()
  async function worker() {
    const page = await browser.newPage({ reducedMotion: "reduce" })
    page.setDefaultTimeout(15000)
    page.on("pageerror", (error) => failures.push(page.url() + " " + error.message))
    while (pending.length) {
      const item = pending.shift()
      try {
        failures.push(...(await inspect(page, item)))
      } catch (error) {
        failures.push(item.name + " " + error.message)
      }
      if (pending.length % 20 === 0) console.log(pending.length + " remaining")
    }
    await page.close()
  }
  try {
    await Promise.all([worker(), worker(), worker()])
    console.log("Inspected " + items.length + " previews at " + screens.length + " sizes.")
    assert.deepEqual(failures, [])
  } finally {
    await browser.close()
  }
}
run().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
