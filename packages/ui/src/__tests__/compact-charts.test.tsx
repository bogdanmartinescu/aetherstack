import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Sparkline, HorizontalBarChart } from "../components/chart"
describe("Compact charts", () => {
  it.each([Sparkline, HorizontalBarChart])("handles empty and non-finite data in %s", (Chart) => {
    const { rerender } = render(<Chart aria-label="Sales" data={[]} emptyMessage="No orders" />)
    expect(screen.getByText("No orders")).toBeVisible()
    rerender(<Chart aria-label="Sales" data={[{ label: "Jan", value: NaN }]} />)
    expect(screen.getByText("No data")).toBeVisible()
  })
  it("exposes formatted values and plots constant series and single points", () => {
    const data = [
      { label: "Mon", value: 5 },
      { label: "Tue", value: 5 },
    ]
    const { container, rerender } = render(
      <Sparkline aria-label="Sales" data={data} valueFormatter={(n) => "$" + n} />,
    )
    expect(screen.getByRole("figure", { name: "Sales" })).toHaveTextContent("Mon: $5, Tue: $5")
    expect(container.querySelector("polyline")).toHaveAttribute("points", "1,16 99,16")
    rerender(<Sparkline aria-label="Sales" data={data.slice(0, 1)} />)
    expect(container.querySelector("circle")).not.toBeNull()
  })
  it("positions returns and sales around a common zero", () => {
    const { container } = render(
      <HorizontalBarChart
        aria-label="Revenue"
        data={[
          { label: "Returns", value: -1 },
          { label: "Orders", value: 3 },
        ]}
      />,
    )
    expect(screen.getByText("-1")).toBeVisible()
    const bars = container.querySelectorAll<HTMLElement>("dd > span:first-child")
    expect(Array.from(bars, (bar) => [bar.style.insetInlineStart, bar.style.width])).toEqual([
      ["0%", "25%"],
      ["25%", "75%"],
    ])
  })
})
