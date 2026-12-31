import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Autocomplete } from "../components/autocomplete"
import { NumberInput } from "../components/number-input"
import { TimePicker } from "../components/time-picker"

describe("NumberInput", () => {
  it("steps with the buttons and arrow keys, and stops at the limits", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <NumberInput
        aria-label="Quantity"
        defaultValue={1}
        min={1}
        max={3}
        onValueChange={onValueChange}
      />,
    )
    const field = screen.getByRole("spinbutton", { name: "Quantity" })
    expect(screen.getByRole("button", { name: "Decrease" })).toBeDisabled()
    await user.click(screen.getByRole("button", { name: "Increase" }))
    await user.click(field)
    await user.keyboard("{ArrowUp}{ArrowUp}")
    expect(field).toHaveValue("3")
    expect(field).toHaveAttribute("aria-valuenow", "3")
    expect(onValueChange.mock.calls).toEqual([[2], [3]])
    expect(screen.getByRole("button", { name: "Increase" })).toBeDisabled()
  })

  it("formats on blur, limits typed values and ignores text that is not a number", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <NumberInput
        aria-label="Price"
        max={5000}
        formatOptions={{ style: "currency", currency: "USD" }}
        onValueChange={onValueChange}
      />,
    )
    const field = screen.getByRole("spinbutton")
    await user.type(field, "1234.567{Enter}")
    expect(field).toHaveValue("$1,234.57")
    expect(onValueChange).toHaveBeenLastCalledWith(1234.57)
    await user.clear(field)
    await user.type(field, "99999")
    await user.tab()
    expect(field).toHaveValue("$5,000.00")
    await user.clear(field)
    await user.type(field, "abc")
    await user.tab()
    expect(field).toHaveValue("$5,000.00")
    await user.clear(field)
    await user.tab()
    expect(onValueChange).toHaveBeenLastCalledWith(null)
  })

  it("reads other locales and percentages, and steps decimals without rounding errors", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(
      <NumberInput aria-label="n" locale="de-DE" onValueChange={onValueChange} />,
    )
    await user.type(screen.getByRole("spinbutton"), "1.234,5{Enter}")
    expect(onValueChange).toHaveBeenLastCalledWith(1234.5)
    rerender(
      <NumberInput
        key="percent"
        aria-label="n"
        formatOptions={{ style: "percent" }}
        onValueChange={onValueChange}
      />,
    )
    await user.type(screen.getByRole("spinbutton"), "7%{Enter}")
    expect(onValueChange).toHaveBeenLastCalledWith(0.07)
    rerender(
      <NumberInput
        key="step"
        aria-label="n"
        defaultValue={0.1}
        step={0.2}
        onValueChange={onValueChange}
      />,
    )
    await user.type(screen.getByRole("spinbutton"), "{ArrowUp}")
    expect(onValueChange).toHaveBeenLastCalledWith(0.3)
  })

  it("submits the plain number", () => {
    const { container } = render(
      <form>
        <NumberInput aria-label="n" name="total" defaultValue={1234} />
      </form>,
    )
    const form = container.querySelector("form")
    expect(form && new FormData(form).get("total")).toBe("1234")
  })
})

describe("TimePicker", () => {
  it.each([
    ["9:30 pm", "21:30"],
    ["930p", "21:30"],
    ["12am", "00:00"],
    ["14", "14:00"],
    ["21.05", "21:05"],
  ])("reads %s", async (text, expected) => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<TimePicker aria-label="Start" onValueChange={onValueChange} />)
    await user.type(screen.getByRole("textbox"), `${text}{Enter}`)
    expect(onValueChange).toHaveBeenLastCalledWith(expected)
  })

  it("keeps the last time when the text is not a time, and respects the limits", async () => {
    const user = userEvent.setup()
    render(<TimePicker aria-label="Start" defaultValue="10:00" min="09:00" max="17:00" />)
    const field = screen.getByRole("textbox")
    await user.clear(field)
    await user.type(field, "25:99")
    await user.tab()
    expect(field).toHaveValue("10:00 AM")
    await user.clear(field)
    await user.type(field, "11pm{Enter}")
    expect(field).toHaveValue("5:00 PM")
  })

  it("chooses a time from the lists with the keyboard", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <TimePicker
        aria-label="Start"
        defaultValue="09:07"
        hourCycle={24}
        minuteStep={15}
        min="08:00"
        onValueChange={onValueChange}
      />,
    )
    await user.click(screen.getByRole("button", { name: "Choose time" }))
    const hours = screen.getByRole("listbox", { name: "Hours" })
    expect(hours.querySelector('[data-value="7"]')).toHaveAttribute("aria-disabled", "true")
    const nine = screen.getByRole("option", { name: "09" })
    expect(nine).toHaveFocus()
    await user.keyboard("{ArrowDown}")
    expect(onValueChange).toHaveBeenLastCalledWith("10:07")
    await user.tab()
    expect(screen.getByRole("option", { name: "07", selected: true })).toHaveFocus()
    await user.keyboard("{ArrowDown}{Enter}")
    expect(onValueChange).toHaveBeenLastCalledWith("10:15")
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument())
  })
})

