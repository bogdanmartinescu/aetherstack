import * as React from "react"
import { cn } from "@aetherstack/utils"

// ── FilterPill ────────────────────────────────────────────────────────────────

const PILL_VARIANTS = {
  default: "border-border bg-muted text-foreground",
  outline: "border-input bg-card text-foreground",
  accent: "bg-accent text-accent-foreground border-transparent",
} as const

export interface FilterPillProps {
  label: string
  /** Shown after the label in bold, as in "Status: Active". */
  value?: string
  variant?: keyof typeof PILL_VARIANTS
  onRemove?: () => void
  className?: string
}

export function FilterPill({
  label,
  value,
  variant = "default",
  onRemove,
  className,
}: FilterPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        PILL_VARIANTS[variant],
        className,
      )}
    >
      {value === undefined ? (
        label
      ) : (
        <span>
          {label}: <span className="font-semibold">{value}</span>
        </span>
      )}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="text-muted-foreground hover:bg-muted-foreground/20 hover:text-foreground focus-visible:ring-ring -my-0.5 -mr-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2"
          aria-label={`Remove filter: ${label}${value === undefined ? "" : ` ${value}`}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  )
}

// ── FilterToolbar ─────────────────────────────────────────────────────────────

export interface ActiveFilter {
  id: string
  label: string
  value?: string
  onRemove: () => void
}

export interface FilterToolbarProps {
  activeFilters?: ActiveFilter[]
  onClearAll?: () => void
  /** Additional filter controls (dropdowns, date pickers, etc.) */
  children?: React.ReactNode
  /** Number of matches, read out when it changes. */
  resultCount?: number
  /** Look of the filter pills. */
  pillVariant?: FilterPillProps["variant"]
  className?: string
}

export function FilterToolbar({
  activeFilters = [],
  onClearAll,
  children,
  resultCount,
  pillVariant = "default",
  className,
}: FilterToolbarProps) {
  const hasFilters = activeFilters.length > 0

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {children}
      {hasFilters && (
        <>
          {children && <div className="bg-border h-4 w-px" aria-hidden="true" />}
          {activeFilters.map((f) => (
            <FilterPill
              key={f.id}
              label={f.label}
              {...(f.value !== undefined ? { value: f.value } : {})}
              variant={pillVariant}
              onRemove={f.onRemove}
            />
          ))}
          {onClearAll && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring min-h-6 rounded px-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2"
            >
              Clear all
            </button>
          )}
        </>
      )}
      {resultCount !== undefined && (
        <p className="text-muted-foreground ml-auto text-xs tabular-nums" role="status">
          {resultCount.toLocaleString("en-US")} {resultCount === 1 ? "result" : "results"}
        </p>
      )}
    </div>
  )
}

// ── TableToolbar ──────────────────────────────────────────────────────────────

export interface TableToolbarProps {
  /** Left slot — typically a search input */
  search?: React.ReactNode
  /** Middle slot — filter controls */
  filters?: React.ReactNode
  /** Right slot — action buttons (Export, Invite, etc.) */
  actions?: React.ReactNode
  /** Before the search, such as a title and a count. */
  title?: React.ReactNode
  /** Second row, such as a FilterToolbar with the active filters. */
  children?: React.ReactNode
  /** `card` frames the toolbar and `attached` joins it to the table below. */
  variant?: "plain" | "card" | "attached"
  className?: string
}

const TOOLBAR_VARIANTS = {
  plain: "py-3",
  card: "border-border bg-card rounded-lg border p-3 shadow-sm",
  attached: "border-border bg-muted/40 rounded-t-lg border border-b-0 p-3",
} as const

export function TableToolbar({
  search,
  filters,
  actions,
  title,
  children,
  variant = "plain",
  className,
}: TableToolbarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3",
        TOOLBAR_VARIANTS[variant],
        className,
      )}
    >
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {title && <div className="text-foreground mr-2 text-sm font-semibold">{title}</div>}
        {search}
        {filters}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      {children && <div className="basis-full">{children}</div>}
    </div>
  )
}
