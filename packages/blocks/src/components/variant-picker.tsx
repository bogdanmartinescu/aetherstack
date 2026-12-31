"use client"

import { cn } from "@aetherstack/utils"

export interface VariantPickerProps {
  name: string
  label: string
  options: readonly { value: string; label: string; disabled?: boolean }[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  required?: boolean
  className?: string
}

export function VariantPicker({
  name,
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  required,
  className,
}: VariantPickerProps) {
  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend className="text-foreground mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="min-w-0">
            <input
              type="radio"
              name={name}
              value={option.value}
              disabled={option.disabled}
              required={required}
              {...(value === undefined
                ? { defaultChecked: defaultValue === option.value }
                : { checked: value === option.value })}
              onChange={(event) => onValueChange?.(event.currentTarget.value)}
              className="peer sr-only"
            />
            <span className="border-input text-foreground hover:bg-muted peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary peer-focus-visible:ring-ring ring-offset-background peer-disabled:text-muted-foreground flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border px-3 text-sm [overflow-wrap:anywhere] peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-disabled:cursor-not-allowed peer-disabled:line-through motion-safe:transition-colors">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
