import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, describe, it, vi } from "vitest"
import { PlanPricingTable, UsagePricingTable } from "../index"

const plans = [
  {
    id: "studio",
    name: "Studio",
    monthly: { price: "$29", action: { label: "Choose", href: "/monthly" } },
    annual: { price: "$290", detail: "Save $58", action: { label: "Choose", href: "/annual" } },
  },
]
const rates = [
  { upTo: 100, price: "$1" },
  { upTo: 200, price: "$0.70" },
  { upTo: null, price: "$0.50" },
]
describe("Pricing tables", () => {
  it("switches the full offer with the keyboard without submitting the form", async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    const submit = vi.fn()
    render(
      <form onSubmit={submit}>
        <PlanPricingTable plans={plans} title="Offers" onPeriodChange={change} />
      </form>,
    )
    const table = within(screen.getByRole("table", { name: "Offers" }))
    expect(table.getByText("$29")).toBeVisible()
    expect(table.getByRole("link", { name: /Choose Studio/ })).toHaveAttribute("href", "/monthly")
    await user.tab()
    await user.keyboard("{ArrowRight}")
    expect(screen.getByRole("radio", { name: "Annual" })).toBeChecked()
    expect(table.getByText("$290")).toBeVisible()
    expect(table.getByText("Save $58")).toBeVisible()
    expect(table.getByRole("link")).toHaveAttribute("href", "/annual")
    expect(change).toHaveBeenCalledWith("annual")
    expect(submit).not.toHaveBeenCalled()
  })
  it("supports an annual default and no offers", () => {
    const { rerender } = render(
      <PlanPricingTable title="Subscriptions" defaultPeriod="annual" plans={plans} />,
    )
    expect(screen.getByRole("radio", { name: "Annual" })).toBeChecked()
    rerender(<PlanPricingTable title="Subscriptions" plans={[]} />)
    expect(screen.queryByRole("table")).toBeNull()
  })
  it.each([
    [1, "$1"],
    [100, "$1"],
    [101, "$0.70"],
    [200, "$0.70"],
    [201, "$0.50"],
  ] as const)("marks the correct band for %d units", (quantity, price) => {
    render(<UsagePricingTable title="Rates" unit="export" rates={rates} quantity={quantity} />)
    const table = screen.getByRole("table", { name: "Rates" })
    expect(table.querySelectorAll('[aria-current="true"]')).toHaveLength(1)
    expect(table.querySelector('[aria-current="true"]')).toHaveTextContent(price)
    expect(screen.getByText("Current rate")).toBeVisible()
  })
  it.each([0, -1, Infinity, NaN, 1.5])("leaves invalid quantity %s unselected", (quantity) => {
    render(<UsagePricingTable title="Rates" unit="export" rates={rates} quantity={quantity} />)
    expect(screen.queryByText("Current rate")).toBeNull()
  })
  it.each(
    [[0, null], [1, 1, null], [3, 2, null], [null, 2], [5], [2.5, null]].map((limits) => ({
      limits,
    })),
  )("rejects malformed limits $limits", ({ limits }) => {
    expect(() =>
      UsagePricingTable({
        title: "Rates",
        unit: "export",
        rates: limits.map((upTo) => ({ upTo, price: "$1" })),
      }),
    ).toThrow(RangeError)
  })
})
