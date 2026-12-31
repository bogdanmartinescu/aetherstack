import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { DescriptionItem, DescriptionList } from "../components/description-list"
import { Tree, type TreeNode } from "../components/tree"

const nodes: TreeNode[] = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "app", label: "app.tsx" },
      { id: "button", label: "button.tsx" },
      { id: "locked", label: "locked.tsx", disabled: true },
    ],
  },
  { id: "readme", label: "README.md" },
]

const item = (name: string) => screen.getByRole("treeitem", { name })

describe("Tree", () => {
  it("moves, expands and selects with the keyboard", async () => {
    const user = userEvent.setup()
    const onSelectedIdChange = vi.fn()
    render(<Tree label="Files" nodes={nodes} onSelectedIdChange={onSelectedIdChange} />)
    await user.tab()
    expect(item("src")).toHaveFocus()
    expect(item("src")).toHaveAttribute("aria-expanded", "false")
    await user.keyboard("{ArrowRight}{ArrowRight}")
    expect(item("app.tsx")).toHaveFocus()
    expect(item("app.tsx")).toHaveAttribute("aria-level", "2")
    expect(item("app.tsx")).toHaveAttribute("aria-setsize", "3")
    await user.keyboard("{Enter}")
    expect(onSelectedIdChange).toHaveBeenCalledWith("app")
    await user.keyboard("r")
    expect(item("README.md")).toHaveFocus()
    await user.keyboard("{Home}{ArrowDown}{ArrowLeft}")
    expect(item("src")).toHaveFocus()
    await user.keyboard("{ArrowLeft}")
    expect(screen.queryByRole("treeitem", { name: "app.tsx" })).not.toBeInTheDocument()
  })

  it("expands with the arrow without selecting", async () => {
    const user = userEvent.setup()
    const onSelectedIdChange = vi.fn()
    render(<Tree label="Files" nodes={nodes} onSelectedIdChange={onSelectedIdChange} />)
    const arrow = item("src").querySelector("svg")
    if (arrow) await user.click(arrow)
    expect(item("app.tsx")).toBeInTheDocument()
    expect(onSelectedIdChange).not.toHaveBeenCalled()
  })

  it("checks everything inside a parent except disabled items", async () => {
    const user = userEvent.setup()
    const onCheckedIdsChange = vi.fn()
    render(
      <Tree
        label="Permissions"
        nodes={nodes}
        checkable
        defaultExpandedIds={["src"]}
        onCheckedIdsChange={onCheckedIdsChange}
      />,
    )
    await user.click(item("app.tsx"))
    expect(item("src")).toHaveAttribute("aria-checked", "mixed")
    await user.click(item("src"))
    expect(onCheckedIdsChange).toHaveBeenLastCalledWith(["app", "button"])
    await user.click(item("locked.tsx"))
    expect(item("locked.tsx")).toHaveAttribute("aria-checked", "false")
    await user.click(item("src"))
    expect(onCheckedIdsChange).toHaveBeenLastCalledWith([])
  })
})

describe("DescriptionList", () => {
  it("pairs labels with values and names empty ones", () => {
    render(
      <DescriptionList>
        <DescriptionItem label="Seats">{0}</DescriptionItem>
        <DescriptionItem label="Phone" />
      </DescriptionList>,
    )
    const [seats, phone] = screen.getAllByRole("definition")
    expect(seats).toHaveTextContent("0")
    expect(phone && within(phone).getByText("Not set")).toBeInTheDocument()
  })
})
