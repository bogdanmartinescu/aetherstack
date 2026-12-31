import * as React from "react"
import { cn } from "@aetherstack/utils"

const SECTION_SIZES = {
  sm: { title: "text-sm", description: "text-xs" },
  default: { title: "text-base", description: "text-sm" },
  lg: { title: "text-xl tracking-tight", description: "text-sm" },
} as const

export interface SectionHeaderProps {
  title: string
  description?: string
  /** Optional right-aligned element (e.g. an edit button) */
  action?: React.ReactNode
  /** Before the title. */
  icon?: React.ReactNode
  /** Beside the title, such as a count or a status Badge. */
  badge?: React.ReactNode
  size?: keyof typeof SECTION_SIZES
  /** Draws a line under the header. */
  divider?: boolean
  className?: string
  /** Render `<h2>` (default) or another heading level */
  as?: "h1" | "h2" | "h3" | "h4"
}

export function SectionHeader({
  title,
  description,
  action,
  icon,
  badge,
  size = "default",
  divider = false,
  className,
  as: Heading = "h2",
}: SectionHeaderProps) {
  const styles = SECTION_SIZES[size]
  return (
    <div
      className={cn(
        "flex flex-wrap items-start justify-between gap-4",
        divider && "border-border border-b pb-3",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 gap-3">
        {icon && (
          <div className="bg-muted text-muted-foreground flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
            {icon}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Heading className={cn("text-foreground font-semibold", styles.title)}>{title}</Heading>
            {badge}
          </div>
          {description && (
            <p className={cn("text-muted-foreground mt-0.5", styles.description)}>{description}</p>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

// ── SettingsSection ───────────────────────────────────────────────────────────

export interface SettingsSectionProps {
  title: string
  description?: string
  /** Optional action rendered in the header (e.g. Save button) */
  headerAction?: React.ReactNode
  /** Optional footer content (e.g. Save / Cancel buttons) */
  footer?: React.ReactNode
  /** Text at the start of the footer, such as "Last saved 2 minutes ago". */
  footerNote?: React.ReactNode
  /** `split` puts the title in a column beside the fields on wide screens. */
  layout?: "stacked" | "split"
  /** `danger` is for actions that cannot be undone, such as deleting an account. */
  tone?: "default" | "danger"
  className?: string
  children: React.ReactNode
}

export function SettingsSection({
  title,
  description,
  headerAction,
  footer,
  footerNote,
  layout = "stacked",
  tone = "default",
  className,
  children,
}: SettingsSectionProps) {
  const danger = tone === "danger"
  const header = (
    <SectionHeader
      title={title}
      {...(description !== undefined && { description })}
      action={headerAction}
    />
  )
  const card = cn(
    "bg-card rounded-xl border shadow-sm",
    danger ? "border-destructive/50" : "border-border",
  )
  const foot = (footer || footerNote) && (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-b-xl border-t px-6 py-3",
        danger ? "border-destructive/50 bg-destructive/5" : "border-border bg-muted/30",
      )}
    >
      {footerNote && <div className="text-muted-foreground text-xs">{footerNote}</div>}
      {footer && <div className="ml-auto flex flex-wrap items-center gap-2">{footer}</div>}
    </div>
  )

  if (layout === "split") {
    return (
      <section className={cn("grid gap-x-8 gap-y-4 lg:grid-cols-3", className)}>
        {header}
        <div className={cn(card, "lg:col-span-2")}>
          <div className="px-6 py-5">{children}</div>
          {foot}
        </div>
      </section>
    )
  }

  return (
    <section className={cn(card, className)}>
      <div className={cn("border-b px-6 py-4", danger ? "border-destructive/50" : "border-border")}>
        {header}
      </div>
      <div className="px-6 py-5">{children}</div>
      {foot}
    </section>
  )
}
