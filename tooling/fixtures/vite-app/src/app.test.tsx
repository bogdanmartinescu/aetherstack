import { StrictMode, version } from "react"
import { cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { App } from "./app"

// Radix measures switches with ResizeObserver, which jsdom does not provide.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", ResizeObserverStub)
  vi.spyOn(console, "error")
  render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})

afterEach(() => {
  // React reports removed APIs, invalid props and missing keys here.
  expect(console.error).not.toHaveBeenCalled()
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it("runs on the React major this fixture was installed with", () => {
  const expected = import.meta.env.VITE_EXPECTED_REACT_MAJOR as string | undefined
  expect(expected).toBeTruthy()
  expect(version.split(".")[0]).toBe(expected)
})

it("renders custom and Lucide icons", () => {
  expect(screen.getByRole("img", { name: "Aether" })).toBeTruthy()
  expect(screen.getByRole("img", { name: "Lucide check" })).toBeTruthy()
})

it("opens a dialog, closes it with Escape and restores focus", async () => {
  const user = userEvent.setup()
  const trigger = screen.getByRole("button", { name: "Open dialog" })

  await user.click(trigger)
  expect(screen.getByRole("dialog", { name: "Fixture dialog" })).toBeTruthy()

  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  expect(document.activeElement).toBe(trigger)
})

it("moves between tabs with the keyboard", async () => {
  const user = userEvent.setup()

  await user.click(screen.getByRole("tab", { name: "First" }))
  await user.keyboard("{ArrowRight}")
  expect(screen.getByText("Second panel")).toBeTruthy()
  expect(screen.queryByText("First panel")).toBeNull()
})

it("updates controlled state from a switch", async () => {
  await userEvent.setup().click(screen.getByRole("switch", { name: "Notifications" }))
  expect(screen.getByText("Notifications on")).toBeTruthy()
})

it("renders chart values and updates the price from a radio group", async () => {
  expect(screen.getByRole("figure", { name: "Daily sales" }).textContent).toContain("Tue: 18")
  expect(screen.getByText("$24")).toBeTruthy()
  await userEvent.setup().click(screen.getByText("Team"))
  expect(screen.getByText("$68")).toBeTruthy()
})

it("renders channel shares using the installed UI package", () => {
  expect(screen.getByRole("figure", { name: "Channels" }).textContent).toContain("(75%)")
})

it("changes billing periods and identifies the current volume rate", async () => {
  const user = userEvent.setup()
  await user.click(screen.getByRole("radio", { name: "Annual" }))
  expect(screen.getByRole("table", { name: "Subscriptions" }).textContent).toContain("$290")
  expect(screen.getByRole("table", { name: "Rates" }).textContent).toContain("Current rate")
})
