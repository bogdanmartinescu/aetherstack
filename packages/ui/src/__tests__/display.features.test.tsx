import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import * as React from "react"
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertTitle,
  AnimatedNumber,
  AreaChart,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  Badge,
  BarChart,
  Card,
  CardAction,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  Collapsible,
  CollapsibleContent,
  DonutChart,
  Heatmap,
  LineChart,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PriorityBars,
  Progress,
  ProgressRing,
  ScrollArea,
  Separator,
  Sidebar,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarProvider,
  SidebarTrigger,
  Skeleton,
  SkeletonText,
  StatusDot,
  Table,
  TableBody,
  TableEmpty,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TimelineScrubber,
  UptimeBar,
  getPaginationRange,
} from "../index"

// jsdom has no layout, so the container would never draw its chart.
vi.mock("recharts", async (importOriginal) => {
  const recharts = await importOriginal<typeof import("recharts")>()
  return {
    ...recharts,
    ResponsiveContainer: ({ children }: { children: React.ReactElement }) =>
      React.cloneElement(children, { width: 600, height: 300 }),
  }
})

function mockMedia(matches: (query: string) => boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: matches(query),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
  }))
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("Card", () => {
  it("passes its size to its parts and puts an action in the header", () => {
    render(
      <Card size="sm" variant="muted" data-testid="card">
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardAction>
            <button>Edit</button>
          </CardAction>
        </CardHeader>
      </Card>,
    )
    expect(screen.getByTestId("card")).toHaveAttribute("data-size", "sm")
    expect(screen.getByTestId("card")).toHaveClass("bg-muted")
    expect(screen.getByRole("button", { name: "Edit" }).parentElement).toHaveAttribute(
      "data-card-action",
    )
  })
})

