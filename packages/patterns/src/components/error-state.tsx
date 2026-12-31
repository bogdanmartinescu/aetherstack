import * as React from "react"
import { cn } from "@aetherstack/utils"

const ERROR_VARIANTS = {
  card: "border-destructive/30 bg-destructive/5 flex-col items-center justify-center rounded-xl border text-center",
  plain: "flex-col items-center justify-center text-center",
  inline: "border-destructive/30 bg-destructive/5 items-start gap-3 rounded-lg border text-left",
} as const

const ERROR_SIZES = {
  sm: { root: "px-4 py-6", icon: "mb-3 h-9 w-9 [&_svg]:h-4 [&_svg]:w-4", title: "text-sm" },
  default: { root: "px-6 py-12", icon: "mb-4 h-12 w-12", title: "text-base" },
  lg: { root: "px-8 py-20", icon: "mb-5 h-16 w-16 [&_svg]:h-7 [&_svg]:w-7", title: "text-xl" },
} as const

export interface ErrorStateProps {
  title?: string
  description?: string
  /** Primary CTA — typically a retry Button */
  action?: React.ReactNode
  secondaryAction?: React.ReactNode
  /** Replaces the default icon. */
  icon?: React.ReactNode
  /** Technical text, such as a request id or a stack trace, folded away under a "Details" toggle. */
  details?: React.ReactNode
  detailsLabel?: string
  /** `plain` has no frame. `inline` is a row, for one failed part of a page. */
  variant?: keyof typeof ERROR_VARIANTS
  /** Has no effect on the `inline` variant. */
  size?: keyof typeof ERROR_SIZES
  /** Heading level of the title. */
  as?: "h1" | "h2" | "h3" | "h4"
  className?: string
}

function ErrorIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  )
}

export function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again.",
  action,
  secondaryAction,
  icon,
  details,
  detailsLabel = "Details",
  variant = "card",
  size = "default",
  as: Heading = "h3",
  className,
}: ErrorStateProps) {
  const inline = variant === "inline"
  const styles = ERROR_SIZES[size]
  const actions = (action || secondaryAction) && (
    <div
      className={cn("flex flex-wrap items-center gap-2", inline ? "mt-3" : "mt-5 justify-center")}
    >
      {action}
      {secondaryAction}
    </div>
  )
  const extra = details && (
    <details className={cn("w-full", inline ? "mt-3" : "mt-5 max-w-md")}>
      <summary
        className={cn(
          "text-muted-foreground hover:text-foreground focus-visible:ring-ring w-fit cursor-pointer rounded text-xs font-medium focus-visible:outline-none focus-visible:ring-2",
          !inline && "mx-auto",
        )}
      >
        {detailsLabel}
      </summary>
      <div className="border-border bg-card text-muted-foreground mt-2 max-h-40 overflow-auto whitespace-pre-wrap break-words rounded-md border p-3 text-left font-mono text-xs">
        {details}
      </div>
    </details>
  )
  return (
    <div
      className={cn("flex", ERROR_VARIANTS[variant], inline ? "p-4" : styles.root, className)}
      role="alert"
    >
      <div
        className={cn(
          "text-destructive flex shrink-0 items-center justify-center",
          inline
            ? "mt-0.5 [&_svg]:h-[18px] [&_svg]:w-[18px]"
            : cn("bg-destructive/10 rounded-full", styles.icon),
        )}
      >
        {icon ?? <ErrorIcon />}
      </div>
      <div className={cn("min-w-0", inline ? "flex-1" : "contents")}>
        <Heading
          className={cn(
            "text-foreground text-balance font-semibold",
            inline ? "text-sm" : styles.title,
          )}
        >
          {title}
        </Heading>
        {description && (
          <p
            className={cn(
              "text-muted-foreground text-pretty text-sm",
              inline ? "mt-0.5" : "mt-1 max-w-sm",
            )}
          >
            {description}
          </p>
        )}
        {actions}
        {extra}
      </div>
    </div>
  )
}
