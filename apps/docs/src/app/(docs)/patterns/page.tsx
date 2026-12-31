import Link from "next/link"

const PATTERNS = [
  {
    category: "Forms",
    items: [
      {
        slug: "form-field",
        label: "Form Field",
        desc: "Label + control + helper text + error message composition with context hook.",
      },
      {
        slug: "login-form",
        label: "Login Form",
        desc: "Email + password sign-in with remember-me, validated with react-hook-form and Zod.",
      },
      {
        slug: "signup-form",
        label: "Sign Up Form",
        desc: "Registration form with password strength meter and confirmation field.",
      },
      {
        slug: "profile-form",
        label: "Profile Settings Form",
        desc: "Multi-section settings form with Select, Switch, character counter, and dirty detection.",
      },
      {
        slug: "contact-form",
        label: "Contact Form",
        desc: "Name, email, subject select, and textarea with a post-submit success state.",
      },
    ],
  },
  {
    category: "Page structure",
    items: [
      {
        slug: "page-header",
        label: "Page Header",
        desc: "Title, description, breadcrumb, and actions slot for page-level headings.",
      },
      {
        slug: "breadcrumb",
        label: "Breadcrumb",
        desc: "Accessible crumb trail with configurable separator.",
      },
      {
        slug: "section-header",
        label: "Section Header",
        desc: "Lightweight block heading with optional action.",
      },
      {
        slug: "settings-section",
        label: "Settings Section",
        desc: "Structured settings card: header, content body, optional footer.",
      },
    ],
  },
  {
    category: "State patterns",
    items: [
      {
        slug: "empty-state",
        label: "Empty State",
        desc: "Icon, title, description and optional CTA for zero-data views.",
      },
      {
        slug: "loading-state",
        label: "Loading State",
        desc: "Centered spinner or skeleton-row variant for async loading.",
      },
      {
        slug: "error-state",
        label: "Error State",
        desc: "Error icon, title, description and retry CTA.",
      },
    ],
  },
  {
    category: "Data display",
    items: [
      {
        slug: "metric-card",
        label: "Metric Card",
        desc: "Dashboard stat card: label, value, trend badge, icon.",
      },
      {
        slug: "stat-group",
        label: "Stat Group",
        desc: "Responsive grid of stat cards with labels, values, and delta indicators.",
      },
      {
        slug: "data-table",
        label: "Data Table",
        desc: "Sortable, searchable, paginated table built on the Table primitive.",
      },
      {
        slug: "data-grid",
        label: "Data Grid",
        desc: "Row selection, column controls, server-side data and long lists.",
      },
      {
        slug: "activity-feed",
        label: "Activity Feed",
        desc: "Chronological timeline of events with user avatars and relative timestamps.",
      },
    ],
  },
  {
    category: "Toolbars",
    items: [
      {
        slug: "filter-builder",
        label: "Filter Builder",
        desc: "Combine conditions by field, and match all or any of them.",
      },
      {
        slug: "bulk-action-bar",
        label: "Bulk Action Bar",
        desc: "Actions for the selected rows, with a count and clear button.",
      },
      {
        slug: "table-toolbar",
        label: "Table Toolbar",
        desc: "Search + filter + actions layout above a Table.",
      },
      {
        slug: "filter-toolbar",
        label: "Filter Toolbar",
        desc: "Active filter pills with clear-all and additional filter slots.",
      },
    ],
  },
  {
    category: "Navigation",
    items: [
      {
        slug: "nav",
        label: "Sidebar Nav",
        desc: "NavItem, NavGroup, and SidebarNav composable building blocks.",
      },
    ],
  },
  {
    category: "Inputs",
    items: [
      {
        slug: "color-picker",
        label: "Color Picker",
        desc: "Hex color picker with native input, text field, and preset swatches.",
      },
    ],
  },
  {
    category: "Input utilities",
    items: [
      {
        slug: "date-range-picker",
        label: "Date Range Picker",
        desc: "A date range selector composing Calendar in range mode with a Popover trigger.",
      },
      {
        slug: "multi-select",
        label: "Multi Select",
        desc: "Combobox-style multi-select with removable tag chips and search.",
      },
      {
        slug: "search-input",
        label: "Search Input",
        desc: "Enhanced search field with clear button, loading state, and keyboard shortcut hint.",
      },
    ],
  },
  {
    category: "Overlays & commands",
    items: [
      {
        slug: "command-palette",
        label: "Command Palette",
        desc: "Keyboard-driven ⌘K command palette with grouped results and fuzzy search.",
      },
    ],
  },
  {
    category: "Actions & feedback",
    items: [
      {
        slug: "confirm-dialog",
        label: "Confirm Dialog",
        desc: "Reusable confirmation dialog for destructive or irreversible actions.",
      },
    ],
  },
  {
    category: "User & navigation",
    items: [
      {
        slug: "notification-bell",
        label: "Notification Bell",
        desc: "Bell icon with unread count badge and a dropdown notification panel.",
      },
      {
        slug: "profile-dropdown",
        label: "Profile Dropdown",
        desc: "User avatar trigger with name, role, and a dropdown of nav links and sign-out.",
      },
      {
        slug: "theme-switcher",
        label: "Theme Switcher",
        desc: "Light/dark/system theme toggle with dropdown and icon-only variants.",
      },
    ],
  },
  {
    category: "Content editing",
    items: [
      {
        slug: "inline-edit",
        label: "Inline Edit",
        desc: "Click-to-edit text field with save on Enter and cancel on Escape.",
      },
      {
        slug: "sortable-list",
        label: "Sortable List",
        desc: "Drag-and-drop sortable list with keyboard accessibility via dnd-kit.",
      },
    ],
  },
  {
    category: "Uploads",
    items: [
      {
        slug: "file-dropzone",
        label: "File Dropzone",
        desc: "Drag-and-drop upload zone with click-to-browse, type filtering, and size limits.",
      },
      {
        slug: "upload-progress",
        label: "Upload Progress",
        desc: "File upload progress display with status icons and remove action.",
      },
    ],
  },
  {
    category: "Feeds & timelines",
    items: [
      {
        slug: "chat-message-list",
        label: "Chat Message List",
        desc: "Chat message list with user and assistant bubbles, avatars, and timestamps.",
      },
      {
        slug: "timeline-feed",
        label: "Timeline Feed",
        desc: "Vertical timeline with date markers and event entries.",
      },
    ],
  },
  {
    category: "Workflows",
    items: [
      {
        slug: "stepper",
        label: "Stepper",
        desc: "Multi-step progress indicator with horizontal and vertical orientations.",
      },
      {
        slug: "kanban",
        label: "Kanban Board",
        desc: "Drag-and-drop Kanban board with columns, cards, and drop-zone highlighting.",
      },
    ],
  },
]

