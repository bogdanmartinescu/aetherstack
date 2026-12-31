import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  ChatMessageList,
  ColorPicker,
  CommandGroup,
  CommandItem,
  CommandPaletteDialog,
  CommandPaletteEmpty,
  CommandPaletteInput,
  CommandPaletteList,
  ConfirmDialog,
  FormControl,
  FormDescription,
  FormField,
  FormLabel,
  FormMessage,
  InlineEdit,
  MultiSelect,
  NavGroup,
  NavItem,
  NotificationBell,
  ProfileDropdown,
  SearchInput,
  ThemeSwitcherDropdown,
  ThemeSwitcherToggle,
} from "../index"
import { findA11yProblems } from "./axe"

const theme = vi.hoisted(() => ({ value: "light" as string | undefined, setTheme: vi.fn() }))
vi.mock("next-themes", () => ({
  useTheme: () => ({ theme: theme.value, setTheme: theme.setTheme }),
}))

describe("ColorPicker", () => {
  function Example({ start = "#ff0000", onChange }: { start?: string; onChange?: () => void }) {
    const [value, setValue] = React.useState(start)
    return (
      <ColorPicker
        value={value}
        onChange={(next) => {
          setValue(next)
          onChange?.()
        }}
        presets={["#00ff00", "#FFFFFF"]}
      />
    )
  }

  it("takes a hex value with or without #, and puts back the last good one", async () => {
    const user = userEvent.setup()
    render(<Example />)
    const field = screen.getByRole("textbox", { name: "Hex color value" })
    await user.clear(field)
    await user.type(field, "00ff00")
    expect(screen.getByRole("button", { name: "Select color #00ff00" })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
    await user.clear(field)
    await user.type(field, "nope")
    await user.tab()
    expect(field).toHaveValue("#00ff00")
  })

  it("picks a preset from the keyboard", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Example onChange={onChange} />)
    screen.getByRole("button", { name: "Select color #FFFFFF" }).focus()
    await user.keyboard("{Enter}")
    expect(screen.getByRole("textbox")).toHaveValue("#FFFFFF")
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it("matches short and long forms of one color", () => {
    const { container } = render(<Example start="#fff" />)
    expect(screen.getByRole("button", { name: "Select color #FFFFFF" })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
    expect(container.querySelector("input[type=color]")).toHaveValue("#ffffff")
  })

  it("opens the browser's picker once and takes its color", async () => {
    const user = userEvent.setup()
    const { container } = render(<Example />)
    const native = container.querySelector("input[type=color]") as HTMLInputElement
    const click = vi.spyOn(native, "click")
    await user.click(screen.getByRole("button", { name: "Open native color picker" }))
    expect(click).toHaveBeenCalledTimes(1)
    fireEvent.change(native, { target: { value: "#0000ff" } })
    expect(screen.getByRole("textbox")).toHaveValue("#0000ff")
  })
})

describe("CommandPalette", () => {
  it("is a named dialog that filters, and runs the chosen command from the keyboard", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <CommandPaletteDialog open onOpenChange={onOpenChange}>
        <CommandPaletteInput />
        <CommandPaletteList>
          <CommandPaletteEmpty>Nothing found</CommandPaletteEmpty>
          <CommandGroup heading="Pages">
            <CommandItem onSelect={onSelect}>Home</CommandItem>
            <CommandItem onSelect={onSelect}>Reports</CommandItem>
            <CommandItem onSelect={onSelect}>Returns</CommandItem>
          </CommandGroup>
        </CommandPaletteList>
      </CommandPaletteDialog>,
    )
    expect(screen.getByRole("dialog", { name: "Command palette" })).toBeInTheDocument()
    const input = screen.getByRole("combobox", { name: "Command palette" })
    await waitFor(() => expect(input).toHaveFocus())
    await user.keyboard("re")
    expect(screen.queryByRole("option", { name: "Home" })).not.toBeInTheDocument()
    await user.keyboard("{ArrowDown}{Enter}")
    expect(onSelect).toHaveBeenCalledWith("Returns")
    await user.keyboard("zzz")
    expect(screen.getByText("Nothing found")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})

describe("ConfirmDialog with its own trigger", () => {
  it("closes on cancel, on Escape, and once confirmed", async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    let finish = () => undefined as void
    const onConfirm = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)))
    render(
      <ConfirmDialog title="Delete it?" onConfirm={onConfirm} onCancel={onCancel}>
        <button type="button">Delete</button>
      </ConfirmDialog>,
    )
    const trigger = screen.getByRole("button", { name: "Delete" })
    const gone = () => waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())

    await user.click(trigger)
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    await gone()
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(trigger).toHaveFocus()

    await user.click(trigger)
    await user.keyboard("{Escape}")
    await gone()

    await user.click(trigger)
    await user.click(screen.getByRole("button", { name: "Confirm" }))
    expect(screen.getByRole("dialog", { name: "Delete it?" })).toBeInTheDocument()
    finish()
    await gone()
  })

  it("leaves closing to the parent when open is passed", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<ConfirmDialog open onOpenChange={onOpenChange} title="Sure?" onConfirm={vi.fn()} />)
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  it("locks both buttons while loading", () => {
    render(<ConfirmDialog open isLoading title="Sure?" onConfirm={vi.fn()} />)
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Confirm" })).toBeDisabled()
  })
})

