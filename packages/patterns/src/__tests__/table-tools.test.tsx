import * as React from "react"
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest"
import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { BulkActionBar } from "../components/bulk-action-bar"
import { DataTable } from "../components/data-table"
import {
  applyFilters,
  EMPTY_FILTER_GROUP,
  FilterBuilder,
  FilterBuilderButton,
  type FilterCondition,
  type FilterField,
  type FilterGroup,
} from "../components/filter-builder"

afterEach(cleanup)

// Radix Select uses pointer capture, which jsdom does not implement.
beforeAll(() => {
  Element.prototype.hasPointerCapture = () => false
})

const FIELDS: FilterField[] = [
  { id: "name", label: "Name", type: "text" },
  { id: "amount", label: "Amount", type: "number" },
  { id: "due", label: "Due", type: "date" },
  {
    id: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "open", label: "Open" },
      { value: "closed", label: "Closed" },
    ],
  },
  { id: "paid", label: "Paid", type: "boolean" },
]

const ROWS = [
  { id: 1, name: "Acme", amount: 9, due: "2027-01-05", status: "open", paid: false },
  { id: 2, name: "Globex", amount: 100, due: new Date(2027, 1, 1), status: "closed", paid: true },
  { id: 3, name: "Initech", amount: null, due: null, status: "open", paid: true },
]

function ids(match: FilterGroup["match"], ...conditions: Omit<FilterCondition, "id">[]) {
  const group = { match, conditions: conditions.map((c, i) => ({ ...c, id: String(i) })) }
  return applyFilters(ROWS, group, FIELDS).map((row) => row.id)
}

describe("applyFilters", () => {
  it("compares select options exactly", () => {
    const field: FilterField = {
      id: "code",
      label: "Code",
      type: "select",
      options: [
        { value: "US", label: "United States" },
        { value: "us", label: "Internal" },
      ],
    }
    const rows = [{ code: "US" }, { code: "us" }]
    const group: FilterGroup = {
      match: "all",
      conditions: [{ id: "1", field: "code", operator: "is", value: "US" }],
    }
    expect(applyFilters(rows, group, [field])).toEqual([{ code: "US" }])
  })

  it("compares each field by its type", () => {
    expect(ids("all", { field: "name", operator: "contains", value: "GLO" })).toEqual([2])
    expect(ids("all", { field: "amount", operator: "gt", value: "10" })).toEqual([2])
    expect(ids("all", { field: "amount", operator: "lte", value: "9.0" })).toEqual([1])
    expect(ids("all", { field: "due", operator: "before", value: "2027-02-01" })).toEqual([1])
    expect(ids("all", { field: "due", operator: "is", value: "2027-02-01" })).toEqual([2])
    expect(ids("all", { field: "paid", operator: "is", value: "true" })).toEqual([2, 3])
  })

  it("treats blank values as empty, not as a match", () => {
    expect(ids("all", { field: "amount", operator: "isEmpty", value: "" })).toEqual([3])
    expect(ids("all", { field: "amount", operator: "lt", value: "10" })).toEqual([1])
    expect(ids("all", { field: "amount", operator: "isNot", value: "9" })).toEqual([2, 3])
  })

  it("combines conditions with all or any", () => {
    const open = { field: "status", operator: "is", value: "open" } as const
    const paid = { field: "paid", operator: "is", value: "true" } as const
    expect(ids("all", open, paid)).toEqual([3])
    expect(ids("any", open, paid)).toEqual([1, 2, 3])
  })

  it("ignores unfinished conditions and unknown fields", () => {
    expect(ids("all", { field: "name", operator: "contains", value: " " })).toEqual([1, 2, 3])
    expect(ids("all", { field: "gone", operator: "is", value: "x" })).toEqual([1, 2, 3])
  })
})

function Filters({ onChange }: { onChange?: (group: FilterGroup) => void }) {
  const [value, setValue] = React.useState(EMPTY_FILTER_GROUP)
  return (
    <FilterBuilder
      fields={FIELDS}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onChange?.(next)
      }}
    />
  )
}

