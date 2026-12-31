"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Button } from "./button"
import { Calendar } from "./calendar"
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
}

function DatePicker(props: DatePickerProps) {
  const { defaultValue, onValueChange, placeholder = "Pick a date", disabled, className } = props
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  // An empty controlled picker passes value={undefined}, so check for the prop itself.
  const value = "value" in props ? props.value : internalValue

  const handleSelect = (date: Date | undefined) => {
    setInternalValue(date)
    onValueChange?.(date)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            "border-input w-[240px] justify-start text-left font-normal",
            !value && "text-muted-foreground",
            className,
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? value.toLocaleDateString() : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={handleSelect}
          {...(value ? { defaultMonth: value } : {})}
        />
      </PopoverContent>
    </Popover>
  )
}
DatePicker.displayName = "DatePicker"

export { DatePicker }
