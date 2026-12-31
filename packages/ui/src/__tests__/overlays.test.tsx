import { useState } from "react"
import { describe, expect, it, vi } from "vitest"
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
  SonnerToaster,
  sonnerToast,
  toast,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../index"

// jsdom has no pointer capture, which Select and Drawer use.
Element.prototype.hasPointerCapture = () => false
Element.prototype.setPointerCapture = () => {}
Element.prototype.releasePointerCapture = () => {}

describe("AlertDialog", () => {
  function Example({ onDelete }: { onDelete: () => void }) {
    return (
      <AlertDialog>
        <AlertDialogTrigger>Delete</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete the project?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onDelete}>Yes, delete</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    )
  }

  it("starts on the safe choice and gives focus back when cancelled", async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<Example onDelete={onDelete} />)
    await user.click(screen.getByRole("button", { name: "Delete" }))

    const dialog = screen.getByRole("alertdialog", { name: "Delete the project?" })
    expect(dialog).toHaveAccessibleDescription("This cannot be undone.")
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus()

    await user.keyboard("{Enter}")
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
    expect(onDelete).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "Delete" })).toHaveFocus()
  })

  it("runs the action once and closes", async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<Example onDelete={onDelete} />)
    await user.click(screen.getByRole("button", { name: "Delete" }))
    await user.click(screen.getByRole("button", { name: "Yes, delete" }))
    expect(onDelete).toHaveBeenCalledOnce()
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
  })
})

describe("Sheet", () => {
  it.each(["top", "right", "bottom", "left"] as const)(
    "opens from the %s, traps focus and closes with Escape",
    async (side) => {
      const user = userEvent.setup()
      render(
        <Sheet>
          <SheetTrigger>Menu</SheetTrigger>
          <SheetContent side={side}>
            <SheetTitle>Navigation</SheetTitle>
            <SheetDescription>Go somewhere.</SheetDescription>
            <a href="#home">Home</a>
          </SheetContent>
        </Sheet>,
      )
      await user.click(screen.getByRole("button", { name: "Menu" }))
      const sheet = screen.getByRole("dialog", { name: "Navigation" })
      for (let i = 0; i < 4; i += 1) {
        await user.tab()
        expect(sheet).toContainElement(document.activeElement as HTMLElement)
      }
      await user.keyboard("{Escape}")
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
      expect(screen.getByRole("button", { name: "Menu" })).toHaveFocus()
    },
  )
})

describe("Drawer", () => {
  it("opens as a named dialog and closes from its own button", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <Drawer onOpenChange={onOpenChange}>
        <DrawerTrigger>Filters</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Filter orders</DrawerTitle>
          <DrawerDescription>Narrow the list.</DrawerDescription>
          <DrawerClose>Done</DrawerClose>
        </DrawerContent>
      </Drawer>,
    )
    await user.click(screen.getByRole("button", { name: "Filters" }))
    expect(screen.getByRole("dialog", { name: "Filter orders" })).toHaveAccessibleDescription(
      "Narrow the list.",
    )
    await user.click(screen.getByRole("button", { name: "Done" }))
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
  })
})

