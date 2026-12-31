import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { DataGrid, type DataGridColumn, type DataGridProps } from "../components/data-grid"

afterEach(cleanup)

interface Person {
  id: string
  name: string
  age: number | null
}

const PEOPLE: Person[] = [
  { id: "a", name: "Carol", age: 9 },
  { id: "b", name: "alice", age: null },
  { id: "c", name: "Bob", age: 30 },
]

const COLUMNS: DataGridColumn<Person>[] = [
  { id: "name", header: "Name", accessor: (p) => p.name, sortable: true },
  { id: "age", header: "Age", accessor: (p) => p.age, sortable: true, align: "end" },
]

function setup(props: Partial<DataGridProps<Person>> = {}) {
  return render(
    <DataGrid label="People" columns={COLUMNS} data={PEOPLE} getRowId={(p) => p.id} {...props} />,
  )
}

/** First cell text of each body row. */
function names(column = 0) {
  return screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).getAllByRole("cell")[column]?.textContent)
}

function people(count: number): Person[] {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    name: `Person ${i + 1}`,
    age: i,
  }))
}

describe("DataGrid sorting", () => {
  it("cycles ascending, descending and unsorted from the keyboard", async () => {
    const user = userEvent.setup()
    setup()
    const header = screen.getByRole("columnheader", { name: "Name" })
    within(header).getByRole("button").focus()

    await user.keyboard("{Enter}")
    expect(names()).toEqual(["alice", "Bob", "Carol"])
    expect(header).toHaveAttribute("aria-sort", "ascending")
    await user.keyboard(" ")
    expect(names()).toEqual(["Carol", "Bob", "alice"])
    expect(header).toHaveAttribute("aria-sort", "descending")
    await user.keyboard("{Enter}")
    expect(names()).toEqual(["Carol", "alice", "Bob"])
    expect(header).toHaveAttribute("aria-sort", "none")
  })

  it("sorts numbers by value and keeps blanks last in both directions", async () => {
    const user = userEvent.setup()
    setup()
    const button = screen.getByRole("button", { name: "Age" })
    await user.click(button)
    expect(names(1)).toEqual(["9", "30", ""])
    await user.click(button)
    expect(names(1)).toEqual(["30", "9", ""])
  })

  it("leaves order and paging to the caller in server mode", async () => {
    const user = userEvent.setup()
    const onSortChange = vi.fn()
    const onPageChange = vi.fn()
    setup({ mode: "server", rowCount: 25, page: 1, onSortChange, onPageChange })

    expect(names()).toEqual(["Carol", "alice", "Bob"])
    expect(screen.getByText("11–20 of 25")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Next page" }))
    expect(onPageChange).toHaveBeenLastCalledWith(2)

    await user.click(screen.getByRole("button", { name: "Name" }))
    expect(onSortChange).toHaveBeenCalledWith({ columnId: "name", direction: "asc" })
    expect(onPageChange).toHaveBeenLastCalledWith(0)
    expect(names()).toEqual(["Carol", "alice", "Bob"])
  })
})

describe("DataGrid paging", () => {
  it("moves between pages and disables the ends", async () => {
    const user = userEvent.setup()
    setup({ data: people(12) })
    expect(names()).toHaveLength(10)
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled()
    await user.click(screen.getByRole("button", { name: "Next page" }))
    expect(names()).toEqual(["Person 11", "Person 12"])
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled()
  })

  it("shows the last page when the data shrinks", () => {
    const grid = (data: Person[]) => (
      <DataGrid
        label="People"
        columns={COLUMNS}
        data={data}
        getRowId={(p) => p.id}
        defaultPage={2}
      />
    )
    const { rerender } = render(grid(people(25)))
    expect(names()).toHaveLength(5)
    rerender(grid(people(12)))
    expect(names()).toEqual(["Person 11", "Person 12"])
  })
})

describe("DataGrid selection", () => {
  it("selects a page at a time and keeps rows from other pages", async () => {
    const user = userEvent.setup()
    const onSelectedIdsChange = vi.fn()
    setup({ data: people(12), selectable: true, defaultSelectedIds: ["12"], onSelectedIdsChange })
    const all = screen.getByRole("checkbox", { name: "Select all rows on this page" })
    expect(all).not.toBeChecked()

    await user.click(screen.getByRole("checkbox", { name: "Select Person 1" }))
    expect(all).toHaveAttribute("aria-checked", "mixed")
    await user.click(all)
    expect(all).toBeChecked()
    expect(onSelectedIdsChange.mock.lastCall?.[0]).toHaveLength(11)
    await user.click(all)
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith(["12"])
  })

  it("skips rows that can't be selected", async () => {
    const user = userEvent.setup()
    const onSelectedIdsChange = vi.fn()
    setup({ selectable: true, isRowSelectable: (p) => p.id !== "b", onSelectedIdsChange })
    expect(screen.getByRole("checkbox", { name: "Select alice" })).toBeDisabled()
    await user.click(screen.getByRole("checkbox", { name: "Select all rows on this page" }))
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith(["a", "c"])
  })
})

describe("DataGrid columns and states", () => {
  it("hides a column but never the last one", async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole("button", { name: "Columns" }))
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Age" }))
    expect(screen.queryByText("30")).not.toBeInTheDocument()
    expect(screen.getByRole("menuitemcheckbox", { name: "Name" })).toHaveAttribute(
      "aria-disabled",
      "true",
    )
  })

  it("shows loading, error and empty states", () => {
    const { rerender } = setup({ data: [], loading: true })
    const grid = (props: Partial<DataGridProps<Person>>) => (
      <DataGrid label="People" columns={COLUMNS} data={[]} getRowId={(p) => p.id} {...props} />
    )
    expect(screen.getByRole("status")).toHaveTextContent("Loading rows")
    expect(screen.queryByText("No results found.")).not.toBeInTheDocument()
    rerender(grid({ error: "Could not load people." }))
    expect(screen.getByRole("alert")).toHaveTextContent("Could not load people.")
    rerender(grid({ emptyState: "Invite someone" }))
    expect(screen.getByText("Invite someone")).toBeInTheDocument()
  })

  it("renders only part of a long list when virtualized", () => {
    // jsdom has no layout: a 400px window over 45px rows.
    const viewport = vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(400)
    const row = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(45)
    setup({ data: people(5000), virtualized: true, maxHeight: 400 })
    viewport.mockRestore()
    row.mockRestore()
    const rendered = screen.getAllByRole("row").length
    expect(rendered).toBeGreaterThan(5)
    expect(rendered).toBeLessThan(100)
    expect(screen.getByRole("table")).toHaveAttribute("aria-rowcount", "5001")
    expect(screen.queryByRole("button", { name: "Next page" })).not.toBeInTheDocument()
  })
})
