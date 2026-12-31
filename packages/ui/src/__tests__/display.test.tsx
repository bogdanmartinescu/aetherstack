import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { act, fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  AnimatedNumber,
  AreaChart,
  AspectRatio,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  BarChart,
  Button,
  ButtonGroup,
  Card,
  CardDescription,
  CardTitle,
  ChartContainer,
  DonutChart,
  FloatingDock,
  Heatmap,
  Input,
  InputGroup,
  InputGroupAddon,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  Kbd,
  Label,
  LineChart,
  ModelBadge,
  PieChart,
  PriorityBars,
  Progress,
  ScrollArea,
  Separator,
  Skeleton,
  Spinner,
  StatusDot,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TimelineScrubber,
  UptimeBar,
  VisuallyHidden,
} from "../index"

describe("Alert", () => {
  it("is announced, keeps its variant and forwards its ref", () => {
    const ref = vi.fn()
    render(
      <Alert ref={ref} variant="destructive">
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Try another card.</AlertDescription>
      </Alert>,
    )
    const alert = screen.getByRole("alert")
    expect(alert).toHaveTextContent("Payment failedTry another card.")
    expect(alert.className).toContain("border-destructive")
    expect(ref).toHaveBeenCalledWith(alert)
  })

  it("can be a quieter message", () => {
    render(<Alert role="status">Saved</Alert>)
    expect(screen.getByRole("status")).toHaveTextContent("Saved")
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })
})

describe("Spinner", () => {
  it("tells screen readers what is loading", () => {
    const { rerender } = render(<Spinner />)
    expect(screen.getByRole("status", { name: "Loading…" })).toBeInTheDocument()
    rerender(<Spinner label="Loading orders" size="lg" />)
    expect(screen.getByRole("status", { name: "Loading orders" }).className).toContain("h-8")
  })
})

describe("small text components", () => {
  it("Kbd and Badge pass attributes on", () => {
    render(
      <>
        <Kbd title="Command K">⌘K</Kbd>
        <Badge data-testid="badge" variant="warning">
          Late
        </Badge>
        <ModelBadge model="model-a" provider="Provider" />
      </>,
    )
    expect(screen.getByTitle("Command K").tagName).toBe("KBD")
    expect(screen.getByTestId("badge").className).toContain("text-warning")
    expect(screen.getByText("model-a")).toBeInTheDocument()
  })

  it("VisuallyHidden text still names a button", () => {
    render(
      <button>
        <VisuallyHidden>Close window</VisuallyHidden>
      </button>,
    )
    expect(screen.getByRole("button", { name: "Close window" })).toBeInTheDocument()
  })

  it("AnimatedNumber follows its value, format and locale", () => {
    const { rerender, container } = render(<AnimatedNumber value={1234.5} />)
    expect(container).toHaveTextContent("1,235")
    rerender(<AnimatedNumber value={1234.5} locale="de-DE" format={{ minimumFractionDigits: 2 }} />)
    expect(container).toHaveTextContent("1.234,50")
  })

  it("StatusDot and PriorityBars say what their colour means", () => {
    render(
      <>
        <StatusDot status="failed" />
        <PriorityBars priority="none" />
      </>,
    )
    expect(screen.getByRole("img", { name: "Failed" })).toBeInTheDocument()
    expect(screen.getByRole("img", { name: "No priority" })).toBeInTheDocument()
  })
})

describe("layout components", () => {
  it("Card holds a heading and forwards attributes", () => {
    render(
      <Card aria-labelledby="plan" role="region">
        <CardTitle id="plan">Team plan</CardTitle>
        <CardDescription>Ten seats</CardDescription>
      </Card>,
    )
    expect(screen.getByRole("region", { name: "Team plan" })).toHaveTextContent("Ten seats")
    expect(screen.getByRole("heading", { name: "Team plan" })).toBeInTheDocument()
  })

  it("AspectRatio keeps the ratio it is given", () => {
    render(
      <AspectRatio ratio={2}>
        <img src="/a.png" alt="A lake" />
      </AspectRatio>,
    )
    const box = screen.getByRole("img").parentElement?.parentElement
    expect(box).toHaveStyle({ paddingBottom: "50%" })
  })

  it("Separator is decorative unless it means something", () => {
    const { rerender } = render(<Separator />)
    expect(screen.queryByRole("separator")).not.toBeInTheDocument()
    rerender(<Separator decorative={false} orientation="vertical" />)
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical")
  })

  it("Skeleton respects reduced motion", () => {
    const { container } = render(<Skeleton />)
    expect((container.firstChild as HTMLElement).className).toContain("motion-reduce:animate-none")
  })

  it("ScrollArea lets the keyboard reach what it holds", async () => {
    const user = userEvent.setup()
    render(
      <ScrollArea>
        <a href="#last">Last item</a>
      </ScrollArea>,
    )
    await user.tab()
    if (document.activeElement !== screen.getByRole("link")) await user.tab()
    expect(screen.getByRole("link", { name: "Last item" })).toHaveFocus()
  })

  it("FloatingDock is a named region in the corner asked for", () => {
    render(
      <FloatingDock label="Help" corner="top-left">
        <Button>Chat</Button>
      </FloatingDock>,
    )
    const dock = screen.getByRole("region", { name: "Help" })
    expect(dock).toHaveAttribute("data-corner", "top-left")
    expect(within(dock).getByRole("button", { name: "Chat" })).toBeInTheDocument()
  })
})

