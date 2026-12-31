import { useState } from "react"
import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../index"

describe("DropdownMenu", () => {
  it("works from the keyboard and skips disabled items", async () => {
    const user = userEvent.setup()
    const onArchive = vi.fn()
    const onDelete = vi.fn()
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Rename</DropdownMenuItem>
          <DropdownMenuItem disabled onSelect={onDelete}>
            Delete
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={onArchive}>Archive</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    await user.tab()
    await user.keyboard("{Enter}")
    expect(screen.getByRole("menuitem", { name: "Rename" })).toHaveFocus()
    await user.keyboard("{ArrowDown}")
    expect(screen.getByRole("menuitem", { name: "Archive" })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(onArchive).toHaveBeenCalledOnce()
    expect(onDelete).not.toHaveBeenCalled()
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Actions" })).toHaveFocus()
  })

  it("reports checkbox and radio choices, and opens a submenu with the arrow key", async () => {
    const user = userEvent.setup()
    function Example() {
      const [compact, setCompact] = useState(false)
      const [sort, setSort] = useState("name")
      return (
        <DropdownMenu>
          <DropdownMenuTrigger>View</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuCheckboxItem checked={compact} onCheckedChange={setCompact}>
              Compact
            </DropdownMenuCheckboxItem>
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Export</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>CSV</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    }
    render(<Example />)
    const trigger = screen.getByRole("button", { name: "View" })
    await user.click(trigger)
    expect(screen.getByRole("menuitemcheckbox", { name: "Compact" })).not.toBeChecked()
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Compact" }))
    await user.click(trigger)
    expect(screen.getByRole("menuitemcheckbox", { name: "Compact" })).toBeChecked()
    await user.click(screen.getByRole("menuitemradio", { name: "Date" }))
    await user.click(trigger)
    expect(screen.getByRole("menuitemradio", { name: "Date" })).toBeChecked()
    expect(screen.getByRole("menuitemradio", { name: "Name" })).not.toBeChecked()

    await user.keyboard("{End}{ArrowRight}")
    expect(await screen.findByRole("menuitem", { name: "CSV" })).toHaveFocus()
    await user.keyboard("{ArrowLeft}")
    expect(screen.queryByRole("menuitem", { name: "CSV" })).not.toBeInTheDocument()
    expect(screen.getByRole("menuitem", { name: "Export" })).toHaveFocus()
  })
})

describe("ContextMenu", () => {
  it("opens on right click with every kind of item and closes with Escape", async () => {
    const user = userEvent.setup()
    const onCopy = vi.fn()
    const onCheckedChange = vi.fn()
    render(
      <ContextMenu>
        <ContextMenuTrigger>File</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onSelect={onCopy}>Copy</ContextMenuItem>
          <ContextMenuCheckboxItem checked onCheckedChange={onCheckedChange}>
            Pinned
          </ContextMenuCheckboxItem>
          <ContextMenuRadioGroup value="a">
            <ContextMenuRadioItem value="a">Large</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Email</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>,
    )
    const open = () => fireEvent.contextMenu(screen.getByText("File"))
    open()
    expect(screen.getByRole("menuitemradio", { name: "Large" })).toBeChecked()
    await user.click(screen.getByRole("menuitem", { name: "Copy" }))
    expect(onCopy).toHaveBeenCalledOnce()
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()

    open()
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Pinned" }))
    expect(onCheckedChange).toHaveBeenCalledWith(false)

    open()
    await user.keyboard("{End}{ArrowRight}")
    expect(await screen.findByRole("menuitem", { name: "Email" })).toHaveFocus()
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()
  })
})

describe("Menubar", () => {
  it("moves between menus with the arrow keys and runs items", async () => {
    const user = userEvent.setup()
    const onUndo = vi.fn()
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New</MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger>Export</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>PDF</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={onUndo}>Undo</MenubarItem>
            <MenubarCheckboxItem checked>Spelling</MenubarCheckboxItem>
            <MenubarRadioGroup value="a">
              <MenubarRadioItem value="a">Tabs</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>,
    )
    await user.tab()
    expect(screen.getByRole("menuitem", { name: "File" })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(screen.getByRole("menuitem", { name: "New" })).toHaveFocus()
    await user.keyboard("{ArrowDown}{ArrowRight}")
    expect(await screen.findByRole("menuitem", { name: "PDF" })).toHaveFocus()
    await user.keyboard("{ArrowRight}")
    expect(await screen.findByRole("menuitem", { name: "Undo" })).toBeInTheDocument()
    expect(screen.getByRole("menuitemcheckbox", { name: "Spelling" })).toBeChecked()
    expect(screen.getByRole("menuitemradio", { name: "Tabs" })).toBeChecked()
    await user.click(screen.getByRole("menuitem", { name: "Undo" }))
    expect(onUndo).toHaveBeenCalledOnce()
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()
  })
})

describe("NavigationMenu", () => {
  it("opens a panel of links, closes with Escape and marks the current page", async () => {
    const user = userEvent.setup()
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#crm">CRM</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing" active>
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    )
    const trigger = screen.getByRole("button", { name: "Products" })
    expect(screen.getByRole("link", { name: "Pricing" })).toHaveAttribute("aria-current", "page")
    await user.tab()
    await user.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("link", { name: "CRM" })).toHaveAttribute("href", "#crm")
    await user.keyboard("{Escape}")
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByRole("link", { name: "CRM" })).not.toBeInTheDocument()
  })
})
