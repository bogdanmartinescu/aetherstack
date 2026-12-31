import * as React from "react"
import { cn } from "@aetherstack/utils"

// ── Breadcrumb ────────────────────────────────────────────────────────────────

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-2", className)}>
      <ol className="text-muted-foreground flex flex-wrap items-center gap-x-1.5 text-sm">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <React.Fragment key={i}>
              <li>
                {item.href && !isLast ? (
                  <a href={item.href} className="hover:text-foreground transition-colors">
                    {item.label}
                  </a>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn(isLast && "text-foreground font-medium")}
                  >
                    {item.label}
                  </span>
                )}
              </li>
              {!isLast && (
                <li aria-hidden="true" className="select-none">
                  /
                </li>
              )}
            </React.Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

// ── PageHeader ─────────────────────────────────────────────────────────────────

const HEADER_SIZES = {
  sm: { root: "mb-4", title: "text-xl", description: "text-sm" },
  default: { root: "mb-6", title: "text-2xl", description: "text-sm" },
  lg: { root: "mb-8", title: "text-3xl sm:text-4xl", description: "text-base" },
} as const

export interface PageHeaderProps {
  title: string
  description?: string
  breadcrumb?: BreadcrumbItem[]
  /** Right-aligned slot for primary actions (buttons, menus, etc.) */
  actions?: React.ReactNode
  /** Beside the title, such as a status Badge. */
  badge?: React.ReactNode
  /** Before the title, such as an icon or an Avatar. */
  icon?: React.ReactNode
  /** Small facts under the description, such as an owner or a date. */
  meta?: React.ReactNode
  size?: keyof typeof HEADER_SIZES
  align?: "start" | "center"
  /** Draws a line under the header. Tabs passed as children sit on it. */
  divider?: boolean
  /** Full width row under the title, such as tabs or filters. */
  children?: React.ReactNode
  className?: string
}

export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  badge,
  icon,
  meta,
  size = "default",
  align = "start",
  divider = false,
  children,
  className,
}: PageHeaderProps) {
  const styles = HEADER_SIZES[size]
  const centered = align === "center"
  return (
    <div
      className={cn(
        styles.root,
        divider && "border-border border-b",
        divider && !children && "pb-5",
        centered && "text-center",
        className,
      )}
    >
      {breadcrumb && breadcrumb.length > 0 && (
        <Breadcrumb items={breadcrumb} className={cn(centered && "flex justify-center")} />
      )}
      <div
        className={cn(
          "flex gap-4",
          centered ? "flex-col items-center" : "flex-wrap items-start justify-between",
        )}
      >
        <div className={cn("flex min-w-0 flex-1 gap-4", centered && "flex-col items-center")}>
          {icon && <div className="shrink-0">{icon}</div>}
          <div className="min-w-0 flex-1">
            <div
              className={cn(
                "flex flex-wrap items-center gap-x-3 gap-y-1",
                centered && "justify-center",
              )}
            >
              <h1
                className={cn(
                  "text-foreground text-balance font-semibold tracking-tight",
                  styles.title,
                )}
              >
                {title}
              </h1>
              {badge}
            </div>
            {description && (
              <p className={cn("text-muted-foreground mt-1 text-pretty", styles.description)}>
                {description}
              </p>
            )}
            {meta && (
              <div
                className={cn(
                  "text-muted-foreground mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm",
                  centered && "justify-center",
                )}
              >
                {meta}
              </div>
            )}
          </div>
        </div>
        {actions && (
          <div
            className={cn(
              "flex shrink-0 flex-wrap items-center gap-2",
              centered && "justify-center",
            )}
          >
            {actions}
          </div>
        )}
      </div>
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}
