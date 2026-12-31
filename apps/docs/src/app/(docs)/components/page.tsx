import Link from "next/link"

const components = [
  {
    category: "Actions",
    items: [
      {
        name: "Button",
        href: "/components/button",
        description: "Triggers an action. 6 variants, 4 sizes, asChild.",
      },
      {
        name: "Button Group",
        href: "/components/button-group",
        description: "Segmented row of buttons with shared border treatment.",
      },
      {
        name: "Toggle",
        href: "/components/toggle",
        description: "Two-state pressed/unpressed button.",
      },
      {
        name: "Toggle Group",
        href: "/components/toggle-group",
        description: "Single or multiple selection from a set of toggles.",
      },
      {
        name: "Segmented Control",
        href: "/components/segmented-control",
        description: "Single-select control with a sliding thumb.",
      },
      {
        name: "Social Button",
        href: "/components/social-button",
        description: "Sign in or sign up with a named provider.",
      },
    ],
  },
  {
    category: "Display",
    items: [
      {
        name: "Alert",
        href: "/components/alert",
        description: "Contextual feedback banner with 5 severity variants.",
      },
      {
        name: "Animated Number",
        href: "/components/animated-number",
        description: "A formatted number for money, percents, and live metrics.",
      },
      {
        name: "Aspect Ratio",
        href: "/components/aspect-ratio",
        description: "Constrains content to a fixed width/height ratio.",
      },
      {
        name: "Avatar",
        href: "/components/avatar",
        description: "User avatar with image and fallback initials.",
      },
      {
        name: "Badge",
        href: "/components/badge",
        description: "Status, category, or count label.",
      },
      {
        name: "Card",
        href: "/components/card",
        description: "Surface container with header, content, footer.",
      },
      {
        name: "Carousel",
        href: "/components/carousel",
        description: "Touch-friendly slider with prev/next navigation.",
      },
      {
        name: "Chart",
        href: "/components/chart",
        description: "Recharts wrappers with token-based colors. Bar, Line, Area, Pie.",
      },
      {
        name: "Heatmap",
        href: "/components/heatmap",
        description: "A grid of values, such as weekday by hour, inspected from the keyboard.",
      },
      {
        name: "Kbd",
        href: "/components/kbd",
        description: "Keyboard key badge for shortcuts and hotkeys.",
      },
      {
        name: "Priority Bars",
        href: "/components/priority-bars",
        description: "Rising bars for low through high priority, or an urgent mark.",
      },
      {
        name: "Progress",
        href: "/components/progress",
        description: "Horizontal progress bar with animated fill.",
      },
      {
        name: "Resizable",
        href: "/components/resizable",
        description: "Draggable split-pane panels for adjustable layouts.",
      },
      {
        name: "Scroll Area",
        href: "/components/scroll-area",
        description: "Custom scrollbar overlay for any container.",
      },
      {
        name: "Separator",
        href: "/components/separator",
        description: "Horizontal or vertical visual divider.",
      },
      {
        name: "Skeleton",
        href: "/components/skeleton",
        description: "Loading placeholder that mimics content shape.",
      },
      {
        name: "Slider",
        href: "/components/slider",
        description: "Draggable range input with min, max, and step.",
      },
      {
        name: "Spinner",
        href: "/components/spinner",
        description: "Animated loading indicator with four sizes.",
      },
      {
        name: "Status Dot",
        href: "/components/status-dot",
        description: "Coloured dot for idle, busy, blocked, failed, and finished.",
      },
      {
        name: "Tag",
        href: "/components/tag",
        description: "Selectable and removable chips with roving focus.",
      },
      {
        name: "Description List",
        href: "/components/description-list",
        description: "Label and value pairs for detail pages.",
      },
      {
        name: "Table",
        href: "/components/table",
        description: "Semantic data table with 8 sub-components.",
      },
      {
        name: "Timeline Scrubber",
        href: "/components/timeline-scrubber",
        description: "Move one marker along a time range.",
      },
      {
        name: "Uptime Bar",
        href: "/components/uptime-bar",
        description: "Day-by-day uptime and a percent that ignores days with no data.",
      },
    ],
  },
  {
    category: "Forms",
    items: [
      {
        name: "Autocomplete",
        href: "/components/autocomplete",
        description: "Text field with suggestions loaded while typing.",
      },
      {
        name: "Calendar",
        href: "/components/calendar",
        description: "Date picker with single, multiple, and range modes.",
      },
      {
        name: "Checkbox",
        href: "/components/checkbox",
        description: "Binary toggle with indeterminate support.",
      },
      {
        name: "Combobox",
        href: "/components/combobox",
        description: "Searchable select built from cmdk + Radix Popover.",
      },
      {
        name: "Date Picker",
        href: "/components/date-picker",
        description: "Date selection field with Calendar and Popover.",
      },
      {
        name: "Input",
        href: "/components/input",
        description: "Single-line text field. All HTML input types.",
      },
      {
        name: "Input Group",
        href: "/components/input-group",
        description: "Input with left/right addon slots for icons and labels.",
      },
      {
        name: "Input OTP",
        href: "/components/input-otp",
        description: "One-time password input with individual digit slots.",
      },
      {
        name: "Label",
        href: "/components/label",
        description: "Accessible form label via Radix UI.",
      },
      {
        name: "Number Input",
        href: "/components/number-input",
        description: "Number field with steps, limits and formatting.",
      },
      {
        name: "Password Field",
        href: "/components/password-field",
        description: "Password input with a show/hide toggle and a Caps Lock warning.",
      },
      {
        name: "Password Strength",
        href: "/components/password-strength",
        description: "Score a password and generate one that passes the rules.",
      },
      {
        name: "Radio Group",
        href: "/components/radio-group",
        description: "Single-select from a set of options.",
      },
      {
        name: "Select",
        href: "/components/select",
        description: "Accessible single-select dropdown.",
      },
      { name: "Switch", href: "/components/switch", description: "On/off slide toggle." },
      { name: "Textarea", href: "/components/textarea", description: "Multi-line text field." },
      {
        name: "Time Picker",
        href: "/components/time-picker",
        description: "Type any time or choose it from a list.",
      },
      {
        name: "Time Slots",
        href: "/components/time-slots",
        description: "Pick one bookable time and confirm it.",
      },
    ],
  },
  {
    category: "Navigation",
    items: [
      {
        name: "Accordion",
        href: "/components/accordion",
        description: "Collapsible content sections with animated transitions.",
      },
      {
        name: "Collapsible",
        href: "/components/collapsible",
        description: "Expand/collapse any content section with programmatic control.",
      },
      {
        name: "Menubar",
        href: "/components/menubar",
        description: "Application-level menu bar with sub-menus and shortcuts.",
      },
      {
        name: "Navigation Menu",
        href: "/components/navigation-menu",
        description: "Navigation menu with animated content panels.",
      },
      {
        name: "Pagination",
        href: "/components/pagination",
        description: "Page navigation with prev/next and numbered links.",
      },
      {
        name: "Sidebar",
        href: "/components/sidebar",
        description: "Collapsible sidebar with icon-only and full modes.",
      },
      {
        name: "Tree",
        href: "/components/tree",
        description: "Nested folders, categories or permissions.",
      },
      {
        name: "Tabs",
        href: "/components/tabs",
        description: "Layered content panels with tab navigation.",
      },
    ],
  },
  {
    category: "Overlays",
    items: [
      {
        name: "Alert Dialog",
        href: "/components/alert-dialog",
        description: "Blocking confirmation dialog for destructive actions.",
      },
      {
        name: "Context Menu",
        href: "/components/context-menu",
        description: "Right-click contextual action menu.",
      },
      {
        name: "Dialog",
        href: "/components/dialog",
        description: "Modal window with focus trap and backdrop.",
      },
      {
        name: "Drawer",
        href: "/components/drawer",
        description: "Bottom-sheet drawer with drag-to-dismiss gesture.",
      },
      {
        name: "Dropdown Menu",
        href: "/components/dropdown-menu",
        description: "Floating menu anchored to a trigger element.",
      },
      {
        name: "Floating Dock",
        href: "/components/floating-dock",
        description: "Pin a small panel to a corner of the screen or a parent.",
      },
      {
        name: "Hover Card",
        href: "/components/hover-card",
        description: "Rich preview card revealed on hover.",
      },
      {
        name: "Popover",
        href: "/components/popover",
        description: "Floating overlay anchored to a trigger for detail panels.",
      },
      {
        name: "Sheet",
        href: "/components/sheet",
        description: "Slide-in panel from any screen edge.",
      },
      {
        name: "Sonner",
        href: "/components/sonner",
        description: "Modern opinionated toast queue with promise support.",
      },
      {
        name: "Toast",
        href: "/components/toast",
        description: "Non-blocking notification messages.",
      },
      {
        name: "Tooltip",
        href: "/components/tooltip",
        description: "Contextual label on hover or focus.",
      },
    ],
  },
  {
    category: "Utilities",
    items: [
      {
        name: "Visually Hidden",
        href: "/components/visually-hidden",
        description: "Hides content visually while keeping it accessible to screen readers.",
      },
    ],
  },
]