describe("FilterBuilder", () => {
  it("adds, edits and removes a condition, keeping keyboard focus", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Filters onChange={onChange} />)
    const add = screen.getByRole("button", { name: "Add filter" })
    await user.click(add)

    const row = screen.getByRole("group", { name: "Filter 1" })
    expect(within(row).getByRole("combobox", { name: "Field" })).toHaveFocus()
    await user.type(within(row).getByRole("textbox", { name: "Value" }), "ac")
    expect(onChange.mock.lastCall?.[0].conditions[0]).toMatchObject({
      field: "name",
      operator: "contains",
      value: "ac",
    })

    await user.click(screen.getByRole("button", { name: "Remove filter 1" }))
    expect(screen.getByText("No filters yet.")).toBeInTheDocument()
    expect(add).toHaveFocus()
  })

  it("resets the condition and value when the field changes", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Filters onChange={onChange} />)
    await user.click(screen.getByRole("button", { name: "Add filter" }))
    await user.type(screen.getByRole("textbox", { name: "Value" }), "ac")
    screen.getByRole("combobox", { name: "Field" }).focus()
    await user.keyboard("{Enter}")
    await user.click(screen.getByRole("option", { name: "Status" }))
    expect(onChange.mock.lastCall?.[0].conditions[0]).toMatchObject({
      field: "status",
      operator: "is",
      value: "",
    })
    expect(screen.getByRole("combobox", { name: "Value" })).toHaveTextContent("Choose…")
  })

  it("offers all or any only with two or more conditions", async () => {
    const user = userEvent.setup()
    render(<Filters />)
    const add = screen.getByRole("button", { name: "Add filter" })
    await user.click(add)
    expect(screen.queryByRole("combobox", { name: "Match" })).not.toBeInTheDocument()
    await user.click(add)
    expect(screen.getByRole("combobox", { name: "Match" })).toBeInTheDocument()
  })

  it("counts only finished conditions on the button", () => {
    render(
      <FilterBuilderButton
        fields={FIELDS}
        onValueChange={() => {}}
        value={{
          match: "all",
          conditions: [
            { id: "1", field: "name", operator: "contains", value: "a" },
            { id: "2", field: "name", operator: "contains", value: "" },
          ],
        }}
      />,
    )
    expect(screen.getByRole("button", { name: /Filters/ })).toHaveTextContent("Filters1")
  })
})

describe("BulkActionBar", () => {
  function Bar() {
    const [selected, setSelected] = React.useState(false)
    return (
      <>
        <button onClick={() => setSelected(true)}>Row</button>
        <BulkActionBar selectedCount={selected ? 2 : 0} onClear={() => setSelected(false)}>
          <button>Archive</button>
        </BulkActionBar>
      </>
    )
  }

  it("appears with a selection, announces it, and returns focus when cleared", async () => {
    const user = userEvent.setup()
    render(<Bar />)
    expect(screen.queryByRole("region")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Row" }))
    expect(screen.getByRole("status")).toHaveTextContent("2 selected")
    expect(screen.getByRole("region", { name: "Bulk actions" })).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Clear selection" }))
    expect(screen.queryByRole("region")).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Row" })).toHaveFocus()
  })

  it("offers to select everything until everything is selected", async () => {
    const user = userEvent.setup()
    const onSelectAll = vi.fn()
    const bar = (count: number) => (
      <BulkActionBar
        selectedCount={count}
        totalCount={40}
        onSelectAll={onSelectAll}
        onClear={() => {}}
      />
    )
    const { rerender } = render(bar(10))
    await user.click(screen.getByRole("button", { name: "Select all 40" }))
    expect(onSelectAll).toHaveBeenCalledOnce()
    rerender(bar(40))
    expect(screen.queryByRole("button", { name: "Select all 40" })).not.toBeInTheDocument()
  })
})

describe("DataTable sorting", () => {
  it("sorts from the keyboard", async () => {
    const user = userEvent.setup()
    render(
      <DataTable
        columns={[{ key: "name", header: "Name", sortable: true }]}
        data={[{ name: "Bob" }, { name: "Alice" }]}
      />,
    )
    await user.tab()
    expect(screen.getByRole("button", { name: "Name" })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(screen.getAllByRole("cell").map((c) => c.textContent)).toEqual(["Alice", "Bob"])
  })
})

describe("inside a form", () => {
  it("does not submit when filters or the selection change", async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <FilterBuilder fields={FIELDS} value={EMPTY_FILTER_GROUP} onValueChange={() => {}} />
        <BulkActionBar selectedCount={1} totalCount={3} onSelectAll={() => {}} onClear={() => {}} />
      </form>,
    )
    for (const button of screen.getAllByRole("button")) await user.click(button)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
