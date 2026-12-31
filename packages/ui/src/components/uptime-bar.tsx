"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"

export type UptimeStatus = "up" | "degraded" | "down" | "unknown"

export interface UptimeDay {
  id: string
  label: string
  status: UptimeStatus
  /** Extra detail for the tooltip, such as "12 minutes down". */
  detail?: string
}

export interface UptimeBarProps {
  days: readonly UptimeDay[]
  onSelect?: (id: string) => void
  /** Shows the first and last day, and the percentage, under the bar. */
  showSummary?: boolean
  /** Decimal places of the percentage. */
  precision?: number
  className?: string
}

const TONES: Record<UptimeStatus, string> = {
  up: "bg-success",
  degraded: "bg-warning",
  down: "bg-destructive",
  unknown: "bg-border",
}

function uptimePercent(days: readonly UptimeDay[], precision: number): number {
  let known = 0
  let up = 0
  for (const day of days) {
    if (day.status === "unknown") continue
    known += 1
    if (day.status === "up") up += 1
  }
  if (known === 0) return 0
  const scale = 10 ** precision
  // Rounds down, so one bad day never reads as 100%.
  return Math.floor((up / known) * 100 * scale) / scale
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function UptimeBar({
  days,
  onSelect,
  showSummary = false,
  precision = 0,
  className,
}: UptimeBarProps) {
  const [active, setActive] = React.useState(0)
  const optionRefs = React.useRef<(HTMLButtonElement | null)[]>([])

  const percent = uptimePercent(days, precision)
  const tabStopIndex = days.length === 0 ? 0 : Math.min(active, days.length - 1)

  const focusOption = (index: number) => {
    optionRefs.current[index]?.focus()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (days.length === 0) return

    if (event.key === "ArrowRight") {
      event.preventDefault()
      const next = Math.min(index + 1, days.length - 1)
      if (next !== index) {
        setActive(next)
        focusOption(next)
      }
      return
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault()
      const next = Math.max(index - 1, 0)
      if (next !== index) {
        setActive(next)
        focusOption(next)
      }
      return
    }

    if (event.key === "Home") {
      event.preventDefault()
      setActive(0)
      focusOption(0)
      return
    }

    if (event.key === "End") {
      event.preventDefault()
      const last = days.length - 1
      setActive(last)
      focusOption(last)
      return
    }
  }

  const bar = (
    <div
      role="listbox"
      aria-label={`${percent}% uptime`}
      className={cn(
        "border-border bg-background inline-flex w-full max-w-md gap-0.5 rounded-md border p-1",
        showSummary ? "max-w-none" : className,
      )}
    >
      {days.map((day, index) => (
        <button
          key={day.id}
          ref={(node) => {
            optionRefs.current[index] = node
          }}
          type="button"
          role="option"
          aria-label={[day.label, day.status, day.detail].filter(Boolean).join(", ")}
          title={[day.label, day.status, day.detail].filter(Boolean).join(", ")}
          tabIndex={index === tabStopIndex ? 0 : -1}
          onFocus={() => setActive(index)}
          onClick={() => onSelect?.(day.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          className={cn(
            "h-8 min-w-0 flex-1 rounded-sm transition-opacity hover:opacity-80",
            TONES[day.status],
            focusRing,
          )}
        />
      ))}
    </div>
  )
  if (!showSummary) return bar
  return (
    <div className={cn("w-full max-w-md space-y-1.5", className)}>
      {bar}
      <div className="text-muted-foreground flex items-center justify-between text-xs">
        <span>{days[0]?.label}</span>
        <span className="text-foreground font-medium tabular-nums">{percent}% uptime</span>
        <span>{days[days.length - 1]?.label}</span>
      </div>
    </div>
  )
}
