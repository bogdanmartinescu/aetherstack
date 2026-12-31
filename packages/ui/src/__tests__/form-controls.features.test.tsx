import * as React from "react"
import { describe, it, expect, vi } from "vitest"
import { fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Button } from "../components/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "../components/button-group"
import { Calendar } from "../components/calendar"
import { Checkbox } from "../components/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxLoading,
  ComboboxTrigger,
} from "../components/combobox"
import { DatePicker } from "../components/date-picker"
import { Input } from "../components/input"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../components/input-otp"
import { Label } from "../components/label"
import { PasswordField } from "../components/password-field"
import { checkPassword, generatePassword, PasswordStrength } from "../components/password-strength"
import { RadioGroup, RadioGroupItem } from "../components/radio-group"
import { SegmentedControl } from "../components/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/select"
import { Slider } from "../components/slider"
import { SocialButton } from "../components/social-button"
import { Switch } from "../components/switch"
import { Tag, TagGroup } from "../components/tag"
import { Textarea } from "../components/textarea"
import { TimeSlots } from "../components/time-slots"
import { ToggleGroup, ToggleGroupItem } from "../components/toggle-group"

describe("Button", () => {
  it("swaps the label for loadingText while loading", () => {
    const { rerender } = render(<Button loadingText="Saving…">Save</Button>)
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument()
    rerender(
      <Button loadingText="Saving…" loading>
        Save
      </Button>,
    )
    expect(screen.getByRole("button", { name: "Saving…" })).toHaveAttribute("aria-busy", "true")
  })

  it("takes a disabled link out of the tab order and announces it as disabled", async () => {
    render(
      <>
        <Button asChild disabled>
          <a href="/plans">Plans</a>
        </Button>
        <button>After</button>
      </>,
    )
    expect(screen.getByRole("link", { name: "Plans" })).toHaveAttribute("aria-disabled", "true")
    await userEvent.tab()
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus()
  })
})

describe("ButtonGroup", () => {
  it("shows text and hides separators from screen readers", () => {
    const { container } = render(
      <ButtonGroup aria-label="Pages">
        <ButtonGroupText>2 of 8</ButtonGroupText>
        <ButtonGroupSeparator />
        <Button>Next</Button>
      </ButtonGroup>,
    )
    expect(within(screen.getByRole("group", { name: "Pages" })).getByText("2 of 8")).toBeVisible()
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument()
  })
})

describe("fields", () => {
  it("sizes Input without losing the native size attribute", () => {
    render(<Input aria-label="Code" fieldSize="sm" size={6} />)
    const input = screen.getByRole("textbox")
    expect(input).toHaveClass("h-9")
    expect(input).not.toHaveClass("h-10")
    expect(input).toHaveAttribute("size", "6")
  })

  it("lets Textarea grow with its content", () => {
    render(<Textarea aria-label="Notes" autoResize />)
    expect(screen.getByRole("textbox")).toHaveClass("[field-sizing:content]")
  })

  it("marks a required Label without changing the field's name", () => {
    render(
      <>
        <Label htmlFor="email" required>
          Email
        </Label>
        <Input id="email" required />
      </>,
    )
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true")
    expect(screen.getByRole("textbox", { name: "Email" })).toBeRequired()
  })
})

describe("Checkbox, RadioGroup and Switch", () => {
  it("changes size", () => {
    render(
      <>
        <Checkbox aria-label="Agree" size="lg" />
        <Switch aria-label="Alerts" size="sm" />
      </>,
    )
    expect(screen.getByRole("checkbox")).toHaveClass("h-5", "w-5")
    expect(screen.getByRole("switch")).toHaveClass("h-5", "w-9")
  })

  it("lays a horizontal radio group out in a row", () => {
    render(
      <RadioGroup orientation="horizontal" aria-label="Plan">
        <RadioGroupItem value="a" aria-label="A" />
      </RadioGroup>,
    )
    expect(screen.getByRole("radiogroup")).toHaveClass("flex")
  })
})

