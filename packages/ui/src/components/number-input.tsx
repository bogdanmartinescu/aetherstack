"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"
import { cn } from "@aetherstack/utils"

export interface NumberInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "min" | "max" | "step" | "type"
> {
  /** The number, or null when the field is empty. */
  value?: number | null
  defaultValue?: number | null
  /** Called when a typed value is committed (Enter or blur) and on every step. */
  onValueChange?: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  /** Step for Page Up and Page Down. Defaults to ten steps. */
  largeStep?: number
  /** Decimal, percent and currency styles are supported; compact notation is not. */
  formatOptions?: Intl.NumberFormatOptions
  /** Fixed by default so that server and browser render the same text. */
  locale?: string
  hideControls?: boolean
  incrementLabel?: string
  decrementLabel?: string
}

function countDecimals(value: number): number {
  const [mantissa = "", exponent = "0"] = String(value).split("e")
  return Math.max(0, (mantissa.split(".")[1]?.length ?? 0) - Number(exponent))
}

function createNumberFormat(
  locale: string,
  options: Intl.NumberFormatOptions | undefined,
  step: number,
) {
  const formatter = new Intl.NumberFormat(locale, {
    ...(options?.style === undefined || options.style === "decimal"
      ? { maximumFractionDigits: Math.max(3, countDecimals(step)) }
      : {}),
    ...options,
  })
  const plain = new Intl.NumberFormat(locale, { useGrouping: false })
  const digits = new Map(Array.from({ length: 10 }, (_, digit) => [plain.format(digit), digit]))
  const decimal = plain.formatToParts(1.1).find((part) => part.type === "decimal")?.value ?? "."
  const isPercent = options?.style === "percent"

  /** Returns undefined when the text holds no usable number. */
  function parse(text: string): number | null | undefined {
    if (text.trim() === "") return null
    let normalized = ""
    for (const char of text) {
      const digit = digits.get(char)
      if (digit !== undefined) normalized += String(digit)
      else if (/[0-9]/.test(char)) normalized += char
      else if (char === decimal) normalized += "."
      else if (/[-\u2212]/.test(char) && normalized === "") normalized = "-"
    }
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(normalized)) return undefined
    const parsed = Number(normalized)
    return isPercent ? Number((parsed / 100).toPrecision(15)) : parsed
  }

  return {
    format: (value: number | null) => (value === null ? "" : formatter.format(value)),
    parse,
  }
}

const controlClass = cn(
  "text-muted-foreground flex w-10 shrink-0 items-center justify-center transition-colors",
  "enabled:hover:bg-accent enabled:hover:text-accent-foreground",
  "disabled:cursor-not-allowed disabled:opacity-50",
)

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onValueChange,
      min,
      max,
      step = 1,
      largeStep = step * 10,
      formatOptions,
      locale = "en-US",
      hideControls = false,
      incrementLabel = "Increase",
      decrementLabel = "Decrease",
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
    const [internalValue, setInternalValue] = React.useState(defaultValue)
    const value = valueProp !== undefined ? valueProp : internalValue
    // Text being typed. Null means the field shows the formatted value.
    const [draft, setDraft] = React.useState<string | null>(null)
    const { format, parse } = createNumberFormat(locale, formatOptions, step)

    const clamp = (next: number) =>
      Math.min(max ?? Number.POSITIVE_INFINITY, Math.max(min ?? Number.NEGATIVE_INFINITY, next))

    const update = (next: number | null) => {
      setDraft(null)
      if (next === value) return
      if (valueProp === undefined) setInternalValue(next)
      onValueChange?.(next)
    }

    /** The number the field currently stands for, including unfinished typing. */
    const readCurrent = () => {
      const parsed = draft === null ? value : parse(draft)
      return parsed === undefined ? value : parsed
    }

    const commit = () => {
      if (draft === null) return
      const parsed = readCurrent()
      // Round to the digits on screen, so the value always matches what is shown.
      const shown = parsed === null ? null : parse(format(clamp(parsed)))
      update(shown === undefined || shown === null ? (shown ?? null) : clamp(shown))
    }

    const stepBy = (amount: number) => {
      if (disabled || readOnly) return
      const current = readCurrent()
      if (current === null) {
        update(clamp(amount > 0 ? (min ?? 0) : (max ?? 0)))
        return
      }
      const digits = Math.min(15, Math.max(countDecimals(current), countDecimals(amount)))
      update(clamp(Number((current + amount).toFixed(digits))))
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return
      const amounts: Record<string, number> = {
        ArrowUp: step,
        ArrowDown: -step,
        PageUp: largeStep,
        PageDown: -largeStep,
      }
      const amount = amounts[event.key]
      if (amount !== undefined) {
        event.preventDefault()
        stepBy(amount)
      } else if (event.key === "Enter") {
        commit()
      } else if (event.key === "Escape" && draft !== null) {
        setDraft(null)
      }
    }

    const formatted = format(value)

    const renderControl = (direction: 1 | -1) => {
      const atLimit =
        value !== null &&
        (direction === 1 ? value >= (max ?? Infinity) : value <= (min ?? -Infinity))
      return (
        <button
          type="button"
          // The arrow keys do the same from the field, so these stay out of the tab order.
          tabIndex={-1}
          aria-label={direction === 1 ? incrementLabel : decrementLabel}
          disabled={disabled || readOnly || atLimit}
          // Keep focus in the field, so typed text is not committed twice.
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => stepBy(direction * step)}
          className={cn(controlClass, direction === 1 ? "border-s" : "border-e", "border-input")}
        >
          {direction === 1 ? (
            <Plus className="size-4" aria-hidden="true" />
          ) : (
            <Minus className="size-4" aria-hidden="true" />
          )}
        </button>
      )
    }

    return (
      <div
        data-disabled={disabled ? "" : undefined}
        className={cn(
          "border-input bg-background ring-offset-background flex h-10 w-full overflow-hidden rounded-md border text-sm",
          "focus-within:ring-ring focus-within:ring-2 focus-within:ring-offset-2",
          "has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:focus-within:ring-destructive",
          className,
        )}
      >
        {!hideControls && renderControl(-1)}
        <input
          {...props}
          ref={ref}
          type="text"
          // Digits and signs keep their order in right-to-left pages.
          dir="ltr"
          role="spinbutton"
          inputMode={min !== undefined && min >= 0 ? "decimal" : "text"}
          autoComplete="off"
          disabled={disabled}
          readOnly={readOnly}
          form={form}
          value={draft ?? formatted}
          aria-valuenow={value ?? undefined}
          aria-valuetext={formatted === "" ? undefined : formatted}
          aria-valuemin={min}
          aria-valuemax={max}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={(event) => {
            commit()
            onBlur?.(event)
          }}
          onKeyDown={handleKeyDown}
          className={cn(
            "placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent px-3 tabular-nums outline-none rtl:text-right",
            "disabled:cursor-not-allowed disabled:opacity-50",
            !hideControls && "text-center rtl:text-center",
          )}
        />
        {!hideControls && renderControl(1)}
        {name !== undefined && (
          <input type="hidden" name={name} form={form} disabled={disabled} value={value ?? ""} />
        )}
      </div>
    )
  },
)
NumberInput.displayName = "NumberInput"

export { NumberInput }