describe("FormField", () => {
  it("connects the label, the description and the error to the field", () => {
    render(
      <FormField name="email" error="Enter an email" required>
        <FormLabel>Email</FormLabel>
        <FormControl>
          <input aria-describedby="hint" />
        </FormControl>
        <FormDescription>Work address</FormDescription>
        <FormMessage />
        <span id="hint">Extra hint</span>
      </FormField>,
    )
    const field = screen.getByRole("textbox", { name: "Email" })
    expect(field).toHaveAccessibleDescription("Extra hint Work address Enter an email")
    expect(field).toBeRequired()
    expect(field).toBeInvalid()
  })

  it("does not point at a description that is not there", () => {
    render(
      <FormField>
        <FormLabel>Name</FormLabel>
        <FormControl>
          <input />
        </FormControl>
      </FormField>,
    )
    const field = screen.getByRole("textbox", { name: "Name" })
    expect(field).not.toHaveAttribute("aria-describedby")
    expect(field).not.toBeRequired()
  })
})

describe("InlineEdit", () => {
  it("edits from the keyboard and gives the focus back", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<InlineEdit value="Title" onValueChange={onValueChange} />)
    await user.tab()
    await user.keyboard("{Enter}")
    const field = screen.getByRole("textbox", { name: "Edit value" })
    await waitFor(() => expect(field).toHaveFocus())
    await user.clear(field)
    await user.type(field, "New title{Enter}")
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith("New title")
    expect(screen.getByRole("button", { name: "Edit: Title" })).toHaveFocus()
  })

  it("drops the change on Escape and keeps it on blur", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<InlineEdit value="Title" onValueChange={onValueChange} />)
    await user.click(screen.getByRole("button"))
    await user.type(screen.getByRole("textbox"), "x{Escape}")
    expect(onValueChange).not.toHaveBeenCalled()
    await user.click(screen.getByRole("button"))
    await user.type(screen.getByRole("textbox"), "x")
    await user.click(document.body)
    expect(onValueChange).toHaveBeenCalledWith("Titlex")
  })
})

describe("SearchInput", () => {
  it("clears its own value and puts the cursor back in the field", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<SearchInput defaultValue="abc" onValueChange={onValueChange} />)
    const field = screen.getByRole("searchbox")
    await user.click(screen.getByRole("button", { name: "Clear search" }))
    expect(field).toHaveValue("")
    expect(field).toHaveFocus()
    expect(onValueChange).toHaveBeenCalledWith("")
  })

  it("shows that it is loading instead of the clear button", () => {
    render(<SearchInput value="abc" loading />)
    expect(screen.getByRole("status", { name: "Loading search results" })).toBeInTheDocument()
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})

describe("MultiSelect", () => {
  const options = [
    { value: "a", label: "Apple" },
    { value: "b", label: "Banana" },
    { value: "c", label: "Cherry" },
  ]
  function Example({ maxSelected }: { maxSelected?: number }) {
    const [value, setValue] = React.useState<string[]>([])
    return (
      <MultiSelect
        {...{ options, value }}
        onValueChange={setValue}
        {...(maxSelected !== undefined && { maxSelected })}
      />
    )
  }

  it("searches, picks and removes from the keyboard", async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.tab()
    await user.keyboard("{Enter}")
    expect(await screen.findAllByRole("option")).toHaveLength(3)
    expect(await findA11yProblems()).toEqual([])
    await user.keyboard("ban{Enter}")
    await user.keyboard("{Escape}")
    const remove = await screen.findByRole("button", { name: "Remove Banana" })
    remove.focus()
    await user.keyboard("{Enter}")
    expect(screen.queryByRole("button", { name: "Remove Banana" })).not.toBeInTheDocument()
  })

  it("stops at the maximum but lets you take one away", async () => {
    const user = userEvent.setup()
    render(<Example maxSelected={1} />)
    await user.click(screen.getByRole("combobox"))
    await user.click(await screen.findByRole("option", { name: "Apple" }))
    expect(screen.getByRole("option", { name: "Cherry" })).toHaveAttribute("aria-disabled", "true")
    await user.click(screen.getByRole("option", { name: "Apple" }))
    expect(screen.getByRole("option", { name: "Cherry" })).toHaveAttribute("aria-disabled", "false")
  })
})

