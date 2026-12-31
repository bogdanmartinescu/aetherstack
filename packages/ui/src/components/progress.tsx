"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cn } from "@aetherstack/utils"

const TONES = {
  default: { bar: "bg-primary", ring: "stroke-primary" },
  success: { bar: "bg-success", ring: "stroke-success" },
  warning: { bar: "bg-warning", ring: "stroke-warning" },
  destructive: { bar: "bg-destructive", ring: "stroke-destructive" },
  info: { bar: "bg-info", ring: "stroke-info" },
} as const

const BAR_SIZES = { sm: "h-1", default: "h-2", lg: "h-3" } as const

export type ProgressVariant = keyof typeof TONES

export interface ProgressProps extends React.ComponentPropsWithoutRef<
  typeof ProgressPrimitive.Root
> {
  indicatorClassName?: string
  variant?: ProgressVariant
  size?: keyof typeof BAR_SIZES
  /** Pass `null` as `value` with this when the length of the work is not known. */
  indeterminate?: boolean
  /** Shows the percentage after the bar. */
  showValue?: boolean
}

const Progress = React.forwardRef<React.ElementRef<typeof ProgressPrimitive.Root>, ProgressProps>(
  (
    {
      className,
      indicatorClassName,
      value,
      max = 100,
      variant = "default",
      size = "default",
      indeterminate = false,
      showValue = false,
      ...props
    },
    ref,
  ) => {
    const safeMax = max > 0 ? max : 100
    const clamped = value == null || indeterminate ? null : Math.min(Math.max(value, 0), safeMax)
    const percent = clamped == null ? 0 : (clamped / safeMax) * 100

    const bar = (
      <ProgressPrimitive.Root
        ref={ref}
        value={clamped}
        max={safeMax}
        className={cn(
          "bg-secondary relative w-full overflow-hidden rounded-full",
          BAR_SIZES[size],
          showValue && "flex-1",
          className,
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className={cn(
            "h-full",
            TONES[variant].bar,
            indeterminate
              ? "animate-button-sweep w-1/2 rounded-full motion-reduce:w-full motion-reduce:animate-pulse"
              : "w-full flex-1 transition-transform duration-300 ease-out motion-reduce:transition-none",
            indicatorClassName,
          )}
          {...(indeterminate ? {} : { style: { transform: `translateX(-${100 - percent}%)` } })}
        />
      </ProgressPrimitive.Root>
    )

    if (!showValue) return bar
    return (
      <div className="flex w-full items-center gap-3">
        {bar}
        <span
          aria-hidden="true"
          className="text-muted-foreground w-9 shrink-0 text-right text-xs font-medium tabular-nums"
        >
          {clamped == null ? "" : `${Math.round(percent)}%`}
        </span>
      </div>
    )
  },
)
Progress.displayName = "Progress"

const RING_SIZES = {
  sm: "h-6 w-6",
  default: "h-10 w-10",
  lg: "h-16 w-16",
  xl: "h-24 w-24",
} as const

const RING_TEXT = { sm: "hidden", default: "text-[10px]", lg: "text-sm", xl: "text-xl" } as const

export interface ProgressRingProps {
  value?: number
  max?: number
  indeterminate?: boolean
  "aria-label": string
  className?: string
  variant?: ProgressVariant
  size?: keyof typeof RING_SIZES
  /** Shows the percentage in the middle. Too small to read at `sm`. */
  showValue?: boolean
  /** Shown in the middle instead of the percentage. */
  children?: React.ReactNode
}

const RING_RADIUS = 15.9155
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function ProgressRing({
  value,
  max,
  indeterminate,
  "aria-label": ariaLabel,
  className,
  variant = "default",
  size = "default",
  showValue = false,
  children,
}: ProgressRingProps) {
  const safeMax = max == null || max <= 0 ? 100 : max
  const clamped =
    indeterminate || typeof value !== "number" ? null : Math.min(Math.max(value, 0), safeMax)
  const percent = clamped == null ? 0 : (clamped / safeMax) * 100
  const dashOffset = RING_CIRCUMFERENCE - (percent / 100) * RING_CIRCUMFERENCE
  const center = children ?? (showValue && clamped != null ? `${Math.round(percent)}%` : null)

  const ring = (
    <svg
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      {...(clamped != null ? { "aria-valuenow": clamped } : {})}
      viewBox="0 0 36 36"
      className={cn(
        RING_SIZES[size],
        indeterminate && "motion-safe:animate-spin",
        center == null && className,
      )}
    >
      <circle className="stroke-muted fill-none" cx="18" cy="18" r={RING_RADIUS} strokeWidth="3" />
      <circle
        className={cn(
          "fill-none transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none",
          TONES[variant].ring,
        )}
        cx="18"
        cy="18"
        r={RING_RADIUS}
        strokeWidth="3"
        // A round cap would draw a dot at 0%.
        strokeLinecap={percent === 0 && !indeterminate ? "butt" : "round"}
        strokeDasharray={
          indeterminate
            ? `${RING_CIRCUMFERENCE * 0.25} ${RING_CIRCUMFERENCE}`
            : String(RING_CIRCUMFERENCE)
        }
        strokeDashoffset={indeterminate ? 0 : dashOffset}
        transform="rotate(-90 18 18)"
      />
    </svg>
  )

  if (center == null) return ring
  return (
    <span className={cn("relative inline-flex", className)}>
      {ring}
      <span
        className={cn(
          "text-foreground absolute inset-0 flex items-center justify-center font-semibold tabular-nums",
          RING_TEXT[size],
        )}
        {...(children == null ? { "aria-hidden": true } : {})}
      >
        {center}
      </span>
    </span>
  )
}

export { Progress, ProgressRing }
