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
// Cover both sides of the Tailwind breakpoints, short landscape windows and UHD.
const sizes = [
  [320, 568],
  [360, 800],
  [375, 667],
  [390, 844],
  [430, 932],
  [568, 320],
  [639, 800],
  [640, 800],
  [767, 1024],
  [768, 1024],
  [844, 390],
  [1023, 768],
  [1024, 768],
  [1279, 720],
  [1280, 720],
  [1366, 900],
  [1440, 900],
  [1535, 864],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
  [3840, 2160],
]
const screens = sizes.map(([width, height]) => ({
  width,
  height,
  theme: width < 1024 ? "light" : "dark",
  audit: width === 390 || width === 1366,
}))

async function inspect(page, item) {
  const path = sections[item.type] + "/" + item.name + "/"
  await page.goto(base + path, { waitUntil: "domcontentloaded" })
  const preview = page.locator("[data-doc-preview]").first()
  await preview.waitFor()
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") })
  const findings = []
  for (const { width, height, theme, audit } of screens) {
    await page.setViewportSize({ width, height })
    if (width === 320 || width === 1024) await page.emulateMedia({ colorScheme: theme })
    await page.waitForFunction((mode) => document.documentElement.classList.contains(mode), theme)
    await page.evaluate(() => document.fonts.ready)
    const result = await preview.evaluate(async (frame, runAxe) => {
      const area = frame.querySelector("[dir]")?.firstElementChild
      const examples = document.querySelectorAll("[data-doc-variation] > div:first-of-type")
      const problems = []
      if (runAxe) {
        for (const region of [frame, ...examples]) {
          const { violations } = await window.axe.run(region, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
            resultTypes: ["violations"],
          })
          for (const v of violations) problems.push(v.id + " " + v.nodes[0].target.join(" "))
        }
      }
      if (document.documentElement.scrollWidth > innerWidth) problems.push("Document overflows")
      for (const example of examples) {
        if (example.scrollWidth > example.clientWidth + 1)
          problems.push("Variation scrolls horizontally")
      }
      if (!area?.childElementCount) problems.push("Empty preview")
      if (area && area.scrollWidth > area.clientWidth + 1)
        problems.push("Preview scrolls horizontally")
      if (frame.querySelectorAll('[aria-label="Preview controls"] button').length !== 3)
        problems.push("Missing preview controls")
      return problems
    }, audit)
    for (const issue of result) findings.push(path + " " + width + " " + issue)
  }
  return findings
}

async function checkCode(page) {
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") })
  for (const mode of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme: mode })
    await page.waitForFunction((mode) => document.documentElement.classList.contains(mode), mode)
    const issues = await page.evaluate(async () => {
      const { violations } = await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        resultTypes: ["violations"],
      })
      return violations.flatMap((v) => v.nodes.map((n) => [v.id, n.target]))
    })
    assert.deepEqual(issues, [])
    for (const lang of ["tsx", "json", "bash"]) {
      const sample = page.locator('pre[data-language="' + lang + '"]')
      await sample.scrollIntoViewIfNeeded()
      assert.ok(
        await sample.evaluate((pre) => pre.scrollWidth <= pre.clientWidth + 1),
        lang + " overflows the code pane",
      )
      const result = await sample.evaluate(async (pre) => {
        const tokens = [...pre.querySelectorAll("code span:not(.code-gutter)")]
        const colors = new Set(tokens.map((node) => getComputedStyle(node).color))
        const { violations } = await window.axe.run(pre, {
          runOnly: { type: "rule", values: ["color-contrast"] },
        })
        return {
          count: colors.size,
          issues: violations.flatMap((v) => v.nodes.map((n) => n.failureSummary)),
        }
      })
      assert.ok(result.count >= 3, mode + " " + lang + " has too few syntax colors")
      assert.deepEqual(
        result.issues,
        [],
        mode + " " + lang + " contrast: " + result.issues.join(" "),
      )
    }
  }
  const tsx = page.locator('pre[data-language="tsx"] code')
  const original = await tsx.textContent()
  assert.ok(
    original.startsWith("import { ArrowRight }") &&
      original.includes("\n\nexport function SaveBar"),
  )
  assert.equal(await tsx.locator(".code-gutter").count(), original.split("\n").length)
  const copy = page.getByRole("button", { name: "Copy components/save-bar.tsx" })
  await copy.click()
  await page.waitForFunction(() => window.getSelection().toString().length > 0)
  assert.equal(await page.evaluate(() => window.getSelection().toString()), original)
  const config = JSON.parse(await page.locator('pre[data-language="json"] code').textContent())
  assert.equal(config.mcpServers["aether-ui"].command, "npx")
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          window.copiedCode = text
        },
      },
    }),
  )
  await copy.click()
  await page.waitForFunction(() => window.copiedCode)
  assert.equal(await page.evaluate(() => window.copiedCode), original)
}