export default function ComponentsPage() {
  return (
    <div className="max-w-3xl">
      <div className="mb-10">
        <h1 className="text-foreground mb-3 text-4xl font-bold tracking-tight">Components</h1>
        <p className="text-muted-foreground mb-4 text-lg">
          65 token-driven, fully accessible, open-code primitives — including AI-native components
          for streaming UIs, chat interfaces, and agent-powered applications. Each component ships
          as plain TypeScript source that you install via the CLI and own outright.
        </p>
        <p className="text-muted-foreground text-sm">
          Components are organised into four layers: primitives (this page), patterns, blocks, and
          AI-native UI. Unlike a runtime library, each component you add lives in your codebase —
          edit it, extend it, or replace it at any time. Run{" "}
          <code className="bg-muted rounded px-1 font-mono text-xs">
            npx @aetherstack/cli add &lt;name&gt;
          </code>{" "}
          to install any component in seconds.
        </p>
      </div>

      {/* Quick stats */}
      <div className="mb-12 grid grid-cols-3 gap-4">
        {[
          { label: "Primitives", value: "65" },
          { label: "Radix primitives", value: "20" },
          { label: "Test coverage", value: "105 tests" },
        ].map((stat) => (
          <div key={stat.label} className="border-border bg-muted/50 rounded-lg border px-4 py-4">
            <p className="text-foreground text-2xl font-bold">{stat.value}</p>
            <p className="text-muted-foreground text-xs">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Component list */}
      <div className="space-y-10">
        {components.map((section) => (
          <div key={section.category}>
            <h2 className="text-muted-foreground mb-4 text-xs font-semibold uppercase tracking-wider">
              {section.category}
            </h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-border bg-card hover:border-primary/40 hover:bg-muted/50 group flex flex-col gap-1 rounded-lg border p-4 transition-colors"
                >
                  <span className="text-foreground group-hover:text-primary text-sm font-medium transition-colors">
                    {item.name}
                  </span>
                  <span className="text-muted-foreground text-xs">{item.description}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* AI-native callout */}
      <div className="border-primary/20 bg-primary/5 mt-12 rounded-lg border p-5">
        <p className="text-foreground text-sm font-semibold">AI-native components</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Aether UI ships 14 AI-native primitives under{" "}
          <code className="bg-muted rounded px-1 font-mono text-xs">@aetherstack/ui/ai</code> —
          StreamingText, PromptInput, ChatBubble, MarkdownRenderer, ThinkingIndicator, and more.
          They accept both plain strings and{" "}
          <code className="bg-muted rounded px-1 font-mono text-xs">
            AsyncIterable&lt;string&gt;
          </code>{" "}
          for streaming, and are SDK-agnostic — wire in your own AI provider.
        </p>
        <Link
          href="/llms"
          className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm underline-offset-4 hover:underline"
        >
          AI & LLMs documentation →
        </Link>
      </div>

      {/* Footer note */}
      <div className="border-border bg-muted/50 mt-4 rounded-lg border p-5">
        <p className="text-foreground text-sm font-medium">Open code</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Unlike a traditional component library, Aether UI copies component source directly into
          your project. You own and control each file — no black box, no version lock-in.
        </p>
        <Link
          href="/installation"
          className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm underline-offset-4 hover:underline"
        >
          Installation guide →
        </Link>
      </div>
    </div>
  )
}