export default function PatternsPage() {
  return (
    <div className="max-w-3xl">
      <div className="mb-10">
        <h1 className="text-foreground mb-3 text-4xl font-bold tracking-tight">Patterns</h1>
        <p className="text-muted-foreground text-lg">
          Higher-level UI compositions built on top of the{" "}
          <Link href="/components" className="text-primary underline-offset-4 hover:underline">
            primitive components
          </Link>
          . Patterns represent real application use cases found across SaaS products and admin
          interfaces.
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <div className="border-border bg-muted/30 rounded-lg border px-4 py-3">
            <p className="text-foreground text-2xl font-bold">36</p>
            <p className="text-muted-foreground text-xs">Patterns</p>
          </div>
          <div className="border-border bg-muted/30 rounded-lg border px-4 py-3">
            <p className="text-foreground text-2xl font-bold">15</p>
            <p className="text-muted-foreground text-xs">Categories</p>
          </div>
          <div className="border-border bg-muted/30 rounded-lg border px-4 py-3">
            <p className="text-foreground text-2xl font-bold">@aetherstack/patterns</p>
            <p className="text-muted-foreground text-xs">Package</p>
          </div>
        </div>
      </div>

      <div className="space-y-10">
        {PATTERNS.map((cat) => (
          <div key={cat.category}>
            <h2 className="text-muted-foreground mb-4 text-xs font-semibold uppercase tracking-wider">
              {cat.category}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {cat.items.map((item) => (
                <Link
                  key={item.slug}
                  href={`/patterns/${item.slug}`}
                  className="border-border bg-card hover:bg-muted/40 group rounded-lg border p-4 transition-colors"
                >
                  <p className="text-foreground group-hover:text-primary mb-1 text-sm font-semibold transition-colors">
                    {item.label}
                  </p>
                  <p className="text-muted-foreground text-xs">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
