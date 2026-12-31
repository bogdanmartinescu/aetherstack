import * as React from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { createEvent, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  ActivityFeed,
  DataTable,
  FileDropzone,
  FilterToolbar,
  KanbanBoard,
  LoadingState,
  MetricCard,
  SortableList,
  StatItem,
  Stepper,
  TimelineFeed,
  UploadProgress,
  type KanbanItem,
} from "../index"
import { findA11yProblems } from "./axe"

describe("ActivityFeed", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2026-03-10T12:00:00Z"), toFake: ["Date"] })
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ["2026-03-10T11:59:30Z", "just now"],
    ["2026-03-10T11:59:00Z", "1 minute ago"],
    ["2026-03-10T10:00:00Z", "2 hours ago"],
    ["2026-03-09T12:00:00Z", "1 day ago"],
    ["Last week", "Last week"],
  ])("says how long ago %s was", (timestamp, text) => {
    render(<ActivityFeed items={[{ id: "1", user: "Ana Pop", action: "joined", timestamp }]} />)
    expect(screen.getByRole("listitem")).toHaveTextContent(`APAna Pop joined${text}`)
  })
})

describe("DataTable", () => {
  const columns = [
    { key: "name" as const, header: "Name", sortable: true },
    { key: "age" as const, header: "Age", sortable: true },
    { key: "city" as const, header: "City" },
  ]
  const data: { name: string; age: number | null; city: string }[] = [
    { name: "bob", age: 30, city: "Cluj" },
    { name: "Zoe", age: null, city: "Iasi" },
    { name: "Ana", age: 4, city: "Arad" },
  ]
  const names = () =>
    screen
      .getAllByRole("row")
      .slice(1)
      .map((row) => within(row).getAllByRole("cell")[0]?.textContent)

  it("sorts from the keyboard, ignoring capitals, and says which way", async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={data} />)
    const header = screen.getByRole("columnheader", { name: "Name" })
    expect(header).toHaveAttribute("aria-sort", "none")
    await user.tab()
    expect(screen.getByRole("button", { name: "Name" })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(names()).toEqual(["Ana", "bob", "Zoe"])
    expect(header).toHaveAttribute("aria-sort", "ascending")
    await user.keyboard(" ")
    expect(names()).toEqual(["Zoe", "bob", "Ana"])
    expect(header).toHaveAttribute("aria-sort", "descending")
    expect(screen.getByRole("columnheader", { name: "City" })).not.toHaveAttribute("aria-sort")
    expect(screen.queryByRole("button", { name: "City" })).not.toBeInTheDocument()
  })

  it("keeps rows without a value last in both directions", async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={data} />)
    const age = screen.getByRole("button", { name: "Age" })
    await user.click(age)
    expect(names()).toEqual(["Ana", "bob", "Zoe"])
    await user.click(age)
    expect(names()).toEqual(["bob", "Ana", "Zoe"])
  })

  it("searches, and says when nothing matches", async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={data} searchable searchKeys={["name"]} />)
    const search = screen.getByRole("textbox", { name: "Search table" })
    await user.type(search, "BO")
    expect(names()).toEqual(["bob"])
    await user.clear(search)
    await user.type(search, "Cluj")
    expect(screen.getByText("No results found.")).toBeInTheDocument()
  })

  it("pages, and still pages after the data shrinks", async () => {
    const user = userEvent.setup()
    const many = Array.from({ length: 5 }, (_, i) => ({ name: `row ${i}`, age: i, city: "x" }))
    const { rerender } = render(<DataTable columns={columns} data={many} pageSize={1} />)
    const next = screen.getByRole("button", { name: "Next page" })
    const previous = screen.getByRole("button", { name: "Previous page" })
    expect(previous).toBeDisabled()
    for (let i = 0; i < 4; i++) await user.click(next)
    expect(screen.getByText("Page 5 of 5")).toBeInTheDocument()
    expect(next).toBeDisabled()

    rerender(<DataTable columns={columns} data={many.slice(0, 2)} pageSize={1} />)
    expect(screen.getByText("Page 2 of 2")).toBeInTheDocument()
    await user.click(previous)
    expect(screen.getByText("Page 1 of 2")).toBeInTheDocument()
  })

  it("renders custom cells", () => {
    render(
      <DataTable
        columns={[{ key: "name", header: "Name", render: (value) => <b>{String(value)}!</b> }]}
        data={data}
      />,
    )
    expect(screen.getByText("bob!")).toBeInTheDocument()
  })
})