describe("Tabs", () => {
  it("styles triggers from the list and moves with up and down when vertical", async () => {
    const user = userEvent.setup()
    render(
      <Tabs defaultValue="a" orientation="vertical">
        <TabsList variant="underline" size="lg">
          <TabsTrigger value="a">One</TabsTrigger>
          <TabsTrigger value="b">Two</TabsTrigger>
        </TabsList>
        <TabsContent value="a">First</TabsContent>
        <TabsContent value="b">Second</TabsContent>
      </Tabs>,
    )
    expect(screen.getByRole("tab", { name: "One" })).toHaveClass("text-base")
    expect(screen.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical")
    await user.click(screen.getByRole("tab", { name: "One" }))
    await user.keyboard("{ArrowDown}")
    expect(screen.getByText("Second")).toBeInTheDocument()
  })
})

describe("Accordion", () => {
  it("lets the page choose the heading level and the icon", async () => {
    const user = userEvent.setup()
    render(
      <Accordion type="single" collapsible variant="separated">
        <AccordionItem value="a">
          <AccordionTrigger headingLevel={2} icon={<span>plus</span>} iconPosition="start">
            Refunds
          </AccordionTrigger>
          <AccordionContent>Within 30 days</AccordionContent>
        </AccordionItem>
      </Accordion>,
    )
    expect(screen.getByRole("heading", { level: 2, name: "Refunds" })).toBeInTheDocument()
    expect(screen.getByText("plus")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Refunds" }))
    expect(screen.getByText("Within 30 days")).toBeVisible()
  })
})

describe("Collapsible", () => {
  it("animates only when asked", () => {
    const { rerender } = render(
      <Collapsible open>
        <CollapsibleContent>Details</CollapsibleContent>
      </Collapsible>,
    )
    expect(screen.getByText("Details")).not.toHaveClass("overflow-hidden")
    rerender(
      <Collapsible open>
        <CollapsibleContent animated>Details</CollapsibleContent>
      </Collapsible>,
    )
    expect(screen.getByText("Details")).toHaveClass("overflow-hidden")
  })
})

describe("Alert", () => {
  it("has a close button only when it can be dismissed", async () => {
    const user = userEvent.setup()
    const onDismiss = vi.fn()
    const { rerender } = render(<Alert>Saved</Alert>)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
    rerender(
      <Alert onDismiss={onDismiss} dismissLabel="Close">
        <AlertTitle>Saved</AlertTitle>
      </Alert>,
    )
    await user.click(screen.getByRole("button", { name: "Close" }))
    expect(onDismiss).toHaveBeenCalledOnce()
  })
})

describe("Badge", () => {
  it("draws a dot and can be a link", () => {
    render(
      <Badge asChild dot size="lg">
        <a href="/status">Live</a>
      </Badge>,
    )
    const link = screen.getByRole("link", { name: "Live" })
    expect(link).toHaveClass("text-sm")
    expect(link.querySelector("[aria-hidden]")).toBeInTheDocument()
  })
})

describe("Avatar", () => {
  it("takes its size from the group and counts people who are not rendered", () => {
    render(
      <AvatarGroup size="sm" max={2} total={14}>
        {["AB", "CD", "EF"].map((initials) => (
          <Avatar key={initials} data-testid="avatar">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>,
    )
    expect(screen.getAllByTestId("avatar")).toHaveLength(2)
    expect(screen.getAllByTestId("avatar")[0]).toHaveClass("h-8")
    expect(screen.getByRole("img", { name: "12 more" })).toHaveClass("h-8")
  })

  it("has a square shape", () => {
    render(<Avatar shape="square" size="xl" data-testid="avatar" />)
    expect(screen.getByTestId("avatar")).toHaveClass("rounded-lg", "h-16")
  })
})

describe("getPaginationRange", () => {
  it("shows every page when they fit", () => {
    expect(getPaginationRange({ page: 2, pageCount: 7 })).toEqual([1, 2, 3, 4, 5, 6, 7])
    expect(getPaginationRange({ page: 1, pageCount: 0 })).toEqual([])
  })

  it("leaves out pages on one or both sides", () => {
    expect(getPaginationRange({ page: 1, pageCount: 20 })).toEqual([1, 2, 3, 4, 5, "ellipsis", 20])
    expect(getPaginationRange({ page: 10, pageCount: 20 })).toEqual([
      1,
      "ellipsis",
      9,
      10,
      11,
      "ellipsis",
      20,
    ])
    expect(getPaginationRange({ page: 20, pageCount: 20 })).toEqual([
      1,
      "ellipsis",
      16,
      17,
      18,
      19,
      20,
    ])
  })

  it.each([0, 1, 2])("keeps its length and the current page with %i siblings", (siblings) => {
    for (let page = 1; page <= 30; page++) {
      const range = getPaginationRange({ page, pageCount: 30, siblings })
      expect(range).toHaveLength(siblings * 2 + 5)
      expect(range).toContain(page)
      const pages = range.filter((item): item is number => item !== "ellipsis")
      expect(new Set(pages).size).toBe(pages.length)
    }
  })
})

describe("Pagination links", () => {
  it("is a button that works from the keyboard when it has no address", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <>
        <PaginationLink isActive onClick={onClick}>
          2
        </PaginationLink>
        <PaginationNext isDisabled onClick={onClick} label="Weiter" />
      </>,
    )
    expect(screen.getByRole("button", { name: "2" })).toHaveAttribute("aria-current", "page")
    await user.tab()
    await user.keyboard("{Enter}")
    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.getByText("Weiter").closest("button")).toBeDisabled()
  })

  it("renders a router link, and does not follow it when disabled", () => {
    const onClick = vi.fn()
    render(
      <>
        <PaginationLink asChild>
          <a href="/page/3">3</a>
        </PaginationLink>
        <PaginationPrevious href="/page/0" isDisabled onClick={onClick} />
      </>,
    )
    expect(screen.getByRole("link", { name: "3" })).toHaveAttribute("href", "/page/3")
    fireEvent.click(screen.getByLabelText("Go to previous page"))
    expect(onClick).not.toHaveBeenCalled()
  })
})

describe("Progress", () => {
  it("shows the percentage, and no value while indeterminate", () => {
    const { rerender } = render(
      <Progress value={30} max={40} showValue variant="success" aria-label="Upload" />,
    )
    expect(screen.getByText("75%")).toBeInTheDocument()
    rerender(<Progress value={30} indeterminate aria-label="Upload" />)
    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow")
  })

  it("puts the percentage or your own text in the ring", () => {
    const { rerender } = render(<ProgressRing aria-label="Goal" value={50} showValue size="lg" />)
    expect(screen.getByText("50%")).toBeInTheDocument()
    rerender(
      <ProgressRing aria-label="Goal" value={3} max={5}>
        3/5
      </ProgressRing>,
    )
    expect(screen.getByText("3/5")).toBeInTheDocument()
    expect(screen.getByRole("progressbar", { name: "Goal" })).toHaveAttribute("aria-valuenow", "3")
  })
})

describe("Skeleton, Separator, StatusDot and PriorityBars", () => {
  it("draws the given number of text lines", () => {
    render(<SkeletonText lines={4} data-testid="text" />)
    expect(screen.getByTestId("text").children).toHaveLength(4)
    render(<Skeleton shape="circle" data-testid="circle" />)
    expect(screen.getByTestId("circle")).toHaveClass("rounded-full")
  })

  it("puts a label in the line", () => {
    render(<Separator label="or" />)
    expect(screen.getByText("or")).toBeInTheDocument()
  })

  it("shows the name as text once, without a second one for screen readers", () => {
    render(
      <>
        <StatusDot status="busy" showLabel />
        <PriorityBars priority="high" showLabel label="Hoch" />
      </>,
    )
    expect(screen.getByText("Busy")).toBeInTheDocument()
    expect(screen.getByText("Hoch")).toBeInTheDocument()
    expect(screen.queryByRole("img")).not.toBeInTheDocument()
  })
})

describe("ScrollArea", () => {
  it("gives access to the element that scrolls", () => {
    const ref = React.createRef<HTMLDivElement>()
    render(
      <ScrollArea viewportRef={ref} viewportProps={{ tabIndex: 0, "aria-label": "Log" }}>
        Lines
      </ScrollArea>,
    )
    expect(ref.current).toBe(screen.getByLabelText("Log"))
    expect(ref.current).toHaveAttribute("tabindex", "0")
  })
})

describe("Table", () => {
  it("sets the density and scroll container, and has an empty row", () => {
    render(
      <Table density="compact" stickyHeader containerClassName="max-h-40">
        <TableBody>
          <TableEmpty colSpan={3}>No invoices</TableEmpty>
        </TableBody>
      </Table>,
    )
    const table = screen.getByRole("table")
    expect(table).toHaveAttribute("data-density", "compact")
    expect(table.parentElement).toHaveClass("max-h-40")
    expect(screen.getByRole("cell", { name: "No invoices" })).toHaveAttribute("colspan", "3")
  })
})

describe("AnimatedNumber", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] })
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it("counts to a new value", () => {
    mockMedia(() => false)
    const { container, rerender } = render(<AnimatedNumber value={0} duration={200} />)
    rerender(<AnimatedNumber value={1000} duration={200} />)
    expect(container).toHaveTextContent(/^0$/)
    act(() => void vi.advanceTimersByTime(100))
    const middle = Number(container.textContent?.replace(",", ""))
    expect(middle).toBeGreaterThan(0)
    expect(middle).toBeLessThan(1000)
    act(() => void vi.advanceTimersByTime(300))
    expect(container).toHaveTextContent("1,000")
  })

  it("jumps to the value when people ask for less motion", () => {
    mockMedia((query) => query.includes("reduced-motion"))
    const { container, rerender } = render(<AnimatedNumber value={0} />)
    rerender(<AnimatedNumber value={1000} />)
    expect(container).toHaveTextContent("1,000")
  })
})