async function checkLanding(browser) {
  const page = await browser.newPage({ reducedMotion: "reduce" })
  const errors = []
  page.setDefaultTimeout(15000)
  page.on("pageerror", (error) => errors.push(error.message))
  const button = (name) => page.getByRole("button", { name, exact: true })
  const tab = (name) => page.getByRole("tab", { name, exact: true })
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true }),
  )
  await page.goto(base)
  for (const { width, height, theme } of screens) {
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ colorScheme: theme })
    await page.waitForFunction((mode) => document.documentElement.classList.contains(mode), theme)
    await page.evaluate(() => document.fonts.ready)
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      "Landing overflow at " + width,
    )
  }
  await page.setViewportSize({ width: 320, height: 568 })
  await button("Jade").click()
  await button("All colors, Jade").click()
  const picker = page.getByRole("group", { name: "Accent colors", exact: true })
  const colors = await picker
    .locator("button > span")
    .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).backgroundColor))
  assert.equal(new Set(colors).size, 16)
  await picker.getByRole("button", { name: "Plum" }).click()
  await page.keyboard.press("Escape")
  await page.reload()
  await button("All colors, Plum").click()
  await button("Use default").click()
  await page.keyboard.press("Escape")
  assert.equal(await page.locator("html").getAttribute("data-accent"), null)
  await page
    .getByRole("button", { name: /Copy .*cli init/ })
    .first()
    .click()
  await page
    .getByText(/Copy unavailable/)
    .first()
    .waitFor()
  const subscriptions = page.getByRole("table", { name: "Workspace plans" })
  await page.getByRole("radio", { name: "Monthly" }).focus()
  await page.keyboard.press("ArrowRight")
  assert.match(await subscriptions.innerText(), /\$290/)
  await tab("Usage").click()
  const volume = page.getByRole("slider", { name: "Monthly exports" })
  await volume.focus()
  await page.keyboard.press("End")
  assert.match(await page.locator('tr[aria-current="true"]').innerText(), /\$0\.18/)
  await page.keyboard.press("Home")
  assert.match(await page.locator('tr[aria-current="true"]').innerText(), /\$0\.40/)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await checkCode(page)
  await button("7 days").click()
  await page.getByText("$6,940", { exact: true }).waitFor()
  await button("Show share").click()
  const channels = page.getByRole("figure", { name: "Sales by channel" })
  assert.match(await channels.innerText(), /%/)
  await button("Show bars").click()
  assert.doesNotMatch(await channels.innerText(), /%/)
  await tab("Analytics").focus()
  await page.keyboard.press("ArrowRight")
  await page.getByText("Team", { exact: true }).first().click()
  await page.getByText("$68", { exact: true }).first().waitFor()
  await button("Add to cart").click()
  await page.getByText(/Field notes · Team/).waitFor()
  await button("Remove from cart").click()
  assert.ok(await page.getByRole("radio", { name: "Team" }).isChecked())
  await tab("AI chat").click()
  await page.getByText("Show the flaky test", { exact: true }).waitFor()
  await page.goto(base + "blocks/variant-picker/")
  const controls = page.getByRole("group", { name: "Preview controls" })
  await controls.getByText("Narrow").click()
  await controls.getByText("RTL").click()
  await page.locator("[data-doc-preview] [dir=rtl]").first().waitFor()
  await page.getByText("A6", { exact: true }).first().click()
  assert.ok(await page.getByRole("radio", { name: "A6" }).isChecked())
  await controls.getByText("Reset").click()
  assert.ok(await page.getByRole("radio", { name: "A5" }).isChecked())
  await page.goto(base + "blocks/login-block/")
  const preview = page.locator("[data-doc-preview]")
  for (const signup of [false, true]) {
    const submit = preview.locator('button[type="submit"]')
    await submit.click()
    await preview.getByText("Email is required").waitFor()
    if (signup) await preview.locator('input[type="text"]').fill("Sample User")
    const email = preview.locator('input[type="email"]')
    await email.fill("demo@example.com")
    await preview.locator('input[type="password"]').fill("sample-only")
    await submit.click()
    const status = preview.getByRole("status").filter({ hasText: "Validation passed" })
    await status.waitFor()
    await email.clear()
    await status.waitFor({ state: "hidden" })
    for (const id of signup ? ["terms-link", "privacy-link"] : ["password-link"]) {
      await preview.locator('a[href="#' + id + '"]').click()
      await preview.locator("#" + id).waitFor()
    }
    const next = signup ? "login-block" : "signup-block"
    await preview.locator('a[href="/blocks/' + next + '/"]').click()
    await page.waitForURL(base + "blocks/" + next + "/")
  }
  // Hydrate the exported Calendar with a browser clock outside the example month.
  await page.clock.setFixedTime(new Date("2031-01-01T12:00:00Z"))
  await page.goto(base + "components/calendar/")
  const calendar = page.locator("[data-doc-preview]").first()
  await calendar.getByRole("grid", { name: "May 2026" }).waitFor()
  await calendar.getByRole("button", { name: /next month/i }).click()
  await calendar.getByRole("grid", { name: "June 2026" }).waitFor()
  assert.deepEqual(errors, [])
  await page.close()
  console.log("Landing, accent and preview controls passed.")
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
        const findings = await inspect(page, item)
        if (findings.length) console.log(findings.join("\n"))
        failures.push(...findings)
      } catch (error) {
        failures.push(item.name + " " + error.message)
      }
      if (pending.length && pending.length % 20 === 0) console.log(pending.length + " remaining")
    }
    await page.close()
  }
  try {
    if (process.argv.includes("--landing")) return await checkLanding(browser)
    await Promise.all([
      worker(),
      worker(),
      worker(),
      checkLanding(browser).catch((error) => {
        console.error(error)
        failures.push(error.message)
      }),
    ])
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