describe("FileDropzone", () => {
  const file = (name: string, type: string, size = 10) =>
    new File([new Uint8Array(size)], name, { type })

  function drop(target: HTMLElement, files: File[]) {
    const event = createEvent.drop(target)
    Object.defineProperty(event, "dataTransfer", { value: { files } })
    fireEvent(target, event)
  }

  it("opens the file dialog once from the keyboard and by click", async () => {
    const user = userEvent.setup()
    const { container } = render(<FileDropzone onFilesSelected={vi.fn()} />)
    const input = container.querySelector("input") as HTMLInputElement
    const click = vi.spyOn(input, "click")
    await user.tab()
    expect(screen.getByRole("button")).toHaveFocus()
    await user.keyboard("{Enter}")
    await user.keyboard(" ")
    await user.click(screen.getByText(/Drag files here/))
    expect(click).toHaveBeenCalledTimes(3)
  })

  it("leaves keys pressed on its children to them", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <FileDropzone onFilesSelected={vi.fn()}>
        <a href="#help">Help</a>
      </FileDropzone>,
    )
    const click = vi.spyOn(container.querySelector("input") as HTMLInputElement, "click")
    screen.getByRole("link").focus()
    await user.keyboard(" ")
    expect(click).not.toHaveBeenCalled()
  })

  it("sorts dropped files by type and size", () => {
    const onFilesSelected = vi.fn()
    const onFilesRejected = vi.fn()
    render(
      <FileDropzone
        {...{ onFilesSelected, onFilesRejected }}
        accept=".PDF, image/*, text/plain"
        maxSize={100}
        multiple
      />,
    )
    const good = [
      file("a.pdf", "application/pdf"),
      file("b.png", "image/png"),
      file("c", "text/plain"),
    ]
    const bad = [file("d.zip", "application/zip"), file("big.pdf", "application/pdf", 101)]
    drop(screen.getByRole("button"), [...good, ...bad])
    expect(onFilesSelected).toHaveBeenCalledWith(good)
    expect(onFilesRejected).toHaveBeenCalledWith(bad)
  })

  it("takes one file unless several are allowed, and stays quiet when none fit", () => {
    const onFilesSelected = vi.fn()
    render(<FileDropzone onFilesSelected={onFilesSelected} maxSize={100} />)
    const one = file("a.txt", "text/plain")
    drop(screen.getByRole("button"), [one, file("b.txt", "text/plain")])
    expect(onFilesSelected).toHaveBeenCalledWith([one])
    onFilesSelected.mockClear()
    drop(screen.getByRole("button"), [file("big.txt", "text/plain", 200)])
    expect(onFilesSelected).not.toHaveBeenCalled()
  })

  it("takes files from the dialog and ignores everything when disabled", async () => {
    const user = userEvent.setup()
    const onFilesSelected = vi.fn()
    const { container, rerender } = render(<FileDropzone onFilesSelected={onFilesSelected} />)
    const one = file("a.txt", "text/plain")
    await user.upload(container.querySelector("input") as HTMLInputElement, one)
    expect(onFilesSelected).toHaveBeenCalledWith([one])
    onFilesSelected.mockClear()
    rerender(<FileDropzone onFilesSelected={onFilesSelected} disabled />)
    const zone = screen.getByRole("button")
    expect(zone).toHaveAttribute("aria-disabled", "true")
    drop(zone, [one])
    expect(onFilesSelected).not.toHaveBeenCalled()
  })

  it.each([
    [512, "512 B"],
    [512 * 1024, "512 KB"],
    [1.5 * 1024 * 1024, "1.5 MB"],
  ])("writes a limit of %i bytes as %s", (maxSize, text) => {
    render(<FileDropzone onFilesSelected={vi.fn()} maxSize={maxSize} />)
    expect(screen.getByText(`Max file size: ${text}`)).toBeInTheDocument()
  })
})

