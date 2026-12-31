"use client"

import { cn } from "@aetherstack/utils"

export interface TimelineScrubberProps {
  label: string
  min: number
  max: number
  step?: number
  value: number
  onValueChange: (value: number) => void
  /** Runs once when the person lets go, for work that is slow to repeat. */
  onValueCommit?: (value: number) => void
  /** Turns the value into text, such as `1:05`. Screen readers use it too. */
  formatValue?: (value: number) => string
  /** Shows the end of the range on the right. */
  showMax?: boolean
  disabled?: boolean
  className?: string
}

export function TimelineScrubber({
  label,
  min,
  max,
  step,
  value,
  onValueChange,
  onValueCommit,
  formatValue = String,
  showMax = false,
  disabled = false,
  className,
}: TimelineScrubberProps) {
  const stepValue = step ?? 1
  const commit = (event: { currentTarget: HTMLInputElement }) =>
    onValueCommit?.(Number(event.currentTarget.value))

  return (
    <div className={cn(disabled && "opacity-50", className)}>
      <div className="text-muted-foreground flex items-center justify-between text-sm font-medium tabular-nums">
        <span>{formatValue(value)}</span>
        {showMax ? <span>{formatValue(max)}</span> : null}
      </div>
      <input
        type="range"
        role="slider"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={formatValue(value)}
        min={min}
        max={max}
        step={stepValue}
        value={value}
        disabled={disabled}
        onChange={(event) => onValueChange(Number(event.target.value))}
        onPointerUp={commit}
        onKeyUp={commit}
        className="accent-primary focus-visible:ring-ring h-6 w-full cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed"
      />
    </div>
  )
}
