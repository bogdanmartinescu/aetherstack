import * as React from "react"
import { cn } from "@aetherstack/utils"

const EMPTY_VARIANTS = {
  dashed: "border-input/60 bg-muted/30 rounded-xl border border-dashed",
  card: "border-border bg-card rounded-xl border shadow-sm",
  plain: "",
} as const

const EMPTY_SIZES = {
  sm: { root: "px-4 py-8", icon: "mb-3 h-9 w-9", title: "text-sm", text: "mb-4 text-xs" },
  default: { root: "px-6 py-16", icon: "mb-4 h-12 w-12", title: "text-base", text: "mb-5 text-sm" },
  lg: {
    root: "px-8 py-24",
    icon: "mb-5 h-16 w-16 [&_svg]:h-7 [&_svg]:w-7",
    title: "text-xl",
    text: "mb-6 text-base",
  },
} as const

export interface EmptyStateProps {
  /** Icon element — recommended size: h-5 w-5 */
  icon?: React.ReactNode
  title: string
  description?: string
  /** Primary CTA — typically a Button */
  action?: React.ReactNode
  /** Secondary CTA */
  secondaryAction?: React.ReactNode
  /** `plain` has no frame of its own, for use inside a card or a table. */
  variant?: keyof typeof EMPTY_VARIANTS
  size?: keyof typeof EMPTY_SIZES
  align?: "center" | "start"
  /** Heading level of the title. */
  as?: "h1" | "h2" | "h3" | "h4"
  /** Extra content under the actions, such as links to templates. */
  children?: React.ReactNode
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  variant = "dashed",
  size = "default",
  align = "center",
  as: Heading = "h3",
  children,
  className,
}: EmptyStateProps) {
  const styles = EMPTY_SIZES[size]
  const centered = align === "center"
  const hasMore = Boolean(action || secondaryAction || children)
  return (
    <div
      className={cn(
        "flex flex-col justify-center",
        centered ? "items-center text-center" : "items-start text-left",
        EMPTY_VARIANTS[variant],
        styles.root,
        className,
      )}
    >
      {icon && (
        <div
          className={cn(
            "bg-muted text-muted-foreground flex items-center justify-center rounded-full",
            styles.icon,
          )}
        >
          {icon}
        </div>
      )}
      <Heading className={cn("text-foreground text-balance font-semibold", styles.title)}>
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "text-muted-foreground mt-1 max-w-sm text-pretty",
            styles.text,
            !hasMore && "mb-0",
          )}
        >
          {description}
        </p>
      )}
      {(action || secondaryAction) && (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2",
            centered && "justify-center",
            !description && "mt-4",
          )}
        >
          {action}
          {secondaryAction}
        </div>
      )}
      {children && <div className="mt-6 w-full">{children}</div>}
    </div>
  )
}
