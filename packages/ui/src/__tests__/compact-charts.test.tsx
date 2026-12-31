import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import {
  RangeChart,
  DistributionChart,
  WaterfallChart,
  Sparkline,
  HorizontalBarChart,
} from "../components/chart"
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

describe("Chart variations", () => {
  it("keeps coordinates finite across opposite extremes", () => {
    const data = [
      { label: "Min", value: -Number.MAX_VALUE },
      { label: "Max", value: Number.MAX_VALUE },
    ]
    const { container } = render(
      <>
        <Sparkline aria-label="Trend" data={data} />
        <HorizontalBarChart aria-label="Values" data={data} />
      </>,
    )
    expect(container.querySelector("polyline")).toHaveAttribute("points", "1,30 99,2")
    const bars = container.querySelectorAll<HTMLElement>("dd > span:first-child")
    expect(Array.from(bars, (bar) => bar.style.width)).toEqual(["50%", "50%"])
  })
  it("fills the optional area without altering the line data", () => {
    const { container } = render(
      <Sparkline
        aria-label="Sales"
        data={[
          { label: "Mon", value: 0 },
          { label: "Tue", value: 4 },
        ]}
        variant="area"
      />,
    )
    expect(container.querySelector("polygon")).toHaveAttribute("points", "1,32 1,30 99,2 99,32")
  })
  it("exposes shares and avoids invalid totals", () => {
    const { rerender } = render(
      <DistributionChart
        aria-label="Orders"
        data={[
          { label: "A", value: 1 },
          { label: "B", value: 3 },
          { label: "C", value: -1 },
        ]}
      />,
    )
    expect(screen.getByText("(25%)")).toBeVisible()
    expect(screen.queryByText("C")).toBeNull()
    rerender(<DistributionChart aria-label="Orders" data={[{ label: "A", value: 0 }]} />)
    expect(screen.getByText("No data")).toBeVisible()
  })
  it("ignores reversed intervals and handles equal endpoints", () => {
    const { container } = render(
      <RangeChart
        aria-label="Bounds"
        data={[
          { label: "Flat", low: 5, high: 5 },
          { label: "Reversed", low: 10, high: 4 },
        ]}
      />,
    )
    expect(screen.getByText("5 – 5")).toBeVisible()
    expect(screen.queryByText("Reversed")).toBeNull()
    expect(container.innerHTML).not.toContain("NaN")
  })
  it("tracks changes across zero, skipping invalid entries", () => {
    render(
      <WaterfallChart
        aria-label="Balance"
        data={[
          { label: "Open", value: 4 },
          { label: "Error", value: Infinity },
          { label: "Spend", value: -6 },
          { label: "Earn", value: 3 },
        ]}
      />,
    )
    expect(screen.getByText("-6 → -2")).toBeVisible()
    expect(screen.getByText("+3 → 1")).toBeVisible()
    expect(screen.queryByText("Error")).toBeNull()
  })
})
