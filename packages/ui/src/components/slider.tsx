"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cn } from "@aetherstack/utils"

export interface SliderMark {
  value: number
  label?: React.ReactNode
}

export interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  /** One accessible name per thumb. A range uses "minimum" and "maximum" without it. */
  thumbLabels?: readonly string[]
  /** Turns a value into the text that is shown and announced, such as "$40". */
  formatValue?: (value: number) => string
  /** Shows the value above a thumb while it is hovered, focused or dragged. */
  showValue?: boolean
  /** Points marked under a horizontal track. */
  marks?: readonly SliderMark[]
}

const THUMB_SIZE = 20

const Slider = React.forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      "aria-describedby": ariaDescribedby,
      thumbLabels,
      formatValue,
      showValue = false,
      marks,
      value,
      defaultValue,
      onValueChange,
      orientation = "horizontal",
      min = 0,
      max = 100,
      inverted = false,
      dir,
      ...props
    },
    ref,
  ) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue ?? [min])
    const values = value ?? internalValue
    const vertical = orientation === "vertical"
    const flipped = inverted !== (dir === "rtl")

    const handleValueChange = (next: number[]) => {
      setInternalValue(next)
      onValueChange?.(next)
    }

    const thumbName = (index: number) => {
      const label = thumbLabels?.[index]
      if (label) return label
      if (ariaLabel && values.length === 2) {
        return `${ariaLabel} ${index === 0 ? "minimum" : "maximum"}`
      }
      return ariaLabel
    }

    const slider = (
      <SliderPrimitive.Root
        ref={ref}
        className={cn(
          "relative flex touch-none select-none items-center",
          "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
          vertical ? "h-40 w-fit flex-col" : "w-full",
          className,
        )}
        orientation={orientation}
        min={min}
        max={max}
        inverted={inverted}
        value={values}
        onValueChange={handleValueChange}
        {...(dir !== undefined ? { dir } : {})}
        {...props}
      >
        <SliderPrimitive.Track
          className={cn(
            "bg-secondary relative grow overflow-hidden rounded-full",
            vertical ? "w-1.5" : "h-1.5 w-full",
          )}
        >
          <SliderPrimitive.Range
            className={cn("bg-primary absolute", vertical ? "w-full" : "h-full")}
          />
        </SliderPrimitive.Track>
        {/* The thumb has the slider role, so the name belongs here and not on the root. */}
        {values.map((current, index) => (
          <SliderPrimitive.Thumb
            key={index}
            aria-label={thumbName(index)}
            aria-labelledby={thumbLabels?.[index] ? undefined : ariaLabelledby}
            aria-describedby={ariaDescribedby}
            aria-valuetext={formatValue?.(current)}
            className="border-primary bg-card ring-offset-background focus-visible:ring-ring group/thumb relative block h-5 w-5 rounded-full border-2 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            {showValue && (
              <span
                aria-hidden="true"
                className={cn(
                  "bg-foreground text-background pointer-events-none absolute whitespace-nowrap rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums opacity-0 transition-opacity",
                  "group-hover/thumb:opacity-100 group-focus/thumb:opacity-100 group-active/thumb:opacity-100",
                  vertical
                    ? "left-full top-1/2 ml-2 -translate-y-1/2"
                    : "bottom-full left-1/2 mb-2 -translate-x-1/2",
                )}
              >
                {formatValue ? formatValue(current) : current}
              </span>
            )}
          </SliderPrimitive.Thumb>
        ))}
      </SliderPrimitive.Root>
    )

    if (!marks?.length || vertical) return slider

    return (
      <div className="w-full">
        {slider}
        <div aria-hidden="true" className="relative mt-2 h-6">
          {marks.map((mark) => {
            const ratio = max === min ? 0 : (mark.value - min) / (max - min)
            const position = flipped ? 1 - ratio : ratio
            return (
              <span
                key={mark.value}
                className="text-muted-foreground absolute flex -translate-x-1/2 flex-col items-center gap-0.5 text-xs tabular-nums"
                // The thumb stays inside the track, so its center moves less than the full width.
                style={{
                  left: `calc(${position * 100}% + ${(0.5 - position) * THUMB_SIZE}px)`,
                }}
              >
                <span className="bg-input h-1.5 w-px" />
                {mark.label ?? (formatValue ? formatValue(mark.value) : mark.value)}
              </span>
            )
          })}
        </div>
      </div>
    )
  },
)
Slider.displayName = "Slider"

export { Slider }
