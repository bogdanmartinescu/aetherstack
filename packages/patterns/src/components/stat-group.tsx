import * as React from "react"
import { cn } from "@aetherstack/utils"

// ── StatItem ──────────────────────────────────────────────────────────────────

export interface StatItemProps {
  label: string
  value: string | number
  /** Positive = success colour, negative = destructive colour, zero = muted */
  delta?: number
  icon?: React.ReactNode
  className?: string
}

export function StatItem({ label, value, delta, icon, className }: StatItemProps) {
  const hasDelta = delta !== undefined

  return (
    <div className={cn("border-border bg-card rounded-xl border p-5 shadow-sm", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground text-sm font-medium">{label}</p>
          <p className="text-foreground mt-1 text-2xl font-semibold tabular-nums tracking-tight">
            {value}
          </p>
          {hasDelta && (
            <p
              className={cn(
                "mt-1.5 text-xs font-medium",
                delta > 0 && "text-success",
                delta < 0 && "text-destructive",
                delta === 0 && "text-muted-foreground",
              )}
            >
              {delta > 0 ? "+" : ""}
              {delta}%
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
  className?: string
}

const colsMap: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
}

export function StatGroup({ children, cols = 3, className }: StatGroupProps) {
  return <div className={cn("grid gap-4", colsMap[cols], className)}>{children}</div>
}