describe("field helpers", () => {
  it("Label focuses its field when clicked", async () => {
    const user = userEvent.setup()
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <InputGroup>
          <InputGroupAddon position="left">@</InputGroupAddon>
          <Input id="email" />
        </InputGroup>
      </>,
    )
    await user.click(screen.getByText("Email"))
    expect(screen.getByRole("textbox", { name: "Email" })).toHaveFocus()
  })

  it("ButtonGroup names the group and tabs through its buttons", async () => {
    const user = userEvent.setup()
    render(
      <ButtonGroup aria-label="Zoom" orientation="vertical">
        <Button>In</Button>
        <Button>Out</Button>
      </ButtonGroup>,
    )
    expect(screen.getByRole("group", { name: "Zoom" })).toBeInTheDocument()
    await user.tab()
    await user.tab()
    expect(screen.getByRole("button", { name: "Out" })).toHaveFocus()
  })

  it("InputOTP fills its slots, reports completion and takes a pasted code", async () => {
    // input-otp checks for a password manager badge at the cursor.
    document.elementFromPoint = () => null
    const user = userEvent.setup()
    const onComplete = vi.fn()
    render(
      <InputOTP maxLength={4} aria-label="Code" onComplete={onComplete}>
        <InputOTPGroup data-testid="slots">
          {[0, 1, 2, 3].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>,
    )
    const input = screen.getByRole("textbox", { name: "Code" })
    await user.type(input, "12")
    expect(screen.getByTestId("slots")).toHaveTextContent("12")
    expect(onComplete).not.toHaveBeenCalled()
    await user.type(input, "34")
    expect(onComplete).toHaveBeenCalledWith("1234")
    await user.clear(input)
    await user.click(input)
    await user.paste("9876")
    expect(screen.getByTestId("slots")).toHaveTextContent("9876")
  })
})

describe("Avatar", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  function stubImage(result: "load" | "error") {
    class FakeImage extends EventTarget {
      complete = false
      naturalWidth = 0
      referrerPolicy = ""
      crossOrigin: string | null = null
      #src = ""
      get src() {
        return this.#src
      }
      set src(value: string) {
        this.#src = value
        setTimeout(() => {
          if (result === "load") {
            this.complete = true
            this.naturalWidth = 10
          }
          this.dispatchEvent(new Event(result))
        }, 0)
      }
    }
    vi.stubGlobal("Image", FakeImage)
  }

  const avatar = (
    <Avatar>
      <AvatarImage src="/ada.png" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  )

  it("swaps the initials for the picture once it has loaded", async () => {
    stubImage("load")
    render(avatar)
    expect(screen.getByText("AL")).toBeInTheDocument()
    expect(await screen.findByRole("img", { name: "Ada Lovelace" })).toBeInTheDocument()
    expect(screen.queryByText("AL")).not.toBeInTheDocument()
  })

  it("keeps the initials when the picture is broken", async () => {
    stubImage("error")
    render(avatar)
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5))
    })
    expect(screen.getByText("AL")).toBeInTheDocument()
    expect(screen.queryByRole("img")).not.toBeInTheDocument()
  })
})

describe("Progress", () => {
  it("reports its value against its maximum", () => {
    render(<Progress aria-label="Upload" value={3} max={12} />)
    const bar = screen.getByRole("progressbar", { name: "Upload" })
    expect(bar).toHaveAttribute("aria-valuenow", "3")
    expect(bar).toHaveAttribute("aria-valuetext", "25%")
    expect(bar.firstChild).toHaveStyle({ transform: "translateX(-75%)" })
  })
})

describe("Table", () => {
  it("ties cells to their column and row headers", () => {
    render(
      <Table>
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow data-state="selected">
            <TableHead scope="row">Ada</TableHead>
            <TableCell>$20</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    )
    const table = screen.getByRole("table", { name: "Invoices" })
    expect(within(table).getAllByRole("columnheader")).toHaveLength(2)
    expect(within(table).getByRole("rowheader", { name: "Ada" })).toBeInTheDocument()
    expect(within(table).getByRole("cell", { name: "$20" })).toBeInTheDocument()
  })
})

describe("UptimeBar", () => {
  const days = [
    { id: "1", label: "Mon", status: "up" },
    { id: "2", label: "Tue", status: "down" },
    { id: "3", label: "Wed", status: "unknown" },
  ] as const

  it("selects a day by click, and once per key press", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<UptimeBar days={days} onSelect={onSelect} />)
    await user.click(screen.getByRole("option", { name: "Tue, down" }))
    expect(onSelect.mock.calls).toEqual([["2"]])
    await user.keyboard("{End} ")
    expect(onSelect.mock.calls).toEqual([["2"], ["3"]])
    await user.keyboard("{Home}{ArrowLeft}")
    expect(screen.getByRole("option", { name: "Mon, up" })).toHaveFocus()
  })
})