describe("Nav", () => {
  it("folds a group from the keyboard", async () => {
    const user = userEvent.setup()
    render(
      <NavGroup label="Reports" collapsible defaultCollapsed>
        <NavItem label="Sales" href="/sales" />
      </NavGroup>,
    )
    const toggle = screen.getByRole("button", { name: "Reports", expanded: false })
    expect(screen.queryByRole("link")).not.toBeInTheDocument()
    await user.tab()
    await user.keyboard("{Enter}")
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("link", { name: "Sales" })).toBeInTheDocument()
  })

  it("skips disabled links", async () => {
    const user = userEvent.setup()
    render(
      <>
        <NavItem label="Old" href="/old" disabled />
        <NavItem label="New" href="/new" />
      </>,
    )
    await user.tab()
    expect(screen.getByRole("link", { name: "New" })).toHaveFocus()
  })
})

describe("NotificationBell", () => {
  it("reaches Mark all read and each notification with the arrow keys", async () => {
    const user = userEvent.setup()
    const onMarkAllRead = vi.fn()
    const onNotificationClick = vi.fn()
    render(
      <NotificationBell
        count={120}
        notifications={[
          { id: "1", title: "Build failed" },
          { id: "2", title: "Paid", read: true },
        ]}
        {...{ onMarkAllRead, onNotificationClick }}
      />,
    )
    expect(screen.getByText("99+")).toBeInTheDocument()
    await user.tab()
    expect(screen.getByRole("button", { name: "120 unread notifications" })).toHaveFocus()
    await user.keyboard("{Enter}")
    const all = await screen.findByRole("menuitem", { name: "Mark all read" })
    await waitFor(() => expect(all).toHaveFocus())
    expect(await findA11yProblems()).toEqual([])
    await user.keyboard("{Enter}")
    expect(onMarkAllRead).toHaveBeenCalledTimes(1)
    // It stays open, so you see the result.
    await user.keyboard("{ArrowDown}")
    expect(screen.getByRole("menuitem", { name: /Build failed/ })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(onNotificationClick).toHaveBeenCalledWith("1")
  })
})

describe("ProfileDropdown", () => {
  it("runs actions and follows links", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <ProfileDropdown
        user={{ name: "Ana Pop", email: "ana@example.com", role: "Admin" }}
        items={[
          { label: "Settings", href: "/settings" },
          { label: "", separator: true },
          { label: "Switch team", onClick },
        ]}
      />,
    )
    await user.tab()
    await user.keyboard("{Enter}")
    expect(await screen.findByRole("menuitem", { name: "Settings" })).toHaveAttribute(
      "href",
      "/settings",
    )
    expect(await findA11yProblems()).toEqual([])
    await user.click(screen.getByRole("menuitem", { name: "Switch team" }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole("menuitem", { name: "Sign out" })).not.toBeInTheDocument()
  })
})

describe("ThemeSwitcher", () => {
  it("marks the current theme in the menu and changes it from the keyboard", async () => {
    const user = userEvent.setup()
    theme.value = "light"
    render(<ThemeSwitcherDropdown />)
    await user.tab()
    await user.keyboard("{Enter}")
    expect(await screen.findByRole("menuitemradio", { name: "Light", checked: true })).toBeVisible()
    expect(await findA11yProblems()).toEqual([])
    await user.keyboard("{ArrowDown}{Enter}")
    expect(theme.setTheme).toHaveBeenLastCalledWith("dark")
  })

  it.each([
    ["light", "dark"],
    ["dark", "system"],
    ["system", "light"],
    [undefined, "light"],
  ])("cycles from %s to %s", async (from, to) => {
    const user = userEvent.setup()
    theme.value = from
    render(<ThemeSwitcherToggle />)
    await user.click(screen.getByRole("button"))
    expect(theme.setTheme).toHaveBeenLastCalledWith(to)
  })
})

describe("ChatMessageList", () => {
  it("groups messages in a row from one person, not from two people", () => {
    render(
      <ChatMessageList
        messages={[
          { id: "1", role: "user", name: "Ana", content: "One" },
          { id: "2", role: "user", name: "Ana", content: "Two" },
          { id: "3", role: "user", name: "Bob", content: "Three" },
          { id: "4", role: "system", content: "Bob left" },
        ]}
      />,
    )
    const log = within(screen.getByRole("log", { name: "Chat messages" }))
    expect(log.getAllByText("Ana")).toHaveLength(1)
    expect(log.getAllByText("Bob")).toHaveLength(1)
    expect(log.getByText("System")).toBeInTheDocument()
  })
})
