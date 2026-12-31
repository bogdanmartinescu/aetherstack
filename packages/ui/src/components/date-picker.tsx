"use client"

import * as React from "react"
import { CalendarIcon, X } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Button } from "./button"
import { Calendar, type CalendarProps } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export interface DatePickerProps {
  /** The selected date. Leave it out to let the picker keep its own state. */
  value?: Date | undefined
  /** The date selected at first when `value` is left out. */
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  /** Earliest date that can be picked. */
  minDate?: Date
  /** Latest date that can be picked. */
  maxDate?: Date
  /** Returns true for a date that cannot be picked, such as a holiday. */
  isDateDisabled?: (date: Date) => boolean
  /** Text shown for the selected date. */
  formatDate?: (date: Date) => string
  /** Closes the calendar once a date is picked. */
  closeOnSelect?: boolean
  /** Shows a button that removes the date. */
  clearable?: boolean
  /** Lets people pick the month and year from lists. Needs `minDate` and `maxDate` for a useful range. */
  captionLayout?: CalendarProps["captionLayout"]
  /** Name for forms. The date is sent as `YYYY-MM-DD`. */
  name?: string
  /** Id of the button, for a `Label`. */
  id?: string
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean
}

function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${String(date.getFullYear()).padStart(4, "0")}-${month}-${day}`
}

function DatePicker(props: DatePickerProps) {
  const {
    defaultValue,
    onValueChange,
    placeholder = "Pick a date",
    disabled,
    className,
    minDate,
    maxDate,
    isDateDisabled,
    formatDate = (date) => date.toLocaleDateString(),
    closeOnSelect = true,
    clearable = false,
    captionLayout,
    name,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-describedby": ariaDescribedby,
    "aria-invalid": ariaInvalid,
  } = props
  const [open, setOpen] = React.useState(false)
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  // An empty controlled picker passes value={undefined}, so check for the prop itself.
  const value = "value" in props ? props.value : internalValue
  const text = value ? formatDate(value) : placeholder
  const showClear = clearable && value !== undefined && !disabled

  const setDate = (date: Date | undefined) => {
    setInternalValue(date)
    onValueChange?.(date)
  }

  const handleSelect = (date: Date | undefined) => {
    setDate(date)
    if (closeOnSelect) setOpen(false)
  }

  const disabledDates = [
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
    ...(isDateDisabled ? [isDateDisabled] : []),
  ]

  const picker = (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          ref={triggerRef}
          id={id}
          variant="outline"
          disabled={disabled}
          // A name alone would hide the chosen date from screen readers.
          aria-label={ariaLabel ? `${ariaLabel}, ${text}` : undefined}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid}
          className={cn(
            "border-input w-[240px] justify-start text-left font-normal",
            "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive",
            !value && "text-muted-foreground",
            clearable ? "w-full pr-10" : className,
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          <span className="truncate">{text}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={handleSelect}
          autoFocus
          disabled={disabledDates}
          {...(value ? { defaultMonth: value } : {})}
          {...(minDate ? { startMonth: minDate } : {})}
          {...(maxDate ? { endMonth: maxDate } : {})}
          {...(captionLayout ? { captionLayout } : {})}
        />
      </PopoverContent>
    </Popover>
  )

  const field = name ? (
    <input type="hidden" name={name} value={value ? toIsoDate(value) : ""} disabled={disabled} />
  ) : null

  if (!clearable) {
    return (
      <>
        {picker}
        {field}
      </>
    )
  }

  return (
    <div className={cn("relative w-[240px]", className)}>
      {picker}
      {showClear && (
        <Button
          variant="ghost"
          size="icon-xs"
          type="button"
          aria-label="Clear date"
          className="text-muted-foreground absolute right-1 top-1/2 -translate-y-1/2 motion-safe:[&:not(:disabled):not([aria-disabled=true])]:active:scale-100"
          onClick={() => {
            setDate(undefined)
            // This button goes away, so keep the keyboard on the field.
            triggerRef.current?.focus()
          }}
        >
          <X aria-hidden="true" />
        </Button>
      )}
      {field}
    </div>
  )
}
DatePicker.displayName = "DatePicker"

export { DatePicker }
