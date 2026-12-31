"use client"

import * as React from "react"
import { Clock } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export interface TimePickerLabels {
  open: string
  hours: string
  minutes: string
  period: string
}

const DEFAULT_LABELS: TimePickerLabels = {
  open: "Choose time",
  hours: "Hours",
  minutes: "Minutes",
  period: "AM or PM",
}

export interface TimePickerProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "min" | "max" | "step" | "type"
> {
  /** 24-hour "HH:mm", or an empty string when nothing is chosen. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Earliest time, as "HH:mm". */
  min?: string
  /** Latest time, as "HH:mm". */
  max?: string
  /** Minutes between choices in the list. Any minute can still be typed. */
  minuteStep?: number
  hourCycle?: 12 | 24
  labels?: Partial<TimePickerLabels>
}

const pad = (value: number) => String(value).padStart(2, "0")

const toValue = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`

/** Minutes since midnight, or null when the value is not "HH:mm". */
function toMinutes(value: string | undefined): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value ?? "")
  if (match === null) return null
  const hours = Number(match[1])
  const minutes = Number(match[2])
  return hours < 24 && minutes < 60 ? hours * 60 + minutes : null
}

/** Reads what people type: "9:30 pm", "930p", "21.30", "14". */
function parseTime(text: string): number | null {
  const match = /^(\d{1,2})(?:[:. ]?(\d{2}))?\s*(?:([ap])\.?(?:m\.?)?)?$/i.exec(text.trim())
  if (match === null) return null
  let hours = Number(match[1])
  const minutes = Number(match[2] ?? 0)
  const period = match[3]?.toLowerCase()
  if (period !== undefined) {
    if (hours < 1 || hours > 12) return null
    hours = (hours % 12) + (period === "p" ? 12 : 0)
  }
  return hours < 24 && minutes < 60 ? hours * 60 + minutes : null
}

function formatTime(minutes: number | null, hourCycle: 12 | 24): string {
  if (minutes === null) return ""
  if (hourCycle === 24) return toValue(minutes)
  const hours = Math.floor(minutes / 60)
  return `${hours % 12 || 12}:${pad(minutes % 60)} ${hours < 12 ? "AM" : "PM"}`
}

interface TimeOption {
  value: number
  label: string
  disabled: boolean
}

interface TimeColumnProps {
  label: string
  options: TimeOption[]
  selected: number | null
  onSelect: (value: number) => void
  onDone: () => void
}

function TimeColumn({ label, options, selected, onSelect, onDone }: TimeColumnProps) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const enabled = options.filter((option) => !option.disabled)
  const current = enabled.find((option) => option.value === selected) ?? enabled[0]

  React.useLayoutEffect(() => {
    // Set scrollTop directly: scrollIntoView would also move the page.
    const list = listRef.current
    const option = list?.querySelector<HTMLElement>('[tabindex="0"]')
    if (!list || !option) return
    list.scrollTop = option.offsetTop - (list.clientHeight - option.offsetHeight) / 2
  }, [selected])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const index = enabled.findIndex((option) => option.value === current?.value)
    let next: TimeOption | undefined
    if (event.key === "ArrowDown") next = enabled[(index + 1) % enabled.length]
    else if (event.key === "ArrowUp") next = enabled[(index - 1 + enabled.length) % enabled.length]
    else if (event.key === "Home") next = enabled[0]
    else if (event.key === "End") next = enabled[enabled.length - 1]
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      if (current !== undefined) onSelect(current.value)
      if (event.key === "Enter") onDone()
      return
    } else return
    event.preventDefault()
    if (next === undefined) return
    onSelect(next.value)
    listRef.current
      ?.querySelector<HTMLElement>(`[data-value="${next.value}"]`)
      ?.focus({ preventScroll: true })
  }

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="relative max-h-56 min-w-14 flex-1 overflow-y-auto p-1 [scrollbar-width:thin]"
    >
      {options.map((option) => (
        <div
          key={option.value}
          role="option"
          data-value={option.value}
          aria-selected={option.value === selected}
          aria-disabled={option.disabled || undefined}
          tabIndex={option.disabled ? undefined : option.value === current?.value ? 0 : -1}
          onClick={() => {
            if (!option.disabled) onSelect(option.value)
          }}
          className={cn(
            "focus-visible:ring-ring flex h-9 cursor-default select-none items-center justify-center rounded-sm px-2 text-sm tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-inset",
            option.disabled && "cursor-not-allowed opacity-50",
            option.value === selected
              ? "bg-primary text-primary-foreground focus-visible:ring-primary-foreground"
              : !option.disabled && "hover:bg-accent hover:text-accent-foreground",
          )}
        >
          {option.label}
        </div>
      ))}
    </div>
  )
}

const TimePicker = React.forwardRef<HTMLInputElement, TimePickerProps>(
  (
    {
      value: valueProp,
      defaultValue = "",
      onValueChange,
      min,
      max,
      minuteStep = 5,
      hourCycle = 12,
      labels: labelsProp,
      placeholder = hourCycle === 12 ? "9:30 AM" : "09:30",
      className,
      name,
      form,
      disabled,
      readOnly,
      onBlur,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const labels = { ...DEFAULT_LABELS, ...labelsProp }
    const [internalValue, setInternalValue] = React.useState(defaultValue)
    const value = valueProp !== undefined ? valueProp : internalValue
    const [draft, setDraft] = React.useState<string | null>(null)
    const [open, setOpen] = React.useState(false)

    const minutes = toMinutes(value)
    const minMinutes = toMinutes(min) ?? 0
    const maxMinutes = toMinutes(max) ?? 24 * 60 - 1
    const clamp = (next: number) => Math.min(maxMinutes, Math.max(minMinutes, next))

    const update = (next: number | null) => {
      setDraft(null)
      const nextValue = next === null ? "" : toValue(clamp(next))
      if (nextValue === value) return
      if (valueProp === undefined) setInternalValue(nextValue)
      onValueChange?.(nextValue)
    }

    const commit = () => {
      if (draft === null) return
      if (draft.trim() === "") update(null)
      else update(parseTime(draft) ?? minutes)
    }

    const hour = minutes === null ? null : Math.floor(minutes / 60)
    const minute = minutes === null ? null : minutes % 60
    const isPm = (hour ?? Math.floor(minMinutes / 60)) >= 12
    const overlaps = (from: number, to: number) => from <= maxMinutes && to >= minMinutes

    const hourOptions: TimeOption[] = Array.from({ length: hourCycle }, (_, index) => {
      const optionHour = hourCycle === 12 ? index + (isPm ? 12 : 0) : index
      return {
        value: optionHour,
        label: hourCycle === 12 ? String(index || 12) : pad(index),
        disabled: !overlaps(optionHour * 60, optionHour * 60 + 59),
      }
    })

    const listed = Array.from(
      { length: Math.ceil(60 / Math.max(1, minuteStep)) },
      (_, index) => index * Math.max(1, minuteStep),
    )
    // Keep a typed minute such as 9:07 visible in the list.
    if (minute !== null && !listed.includes(minute)) {
      listed.push(minute)
      listed.sort((a, b) => a - b)
    }
    const baseHour = hour ?? Math.floor(minMinutes / 60)
    const minuteOptions: TimeOption[] = listed.map((option) => ({
      value: option,
      label: pad(option),
      disabled: !overlaps(baseHour * 60 + option, baseHour * 60 + option),
    }))

    const periodOptions: TimeOption[] = [
      { value: 0, label: "AM", disabled: !overlaps(0, 12 * 60 - 1) },
      { value: 1, label: "PM", disabled: !overlaps(12 * 60, 24 * 60 - 1) },
    ]

    const close = () => setOpen(false)

    return (
      <Popover
        open={open}
        onOpenChange={(next) => {
          if (next) commit()
          setOpen(next)
        }}
      >
        <div
          className={cn(
            "border-input bg-background ring-offset-background flex h-10 w-full overflow-hidden rounded-md border text-sm",
            "focus-within:ring-ring focus-within:ring-2 focus-within:ring-offset-2",
            "has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:focus-within:ring-destructive",
            className,
          )}
        >
          <input
            {...props}
            ref={ref}
            type="text"
            // Digits and signs keep their order in right-to-left pages.
            dir="ltr"
            autoComplete="off"
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            form={form}
            value={draft ?? formatTime(minutes, hourCycle)}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={(event) => {
              commit()
              onBlur?.(event)
            }}
            onKeyDown={(event) => {
              onKeyDown?.(event)
              if (event.defaultPrevented) return
              if (event.key === "Enter") commit()
              else if (event.key === "Escape" && draft !== null) setDraft(null)
              else if (event.key === "ArrowDown" && event.altKey && !disabled && !readOnly) {
                event.preventDefault()
                commit()
                setOpen(true)
              }
            }}
            className="placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent px-3 tabular-nums outline-none disabled:cursor-not-allowed disabled:opacity-50 rtl:text-right"
          />
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={labels.open}
              disabled={disabled || readOnly}
              className="text-muted-foreground enabled:hover:text-foreground focus-visible:text-foreground focus-visible:bg-accent flex w-10 shrink-0 items-center justify-center outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Clock className="size-4" aria-hidden="true" />
            </button>
          </PopoverTrigger>
          {name !== undefined && (
            <input type="hidden" name={name} form={form} disabled={disabled} value={value} />
          )}
        </div>
        <PopoverContent align="end" aria-label={labels.open} className="flex w-auto p-0">
          <TimeColumn
            label={labels.hours}
            options={hourOptions}
            selected={hour}
            onSelect={(next) => update(next * 60 + (minute ?? 0))}
            onDone={close}
          />
          <TimeColumn
            label={labels.minutes}
            options={minuteOptions}
            selected={minute}
            onSelect={(next) => update(baseHour * 60 + next)}
            onDone={close}
          />
          {hourCycle === 12 && (
            <TimeColumn
              label={labels.period}
              options={periodOptions}
              selected={minutes === null ? null : isPm ? 1 : 0}
              onSelect={(next) => update((baseHour % 12) * 60 + next * 720 + (minute ?? 0))}
              onDone={close}
            />
          )}
        </PopoverContent>
      </Popover>
    )
  },
)
TimePicker.displayName = "TimePicker"

export { TimePicker }
