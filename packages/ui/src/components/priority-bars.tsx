import { cn } from "@aetherstack/utils"

const LABELS = {
  none: "No priority",
  low: "Low priority",
  medium: "Medium priority",
  high: "High priority",
  urgent: "Urgent priority",
} as const

const FILLED_COUNT = {
  none: 0,
  low: 1,
  medium: 2,
  high: 3,
  urgent: 0,
} as const

export type PriorityBarsPriority = keyof typeof LABELS

export interface PriorityBarsProps {
  priority: PriorityBarsPriority
  decorative?: boolean
  /** Replaces the built-in name, for other languages. */
  label?: string
  /** Shows the name as text next to the bars. */
  showLabel?: boolean
  className?: string
}

export function PriorityBars({
  priority,
  decorative,
  label: labelProp,
  showLabel = false,
  className,
}: PriorityBarsProps) {
  const label = labelProp ?? LABELS[priority]
  const isUrgent = priority === "urgent"
  const filled = FILLED_COUNT[priority]

  const bars = (
    <span
      {...(decorative || showLabel
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": label })}
      {...(isUrgent ? { "data-urgent": "true" } : {})}
      className={cn("inline-flex items-end gap-0.5", !showLabel && className)}
    >
      {isUrgent ? (
        <span
          aria-hidden="true"
          className="bg-destructive text-destructive-foreground flex h-3.5 w-3.5 items-center justify-center rounded-sm text-[10px] font-bold leading-none"
        >
          !
        </span>
      ) : (
        (["h-2", "h-2.5", "h-3"] as const).map((height, index) => (
          <span
            key={index}
            aria-hidden="true"
            data-filled={index < filled ? "true" : "false"}
            className={cn("w-1 rounded-sm", height, index < filled ? "bg-primary" : "bg-border")}
          />
        ))
      )}
    </span>
  )
  if (!showLabel) return bars
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm", className)}>
      {bars}
      {label}
    </span>
  )
}
