import { afterEach, describe, it, expect, vi } from "vitest"
import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "../components/alert-dialog"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "../components/context-menu"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../components/dialog"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "../components/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../components/dropdown-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../components/hover-card"
import { Popover, PopoverContent, PopoverTrigger } from "../components/popover"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "../components/sheet"
import { toast, Toaster } from "../components/toast"

describe("Dialog", () => {
  it("scrolls instead of growing past the screen, and takes a size", () => {
    render(
      <Dialog open>
        <DialogContent size="xl">
          <DialogTitle>Terms</DialogTitle>
          <DialogDescription>Read them</DialogDescription>
        </DialogContent>
      </Dialog>,
    )
    const dialog = screen.getByRole("dialog", { name: "Terms" })
    expect(dialog).toHaveClass("max-w-4xl", "overflow-y-auto", "max-h-[calc(100dvh-2rem)]")
  })

  it("lets className win over the size", () => {
    render(
      <Dialog open>
        <DialogContent className="max-w-md" aria-describedby={undefined}>
          <DialogTitle>Terms</DialogTitle>
        </DialogContent>
      </Dialog>,
    )
    expect(screen.getByRole("dialog")).toHaveClass("max-w-md")
    expect(screen.getByRole("dialog")).not.toHaveClass("max-w-lg")
  })

  it("renames or hides the close button", () => {
    const content = (props: { showCloseButton?: boolean; closeLabel?: string }) => (
      <Dialog open>
        <DialogContent aria-describedby={undefined} {...props}>
          <DialogTitle>Terms</DialogTitle>
        </DialogContent>
      </Dialog>
    )
    const { rerender } = render(content({ closeLabel: "Schließen" }))
    expect(screen.getByRole("button", { name: "Schließen" })).toBeInTheDocument()
    rerender(content({ showCloseButton: false }))
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})

describe("AlertDialog", () => {
  it("offers a destructive action", () => {
    render(
      <AlertDialog open>
        <AlertDialogContent size="sm">
          <AlertDialogTitle>Delete project?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>,
    )
    expect(screen.getByRole("alertdialog")).toHaveClass("max-w-sm")
    expect(screen.getByRole("button", { name: "Delete" })).toHaveClass("bg-destructive")
  })
})

describe("Sheet", () => {
  it("applies the size to side sheets only", () => {
    const sheet = (side: "left" | "bottom") => (
      <Sheet open>
        <SheetContent side={side} size="lg">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the list</SheetDescription>
        </SheetContent>
      </Sheet>
    )
    const { rerender } = render(sheet("left"))
    expect(screen.getByRole("dialog")).toHaveClass("sm:max-w-lg")
    rerender(sheet("bottom"))
    expect(screen.getByRole("dialog")).not.toHaveClass("sm:max-w-lg")
  })
})

describe("Drawer", () => {
  it.each([
    ["bottom", "bottom-0"],
    ["right", "right-0"],
    ["top", "top-0"],
    ["left", "left-0"],
  ] as const)("opens from the %s", (direction, className) => {
    render(
      <Drawer open direction={direction}>
        <DrawerContent>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the list</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    )
    expect(screen.getByRole("dialog")).toHaveClass(className)
  })
})

describe("menus", () => {
  it("styles destructive items and still selects them", async () => {
    const onSelect = vi.fn()
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem variant="destructive" onSelect={onSelect}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    await userEvent.click(screen.getByRole("button"))
    const item = screen.getByRole("menuitem", { name: "Delete" })
    expect(item).toHaveClass("text-destructive")
    await userEvent.click(item)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("opens a submenu outside the scrolling parent menu", async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    await userEvent.click(screen.getByRole("button"))
    const parent = screen.getByRole("menu")
    await userEvent.keyboard("{ArrowDown}{ArrowRight}")
    const item = await screen.findByRole("menuitem", { name: "Email" })
    expect(parent).not.toContainElement(item)
    await userEvent.keyboard("{ArrowLeft}")
    expect(screen.queryByRole("menuitem", { name: "Email" })).not.toBeInTheDocument()
    expect(screen.getByRole("menuitem", { name: "Share" })).toHaveFocus()
  })

  it("supports destructive items in a context menu", async () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger>Row</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    )
    await userEvent.pointer({ keys: "[MouseRight]", target: screen.getByText("Row") })
    expect(screen.getByRole("menuitem")).toHaveClass("text-destructive")
  })
})

describe("Popover and HoverCard", () => {
  it("adds an arrow only when asked", () => {
    const popover = (showArrow: boolean) => (
      <Popover open>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent showArrow={showArrow}>Hello</PopoverContent>
      </Popover>
    )
    const { rerender } = render(popover(false))
    expect(screen.getByRole("dialog").querySelector(".rotate-45")).toBeNull()
    rerender(popover(true))
    expect(screen.getByRole("dialog").querySelector(".rotate-45")).not.toBeNull()
  })

  it("keeps asChild working", () => {
    render(
      <HoverCard open>
        <HoverCardTrigger>Ada</HoverCardTrigger>
        <HoverCardContent asChild>
          <article>Profile</article>
        </HoverCardContent>
      </HoverCard>,
    )
    expect(screen.getByRole("article")).toHaveTextContent("Profile")
  })
})

describe("Toaster", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("moves to the chosen corner and names the close button", () => {
    render(<Toaster position="top-left" closeLabel="Dismiss" />)
    act(() => void toast({ title: "Saved" }))
    expect(screen.getByRole("list")).toHaveClass("top-0", "left-0")
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeInTheDocument()
  })

  it("closes after the duration", () => {
    vi.useFakeTimers()
    render(<Toaster duration={1000} />)
    act(() => void toast({ title: "Copied" }))
    expect(screen.getByText("Copied")).toBeInTheDocument()
    act(() => void vi.advanceTimersByTime(2500))
    expect(screen.queryByText("Copied")).not.toBeInTheDocument()
  })
})