describe("KanbanBoard", () => {
  const titles = ["To do", "Doing", "Done"]

  function Board() {
    const [where, setWhere] = React.useState<Record<string, string>>({ a: "To do", b: "Doing" })
    const items: KanbanItem[] = [
      { id: "a", title: "Write" },
      { id: "b", title: "Review" },
    ]
    return (
      <KanbanBoard
        columns={titles.map((title) => ({
          title,
          items: items.filter((item) => where[item.id] === title),
          onDrop: (item, column) => setWhere((prev) => ({ ...prev, [item.id]: column })),
        }))}
      />
    )
  }
  const column = (title: string) =>
    screen.getByRole("heading", { name: title }).closest("div[class*='min-h']") as HTMLElement

  it("moves a card with the arrow keys and keeps the focus on it", async () => {
    const user = userEvent.setup()
    render(<Board />)
    await user.tab()
    expect(screen.getByRole("group", { name: /^Write/ })).toHaveFocus()
    await user.keyboard("{ArrowLeft}")
    expect(within(column("To do")).getByText("Write")).toBeInTheDocument()
    await user.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}")
    expect(within(column("Done")).getByText("Write")).toBeInTheDocument()
    expect(within(column("To do")).getByText("Drop cards here")).toBeInTheDocument()
    expect(screen.getByRole("group", { name: /^Write/ })).toHaveFocus()
  })

  it("moves a dragged card to the column it is dropped on", () => {
    render(<Board />)
    const store: Record<string, string> = {}
    const dataTransfer = {
      setData: (type: string, value: string) => (store[type] = value),
      getData: (type: string) => store[type] ?? "",
    }
    fireEvent.dragStart(screen.getByText("Write"), { dataTransfer })
    fireEvent.dragOver(column("Done"), { dataTransfer })
    fireEvent.drop(column("Done"), { dataTransfer })
    expect(within(column("Done")).getByText("Write")).toBeInTheDocument()
  })

  it("ignores something else being dropped", () => {
    const onDrop = vi.fn()
    render(<KanbanBoard columns={[{ title: "To do", items: [], onDrop }]} />)
    fireEvent.drop(column("To do"), { dataTransfer: { getData: () => "not json" } })
    fireEvent.drop(column("To do"), { dataTransfer: { getData: () => "" } })
    expect(onDrop).not.toHaveBeenCalled()
  })

  it("has no keyboard stops when cards cannot move", () => {
    render(<KanbanBoard columns={[{ title: "To do", items: [{ id: "a", title: "Write" }] }]} />)
    expect(screen.queryByRole("group")).not.toBeInTheDocument()
  })
})

describe("SortableList", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("reorders with the keyboard", async () => {
    // JSDOM has no layout. Stack the rows, 40px each, so the list knows which one is next.
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (
      this: Element,
    ) {
      const rows = screen.queryAllByRole("listitem")
      const index = Math.max(
        0,
        rows.findIndex((row) => row.contains(this)),
      )
      return new DOMRect(0, index * 40, 200, 40)
    })
    const user = userEvent.setup()
    const onReorder = vi.fn()
    render(
      <SortableList
        items={[{ id: "a" }, { id: "b" }, { id: "c" }]}
        onReorder={onReorder}
        renderItem={(item) => <span>{item.id}</span>}
      />,
    )
    await user.tab()
    await user.keyboard(" ")
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent(/picked up|moved/i))
    await user.keyboard("{ArrowDown}")
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent(/over droppable.* b/i))
    await user.keyboard(" ")
    await waitFor(() =>
      expect(onReorder).toHaveBeenCalledWith([{ id: "b" }, { id: "a" }, { id: "c" }]),
    )
  })
})

