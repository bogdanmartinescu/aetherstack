"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"

// ── Shared look ───────────────────────────────────────────────────────────────

type NavVariant = "default" | "indicator" | "pill"
type NavSize = "sm" | "default" | "lg"

interface NavContextValue {
  variant: NavVariant
  size: NavSize
  orientation: "vertical" | "horizontal"
  linkComponent: React.ElementType
}

const NavContext = React.createContext<NavContextValue>({
  variant: "default",
  size: "default",
  orientation: "vertical",
  linkComponent: "a",
})

const NAV_SIZES: Record<NavSize, string> = {
  sm: "gap-2 px-2.5 py-1.5 text-[13px]",
  default: "gap-2.5 px-3 py-2 text-sm",
  lg: "gap-3 px-3.5 py-2.5 text-base",
}

const NAV_VARIANTS: Record<NavVariant, { base: string; active: string; idle: string }> = {
  default: {
    base: "rounded-md",
    active: "bg-accent text-accent-foreground font-medium",
    idle: "text-muted-foreground hover:bg-muted hover:text-foreground",
  },
  indicator: {
    base: "after:absolute after:bg-transparent",
    active: "text-foreground after:bg-primary font-medium",
    idle: "text-muted-foreground hover:text-foreground hover:after:bg-input",
  },
  pill: {
    base: "rounded-full",
    active: "bg-primary text-primary-foreground font-medium",
    idle: "text-muted-foreground hover:bg-muted hover:text-foreground",
  },
}

// ── NavItem ───────────────────────────────────────────────────────────────────

export interface NavItemProps {
  label: string
  href: string
  icon?: React.ReactNode
  /** Badge/count shown on the right */
  badge?: string | number
  active?: boolean
  disabled?: boolean
  className?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  /** Opens in a new tab and says so to screen readers. */
  external?: boolean
}

export function NavItem({
  label,
  href,
  icon,
  badge,
  active,
  disabled,
  className,
  onClick,
  external = false,
}: NavItemProps) {
  const { variant, size, orientation, linkComponent: Link } = React.useContext(NavContext)
  const look = NAV_VARIANTS[variant]
  return (
    <Link
      href={href}
      onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
        // Enter still follows a link that cannot be clicked with the mouse.
        if (disabled) event.preventDefault()
        else onClick?.(event)
      }}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      aria-current={active ? "page" : undefined}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : undefined}
      className={cn(
        "focus-visible:ring-ring group relative flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2",
        NAV_SIZES[size],
        look.base,
        variant === "indicator" &&
          (orientation === "horizontal"
            ? "after:inset-x-2 after:-bottom-px after:h-0.5"
            : "after:inset-y-1 after:left-0 after:w-0.5"),
        active ? look.active : look.idle,
        disabled && "pointer-events-none opacity-40",
        className,
      )}
    >
      {icon && <span className="flex h-4 w-4 shrink-0 items-center justify-center">{icon}</span>}
      <span className="flex-1 truncate">
        {label}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </span>
      {badge !== undefined && (
        <span
          className={cn(
            "ml-auto rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
            variant === "pill" && active
              ? "bg-primary-foreground text-primary"
              : "bg-primary/10 text-primary",
          )}
        >
          {badge}
        </span>
      )}
    </Link>
  )
}

// ── NavGroup ──────────────────────────────────────────────────────────────────

export interface NavGroupProps {
  label?: string
  children: React.ReactNode
  className?: string
  /** Whether items are initially collapsed (requires collapsible=true) */
  defaultCollapsed?: boolean
  collapsible?: boolean
  /** Beside the label, such as an "Add project" button. */
  action?: React.ReactNode
}

export function NavGroup({
  label,
  children,
  className,
  defaultCollapsed = false,
  collapsible = false,
  action,
}: NavGroupProps) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed)
  const { orientation } = React.useContext(NavContext)
  const listId = React.useId()
  const labelId = React.useId()

  if (orientation === "horizontal") {
    return (
      <div
        role="group"
        aria-label={label}
        className={cn("flex shrink-0 items-center gap-1", className)}
      >
        {children}
      </div>
    )
  }

  return (
    <div
      {...(label ? { role: "group", "aria-labelledby": labelId } : {})}
      className={cn("space-y-0.5", className)}
    >
      {label && (
        <div className="flex items-center justify-between">
          {collapsible ? (
            <button
              type="button"
              id={labelId}
              aria-controls={listId}
              onClick={() => setCollapsed((v) => !v)}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring flex min-h-6 w-full items-center justify-between rounded px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2"
              aria-expanded={!collapsed}
            >
              {label}
              <svg
                className={cn("h-3 w-3 transition-transform", collapsed && "-rotate-90")}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          ) : (
            <p id={labelId} className="text-muted-foreground px-3 py-1 text-xs font-semibold">
              {label}
            </p>
          )}
          {action && <div className="shrink-0 pr-1">{action}</div>}
        </div>
      )}
      <div id={listId} className="space-y-0.5" hidden={collapsed}>
        {!collapsed && children}
      </div>
    </div>
  )
}

// ── SidebarNav ────────────────────────────────────────────────────────────────

export interface SidebarNavProps {
  children: React.ReactNode
  /** `indicator` marks the current page with a line and `pill` fills it with the main color. */
  variant?: NavVariant
  size?: NavSize
  /** `horizontal` lays the items out in a row that scrolls when it is too long. */
  orientation?: "vertical" | "horizontal"
  /** Your router's link, such as `Link` from `next/link`. */
  linkComponent?: React.ElementType
  /** Accessible name, needed when a page has more than one. */
  label?: string
  className?: string
}

export function SidebarNav({
  children,
  variant = "default",
  size = "default",
  orientation = "vertical",
  linkComponent = "a",
  label = "Sidebar navigation",
  className,
}: SidebarNavProps) {
  const value = React.useMemo(
    () => ({ variant, size, orientation, linkComponent }),
    [variant, size, orientation, linkComponent],
  )
  return (
    <NavContext.Provider value={value}>
      <nav
        aria-label={label}
        className={cn(
          orientation === "horizontal" ? "flex items-center gap-1 overflow-x-auto" : "space-y-4",
          orientation === "horizontal" && variant === "indicator" && "border-border border-b",
          className,
        )}
      >
        {children}
      </nav>
    </NavContext.Provider>
  )
}
