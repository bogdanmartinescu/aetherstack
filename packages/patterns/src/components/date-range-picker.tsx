"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { Button, Calendar, Popover, PopoverContent, PopoverTrigger } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

export interface DateRange {
  from?: Date
  to?: Date
}

export interface DateRangePickerProps {
  /** The selected range. Leave it out to let the picker keep its own state. */
  value?: DateRange | undefined
  /** The range selected at first when `value` is left out. */
  defaultValue?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

// Tailwind's `sm` breakpoint. Two stacked months are taller than a phone screen, so narrower
// screens get one. Hiding the second with CSS would leave it in the calendar's keyboard navigation.
const WIDE_QUERY = "(min-width: 640px)"

function subscribeToWidth(onChange: () => void) {
  const query = window.matchMedia(WIDE_QUERY)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function useIsWide() {
  return React.useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => true,
  )
}

export function DateRangePicker(props: DateRangePickerProps) {
  const {
    defaultValue,
    onValueChange,
    placeholder = "Pick a date range",
    disabled = false,
    className,
  } = props
  const showTwoMonths = useIsWide()
  const [open, setOpen] = React.useState(false)
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  // An empty controlled picker passes value={undefined}, so check for the prop itself.
  const value = "value" in props ? props.value : internalValue

  const handleSelect = (range: DateRange | undefined) => {
    setInternalValue(range)
    onValueChange?.(range)
  }

  const displayValue = React.useMemo(() => {
    if (!value?.from) return placeholder
    if (!value.to) return formatDate(value.from)
    return `${formatDate(value.from)} – ${formatDate(value.to)}`
  }, [value, placeholder])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            "border-input h-auto min-h-10 max-w-full justify-start gap-2 whitespace-normal py-2 text-start font-normal",
            !value?.from && "text-muted-foreground",
            className,
          )}
          aria-label={`${displayValue}, open date range picker`}
          aria-expanded={open}
          aria-haspopup="dialog"
        >
          <CalendarIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{displayValue}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={value as { from: Date; to: Date }}
          onSelect={(range) => handleSelect(range as DateRange | undefined)}
          {...(value?.from ? { defaultMonth: value.from } : {})}
          numberOfMonths={showTwoMonths ? 2 : 1}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