describe("Stepper", () => {
  const steps = [
    { id: "1", label: "Plan" },
    { id: "2", label: "Pay", description: "By card" },
    { id: "3", label: "Done" },
  ]

  it.each(["horizontal", "vertical"] as const)("says where you are when %s", (orientation) => {
    render(<Stepper steps={steps} currentStep={1} orientation={orientation} />)
    const [plan, pay, done] = screen.getAllByRole("listitem")
    expect(plan).toHaveTextContent("Plan (completed)")
    expect(plan).not.toHaveAttribute("aria-current")
    expect(pay).toHaveAttribute("aria-current", "step")
    expect(pay).toHaveTextContent("2PayBy card")
    expect(done).not.toHaveTextContent("completed")
  })
})

describe("FilterToolbar", () => {
  it("removes one filter or all of them, and shows nothing without filters", async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    const onClearAll = vi.fn()
    const { rerender } = render(
      <FilterToolbar
        activeFilters={[{ id: "1", label: "Active", onRemove }]}
        onClearAll={onClearAll}
      />,
    )
    await user.tab()
    expect(screen.getByRole("button", { name: "Remove filter: Active" })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(onRemove).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole("button", { name: "Clear all" }))
    expect(onClearAll).toHaveBeenCalledTimes(1)
    rerender(<FilterToolbar onClearAll={onClearAll} />)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})

describe("StatItem and MetricCard", () => {
  it.each([
    [5, "+5%"],
    [-5, "-5%"],
    [0, "0%"],
  ])("writes a change of %i as %s", (delta, text) => {
    render(<StatItem label="Sales" value="$10" delta={delta} />)
    expect(screen.getByText(text)).toBeInTheDocument()
  })

  it("shows the change only when there is one", () => {
    const { rerender } = render(<MetricCard label="Users" value={0} sublabel="This week" />)
    expect(screen.getByText("0")).toBeInTheDocument()
    expect(screen.getByText("This week")).toBeInTheDocument()
    rerender(<MetricCard label="Users" value={0} change="-3%" trend="down" />)
    expect(screen.getByText("-3%")).toHaveClass("text-destructive")
  })
})

describe("LoadingState", () => {
  it.each(["spinner", "skeleton"] as const)("is a named status as a %s", (variant) => {
    render(<LoadingState variant={variant} text="Loading users" />)
    expect(screen.getByRole("status", { name: "Loading users" })).toHaveAttribute(
      "aria-busy",
      "true",
    )
  })
})

describe("TimelineFeed", () => {
  it("lists the entries in order with custom icons", () => {
    render(
      <TimelineFeed
        items={[
          { id: "1", title: "Ordered", timestamp: "Monday", icon: <svg data-testid="icon" /> },
          { id: "2", title: "Shipped", timestamp: "Tuesday", description: "By post" },
        ]}
      />,
    )
    const [ordered, shipped] = within(screen.getByRole("list", { name: "Timeline" })).getAllByRole(
      "listitem",
    )
    expect(ordered).toHaveTextContent("OrderedMonday")
    expect(ordered).toContainElement(screen.getByTestId("icon"))
    expect(shipped).toHaveTextContent("ShippedTuesdayBy post")
  })
})

describe("UploadProgress", () => {
  it("names each file's progress, result and remove button", async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    render(
      <UploadProgress
        files={[
          { id: "1", name: "a.pdf", size: 1536, progress: 40, status: "uploading" },
          { id: "2", name: "b.pdf", progress: 100, status: "done" },
          { id: "3", name: "c.pdf", progress: 10, status: "error" },
        ]}
        onRemove={onRemove}
      />,
    )
    expect(screen.getByRole("progressbar", { name: "a.pdf upload progress" })).toHaveAttribute(
      "aria-valuenow",
      "40",
    )
    expect(screen.getByText("1.5 KB")).toBeInTheDocument()
    expect(screen.getByRole("img", { name: "Upload complete" })).toBeInTheDocument()
    expect(screen.getByRole("img", { name: "Upload failed" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Remove c.pdf" }))
    expect(onRemove).toHaveBeenCalledWith("3")
    expect(await findA11yProblems()).toEqual([])
  })
})