describe("Slider", () => {
  it("draws a thumb for each value and names both ends of a range", () => {
    render(<Slider aria-label="Price" defaultValue={[20, 80]} />)
    expect(screen.getByRole("slider", { name: "Price minimum" })).toHaveAttribute(
      "aria-valuenow",
      "20",
    )
    expect(screen.getByRole("slider", { name: "Price maximum" })).toHaveAttribute(
      "aria-valuenow",
      "80",
    )
  })

  it("announces formatted values and updates them from the keyboard", async () => {
    const onValueChange = vi.fn()
    render(
      <Slider
        aria-label="Budget"
        defaultValue={[40]}
        step={10}
        formatValue={(value) => `$${value}`}
        onValueChange={onValueChange}
      />,
    )
    const slider = screen.getByRole("slider")
    expect(slider).toHaveAttribute("aria-valuetext", "$40")
    await userEvent.tab()
    await userEvent.keyboard("{ArrowRight}")
    expect(onValueChange).toHaveBeenCalledWith([50])
    expect(slider).toHaveAttribute("aria-valuetext", "$50")
  })

  it("stays put when controlled", async () => {
    render(<Slider aria-label="Volume" value={[10]} />)
    await userEvent.tab()
    await userEvent.keyboard("{ArrowRight}")
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "10")
  })

  it("uses thumbLabels and shows marks", () => {
    render(
      <Slider
        defaultValue={[1, 3]}
        max={4}
        thumbLabels={["From", "To"]}
        marks={[{ value: 0, label: "Free" }, { value: 4 }]}
      />,
    )
    expect(screen.getByRole("slider", { name: "From" })).toBeInTheDocument()
    expect(screen.getByText("Free")).toBeInTheDocument()
    expect(screen.getByText("4")).toBeInTheDocument()
  })
})

describe("Select", () => {
  it("shows an item's description in the list but not in the trigger", () => {
    render(
      <Select defaultValue="pro" open>
        <SelectTrigger size="sm" aria-label="Plan">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pro" description="For teams">
            Pro
          </SelectItem>
        </SelectContent>
      </Select>,
    )
    expect(screen.getByText("For teams")).toBeInTheDocument()
    const trigger = screen.getByRole("combobox", { hidden: true })
    expect(trigger).toHaveTextContent("Pro")
    expect(trigger).not.toHaveTextContent("For teams")
    expect(trigger).toHaveClass("h-9")
  })
})

describe("Combobox", () => {
  it("leaves filtering to the server when shouldFilter is false", async () => {
    const onSearch = vi.fn()
    render(
      <Combobox defaultOpen>
        <ComboboxTrigger>Open</ComboboxTrigger>
        <ComboboxContent commandProps={{ shouldFilter: false, label: "People" }}>
          <ComboboxInput placeholder="Search" onValueChange={onSearch} />
          <ComboboxList>
            <ComboboxLoading>Searching…</ComboboxLoading>
            <ComboboxItem value="ada">Ada</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    )
    await userEvent.type(screen.getByPlaceholderText("Search"), "zz")
    expect(onSearch).toHaveBeenLastCalledWith("zz")
    expect(screen.getByRole("option", { name: "Ada" })).toBeInTheDocument()
    expect(screen.getByText("Searching…")).toBeInTheDocument()
  })
})

describe("ToggleGroup", () => {
  it("joins items and stacks them when vertical", () => {
    render(
      <ToggleGroup type="single" joined orientation="vertical" aria-label="Align">
        <ToggleGroupItem value="top">Top</ToggleGroupItem>
      </ToggleGroup>,
    )
    expect(screen.getByRole("group")).toHaveClass("flex-col", "gap-0")
  })
})

