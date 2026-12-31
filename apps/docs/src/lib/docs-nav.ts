/**
 * Navigation data for the docs site: sidebar groups, header links, search and
 * the previous/next pager all read from here.
 */
export type DocsSection = "docs" | "components" | "patterns" | "blocks"

export interface NavItem {
  label: string
  href: string
}

export interface NavGroup {
  group: string
  section: DocsSection
  items: NavItem[]
}

export const nav: NavGroup[] = [
  {
    group: "Getting started",
    section: "docs",
    items: [
      { label: "Introduction", href: "/introduction" },
      { label: "Installation", href: "/installation" },
      { label: "CLI", href: "/cli" },
      { label: "AI & LLMs", href: "/llms" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    group: "Foundation",
    section: "docs",
    items: [
      { label: "Themes", href: "/themes" },
      { label: "Tokens", href: "/tokens" },
      { label: "Icons", href: "/icons" },
      { label: "Fonts", href: "/fonts" },
      { label: "Charts", href: "/charts" },
      { label: "Forms", href: "/forms/react-hook-form" },
    ],
  },
  {
    group: "Components",
    section: "components",
    items: [
      { label: "Overview", href: "/components" },
      { label: "Accordion", href: "/components/accordion" },
      { label: "Alert", href: "/components/alert" },
      { label: "Alert Dialog", href: "/components/alert-dialog" },
      { label: "Animated Number", href: "/components/animated-number" },
      { label: "Aspect Ratio", href: "/components/aspect-ratio" },
      { label: "Autocomplete", href: "/components/autocomplete" },
      { label: "Avatar", href: "/components/avatar" },
      { label: "Badge", href: "/components/badge" },
      { label: "Button", href: "/components/button" },
      { label: "Button Group", href: "/components/button-group" },
      { label: "Calendar", href: "/components/calendar" },
      { label: "Card", href: "/components/card" },
      { label: "Carousel", href: "/components/carousel" },
      { label: "Chart", href: "/components/chart" },
      { label: "Checkbox", href: "/components/checkbox" },
      { label: "Collapsible", href: "/components/collapsible" },
      { label: "Combobox", href: "/components/combobox" },
      { label: "Context Menu", href: "/components/context-menu" },
      { label: "Date Picker", href: "/components/date-picker" },
      { label: "Description List", href: "/components/description-list" },
      { label: "Dialog", href: "/components/dialog" },
      { label: "Drawer", href: "/components/drawer" },
      { label: "Dropdown Menu", href: "/components/dropdown-menu" },
      { label: "Floating Dock", href: "/components/floating-dock" },
      { label: "Heatmap", href: "/components/heatmap" },
      { label: "Hover Card", href: "/components/hover-card" },
      { label: "Input", href: "/components/input" },
      { label: "Input Group", href: "/components/input-group" },
      { label: "Input OTP", href: "/components/input-otp" },
      { label: "Kbd", href: "/components/kbd" },
      { label: "Label", href: "/components/label" },
      { label: "Menubar", href: "/components/menubar" },
      { label: "Navigation Menu", href: "/components/navigation-menu" },
      { label: "Number Input", href: "/components/number-input" },
      { label: "Pagination", href: "/components/pagination" },
      { label: "Password Field", href: "/components/password-field" },
      { label: "Password Strength", href: "/components/password-strength" },
      { label: "Popover", href: "/components/popover" },
      { label: "Priority Bars", href: "/components/priority-bars" },
      { label: "Progress", href: "/components/progress" },
      { label: "Radio Group", href: "/components/radio-group" },
      { label: "Resizable", href: "/components/resizable" },
      { label: "Scroll Area", href: "/components/scroll-area" },
      { label: "Segmented Control", href: "/components/segmented-control" },
      { label: "Select", href: "/components/select" },
      { label: "Separator", href: "/components/separator" },
      { label: "Sheet", href: "/components/sheet" },
      { label: "Sidebar", href: "/components/sidebar" },
      { label: "Skeleton", href: "/components/skeleton" },
      { label: "Slider", href: "/components/slider" },
      { label: "Social Button", href: "/components/social-button" },
      { label: "Sonner", href: "/components/sonner" },
      { label: "Spinner", href: "/components/spinner" },
      { label: "Status Dot", href: "/components/status-dot" },
      { label: "Switch", href: "/components/switch" },
      { label: "Table", href: "/components/table" },
      { label: "Tabs", href: "/components/tabs" },
      { label: "Tag", href: "/components/tag" },
      { label: "Textarea", href: "/components/textarea" },
      { label: "Time Picker", href: "/components/time-picker" },
      { label: "Time Slots", href: "/components/time-slots" },
      { label: "Timeline Scrubber", href: "/components/timeline-scrubber" },
      { label: "Toast", href: "/components/toast" },
      { label: "Toggle", href: "/components/toggle" },
      { label: "Toggle Group", href: "/components/toggle-group" },
      { label: "Tooltip", href: "/components/tooltip" },
      { label: "Tree", href: "/components/tree" },
      { label: "Uptime Bar", href: "/components/uptime-bar" },
      { label: "Visually Hidden", href: "/components/visually-hidden" },
    ],
  },
  {
    group: "AI Primitives",
    section: "components",
    items: [
      { label: "Streaming Text", href: "/components/streaming-text" },
      { label: "Thinking Indicator", href: "/components/thinking-indicator" },
      { label: "Markdown Renderer", href: "/components/markdown-renderer" },
      { label: "Code Block", href: "/components/code-block" },
      { label: "Prompt Input", href: "/components/prompt-input" },
      { label: "Chat Bubble", href: "/components/chat-bubble" },
      { label: "Source Card", href: "/components/source-card" },
      { label: "Feedback Buttons", href: "/components/feedback-buttons" },
      { label: "Model Badge", href: "/components/model-badge" },
      { label: "Token Counter", href: "/components/token-counter" },
      { label: "Prompt Suggestion", href: "/components/prompt-suggestion" },
      { label: "Tool Call Card", href: "/components/tool-call-card" },
      { label: "Reasoning Block", href: "/components/reasoning-block" },
      { label: "Attachment Chip", href: "/components/attachment-chip" },
    ],
  },
  {
    group: "Patterns",
    section: "patterns",
    items: [
      { label: "Overview", href: "/patterns" },
      { label: "Activity Feed", href: "/patterns/activity-feed" },
      { label: "Breadcrumb", href: "/patterns/breadcrumb" },
      { label: "Bulk Action Bar", href: "/patterns/bulk-action-bar" },
      { label: "Chat Message List", href: "/patterns/chat-message-list" },
      { label: "Color Picker", href: "/patterns/color-picker" },
      { label: "Command Palette", href: "/patterns/command-palette" },
      { label: "Confirm Dialog", href: "/patterns/confirm-dialog" },
      { label: "Data Grid", href: "/patterns/data-grid" },
      { label: "Data Table", href: "/patterns/data-table" },
      { label: "Date Range Picker", href: "/patterns/date-range-picker" },
      { label: "Empty State", href: "/patterns/empty-state" },
      { label: "Error State", href: "/patterns/error-state" },
      { label: "File Dropzone", href: "/patterns/file-dropzone" },
      { label: "Filter Builder", href: "/patterns/filter-builder" },
      { label: "Filter Toolbar", href: "/patterns/filter-toolbar" },
      { label: "Form Field", href: "/patterns/form-field" },
      { label: "Inline Edit", href: "/patterns/inline-edit" },
      { label: "Kanban", href: "/patterns/kanban" },
      { label: "Loading State", href: "/patterns/loading-state" },
      { label: "Metric Card", href: "/patterns/metric-card" },
      { label: "Multi Select", href: "/patterns/multi-select" },
      { label: "Notification Bell", href: "/patterns/notification-bell" },
      { label: "Page Header", href: "/patterns/page-header" },
      { label: "Profile Dropdown", href: "/patterns/profile-dropdown" },
      { label: "Search Input", href: "/patterns/search-input" },
      { label: "Section Header", href: "/patterns/section-header" },
      { label: "Settings Section", href: "/patterns/settings-section" },
      { label: "Sidebar Nav", href: "/patterns/nav" },
      { label: "Sortable List", href: "/patterns/sortable-list" },
      { label: "Stat Group", href: "/patterns/stat-group" },
      { label: "Stepper", href: "/patterns/stepper" },
      { label: "Table Toolbar", href: "/patterns/table-toolbar" },
      { label: "Theme Switcher", href: "/patterns/theme-switcher" },
      { label: "Timeline Feed", href: "/patterns/timeline-feed" },
      { label: "Upload Progress", href: "/patterns/upload-progress" },
      { label: "Login Form", href: "/patterns/login-form" },
      { label: "Sign Up Form", href: "/patterns/signup-form" },
      { label: "Profile Form", href: "/patterns/profile-form" },
      { label: "Contact Form", href: "/patterns/contact-form" },
    ],
  },
  {
    group: "AI Patterns",
    section: "patterns",
    items: [
      { label: "Conversation Thread", href: "/patterns/conversation-thread" },
      { label: "Prompt Builder", href: "/patterns/prompt-builder" },
      { label: "Model Selector", href: "/patterns/model-selector" },
      { label: "AI Response Card", href: "/patterns/ai-response-card" },
      { label: "Prompt Library", href: "/patterns/prompt-library" },
      { label: "Tool Call Sequence", href: "/patterns/tool-call-sequence" },
      { label: "Conversation Starter", href: "/patterns/conversation-starter" },
      { label: "Voice Input", href: "/patterns/voice-input" },
      { label: "AI Error State", href: "/patterns/ai-error-state" },
      { label: "AI Settings Panel", href: "/patterns/ai-settings-panel" },
    ],
  },
  {
    group: "Blocks",
    section: "blocks",
    items: [
      { label: "Overview", href: "/blocks" },
      { label: "App Header", href: "/blocks/app-header" },
      { label: "Marketing Navbar", href: "/blocks/marketing-navbar" },
      { label: "Footer Section", href: "/blocks/footer-section" },
      { label: "Announcement Bar", href: "/blocks/announcement-bar" },
      { label: "Feature Tabs", href: "/blocks/feature-tabs" },
      { label: "How It Works", href: "/blocks/how-it-works" },
      { label: "Product Card", href: "/blocks/product-card" },
      { label: "Variant Picker", href: "/blocks/variant-picker" },
      { label: "Order Summary", href: "/blocks/order-summary" },
      { label: "Landing Hero", href: "/blocks/landing-hero" },
      { label: "Features Section", href: "/blocks/features-section" },
      { label: "Testimonials", href: "/blocks/testimonials-section" },
      { label: "CTA Section", href: "/blocks/cta-section" },
      { label: "FAQ Section", href: "/blocks/faq-section" },
      { label: "Logo Cloud", href: "/blocks/logo-cloud" },
      { label: "Stats Section", href: "/blocks/stats-section" },
      { label: "Plan Pricing Table", href: "/blocks/plan-pricing-table" },
      { label: "Usage Pricing Table", href: "/blocks/usage-pricing-table" },
      { label: "Pricing Comparison", href: "/blocks/pricing-comparison" },
      { label: "Waitlist", href: "/blocks/waitlist-block" },
      { label: "Changelog", href: "/blocks/changelog-block" },
      { label: "Dashboard Shell", href: "/blocks/dashboard-shell" },
      { label: "Login", href: "/blocks/login-block" },
      { label: "Sign Up", href: "/blocks/signup-block" },
      { label: "Empty Dashboard", href: "/blocks/empty-dashboard" },
      { label: "Onboarding Checklist", href: "/blocks/onboarding-checklist" },
      { label: "Account Settings", href: "/blocks/account-settings" },
      { label: "Team Settings", href: "/blocks/team-settings" },
      { label: "Billing Overview", href: "/blocks/billing-overview" },
      { label: "Notification Center", href: "/blocks/notification-center" },
      { label: "Pricing Section", href: "/blocks/pricing-section" },
      { label: "User Profile", href: "/blocks/user-profile-page" },
      { label: "Error Page", href: "/blocks/error-page" },
    ],
  },
  {
    group: "AI Blocks",
    section: "blocks",
    items: [
      { label: "Chat Layout", href: "/blocks/chat-layout" },
      { label: "Chat Sidebar", href: "/blocks/chat-sidebar" },
      { label: "AI Assistant Panel", href: "/blocks/ai-assistant-panel" },
      { label: "Agent Workspace", href: "/blocks/agent-workspace" },
      { label: "AI Onboarding", href: "/blocks/ai-onboarding" },
      { label: "Compare Output", href: "/blocks/compare-output" },
      { label: "AI Settings", href: "/blocks/ai-settings" },
      { label: "Prompt Library Page", href: "/blocks/prompt-library-page" },
      { label: "AI Usage Dashboard", href: "/blocks/ai-usage-dashboard" },
    ],
  },
]

// Top-level header nav links
export const topNav = [
  {
    label: "Docs",
    href: "/introduction",
    match: [
      "/introduction",
      "/installation",
      "/cli",
      "/themes",
      "/tokens",
      "/icons",
      "/fonts",
      "/llms",
      "/pricing",
      "/forms",
    ],
  },
  { label: "Components", href: "/components", match: ["/components"] },
  { label: "Patterns", href: "/patterns", match: ["/patterns"] },
  { label: "Charts", href: "/charts", match: ["/charts"] },
  { label: "Blocks", href: "/blocks", match: ["/blocks"] },
]

/**
 * The site is exported with `trailingSlash: true`, so `usePathname()` returns
 * "/components/button/" while nav hrefs have no trailing slash.
 */
export function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
}

export function isWithin(pathname: string, prefixes: readonly string[]): boolean {
  const path = normalizePath(pathname)
  return prefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
}

/** Which sidebar section the current pathname belongs to. */
export function getSection(pathname: string): DocsSection {
  if (isWithin(pathname, ["/components"])) return "components"
  if (isWithin(pathname, ["/patterns"])) return "patterns"
  if (isWithin(pathname, ["/blocks"])) return "blocks"
  return "docs"
}

/** Neighbouring pages within the same sidebar section. */
export function getPager(pathname: string): { previous?: NavItem; next?: NavItem } {
  const path = normalizePath(pathname)
  const section = getSection(path)
  const items = nav.filter((g) => g.section === section).flatMap((g) => g.items)
  const index = items.findIndex((item) => item.href === path)
  if (index === -1) return {}
  return { previous: items[index - 1], next: items[index + 1] }
}

/** Words people search for that do not appear in a page's own name. */
export const searchKeywords: Record<string, string[]> = {
  "/components/accordion": ["faq", "expand"],
  "/components/alert": ["banner", "callout"],
  "/components/alert-dialog": ["modal", "confirm"],
  "/components/calendar": ["date"],
  "/components/chart": ["graph", "recharts"],
  "/components/collapsible": ["expand", "disclosure"],
  "/components/combobox": ["autocomplete", "typeahead", "dropdown"],
  "/components/dialog": ["modal", "popup"],
  "/components/drawer": ["bottom sheet"],
  "/components/progress": ["loading bar"],
  "/components/select": ["dropdown", "picker"],
  "/components/sheet": ["side panel", "offcanvas", "drawer"],
  "/components/skeleton": ["loading", "placeholder"],
  "/components/sonner": ["toast", "notification", "snackbar"],
  "/components/spinner": ["loader", "loading"],
  "/components/switch": ["toggle"],
  "/components/tag": ["chip", "pill"],
  "/components/toast": ["notification", "snackbar"],
  "/patterns/command-palette": ["cmdk", "search"],
  "/patterns/data-table": ["grid", "sorting"],
  "/patterns/file-dropzone": ["upload"],
  "/patterns/nav": ["navigation", "menu"],
  "/patterns/stepper": ["wizard"],
  "/patterns/theme-switcher": ["dark mode"],
  "/blocks/login-block": ["auth", "sign in"],
  "/blocks/signup-block": ["auth", "register"],
  "/installation": ["setup", "next.js", "vite", "remix", "astro"],
  "/llms": ["mcp"],
  "/themes": ["dark mode", "light mode", "presets", "branding", "contrast"],
  "/tokens": ["colors", "theme", "css variables"],
}
