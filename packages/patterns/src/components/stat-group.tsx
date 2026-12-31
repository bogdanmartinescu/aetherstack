import * as React from "react"
import { cn } from "@aetherstack/utils"

// ── StatItem ──────────────────────────────────────────────────────────────────

export interface StatItemProps {
  label: string
  value: string | number
  /** Positive = success colour, negative = destructive colour, zero = muted */
  delta?: number
  /** What the change is compared with, e.g. "vs last week" */
  deltaLabel?: string
  /** Which direction is good news. Set `down` for costs, churn or response time. */
  goodDelta?: "up" | "down"
  /** Short line under the value. */
  description?: string
  icon?: React.ReactNode
  className?: string
}

// The group sets the look through a data attribute, so both parts stay server components.
export function StatItem({
  label,
  value,
  delta,
  deltaLabel,
  goodDelta = "up",
  description,
  icon,
  className,
}: StatItemProps) {
  const hasDelta = delta !== undefined
  const isGood = hasDelta && delta !== 0 && delta > 0 === (goodDelta === "up")

  return (
    <div
      className={cn(
        "border-border bg-card rounded-xl border p-5 shadow-sm",
        "group-data-[variant=joined]/stats:rounded-none group-data-[variant=joined]/stats:border-0 group-data-[variant=joined]/stats:shadow-none",
        "group-data-[variant=plain]/stats:rounded-none group-data-[variant=plain]/stats:border-0 group-data-[variant=plain]/stats:bg-transparent group-data-[variant=plain]/stats:p-0 group-data-[variant=plain]/stats:shadow-none",
        "group-data-[align=center]/stats:text-center",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground text-sm font-medium">{label}</p>
          <p className="text-foreground mt-1 text-2xl font-semibold tabular-nums tracking-tight group-data-[size=lg]/stats:text-4xl group-data-[size=sm]/stats:text-xl">
            {value}
          </p>
          {description && <p className="text-muted-foreground mt-0.5 text-xs">{description}</p>}
          {hasDelta && (
            <p className="text-muted-foreground mt-1.5 text-xs">
              <span
                className={cn(
                  "font-medium tabular-nums",
                  delta !== 0 && (isGood ? "text-success" : "text-destructive"),
                )}
              >
                {delta > 0 ? "+" : ""}
                {delta}%
              </span>
              {deltaLabel && <> {deltaLabel}</>}
            </p>
          )}
        </div>
        {icon && (
          <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

// ── StatGroup ─────────────────────────────────────────────────────────────────

export interface StatGroupProps {
  children: React.ReactNode
  cols?: 2 | 3 | 4
  /** `joined` puts the numbers in one card with lines between them. `plain` has no frame. */
  variant?: "cards" | "joined" | "plain"
  /** Size of the numbers. */
  size?: "sm" | "default" | "lg"
  align?: "start" | "center"
  className?: string
}

const colsMap: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
}

const GROUP_VARIANTS = {
  cards: "gap-4",
  // The gap shows the border colour behind the cells, so the lines survive any number of rows.
  joined: "border-border bg-border gap-px overflow-hidden rounded-xl border shadow-sm",
  plain: "gap-x-8 gap-y-6",
} as const

export function StatGroup({
  children,
  cols = 3,
  variant = "cards",
  size = "default",
  align = "start",
  className,
}: StatGroupProps) {
  return (
    <div
      data-variant={variant}
      data-size={size}
      data-align={align}
      className={cn("group/stats grid", GROUP_VARIANTS[variant], colsMap[cols], className)}
    >
      {children}
    </div>
  )
}
