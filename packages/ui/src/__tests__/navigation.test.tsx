import { useState } from "react"
import { describe, expect, it, vi } from "vitest"
import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Calendar,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  Sidebar,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useCarousel,
  useSidebar,
} from "../index"

const carousel = vi.hoisted(() => ({
  options: vi.fn(),
  api: {
    scrollPrev: vi.fn(),
    scrollNext: vi.fn(),
    canScrollPrev: vi.fn(() => false),
    canScrollNext: vi.fn(() => true),
    selectedScrollSnap: vi.fn(() => 0),
    scrollSnapList: vi.fn(() => [0, 1]),
    on: vi.fn(),
    off: vi.fn(),
  },
}))

// Embla measures the page, which jsdom cannot do, so these tests check how it is driven.
vi.mock("embla-carousel-react", () => ({
  default: (options: unknown) => {
    carousel.options(options)
    return [() => {}, carousel.api]
  },
}))

describe("Accordion", () => {
  const items = ["One", "Two", "Three"].map((name) => (
    <AccordionItem key={name} value={name}>
      <AccordionTrigger>{name}</AccordionTrigger>
      <AccordionContent>{name} text</AccordionContent>
    </AccordionItem>
  ))

  it("moves between headers with the arrow keys and opens one at a time", async () => {
    const user = userEvent.setup()
    render(
      <Accordion type="single" collapsible>
        {items}
      </Accordion>,
    )
    await user.tab()
    await user.keyboard("{Enter}")
    expect(screen.getByRole("region", { name: "One" })).toHaveTextContent("One text")
    await user.keyboard("{ArrowDown}{Enter}")
    expect(screen.getByRole("button", { name: "Two" })).toHaveAttribute("aria-expanded", "true")
    expect(screen.queryByText("One text")).not.toBeInTheDocument()
    await user.keyboard("{End}")
    expect(screen.getByRole("button", { name: "Three" })).toHaveFocus()
  })

  it("keeps several open when type is multiple", async () => {
    const user = userEvent.setup()
    render(<Accordion type="multiple">{items}</Accordion>)
    await user.click(screen.getByRole("button", { name: "One" }))
    await user.click(screen.getByRole("button", { name: "Two" }))
    expect(screen.getAllByRole("region")).toHaveLength(2)
  })
})

describe("Collapsible", () => {
  it("opens and closes from the keyboard, and stays shut when disabled", async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <Collapsible>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent>More text</CollapsibleContent>
      </Collapsible>,
    )
    const trigger = screen.getByRole("button", { name: "Details" })
    await user.tab()
    await user.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("More text")).toBeVisible()
    await user.keyboard(" ")
    expect(screen.queryByText("More text")).not.toBeInTheDocument()

    rerender(
      <Collapsible disabled>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent>More text</CollapsibleContent>
      </Collapsible>,
    )
    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "false")
  })
})

describe("Calendar", () => {
  const june10 = new Date(2024, 5, 10)

  it("includes the visible day in static grid labels and respects custom labels", () => {
    const { rerender } = render(<Calendar defaultMonth={june10} />)
    expect(screen.getByRole("gridcell", { name: /June 10, 2024/ })).toHaveTextContent("10")
    rerender(
      <Calendar
        defaultMonth={june10}
        labels={{ labelGridcell: (date) => "Day " + date.getDate() }}
      />,
    )
    expect(screen.getByRole("gridcell", { name: "Day 10" })).toHaveTextContent("10")
  })

  it("moves by day and week from the keyboard, across months, and picks with Enter", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Calendar mode="single" selected={june10} defaultMonth={june10} onSelect={onSelect} />)
    act(() => screen.getByRole("button", { name: /June 10th, 2024/ }).focus())
    await user.keyboard("{ArrowRight}{ArrowDown}")
    expect(screen.getByRole("button", { name: /June 18th, 2024/ })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(onSelect.mock.calls[0]?.[0]).toEqual(new Date(2024, 5, 18))
    await user.keyboard("{ArrowDown}{ArrowDown}")
    expect(screen.getByRole("grid", { name: "July 2024" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /July 2nd, 2024/ })).toHaveFocus()
  })

  it("changes month with its buttons and does not pick disabled days", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Calendar
        mode="single"
        defaultMonth={june10}
        disabled={{ before: june10 }}
        onSelect={onSelect}
      />,
    )
    await user.click(screen.getByRole("button", { name: /June 3rd, 2024/ }))
    expect(onSelect).not.toHaveBeenCalled()
    await user.click(screen.getByRole("button", { name: /next month/i }))
    expect(screen.getByRole("grid", { name: "July 2024" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: /previous month/i }))
    expect(screen.getByRole("grid", { name: "June 2024" })).toBeInTheDocument()
  })

  it("selects a range", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    function Example() {
      const [range, setRange] = useState<{ from: Date | undefined; to?: Date | undefined }>()
      return (
        <Calendar
          mode="range"
          defaultMonth={june10}
          selected={range}
          onSelect={(next) => {
            setRange(next)
            onSelect(next)
          }}
        />
      )
    }
    render(<Example />)
    await user.click(screen.getByRole("button", { name: /June 10th, 2024/ }))
    await user.click(screen.getByRole("button", { name: /June 12th, 2024/ }))
    expect(onSelect.mock.lastCall?.[0]).toEqual({ from: june10, to: new Date(2024, 5, 12) })
  })
})

