"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"
import { Button } from "./button"
import { Label } from "./label"
import { RadioGroup, RadioGroupItem } from "./radio-group"

export interface TimeSlot {
  id: string
  label: string
  disabled?: boolean
}

export interface TimeSlotsProps {
  timeZoneLabel: string
  slots: readonly TimeSlot[]
  value?: string
  /** The slot selected at first when `value` is left out. */
  defaultValue?: string
  onValueChange?: (id: string) => void
  onConfirm?: (id: string) => void
  confirmLabel?: string
  /** Name of the list for screen readers. */
  label?: string
  /** Shown when there are no slots. */
  emptyMessage?: React.ReactNode
  className?: string
}

export function TimeSlots({
  timeZoneLabel,
  slots,
  value,
  defaultValue,
  onValueChange,
  onConfirm,
  confirmLabel = "Confirm",
  label = "Times",
  emptyMessage = "No times available",
  className,
}: TimeSlotsProps) {
  const id = React.useId()
  const [internal, setInternal] = React.useState(defaultValue)

  const resolvedValue = value !== undefined ? value : (internal ?? "")
  const confirmDisabled = resolvedValue === ""

  const handleValueChange = React.useCallback(
    (next: string) => {
      if (value === undefined) {
        setInternal(next)
      }
      onValueChange?.(next)
    },
    [onValueChange, value],
  )

  const handleConfirm = React.useCallback(() => {
    if (resolvedValue === "" || onConfirm === undefined) return
    onConfirm(resolvedValue)
  }, [onConfirm, resolvedValue])

  return (
    <div {...(className !== undefined ? { className } : {})}>
      <p className="text-muted-foreground text-sm">{timeZoneLabel}</p>
      {slots.length === 0 && <p className="mt-3 text-sm">{emptyMessage}</p>}
      <RadioGroup
        aria-label={label}
        className="mt-3"
        value={resolvedValue}
        onValueChange={handleValueChange}
      >
        {slots.map((slot) => (
          <div key={slot.id} className="flex items-center gap-2">
            <RadioGroupItem
              id={`${id}-${slot.id}`}
              value={slot.id}
              {...(slot.disabled === true ? { disabled: true } : {})}
            />
            <Label
              htmlFor={`${id}-${slot.id}`}
              className={cn(slot.disabled === true && "cursor-not-allowed opacity-50")}
            >
              {slot.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
      <Button type="button" className="mt-4" disabled={confirmDisabled} onClick={handleConfirm}>
        {confirmLabel}
      </Button>
    </div>
  )
}
