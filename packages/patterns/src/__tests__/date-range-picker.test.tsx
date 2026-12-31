import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { DateRangePicker } from "../components/date-range-picker"

const from = new Date(2024, 5, 10)
const to = new Date(2024, 5, 12)

describe("DateRangePicker", () => {
  it("opens on the selected month and keeps the picked range when it is uncontrolled", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<DateRangePicker defaultValue={{ from, to }} onValueChange={onValueChange} />)

    const trigger = screen.getByRole("button")
    const before = trigger.textContent
    await user.click(trigger)
    await user.click(screen.getByRole("button", { name: /June 14th, 2024/ }))

    expect(onValueChange).toHaveBeenCalledWith({ from, to: new Date(2024, 5, 14) })
    expect(trigger.textContent).not.toBe(before)
    expect(trigger).toHaveAccessibleName(trigger.textContent + ", open date range picker")
  })

  it("leaves the range to the parent when value is passed", async () => {
    const user = userEvent.setup()
    render(<DateRangePicker value={{ from, to }} onValueChange={vi.fn()} />)

    const trigger = screen.getByRole("button")
    const before = trigger.textContent
    await user.click(trigger)
    await user.click(screen.getByRole("button", { name: /June 14th, 2024/ }))

    expect(trigger.textContent).toBe(before)
  })

  it("moves to the next month with the keyboard on narrow screens", async () => {
    const user = userEvent.setup()
    render(<DateRangePicker defaultValue={{ from, to }} />)
    await user.click(screen.getByRole("button"))
    expect(screen.getAllByRole("grid")).toHaveLength(1)

    screen.getByRole("button", { name: /June 10th, 2024/ }).focus()
    await user.keyboard("{PageDown}")

    expect(screen.getByRole("grid", { name: "July 2024" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /July 10th, 2024/ })).toHaveFocus()
  })
})