describe("Heatmap", () => {
  it("moves in both directions, stops at the edges and stays reachable when data shrinks", async () => {
    const user = userEvent.setup()
    const logged = vi.spyOn(console, "error").mockImplementation(() => {})
    const { rerender } = render(
      <Heatmap
        aria-label="Commits"
        rowLabels={["T", "T"]}
        columnLabels={["AM", "PM"]}
        values={[
          [0, 0.25],
          [0.5, 2],
        ]}
      />,
    )
    await user.tab()
    await user.keyboard("{ArrowUp}{ArrowDown}{ArrowRight}{ArrowRight}")
    // Values outside 0 to 1 are clamped.
    expect(screen.getByRole("gridcell", { name: "T, PM, 1" })).toHaveFocus()

    rerender(
      <Heatmap aria-label="Commits" rowLabels={["T"]} columnLabels={["AM"]} values={[[0.5]]} />,
    )
    act(() => (document.activeElement as HTMLElement | null)?.blur())
    await user.tab()
    expect(screen.getByRole("gridcell", { name: "T, AM, 0.5" })).toHaveFocus()
    expect(logged).not.toHaveBeenCalled()
    logged.mockRestore()
  })
})

describe("TimelineScrubber", () => {
  it("snaps to its step and reports numbers", () => {
    const onValueChange = vi.fn()
    render(
      <TimelineScrubber
        label="Position"
        min={0}
        max={10}
        step={5}
        value={0}
        onValueChange={onValueChange}
      />,
    )
    fireEvent.change(screen.getByRole("slider", { name: "Position" }), { target: { value: "5" } })
    expect(onValueChange).toHaveBeenCalledWith(5)
  })
})

describe("Chart", () => {
  const data = [
    { name: "Jan", sales: 4, costs: 2 },
    { name: "Feb", sales: 7, costs: 3 },
  ]
  const series = [{ dataKey: "sales" }, { dataKey: "costs", color: "red" }]

  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(400)
    // Only the container has a size. Recharts also measures its labels, which must stay small.
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement,
    ) {
      const isContainer = this.matches(".recharts-responsive-container, .recharts-wrapper")
      return isContainer ? new DOMRect(0, 0, 400, 300) : new DOMRect(0, 0, 20, 10)
    })
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it.each([
    ["BarChart", BarChart, ".recharts-bar"],
    ["LineChart", LineChart, ".recharts-line"],
    ["AreaChart", AreaChart, ".recharts-area"],
  ])("%s has a name, axes and one shape per series", (_name, Component, shape) => {
    const { container, rerender } = render(
      <Component data={data} series={series} aria-label="Sales by month" showLegend />,
    )
    const chart = screen.getByRole("figure", { name: "Sales by month" })
    expect(within(chart).getByText("Jan")).toBeInTheDocument()
    expect(within(chart).getByText("costs")).toBeInTheDocument()
    expect(container.querySelectorAll(shape)).toHaveLength(2)

    rerender(<Component data={data} series={series} showXAxis={false} showGrid={false} />)
    expect(screen.queryByText("Jan")).not.toBeInTheDocument()
    expect(container.querySelector(".recharts-cartesian-grid")).toBeNull()
  })

  it("reads values out with the arrow keys", async () => {
    const user = userEvent.setup()
    render(<BarChart data={data} series={series} aria-label="Sales by month" />)
    await user.tab()
    await user.keyboard("{ArrowRight}")
    expect(screen.getAllByText("Feb")).toHaveLength(2)
    const chart = screen.getByRole("figure", { name: "Sales by month" })
    expect(
      within(chart).getByText("7", { selector: ".recharts-tooltip-wrapper span" }),
    ).toBeVisible()
  })

  it.each([
    ["PieChart", PieChart],
    ["DonutChart", DonutChart],
  ])("%s names its slices and uses their colours", (_name, Component) => {
    const { container } = render(
      <Component
        aria-label="Traffic"
        data={[
          { name: "Direct", value: 3, color: "teal" },
          { name: "Search", value: 1 },
        ]}
      />,
    )
    const chart = screen.getByRole("figure", { name: "Traffic" })
    expect(within(chart).getByText("Direct")).toBeInTheDocument()
    expect(within(chart).getByText("Search")).toBeInTheDocument()
    expect(container.innerHTML).toContain("teal")
  })

  it("ChartContainer shows a title and description", () => {
    render(
      <ChartContainer title="Sales" description="Last two months">
        <p>Chart</p>
      </ChartContainer>,
    )
    expect(screen.getByText("Sales")).toBeInTheDocument()
    expect(screen.getByText("Last two months")).toBeInTheDocument()
  })
})