describe("Autocomplete", () => {
  const cities = [
    { value: "ber", label: "Berlin" },
    { value: "bru", label: "Brussels", disabled: true },
    { value: "buc", label: "Bucharest" },
  ]

  it("loads suggestions and chooses one with the keyboard", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const loadOptions = vi.fn(async () => cities)
    render(
      <Autocomplete
        aria-label="City"
        debounceMs={0}
        loadOptions={loadOptions}
        onSelect={onSelect}
      />,
    )
    const field = screen.getByRole("combobox", { name: "City" })
    await user.type(field, "b")
    await screen.findByRole("option", { name: "Berlin" })
    expect(screen.getByRole("status")).toHaveTextContent("3 suggestions")
    await user.keyboard("{ArrowDown}{ArrowDown}")
    const active = screen.getByRole("option", { name: "Bucharest" })
    expect(field).toHaveAttribute("aria-activedescendant", active.id)
    expect(field).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(field).toHaveValue("Bucharest")
    expect(onSelect).toHaveBeenCalledWith(cities[2])
    expect(field).toHaveAttribute("aria-expanded", "false")
    expect(loadOptions).toHaveBeenCalledTimes(1)
  })

  it("chooses a suggestion by mouse and keeps free text", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Autocomplete
        aria-label="City"
        debounceMs={0}
        loadOptions={() => cities}
        onValueChange={onValueChange}
      />,
    )
    const field = screen.getByRole("combobox")
    await user.type(field, "b")
    await user.click(await screen.findByRole("option", { name: "Berlin" }))
    expect(field).toHaveValue("Berlin")
    await user.clear(field)
    await user.type(field, "Oz")
    await user.tab()
    expect(onValueChange).toHaveBeenLastCalledWith("Oz")
  })

  it("waits for typing to stop and ignores outdated results", async () => {
    vi.useFakeTimers()
    try {
      const resolvers: Record<string, (options: typeof cities) => void> = {}
      const signals: AbortSignal[] = []
      const loadOptions = vi.fn((query: string, signal: AbortSignal) => {
        signals.push(signal)
        return new Promise<typeof cities>((resolve) => {
          resolvers[query] = resolve
        })
      })
      render(<Autocomplete aria-label="City" debounceMs={200} loadOptions={loadOptions} />)
      const field = screen.getByRole("combobox")
      const type = (value: string) => fireEvent.change(field, { target: { value } })
      type("b")
      await act(() => vi.advanceTimersByTimeAsync(100))
      type("be")
      await act(() => vi.advanceTimersByTimeAsync(200))
      expect(loadOptions).toHaveBeenCalledTimes(1)
      type("buc")
      await act(() => vi.advanceTimersByTimeAsync(200))
      expect(signals[0]?.aborted).toBe(true)
      await act(async () => resolvers.buc?.([{ value: "buc", label: "Bucharest" }]))
      await act(async () => resolvers.be?.([{ value: "ber", label: "Berlin" }]))
      expect(screen.getByRole("option")).toHaveTextContent("Bucharest")
    } finally {
      vi.useRealTimers()
    }
  })

  it("reports errors and empty results", async () => {
    const user = userEvent.setup()
    const loadOptions = vi
      .fn<[], Promise<typeof cities>>()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce([])
    render(<Autocomplete aria-label="City" debounceMs={0} loadOptions={loadOptions} />)
    const field = screen.getByRole("combobox")
    await user.type(field, "x")
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Couldn’t load"))
    await user.type(field, "y")
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("No suggestions"))
  })
})
