import { cn } from "@aetherstack/utils"

const LABELS = {
  idle: "Idle",
  busy: "Busy",
  blocked: "Blocked",
  failed: "Failed",
  finished: "Finished",
} as const

const TONES = {
  idle: "bg-muted-foreground",
  busy: "bg-primary",
  blocked: "bg-warning",
  failed: "bg-destructive",
  finished: "bg-success",
} as const

export type StatusDotStatus = keyof typeof LABELS

export interface StatusDotProps {
  status: StatusDotStatus
  label?: string
  pulse?: boolean
  size?: "sm" | "default" | "lg"
  /** Shows the label as text next to the dot. */
  showLabel?: boolean
  className?: string
}

const SIZES = { sm: "h-1.5 w-1.5", default: "h-2 w-2", lg: "h-3 w-3" } as const

export function StatusDot({
  status,
  label,
  pulse,
  size = "default",
  showLabel = false,
  className,
}: StatusDotProps) {
  const text = label ?? LABELS[status]
  const shouldPulse = pulse ?? status === "busy"
  const dot = (
    <span
      aria-hidden="true"
      className={cn(
        "shrink-0 rounded-full",
        SIZES[size],
        TONES[status],
        shouldPulse && "motion-safe:animate-pulse",
      )}
    />
  )
  if (showLabel) {
    return (
      <span className={cn("text-foreground inline-flex items-center gap-2 text-sm", className)}>
        {dot}
        {text}
      </span>
    )
  }
  return (
    <span role="img" aria-label={text} className={cn("inline-flex", className)}>
      {dot}
    </span>
  )
}