describe("Carousel", () => {
  const slides = (
    <>
      <CarouselContent>
        <CarouselItem>
          <input aria-label="Note" />
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </>
  )

  it("moves with its buttons and arrow keys, and stops at the ends", async () => {
    const user = userEvent.setup()
    vi.clearAllMocks()
    render(<Carousel aria-label="Photos">{slides}</Carousel>)
    expect(screen.getByRole("region", { name: "Photos" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Previous slide" })).toBeDisabled()
    await user.click(screen.getByRole("button", { name: "Next slide" }))
    expect(carousel.api.scrollNext).toHaveBeenCalledTimes(1)
    await user.keyboard("{ArrowRight}")
    expect(carousel.api.scrollNext).toHaveBeenCalledTimes(2)
    await user.keyboard("{ArrowLeft}")
    expect(carousel.api.scrollPrev).toHaveBeenCalledTimes(1)
  })

  it("leaves the arrow keys to a field inside a slide", async () => {
    const user = userEvent.setup()
    vi.clearAllMocks()
    render(<Carousel aria-label="Photos">{slides}</Carousel>)
    await user.type(screen.getByRole("textbox"), "ab{ArrowLeft}x")
    expect(screen.getByRole("textbox")).toHaveValue("axb")
    expect(carousel.api.scrollPrev).not.toHaveBeenCalled()
  })

  it("uses up and down when vertical", () => {
    vi.clearAllMocks()
    render(
      <Carousel aria-label="Photos" orientation="vertical">
        {slides}
      </Carousel>,
    )
    const region = screen.getByRole("region", { name: "Photos" })
    fireEvent.keyDown(region, { key: "ArrowRight" })
    expect(carousel.api.scrollNext).not.toHaveBeenCalled()
    fireEvent.keyDown(region, { key: "ArrowDown" })
    fireEvent.keyDown(region, { key: "ArrowUp" })
    expect(carousel.api.scrollNext).toHaveBeenCalledOnce()
    expect(carousel.api.scrollPrev).toHaveBeenCalledOnce()
    expect(carousel.options).toHaveBeenCalledWith(expect.objectContaining({ axis: "y" }))
  })

  it("hands its api to the caller and rejects parts used alone", () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    const setApi = vi.fn()
    render(
      <Carousel aria-label="Photos" setApi={setApi}>
        {slides}
      </Carousel>,
    )
    expect(setApi).toHaveBeenCalledWith(carousel.api)
    function Alone() {
      useCarousel()
      return null
    }
    expect(() => render(<Alone />)).toThrow("within a <Carousel />")
    vi.restoreAllMocks()
  })
})

describe("Pagination", () => {
  it("marks the current page and keeps a disabled link out of the tab order", async () => {
    const user = userEvent.setup()
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#0" isDisabled />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#1" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#2" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    )
    const previous = screen.getByRole("link", { name: "Go to previous page" })
    expect(previous).toHaveAttribute("aria-disabled", "true")
    expect(previous).not.toHaveAttribute("href")
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent("1")
    await user.tab()
    expect(screen.getByRole("link", { name: "1" })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole("link", { name: "Go to next page" })).toHaveFocus()
  })
})

describe("Resizable", () => {
  function Panels({ orientation }: { orientation: "horizontal" | "vertical" }) {
    return (
      <ResizablePanelGroup orientation={orientation}>
        <ResizablePanel id="a">First</ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize" />
        <ResizablePanel id="b">Second</ResizablePanel>
      </ResizablePanelGroup>
    )
  }

  it("has a handle the keyboard can reach, with the direction its styles rely on", async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Panels orientation="horizontal" />)
    const handle = screen.getByRole("separator", { name: "Resize" })
    expect(handle).toHaveAttribute("aria-orientation", "vertical")
    await user.tab()
    expect(handle).toHaveFocus()
    rerender(<Panels orientation="vertical" />)
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "horizontal")
    expect(screen.getByRole("separator").className).toContain("aria-[orientation=horizontal]:h-px")
  })
})

describe("Sidebar", () => {
  const content = (
    <>
      <Sidebar aria-label="Main">
        <SidebarGroup>
          <SidebarGroupLabel>Work</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive asChild>
                <a href="#inbox">Inbox</a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </Sidebar>
      <SidebarTrigger />
    </>
  )

  it("collapses and expands, and says which on the button", async () => {
    const user = userEvent.setup()
    render(<SidebarProvider>{content}</SidebarProvider>)
    const trigger = screen.getByRole("button", { name: "Toggle sidebar" })
    const sidebar = screen.getByRole("complementary", { name: "Main" })
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(sidebar).toHaveAttribute("data-state", "closed")
    // The group name stays available to screen readers.
    expect(screen.getByText("Work")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Inbox" })).toHaveAttribute("aria-current", "page")
  })

  it("leaves the state to the parent when controlled", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <SidebarProvider open onOpenChange={onOpenChange}>
        {content}
      </SidebarProvider>,
    )
    await user.click(screen.getByRole("button", { name: "Toggle sidebar" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "open")
  })

  it("rejects parts used outside the provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    function Alone() {
      useSidebar()
      return null
    }
    expect(() => render(<Alone />)).toThrow("within a <SidebarProvider />")
    vi.restoreAllMocks()
  })
})

describe("controlled state", () => {
  it("lets a parent drive the accordion", async () => {
    const user = userEvent.setup()
    function Example() {
      const [value, setValue] = useState("a")
      return (
        <>
          <button onClick={() => setValue("b")}>Next question</button>
          <Accordion type="single" value={value} onValueChange={setValue}>
            <AccordionItem value="a">
              <AccordionTrigger>A</AccordionTrigger>
              <AccordionContent>Answer A</AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>B</AccordionTrigger>
              <AccordionContent>Answer B</AccordionContent>
            </AccordionItem>
          </Accordion>
        </>
      )
    }
    render(<Example />)
    await user.click(screen.getByRole("button", { name: "Next question" }))
    expect(screen.getByText("Answer B")).toBeInTheDocument()
    expect(screen.queryByText("Answer A")).not.toBeInTheDocument()
  })
})
