import { Skeleton } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

// ── Spinner ───────────────────────────────────────────────────────────────────

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("animate-spin", className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  )
}

// ── LoadingState ──────────────────────────────────────────────────────────────

const LOADING_SIZES = {
  sm: { root: "gap-2 py-6", spinner: "h-5 w-5", text: "text-xs" },
  default: { root: "gap-3 py-16", spinner: "h-8 w-8", text: "text-sm" },
  lg: { root: "gap-4 py-24", spinner: "h-12 w-12", text: "text-base" },
} as const

export interface LoadingStateProps {
  /**
   * `spinner` is centred and `inline` puts it beside the text. `skeleton` draws rows of text,
   * `table` rows and columns, and `cards` a grid: pick the one shaped like what is loading.
   */
  variant?: "spinner" | "inline" | "skeleton" | "table" | "cards"
  /** Number of rows, or of cards. */
  rows?: number
  /** Number of columns in the `table` variant. */
  columns?: number
  /** Size of the spinner and its text. */
  size?: keyof typeof LOADING_SIZES
  text?: string
  className?: string
}

export function LoadingState({
  variant = "spinner",
  rows = 4,
  columns = 4,
  size = "default",
  text = "Loading…",
  className,
}: LoadingStateProps) {
  if (variant === "skeleton") {
    return (
      <div
        className={cn("space-y-3 p-4", className)}
        role="status"
        aria-busy="true"
        aria-label={text}
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            {i === 0 && <Skeleton className="h-9 w-9 shrink-0 rounded-full" />}
            <div className="flex-1 space-y-2">
              <Skeleton
                className={cn("h-4", i === 0 ? "w-3/4" : i % 2 === 0 ? "w-5/6" : "w-4/5")}
              />
              {i === 0 && <Skeleton className="h-3 w-1/2" />}
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (variant === "table") {
    return (
      <div
        className={cn("border-border bg-card overflow-hidden rounded-lg border", className)}
        role="status"
        aria-busy="true"
        aria-label={text}
      >
        {Array.from({ length: rows + 1 }).map((_, row) => (
          <div
            key={row}
            className={cn(
              "border-border flex items-center gap-4 border-b px-4 py-3.5 last:border-b-0",
              row === 0 && "bg-muted/50",
            )}
          >
            {Array.from({ length: columns }).map((_, column) => (
              <div key={column} className={column === 0 ? "flex-[2]" : "flex-1"}>
                <Skeleton
                  className={cn(
                    "h-4",
                    row === 0 ? "w-1/2" : (row + column) % 2 ? "w-4/5" : "w-3/5",
                  )}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  if (variant === "cards") {
    return (
      <div
        className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}
        role="status"
        aria-busy="true"
        aria-label={text}
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="border-border bg-card space-y-3 rounded-xl border p-5">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-7 w-2/3" />
            <Skeleton className="h-3 w-5/6" />
          </div>
        ))}
      </div>
    )
  }

  const styles = LOADING_SIZES[size]

  if (variant === "inline") {
    return (
      <span
        className={cn(
          "text-muted-foreground inline-flex items-center gap-2",
          styles.text,
          className,
        )}
        role="status"
        aria-busy="true"
        aria-label={text}
      >
        <Spinner className={cn("text-primary", size === "lg" ? "h-5 w-5" : "h-4 w-4")} />
        {text}
      </span>
    )
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        styles.root,
        className,
      )}
      role="status"
      aria-busy="true"
      aria-label={text}
    >
      <Spinner className={cn("text-primary", styles.spinner)} />
      {text && <p className={cn("text-muted-foreground", styles.text)}>{text}</p>}
    </div>
  )
}