describe("UptimeBar", () => {
  it("shows a summary that never rounds a bad day up to 100%", () => {
    const days = Array.from({ length: 400 }, (_, index) => ({
      id: String(index),
      label: `Day ${index + 1}`,
      status: index === 3 ? ("down" as const) : ("up" as const),
      ...(index === 3 ? { detail: "12 minutes" } : {}),
    }))
    const { rerender } = render(<UptimeBar days={days} showSummary />)
    expect(screen.getByText("99% uptime")).toBeInTheDocument()
    expect(screen.getByText("Day 400")).toBeInTheDocument()
    expect(screen.getByRole("option", { name: "Day 4, down, 12 minutes" })).toBeInTheDocument()
    rerender(<UptimeBar days={days} showSummary precision={2} />)
    expect(screen.getByText("99.75% uptime")).toBeInTheDocument()
  })
})

describe("Heatmap", () => {
  it("uses its own scale, reports the cell and jumps with Home and End", async () => {
    const user = userEvent.setup()
    const onCellSelect = vi.fn()
    render(
      <Heatmap
        aria-label="Orders"
        rowLabels={["Mon", "Tue"]}
        columnLabels={["9", "10", "11"]}
        values={[
          [0, 20, 40],
          [10, 30, 5],
        ]}
        max={40}
        formatValue={(value) => `${value} orders`}
        onCellSelect={onCellSelect}
        showLegend
      />,
    )
    await user.click(screen.getByRole("gridcell", { name: "Mon, 10, 20 orders" }))
    expect(onCellSelect).toHaveBeenCalledWith({ row: 0, column: 1, value: 20 })
    await user.keyboard("{End}")
    expect(screen.getByRole("gridcell", { name: "Mon, 11, 40 orders" })).toHaveFocus()
    await user.keyboard("{Control>}{Home}{/Control}")
    expect(screen.getByRole("gridcell", { name: "Mon, 9, 0 orders" })).toHaveFocus()
    expect(screen.getByText("40 orders")).toBeInTheDocument()
  })
})