describe("SegmentedControl", () => {
  const options = [
    { value: "list", label: "List", icon: <svg data-testid="icon" /> },
    { value: "board", label: "Board" },
  ]

  it("shows icons without adding them to the name", () => {
    render(<SegmentedControl aria-label="View" options={options} defaultValue="list" />)
    expect(screen.getByTestId("icon")).toBeInTheDocument()
    expect(screen.getByRole("radio", { name: "List" })).toBeChecked()
  })

  it("ignores clicks and arrow keys when disabled", async () => {
    const onValueChange = vi.fn()
    render(
      <SegmentedControl
        aria-label="View"
        options={options}
        defaultValue="list"
        disabled
        onValueChange={onValueChange}
      />,
    )
    await userEvent.click(screen.getByRole("radio", { name: "Board" }))
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" })
    expect(onValueChange).not.toHaveBeenCalled()
  })
})

describe("Tag", () => {
  it("does not remove a disabled tag", async () => {
    const onRemove = vi.fn()
    render(<Tag label="React" onRemove={onRemove} disabled variant="success" />)
    await userEvent.click(screen.getByRole("button", { name: "Remove React" }))
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("keeps its own selection and skips disabled items", async () => {
    render(
      <TagGroup
        label="Topics"
        selection="multiple"
        defaultValue={["a"]}
        items={[
          { id: "a", label: "Design" },
          { id: "b", label: "Code" },
          { id: "c", label: "Ops", disabled: true },
        ]}
      />,
    )
    await userEvent.click(screen.getByRole("button", { name: "Code" }))
    await userEvent.click(screen.getByRole("button", { name: "Design" }))
    await userEvent.click(screen.getByRole("button", { name: "Ops" }))
    expect(screen.getByRole("button", { name: "Code" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByRole("button", { name: "Design" })).toHaveAttribute("aria-pressed", "false")
    expect(screen.getByRole("button", { name: "Ops" })).toHaveAttribute("aria-pressed", "false")
  })
})

describe("InputOTP", () => {
  it("masks the typed characters", () => {
    render(
      <InputOTP maxLength={2} value="42" onChange={() => {}} aria-label="PIN">
        <InputOTPGroup>
          <InputOTPSlot index={0} masked data-testid="masked" />
          <InputOTPSlot index={1} data-testid="plain" size="lg" />
        </InputOTPGroup>
      </InputOTP>,
    )
    expect(screen.getByTestId("masked")).not.toHaveTextContent("4")
    expect(screen.getByTestId("plain")).toHaveTextContent("2")
  })
})

describe("PasswordField", () => {
  it("links the description and error to the field and forwards the ref", () => {
    const ref = React.createRef<HTMLInputElement>()
    render(
      <PasswordField ref={ref} required description="At least 8 characters" error="Too short" />,
    )
    const input = screen.getByLabelText(/^Password/, { selector: "input" })
    expect(ref.current).toBe(input)
    expect(input).toBeRequired()
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription("At least 8 characters Too short")
  })

  it("passes other input props through", () => {
    const onBlur = vi.fn()
    const onKeyDown = vi.fn()
    render(<PasswordField onBlur={onBlur} onKeyDown={onKeyDown} placeholder="Secret" />)
    const input = screen.getByPlaceholderText("Secret")
    fireEvent.keyDown(input, { key: "a" })
    fireEvent.blur(input)
    expect(onKeyDown).toHaveBeenCalledTimes(1)
    expect(onBlur).toHaveBeenCalledTimes(1)
  })
})

describe("PasswordStrength", () => {
  it("does not use Math.random for passwords", () => {
    const random = vi.spyOn(Math, "random")
    const password = generatePassword(20)
    expect(password).toHaveLength(20)
    expect(Object.values(checkPassword(password)).every(Boolean)).toBe(true)
    expect(random).not.toHaveBeenCalled()
    random.mockRestore()
  })

  it("says which rules are met and hides the button when nothing receives the password", () => {
    render(<PasswordStrength password="abc" />)
    expect(screen.getByText("Lowercase letter").closest("li")).toHaveTextContent(": met")
    expect(screen.getByText("Number").closest("li")).toHaveTextContent(": not met")
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})

describe("SocialButton", () => {
  it("shows a logo and respects disabled", async () => {
    const onClick = vi.fn()
    render(
      <SocialButton
        provider="github"
        variant="brand"
        icon={<svg data-testid="logo" />}
        disabled
        onClick={onClick}
      />,
    )
    expect(screen.getByTestId("logo")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Sign in with GitHub" }))
    expect(onClick).not.toHaveBeenCalled()
  })
})

describe("TimeSlots", () => {
  it("starts from defaultValue and explains an empty list", async () => {
    const onConfirm = vi.fn()
    const { rerender } = render(
      <TimeSlots
        timeZoneLabel="CET"
        slots={[{ id: "9", label: "9:00" }]}
        defaultValue="9"
        onConfirm={onConfirm}
      />,
    )
    await userEvent.click(screen.getByRole("button", { name: "Confirm" }))
    expect(onConfirm).toHaveBeenCalledWith("9")
    rerender(<TimeSlots timeZoneLabel="CET" slots={[]} emptyMessage="Fully booked" />)
    expect(screen.getByText("Fully booked")).toBeInTheDocument()
  })
})

describe("DatePicker", () => {
  const june10 = new Date(2026, 5, 10)
  const day = (name: RegExp) => within(screen.getByRole("grid")).getByRole("button", { name })

  it("closes after a date is picked, unless told not to", async () => {
    const { rerender } = render(<DatePicker defaultValue={june10} />)
    await userEvent.click(screen.getByRole("button"))
    await userEvent.click(day(/June 15th/))
    expect(screen.queryByRole("grid")).not.toBeInTheDocument()

    rerender(<DatePicker defaultValue={june10} closeOnSelect={false} />)
    await userEvent.click(screen.getByRole("button"))
    await userEvent.click(day(/June 16th/))
    expect(screen.getByRole("grid")).toBeInTheDocument()
  })

  it("blocks dates outside the limits and dates the caller rules out", async () => {
    render(
      <DatePicker
        defaultValue={june10}
        minDate={new Date(2026, 5, 5)}
        maxDate={new Date(2026, 5, 20)}
        isDateDisabled={(date) => date.getDate() === 12}
      />,
    )
    await userEvent.click(screen.getByRole("button"))
    expect(day(/June 4th/)).toBeDisabled()
    expect(day(/June 5th/)).toBeEnabled()
    expect(day(/June 12th/)).toBeDisabled()
    expect(day(/June 20th/)).toBeEnabled()
    expect(day(/June 21st/)).toBeDisabled()
  })

  it("clears the date, returns focus and submits an ISO value", async () => {
    const onValueChange = vi.fn()
    const { container } = render(
      <DatePicker
        aria-label="Start"
        defaultValue={june10}
        formatDate={() => "10 June"}
        name="start"
        clearable
        onValueChange={onValueChange}
      />,
    )
    const field = container.querySelector('input[name="start"]')
    expect(field).toHaveValue("2026-06-10")
    await userEvent.click(screen.getByRole("button", { name: "Clear date" }))
    expect(onValueChange).toHaveBeenCalledWith(undefined)
    expect(field).toHaveValue("")
    expect(screen.getByRole("button", { name: "Start, Pick a date" })).toHaveFocus()
    expect(screen.queryByRole("button", { name: "Clear date" })).not.toBeInTheDocument()
  })
})

describe("Calendar", () => {
  it("offers month and year lists", async () => {
    render(
      <Calendar
        mode="single"
        captionLayout="dropdown"
        defaultMonth={new Date(2026, 5)}
        startMonth={new Date(2024, 0)}
        endMonth={new Date(2027, 11)}
      />,
    )
    await userEvent.selectOptions(screen.getByRole("combobox", { name: /year/i }), "2025")
    expect(screen.getByRole("grid")).toHaveAccessibleName("June 2025")
  })
})
