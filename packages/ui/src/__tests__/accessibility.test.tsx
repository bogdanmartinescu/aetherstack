import type * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { act, render } from "@testing-library/react"
import * as ui from "../index"
import { findA11yProblems } from "./axe"

declare global {
  interface ImportMeta {
    glob: (pattern: string) => Record<string, unknown>
  }
}

const noop = () => {}
const june10 = new Date(2024, 5, 10)
const chartData = [
  { name: "Jan", sales: 4 },
  { name: "Feb", sales: 7 },
]
const series = [{ dataKey: "sales" }]

/** One realistic example for every component file. Overlays are shown open. */
const examples: Record<string, React.ReactElement> = {
  accordion: (
    <ui.Accordion type="single" collapsible defaultValue="a">
      <ui.AccordionItem value="a">
        <ui.AccordionTrigger>Shipping</ui.AccordionTrigger>
        <ui.AccordionContent>Two days.</ui.AccordionContent>
      </ui.AccordionItem>
      <ui.AccordionItem value="b">
        <ui.AccordionTrigger>Returns</ui.AccordionTrigger>
        <ui.AccordionContent>Thirty days.</ui.AccordionContent>
      </ui.AccordionItem>
    </ui.Accordion>
  ),
  alert: (
    <ui.Alert variant="warning">
      <ui.AlertTitle>Storage almost full</ui.AlertTitle>
      <ui.AlertDescription>Delete some files.</ui.AlertDescription>
    </ui.Alert>
  ),
  "alert-dialog": (
    <ui.AlertDialog defaultOpen>
      <ui.AlertDialogTrigger>Delete</ui.AlertDialogTrigger>
      <ui.AlertDialogContent>
        <ui.AlertDialogHeader>
          <ui.AlertDialogTitle>Delete the project?</ui.AlertDialogTitle>
          <ui.AlertDialogDescription>This cannot be undone.</ui.AlertDialogDescription>
        </ui.AlertDialogHeader>
        <ui.AlertDialogFooter>
          <ui.AlertDialogCancel>Cancel</ui.AlertDialogCancel>
          <ui.AlertDialogAction>Delete</ui.AlertDialogAction>
        </ui.AlertDialogFooter>
      </ui.AlertDialogContent>
    </ui.AlertDialog>
  ),
  "animated-number": <ui.AnimatedNumber value={1200} />,
  "aspect-ratio": (
    <ui.AspectRatio ratio={16 / 9}>
      <img src="/a.png" alt="A lake" />
    </ui.AspectRatio>
  ),
  autocomplete: (
    <ui.Autocomplete aria-label="Team member" loadOptions={() => [{ value: "1", label: "Ana" }]} />
  ),
  avatar: (
    <ui.AvatarGroup max={2}>
      <ui.Avatar status="busy">
        <ui.AvatarFallback>AL</ui.AvatarFallback>
      </ui.Avatar>
      <ui.Avatar>
        <ui.AvatarFallback>GH</ui.AvatarFallback>
      </ui.Avatar>
      <ui.Avatar>
        <ui.AvatarFallback>KJ</ui.AvatarFallback>
      </ui.Avatar>
    </ui.AvatarGroup>
  ),
  badge: <ui.Badge variant="success">Paid</ui.Badge>,
  button: <ui.Button loading>Save</ui.Button>,
  "button-group": (
    <ui.ButtonGroup aria-label="Pages">
      <ui.Button>Previous</ui.Button>
      <ui.Button>Next</ui.Button>
    </ui.ButtonGroup>
  ),
  calendar: <ui.Calendar mode="single" defaultMonth={june10} selected={june10} />,
  card: (
    <ui.Card>
      <ui.CardHeader>
        <ui.CardTitle>Plan</ui.CardTitle>
        <ui.CardDescription>Billed monthly</ui.CardDescription>
      </ui.CardHeader>
      <ui.CardContent>$20</ui.CardContent>
      <ui.CardFooter>
        <ui.Button>Upgrade</ui.Button>
      </ui.CardFooter>
    </ui.Card>
  ),
  carousel: (
    <ui.Carousel aria-label="Photos">
      <ui.CarouselContent>
        <ui.CarouselItem>One</ui.CarouselItem>
        <ui.CarouselItem>Two</ui.CarouselItem>
      </ui.CarouselContent>
      <ui.CarouselPrevious />
      <ui.CarouselNext />
    </ui.Carousel>
  ),
  chart: (
    <ui.ChartContainer title="Sales" description="Last two months">
      <ui.BarChart data={chartData} series={series} showLegend />
      <ui.LineChart data={chartData} series={series} />
      <ui.AreaChart data={chartData} series={series} />
      <ui.PieChart data={[{ name: "Direct", value: 3 }]} />
      <ui.DonutChart data={[{ name: "Direct", value: 3 }]} />
    </ui.ChartContainer>
  ),
  checkbox: <ui.Checkbox aria-label="Accept" defaultChecked />,
  collapsible: (
    <ui.Collapsible defaultOpen>
      <ui.CollapsibleTrigger>Details</ui.CollapsibleTrigger>
      <ui.CollapsibleContent>More text</ui.CollapsibleContent>
    </ui.Collapsible>
  ),
  combobox: (
    <ui.Combobox defaultOpen>
      <ui.ComboboxTrigger>Pick a fruit</ui.ComboboxTrigger>
      <ui.ComboboxContent aria-label="Fruit">
        <ui.ComboboxInput placeholder="Search fruit" />
        <ui.ComboboxList>
          <ui.ComboboxEmpty>Nothing found</ui.ComboboxEmpty>
          <ui.ComboboxGroup heading="Fruit">
            <ui.ComboboxItem value="apple" selected>
              Apple
            </ui.ComboboxItem>
          </ui.ComboboxGroup>
        </ui.ComboboxList>
      </ui.ComboboxContent>
    </ui.Combobox>
  ),
  "context-menu": (
    <ui.ContextMenu>
      <ui.ContextMenuTrigger>Right-click here</ui.ContextMenuTrigger>
      <ui.ContextMenuContent>
        <ui.ContextMenuItem>Copy</ui.ContextMenuItem>
      </ui.ContextMenuContent>
    </ui.ContextMenu>
  ),
  "date-picker": <ui.DatePicker aria-label="Start date" defaultValue={june10} clearable />,
  "description-list": (
    <ui.DescriptionList>
      <ui.DescriptionItem label="Name">Ana</ui.DescriptionItem>
      <ui.DescriptionItem label="Manager" />
    </ui.DescriptionList>
  ),
  dialog: (
    <ui.Dialog defaultOpen>
      <ui.DialogContent>
        <ui.DialogHeader>
          <ui.DialogTitle>Rename</ui.DialogTitle>
          <ui.DialogDescription>Pick a new name.</ui.DialogDescription>
        </ui.DialogHeader>
        <ui.Input aria-label="Name" />
      </ui.DialogContent>
    </ui.Dialog>
  ),
  drawer: (
    <ui.Drawer defaultOpen>
      <ui.DrawerContent>
        <ui.DrawerHeader>
          <ui.DrawerTitle>Filters</ui.DrawerTitle>
          <ui.DrawerDescription>Narrow the list.</ui.DrawerDescription>
        </ui.DrawerHeader>
        <ui.DrawerFooter>
          <ui.DrawerClose>Done</ui.DrawerClose>
        </ui.DrawerFooter>
      </ui.DrawerContent>
    </ui.Drawer>
  ),
  "dropdown-menu": (
    <ui.DropdownMenu defaultOpen>
      <ui.DropdownMenuTrigger>Account</ui.DropdownMenuTrigger>
      <ui.DropdownMenuContent>
        <ui.DropdownMenuLabel>Signed in</ui.DropdownMenuLabel>
        <ui.DropdownMenuSeparator />
        <ui.DropdownMenuItem>
          Settings <ui.DropdownMenuShortcut>⌘S</ui.DropdownMenuShortcut>
        </ui.DropdownMenuItem>
        <ui.DropdownMenuCheckboxItem checked>Compact</ui.DropdownMenuCheckboxItem>
        <ui.DropdownMenuRadioGroup value="a">
          <ui.DropdownMenuRadioItem value="a">Top</ui.DropdownMenuRadioItem>
        </ui.DropdownMenuRadioGroup>
      </ui.DropdownMenuContent>
    </ui.DropdownMenu>
  ),
  "floating-dock": (
    <ui.FloatingDock label="Help">
      <ui.Button>Chat</ui.Button>
    </ui.FloatingDock>
  ),
  heatmap: (
    <ui.Heatmap
      aria-label="Commits"
      rowLabels={["Mon", "Tue"]}
      columnLabels={["AM", "PM"]}
      values={[
        [0.1, 0.4],
        [0.9, 1],
      ]}
    />
  ),
  "hover-card": (
    <ui.HoverCard defaultOpen>
      <ui.HoverCardTrigger href="#ada">Ada</ui.HoverCardTrigger>
      <ui.HoverCardContent>Mathematician</ui.HoverCardContent>
    </ui.HoverCard>
  ),
  input: <ui.Input aria-label="Email" type="email" />,
  "input-group": (
    <ui.InputGroup>
      <ui.InputGroupAddon position="left">
        <ui.InputGroupText>https://</ui.InputGroupText>
      </ui.InputGroupAddon>
      <ui.Input aria-label="Website" />
    </ui.InputGroup>
  ),
  "input-otp": (
    <ui.InputOTP maxLength={2} aria-label="Code">
      <ui.InputOTPGroup>
        <ui.InputOTPSlot index={0} />
      </ui.InputOTPGroup>
      <ui.InputOTPSeparator />
      <ui.InputOTPGroup>
        <ui.InputOTPSlot index={1} />
      </ui.InputOTPGroup>
    </ui.InputOTP>
  ),
  kbd: <ui.Kbd>⌘K</ui.Kbd>,
  label: (
    <>
      <ui.Label htmlFor="name">Name</ui.Label>
      <ui.Input id="name" />
    </>
  ),
  menubar: (
    <ui.Menubar defaultValue="file">
      <ui.MenubarMenu value="file">
        <ui.MenubarTrigger>File</ui.MenubarTrigger>
        <ui.MenubarContent>
          <ui.MenubarItem>New</ui.MenubarItem>
          <ui.MenubarSeparator />
          <ui.MenubarCheckboxItem checked>Autosave</ui.MenubarCheckboxItem>
        </ui.MenubarContent>
      </ui.MenubarMenu>
    </ui.Menubar>
  ),
  "navigation-menu": (
    <ui.NavigationMenu defaultValue="products">
      <ui.NavigationMenuList>
        <ui.NavigationMenuItem value="products">
          <ui.NavigationMenuTrigger>Products</ui.NavigationMenuTrigger>
          <ui.NavigationMenuContent>
            <ui.NavigationMenuLink href="#crm">CRM</ui.NavigationMenuLink>
          </ui.NavigationMenuContent>
        </ui.NavigationMenuItem>
        <ui.NavigationMenuItem>
          <ui.NavigationMenuLink href="#pricing">Pricing</ui.NavigationMenuLink>
        </ui.NavigationMenuItem>
      </ui.NavigationMenuList>
    </ui.NavigationMenu>
  ),
  "number-input": <ui.NumberInput aria-label="Seats" defaultValue={3} min={1} />,
  pagination: (
    <ui.Pagination>
      <ui.PaginationContent>
        <ui.PaginationItem>
          <ui.PaginationPrevious href="#0" isDisabled />
        </ui.PaginationItem>
        <ui.PaginationItem>
          <ui.PaginationLink href="#1" isActive>
            1
          </ui.PaginationLink>
        </ui.PaginationItem>
        <ui.PaginationItem>
          <ui.PaginationEllipsis />
        </ui.PaginationItem>
        <ui.PaginationItem>
          <ui.PaginationNext href="#2" />
        </ui.PaginationItem>
      </ui.PaginationContent>
    </ui.Pagination>
  ),
  "password-field": <ui.PasswordField label="Password" description="At least 8 characters" />,
  "password-strength": <ui.PasswordStrength password="abcD1" onPasswordChange={noop} />,
  popover: (
    <ui.Popover defaultOpen>
      <ui.PopoverTrigger>Share</ui.PopoverTrigger>
      <ui.PopoverContent aria-label="Share options">
        <ui.PopoverClose>Close</ui.PopoverClose>
      </ui.PopoverContent>
    </ui.Popover>
  ),
  "priority-bars": <ui.PriorityBars priority="high" />,
  progress: (
    <>
      <ui.Progress value={40} aria-label="Upload" />
      <ui.ProgressRing value={40} aria-label="Storage" />
    </>
  ),
  "radio-group": (
    <ui.RadioGroup defaultValue="a" aria-label="Plan">
      <ui.RadioGroupItem value="a" aria-label="Free" />
      <ui.RadioGroupItem value="b" aria-label="Pro" />
    </ui.RadioGroup>
  ),
  resizable: (
    <ui.ResizablePanelGroup>
      <ui.ResizablePanel id="files">Files</ui.ResizablePanel>
      <ui.ResizableHandle withHandle aria-label="Resize files" />
      <ui.ResizablePanel id="editor">Editor</ui.ResizablePanel>
    </ui.ResizablePanelGroup>
  ),
  "scroll-area": <ui.ScrollArea>Long text</ui.ScrollArea>,
  "segmented-control": (
    <ui.SegmentedControl
      aria-label="View"
      options={[
        { value: "list", label: "List" },
        { value: "grid", label: "Grid" },
      ]}
      defaultValue="list"
    />
  ),
  select: (
    <ui.Select defaultOpen defaultValue="a">
      <ui.SelectTrigger aria-label="Fruit">
        <ui.SelectValue />
      </ui.SelectTrigger>
      <ui.SelectContent>
        <ui.SelectGroup>
          <ui.SelectLabel>Fruit</ui.SelectLabel>
          <ui.SelectItem value="a">Apple</ui.SelectItem>
          <ui.SelectItem value="b">Banana</ui.SelectItem>
        </ui.SelectGroup>
      </ui.SelectContent>
    </ui.Select>
  ),
  separator: <ui.Separator decorative={false} />,
  sheet: (
    <ui.Sheet defaultOpen>
      <ui.SheetContent>
        <ui.SheetHeader>
          <ui.SheetTitle>Menu</ui.SheetTitle>
          <ui.SheetDescription>Go somewhere.</ui.SheetDescription>
        </ui.SheetHeader>
      </ui.SheetContent>
    </ui.Sheet>
  ),
  sidebar: (
    <ui.SidebarProvider>
      <ui.Sidebar aria-label="Main">
        <ui.SidebarContent>
          <ui.SidebarGroup>
            <ui.SidebarGroupLabel>Work</ui.SidebarGroupLabel>
            <ui.SidebarMenu>
              <ui.SidebarMenuItem>
                <ui.SidebarMenuButton isActive asChild>
                  <a href="#inbox">Inbox</a>
                </ui.SidebarMenuButton>
              </ui.SidebarMenuItem>
            </ui.SidebarMenu>
          </ui.SidebarGroup>
        </ui.SidebarContent>
      </ui.Sidebar>
      <ui.SidebarTrigger />
    </ui.SidebarProvider>
  ),
  skeleton: <ui.Skeleton className="h-4 w-20" />,
  slider: <ui.Slider aria-label="Volume" defaultValue={[20, 80]} />,
  "social-button": <ui.SocialButton provider="github" variant="icon" />,
  sonner: <ui.SonnerToaster />,
  spinner: <ui.Spinner />,
  "status-dot": <ui.StatusDot status="busy" />,
  switch: <ui.Switch aria-label="Wi-Fi" />,
  table: (
    <ui.Table>
      <ui.TableCaption>Invoices</ui.TableCaption>
      <ui.TableHeader>
        <ui.TableRow>
          <ui.TableHead>Number</ui.TableHead>
          <ui.TableHead>Total</ui.TableHead>
        </ui.TableRow>
      </ui.TableHeader>
      <ui.TableBody>
        <ui.TableRow>
          <ui.TableCell>1</ui.TableCell>
          <ui.TableCell>$20</ui.TableCell>
        </ui.TableRow>
      </ui.TableBody>
      <ui.TableFooter>
        <ui.TableRow>
          <ui.TableCell>Sum</ui.TableCell>
          <ui.TableCell>$20</ui.TableCell>
        </ui.TableRow>
      </ui.TableFooter>
    </ui.Table>
  ),
  tabs: (
    <ui.Tabs defaultValue="a">
      <ui.TabsList aria-label="Settings">
        <ui.TabsTrigger value="a">Profile</ui.TabsTrigger>
        <ui.TabsTrigger value="b">Billing</ui.TabsTrigger>
      </ui.TabsList>
      <ui.TabsContent value="a">Profile settings</ui.TabsContent>
      <ui.TabsContent value="b">Billing settings</ui.TabsContent>
    </ui.Tabs>
  ),
  tag: (
    <>
      <ui.Tag label="react" onRemove={noop} />
      <ui.TagGroup label="Topics" items={[{ id: "a", label: "Design" }]} />
    </>
  ),
  textarea: <ui.Textarea aria-label="Notes" />,
  "time-picker": <ui.TimePicker aria-label="Start time" defaultValue="09:30" />,
  "time-slots": (
    <ui.TimeSlots
      timeZoneLabel="Europe/Bucharest"
      slots={[
        { id: "a", label: "09:00" },
        { id: "b", label: "09:30", disabled: true },
      ]}
      onConfirm={noop}
    />
  ),
  "timeline-scrubber": (
    <ui.TimelineScrubber label="Position" min={0} max={10} value={3} onValueChange={noop} />
  ),
  toast: (
    <ui.ToastProvider>
      <ui.Toast open variant="success">
        <ui.ToastTitle>Saved</ui.ToastTitle>
        <ui.ToastDescription>Your changes are live.</ui.ToastDescription>
        <ui.ToastAction altText="Undo the change">Undo</ui.ToastAction>
        <ui.ToastClose />
      </ui.Toast>
      <ui.ToastViewport />
    </ui.ToastProvider>
  ),
  toggle: <ui.Toggle aria-label="Bold">B</ui.Toggle>,
  "toggle-group": (
    <ui.ToggleGroup type="single" defaultValue="left" aria-label="Alignment">
      <ui.ToggleGroupItem value="left">Left</ui.ToggleGroupItem>
      <ui.ToggleGroupItem value="right">Right</ui.ToggleGroupItem>
    </ui.ToggleGroup>
  ),
  tree: (
    <ui.Tree
      label="Files"
      nodes={[{ id: "docs", label: "Docs", children: [{ id: "intro", label: "Introduction" }] }]}
    />
  ),
  tooltip: (
    <ui.TooltipProvider>
      <ui.Tooltip defaultOpen>
        <ui.TooltipTrigger>Info</ui.TooltipTrigger>
        <ui.TooltipContent>Shown on hover</ui.TooltipContent>
      </ui.Tooltip>
    </ui.TooltipProvider>
  ),
  "uptime-bar": (
    <ui.UptimeBar
      days={[
        { id: "1", label: "Mon", status: "up" },
        { id: "2", label: "Tue", status: "down" },
      ]}
      onSelect={noop}
    />
  ),
  "visually-hidden": <ui.VisuallyHidden>Hidden text</ui.VisuallyHidden>,
  "ai/attachment-chip": <ui.AttachmentChip name="report.pdf" size={2048} onRemove={noop} />,
  "ai/chat-bubble": (
    <ui.ChatBubble role="assistant" content="Hello" name="Helper" timestamp="10:00" />
  ),
  "ai/code-block": (
    <ui.CodeBlock code={"const a = 1\nconst b = 2"} language="ts" filename="a.ts" showLineNumbers />
  ),
  "ai/feedback-buttons": <ui.FeedbackButtons defaultValue="up" />,
  "ai/markdown-renderer": (
    <ui.MarkdownRenderer
      content={
        "# Title\n\n- one\n- two\n\n| A | B |\n| - | - |\n| 1 | 2 |\n\n[link](https://example.com)"
      }
    />
  ),
  "ai/model-badge": <ui.ModelBadge model="model-a" provider="Provider" />,
  "ai/prompt-input": <ui.PromptInput placeholder="Ask anything" maxLength={100} />,
  "ai/prompt-suggestion": <ui.PromptSuggestion label="Summarise this" />,
  "ai/reasoning-block": <ui.ReasoningBlock content="First, look." duration={3} defaultOpen />,
  "ai/source-card": (
    <ui.SourceCard title="Docs" url="https://example.com/docs" excerpt="Text" index={1} />
  ),
  "ai/streaming-text": <ui.StreamingText content="Hello" />,
  "ai/thinking-indicator": <ui.ThinkingIndicator />,
  "ai/token-counter": <ui.TokenCounter used={90} max={100} />,
  "ai/tool-call-card": (
    <ui.ToolCallCard toolName="search" status="done" args={{ q: "x" }} result="ok" defaultOpen />
  ),
}

describe("every component", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("has an example here", () => {
    const files = Object.keys(import.meta.glob("../components/**/*.tsx"))
      .map((path) => path.replace("../components/", "").replace(".tsx", ""))
      .sort()
    expect(Object.keys(examples).sort()).toEqual(files)
  })

  it.each(Object.entries(examples))("%s has no accessibility problems", async (_name, example) => {
    // Charts draw nothing until they have a size, and the test page has no layout.
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(400)
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(300)
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 400, 300),
    )
    const logged = vi.spyOn(console, "error").mockImplementation(noop)
    // Waits for overlays to place themselves.
    await act(async () => {
      render(example)
    })
    expect(await findA11yProblems()).toEqual([])
    // React and Radix report missing keys, titles and invalid markup here.
    const problems = logged.mock.calls
      .map((call) => String(call[0]))
      .filter((message) => !message.includes("not wrapped in act"))
    expect(problems).toEqual([])
  })
})