describe("TimelineScrubber", () => {
  it("formats the value for everyone and reports it once at the end", () => {
    const onValueCommit = vi.fn()
    render(
      <TimelineScrubber
        label="Position"
        min={0}
        max={120}
        value={65}
        onValueChange={() => {}}
        onValueCommit={onValueCommit}
        formatValue={(value) => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`}
        showMax
      />,
    )
    const slider = screen.getByRole("slider", { name: "Position" })
    expect(slider).toHaveAttribute("aria-valuetext", "1:05")
    expect(screen.getByText("2:00")).toBeInTheDocument()
    fireEvent.pointerUp(slider)
    expect(onValueCommit.mock.calls).toEqual([[65]])
  })
})

describe("Carousel", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
  })

  it("runs your click handler as well as moving, and hides dots for one stop", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault())
    render(
      <Carousel opts={{ loop: true }}>
        <CarouselContent>
          <CarouselItem>1</CarouselItem>
        </CarouselContent>
        <CarouselNext disabled={false} label="Weiter" onClick={onClick} />
        <CarouselDots />
      </Carousel>,
    )
    await user.click(screen.getByRole("button", { name: "Weiter" }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.queryByRole("group", { name: "Slides" })).not.toBeInTheDocument()
  })
})

function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="Inbox">
            <svg aria-hidden="true" />
            <span>Inbox</span>
          </SidebarMenuButton>
          <SidebarMenuBadge>4</SidebarMenuBadge>
          <SidebarMenuSub>
            <SidebarMenuItem>
              <SidebarMenuButton size="sm">Drafts</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenuSub>
        </SidebarMenuItem>
      </SidebarMenu>
    </Sidebar>
  )
}

describe("Sidebar", () => {
  it("toggles with its shortcut and hides second-level links in the icon rail", () => {
    render(
      <SidebarProvider shortcut="b">
        <AppSidebar />
      </SidebarProvider>,
    )
    expect(screen.getByRole("button", { name: "Drafts" })).toBeInTheDocument()
    fireEvent.keyDown(window, { key: "b" })
    expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "open")
    fireEvent.keyDown(window, { key: "b", ctrlKey: true })
    expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "closed")
    expect(screen.queryByRole("button", { name: "Drafts" })).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Inbox" })).toHaveAttribute("title", "Inbox")
  })

  it("leaves the page when offcanvas and stays open when it cannot collapse", () => {
    const { rerender } = render(
      <SidebarProvider open={false}>
        <AppSidebar collapsible="offcanvas" data-testid="sidebar" />
      </SidebarProvider>,
    )
    expect(screen.getByTestId("sidebar")).toHaveClass("invisible", "w-0")
    rerender(
      <SidebarProvider open={false}>
        <AppSidebar collapsible="none" data-testid="sidebar" side="right" />
      </SidebarProvider>,
    )
    expect(screen.getByTestId("sidebar")).toHaveClass("w-60", "border-l")
    expect(screen.getByRole("button", { name: "Drafts" })).toBeInTheDocument()
  })

  it("opens in a sheet on small screens, with its text showing", async () => {
    mockMedia((query) => query.includes("max-width"))
    const user = userEvent.setup()
    render(
      <SidebarProvider mobileBreakpoint={768} defaultOpen={false}>
        <AppSidebar mobileTitle="Main menu" />
        <SidebarTrigger />
      </SidebarProvider>,
    )
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument()
    const trigger = screen.getByRole("button", { name: "Toggle sidebar" })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    await user.click(trigger)
    const sheet = await screen.findByRole("dialog", { name: "Main menu" })
    expect(within(sheet).getByRole("button", { name: "Drafts" })).toBeInTheDocument()
    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
  })
})

describe("Charts", () => {
  const data = [
    { month: "Jan", web: 1200, shop: 300 },
    { month: "Feb", web: 1800, shop: 500 },
  ]
  const series = [
    { dataKey: "web", label: "Website" },
    { dataKey: "shop", label: "Store" },
  ]

  it.each([
    ["bar", BarChart],
    ["line", LineChart],
    ["area", AreaChart],
  ])("%s chart labels its axes and series", (_, Chart) => {
    const { container } = render(
      <Chart
        data={data}
        series={series}
        xKey="month"
        valueFormatter={(value) => `$${value}`}
        showLegend
        aria-label="Sales"
      />,
    )
    expect(screen.getByRole("figure", { name: "Sales" })).toBeInTheDocument()
    expect(container).toHaveTextContent("Jan")
    expect(container).toHaveTextContent(/\$\d/)
    expect(screen.getByText("Website")).toBeInTheDocument()
  })

  it("draws horizontal bars with the names on the left", () => {
    const { container } = render(
      <BarChart data={data} series={series} xKey="month" layout="horizontal" stacked />,
    )
    expect(container.querySelector(".recharts-yAxis")).toHaveTextContent("Jan")
  })

  it("keeps chart parts out of fragments, which Recharts cannot read under React 19", () => {
    const source = readFileSync(resolve(__dirname, "../components/chart.tsx"), "utf8")
    expect(source).not.toMatch(/<>|<React\.Fragment/)
  })

  it("shows a message when there is no data", () => {
    render(<LineChart data={[]} series={series} emptyMessage="Nothing sold yet" />)
    expect(screen.getByText("Nothing sold yet")).toBeInTheDocument()
  })

  it("puts the total in the hole of a donut", () => {
    render(<DonutChart data={[{ name: "Web", value: 3 }]} centerValue="3k" centerLabel="visits" />)
    expect(screen.getByText("3k")).toBeInTheDocument()
    expect(screen.getByText("visits")).toBeInTheDocument()
  })
})