describe("Popover", () => {
  it("opens from the keyboard, and closes with Escape, its button or a click outside", async () => {
    const user = userEvent.setup()
    render(
      <>
        <Popover>
          <PopoverTrigger>Share</PopoverTrigger>
          <PopoverContent aria-label="Share options">
            <PopoverClose>Close</PopoverClose>
          </PopoverContent>
        </Popover>
        <p>Outside</p>
      </>,
    )
    const trigger = screen.getByRole("button", { name: "Share" })
    await user.tab()
    await user.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("dialog", { name: "Share options" })).toBeInTheDocument()
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()

    await user.click(trigger)
    await user.click(screen.getByRole("button", { name: "Close" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    await user.click(trigger)
    await user.click(screen.getByText("Outside"))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })
})

describe("Tooltip", () => {
  it("shows on keyboard focus, describes the trigger and hides with Escape", async () => {
    const user = userEvent.setup()
    render(
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger>Save</TooltipTrigger>
          <TooltipContent>Saves a draft</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    )
    await user.tab()
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Saves a draft")
    expect(screen.getByRole("button", { name: "Save" })).toHaveAccessibleDescription(
      "Saves a draft",
    )
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument()
  })
})

describe("HoverCard", () => {
  it("shows on hover and hides when the pointer leaves", async () => {
    const user = userEvent.setup()
    render(
      <HoverCard openDelay={0} closeDelay={0}>
        <HoverCardTrigger href="#ada">Ada</HoverCardTrigger>
        <HoverCardContent>Mathematician</HoverCardContent>
      </HoverCard>,
    )
    await user.hover(screen.getByRole("link", { name: "Ada" }))
    expect(await screen.findByText("Mathematician")).toBeInTheDocument()
    await user.unhover(screen.getByRole("link", { name: "Ada" }))
    await waitFor(() => expect(screen.queryByText("Mathematician")).not.toBeInTheDocument())
  })
})

describe("Select", () => {
  function Example({ onValueChange }: { onValueChange: (value: string) => void }) {
    return (
      <Select onValueChange={onValueChange}>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick one" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana" disabled>
            Banana
          </SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
        </SelectContent>
      </Select>
    )
  }

  it("picks a value from the keyboard, skipping disabled items", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)
    const trigger = screen.getByRole("combobox", { name: "Fruit" })
    expect(trigger).toHaveTextContent("Pick one")

    await user.tab()
    await user.keyboard("{Enter}")
    expect(await screen.findByRole("option", { name: "Apple" })).toHaveFocus()
    expect(screen.getByRole("option", { name: "Banana" })).toHaveAttribute("aria-disabled", "true")
    await user.keyboard("{ArrowDown}{Enter}")

    expect(onValueChange).toHaveBeenCalledWith("cherry")
    expect(trigger).toHaveTextContent("Cherry")
    expect(trigger).toHaveFocus()
  })

  it("keeps the old value when closed with Escape", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)
    await user.click(screen.getByRole("combobox"))
    await user.keyboard("{ArrowDown}{Escape}")
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    expect(onValueChange).not.toHaveBeenCalled()
  })
})

describe("Combobox", () => {
  it("filters as you type, picks with Enter and says when nothing matches", async () => {
    const user = userEvent.setup()
    function Example() {
      const [open, setOpen] = useState(false)
      const [value, setValue] = useState("")
      const pick = (next: string) => {
        setValue(next)
        setOpen(false)
      }
      return (
        <Combobox open={open} onOpenChange={setOpen}>
          <ComboboxTrigger>{value || "Pick a fruit"}</ComboboxTrigger>
          <ComboboxContent aria-label="Fruit">
            <ComboboxInput placeholder="Search" />
            <ComboboxList>
              <ComboboxEmpty>Nothing found</ComboboxEmpty>
              {["Apple", "Cherry"].map((fruit) => (
                <ComboboxItem key={fruit} value={fruit} onSelect={pick}>
                  {fruit}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      )
    }
    render(<Example />)
    await user.click(screen.getByRole("button", { name: "Pick a fruit" }))
    await user.keyboard("zz")
    expect(screen.getByText("Nothing found")).toBeInTheDocument()
    await user.keyboard("{Backspace}{Backspace}che")
    expect(screen.getAllByRole("option")).toHaveLength(1)
    await user.keyboard("{Enter}")
    expect(screen.getByRole("button", { name: "Cherry" })).toHaveFocus()
  })
})

describe("Toast", () => {
  it("shows, updates and dismisses a message", async () => {
    const user = userEvent.setup()
    render(<Toaster />)
    let shown: ReturnType<typeof toast> | undefined
    act(() => {
      shown = toast({ title: "Saving", variant: "info" })
    })
    expect(screen.getByText("Saving")).toBeInTheDocument()
    act(() => shown?.update({ title: "Saved", description: "All changes are live." }))
    expect(screen.queryByText("Saving")).not.toBeInTheDocument()
    expect(screen.getByText("All changes are live.")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() => expect(screen.queryByText("Saved")).not.toBeInTheDocument())
  })

  it("closes from the keyboard with Escape", async () => {
    render(<Toaster />)
    act(() => {
      toast({ title: "Copied" })
    })
    const item = screen.getByText("Copied").closest("li") as HTMLElement
    act(() => item.focus())
    fireEvent.keyDown(item, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Copied")).not.toBeInTheDocument())
  })
})

describe("Sonner", () => {
  it("shows a message with an action and announces it politely", async () => {
    const user = userEvent.setup()
    const undo = vi.fn()
    render(<SonnerToaster />)
    act(() => {
      sonnerToast("Message archived", { action: { label: "Undo", onClick: undo } })
    })
    expect(await screen.findByText("Message archived")).toBeInTheDocument()
    const region = screen.getByRole("region", { name: /Notifications/ })
    expect(region).toHaveAttribute("aria-live", "polite")
    await user.click(within(region).getByRole("button", { name: "Undo" }))
    expect(undo).toHaveBeenCalledOnce()
  })
})
