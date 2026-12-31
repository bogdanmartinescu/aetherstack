"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"
import { RadioGroup, RadioGroupItem } from "./radio-group"

export interface SegmentedOption {
  value: string
  label: string
  /** Shown before the label. */
  icon?: React.ReactNode
  disabled?: boolean
}

export interface SegmentedControlProps {
  options: readonly SegmentedOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  "aria-label": string
  size?: "sm" | "default" | "lg"
  /** Stretches the control to the width of its container. */
  fullWidth?: boolean
  /** Disables every option. */
  disabled?: boolean
  className?: string
}

const SEGMENT_SIZE = {
  sm: "h-7 px-2.5 text-xs",
  default: "h-8 px-3 text-sm",
  lg: "h-9 px-4 text-sm",
} as const

function enabledIndexAt(
  options: readonly SegmentedOption[],
  fromIndex: number,
  direction: 1 | -1,
): number | null {
  if (options.length === 0) return null
  let index = fromIndex
  for (let step = 0; step < options.length; step += 1) {
    index = (index + direction + options.length) % options.length
    const option = options[index]
    if (option && !option.disabled) return index
  }
  return null
}

export function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  size = "default",
  fullWidth = false,
  disabled = false,
  className,
  "aria-label": ariaLabel,
}: SegmentedControlProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)

  const resolvedValue = value !== undefined ? value : (internalValue ?? defaultValue)
  const resolvedIndex =
    resolvedValue !== undefined ? options.findIndex((option) => option.value === resolvedValue) : -1
  const showThumb = resolvedValue === undefined || resolvedIndex >= 0
  const thumbIndex = resolvedValue === undefined ? 0 : resolvedIndex
  const count = options.length

  const handleValueChange = React.useCallback(
    (next: string) => {
      if (value === undefined) {
        setInternalValue(next)
      }
      onValueChange?.(next)
    },
    [onValueChange, value],
  )

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || onValueChange === undefined) return
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return

    if (resolvedValue === undefined) return

    const currentIndex = options.findIndex((option) => option.value === resolvedValue)
    if (currentIndex < 0) return

    const direction = event.key === "ArrowRight" ? 1 : -1
    const nextIndex = enabledIndexAt(options, currentIndex, direction)
    if (nextIndex === null) return

    const nextOption = options[nextIndex]
    if (!nextOption) return

    event.preventDefault()
    handleValueChange(nextOption.value)
  }

  const radioValueChange =
    value === undefined || onValueChange !== undefined ? handleValueChange : undefined

  return (
    <RadioGroup
      aria-label={ariaLabel}
      className={cn(
        "bg-muted relative gap-0 rounded-lg p-1",
        fullWidth ? "grid w-full" : "inline-grid",
        disabled && "opacity-50",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      {...(resolvedValue !== undefined ? { value: resolvedValue } : {})}
      {...(radioValueChange !== undefined ? { onValueChange: radioValueChange } : {})}
    >
      {showThumb ? (
        <span
          data-testid="segment-thumb"
          data-index={String(thumbIndex)}
          aria-hidden="true"
          className={cn(
            "bg-card pointer-events-none absolute inset-y-1 left-1 rounded-md shadow-sm",
            "motion-safe:transition-transform",
          )}
          style={{
            width: `calc((100% - 0.5rem) / ${count})`,
            transform: `translateX(calc(${thumbIndex} * 100%))`,
          }}
        />
      ) : null}
      {options.map((option) => (
        <RadioGroupItem
          key={option.value}
          value={option.value}
          className={cn(
            "relative z-10 aspect-auto w-auto rounded-md border-0 bg-transparent after:hidden",
            "text-muted-foreground hover:text-foreground font-medium shadow-none",
            "[&_svg]:size-4 [&_svg]:shrink-0",
            SEGMENT_SIZE[size],
            disabled && "disabled:opacity-100",
            "data-[state=checked]:text-foreground data-[state=checked]:bg-transparent",
            "[&>span[data-state]]:hidden",
          )}
          {...(option.disabled === true ? { disabled: true } : {})}
        >
          {option.icon ? (
            <span className="inline-flex items-center justify-center gap-2">
              <span aria-hidden="true">{option.icon}</span>
              {option.label}
            </span>
          ) : (
            option.label
          )}
        </RadioGroupItem>
      ))}
    </RadioGroup>
  )
}
