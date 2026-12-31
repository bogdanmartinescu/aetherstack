"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@aetherstack/utils"

export interface TagProps {
  label: string
  onRemove?: () => void
  variant?: TagVariant
  /** Shown before the label. */
  icon?: React.ReactNode
  /** Dims the tag and switches the remove button off. */
  disabled?: boolean
  className?: string
}

export type TagVariant = "default" | "primary" | "success" | "warning" | "info" | "destructive"

const TAG_VARIANT: Record<TagVariant, string> = {
  default: "",
  primary: "border-primary/30 bg-primary/10 text-primary",
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  info: "border-info/30 bg-info/10 text-info",
  destructive: "border-destructive/30 bg-destructive/10 text-destructive",
}

const chipClass =
  "inline-flex items-center gap-1 rounded-md border border-border bg-muted px-2 py-0.5 text-xs font-medium"

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function Tag({
  label,
  onRemove,
  variant = "default",
  icon,
  disabled = false,
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        chipClass,
        TAG_VARIANT[variant],
        "[&_svg]:h-3 [&_svg]:w-3 [&_svg]:shrink-0",
        disabled && "opacity-50",
        className,
      )}
    >
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      {label}
      {onRemove ? (
        <button
          type="button"
          aria-label={`Remove ${label}`}
          onClick={onRemove}
          disabled={disabled}
          className={cn(
            "hover:bg-accent hover:text-accent-foreground -mr-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors disabled:pointer-events-none",
            focusRing,
          )}
        >
          <X className="h-3 w-3" aria-hidden />
        </button>
      ) : null}
    </span>
  )
}

export interface TagItem {
  id: string
  label: string
  disabled?: boolean
}

export interface TagGroupProps {
  label: string
  items: readonly TagItem[]
  selection?: "single" | "multiple"
  value?: readonly string[]
  /** The tags selected at first when `value` is left out. */
  defaultValue?: readonly string[]
  onValueChange?: (value: string[]) => void
  className?: string
}

export function TagGroup({
  label,
  items,
  selection,
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  className,
}: TagGroupProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const value = controlledValue ?? internalValue
  const [active, setActive] = React.useState(0)
  const moved = React.useRef(false)
  const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([])

  const tabStopIndex = items.length === 0 ? 0 : Math.min(active, items.length - 1)

  React.useEffect(() => {
    if (!moved.current) return
    buttonRefs.current[tabStopIndex]?.focus()
    moved.current = false
  }, [tabStopIndex])

  const moveActive = React.useCallback(
    (next: number) => {
      if (items.length === 0) return
      setActive(next)
      moved.current = true
    },
    [items.length],
  )

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (items.length === 0) return
    if (event.key === "ArrowRight") {
      event.preventDefault()
      moveActive((index + 1) % items.length)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      moveActive((index - 1 + items.length) % items.length)
    } else if (event.key === "Home") {
      event.preventDefault()
      moveActive(0)
    } else if (event.key === "End") {
      event.preventDefault()
      moveActive(items.length - 1)
    }
  }

  const handleItemClick = (id: string) => {
    if (selection === undefined) return
    const next =
      selection === "single"
        ? [id]
        : value.includes(id)
          ? value.filter((itemId) => itemId !== id)
          : [...value, id]
    setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <div role="group" aria-label={label} className={cn("inline-flex flex-wrap gap-1", className)}>
      {items.map((item, index) => (
        <button
          key={item.id}
          ref={(node) => {
            buttonRefs.current[index] = node
          }}
          type="button"
          tabIndex={index === tabStopIndex ? 0 : -1}
          aria-pressed={value.includes(item.id)}
          onFocus={() => setActive(index)}
          aria-disabled={item.disabled || undefined}
          onClick={() => {
            if (!item.disabled) handleItemClick(item.id)
          }}
          onKeyDown={(event) => handleKeyDown(event, index)}
          className={cn(
            chipClass,
            "hover:border-input aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-accent-foreground min-h-7 px-2.5 transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
            focusRing,
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
