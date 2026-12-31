"use client"

import * as React from "react"
import { LoaderCircle } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Input, type InputProps } from "./input"
import { Popover, PopoverAnchor, PopoverContent } from "./popover"

export interface AutocompleteOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface AutocompleteLabels {
  suggestions: string
  loading: string
  empty: string
  error: string
  results: (count: number) => string
}

const DEFAULT_LABELS: AutocompleteLabels = {
  suggestions: "Suggestions",
  loading: "Loading suggestions…",
  empty: "No suggestions",
  error: "Couldn’t load suggestions",
  results: (count) => (count === 1 ? "1 suggestion" : `${count} suggestions`),
}

export interface AutocompleteProps<T extends AutocompleteOption = AutocompleteOption> extends Omit<
  InputProps,
  "value" | "defaultValue" | "onChange" | "onSelect" | "type"
> {
  /** The text in the field. Any text is allowed, not only a suggestion. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called when a suggestion is chosen. */
  onSelect?: (option: T) => void
  /** Returns suggestions. Pass the signal to fetch, so outdated requests are cancelled. */
  loadOptions: (query: string, signal: AbortSignal) => Promise<readonly T[]> | readonly T[]
  /** Characters needed before suggestions load. */
  minLength?: number
  /** Milliseconds to wait after typing. */
  debounceMs?: number
  renderOption?: (option: T) => React.ReactNode
  labels?: Partial<AutocompleteLabels>
}

type LoadState<T> =
  | { status: "idle" }
  | { status: "loading"; options: readonly T[] }
  | { status: "ready"; options: readonly T[] }
  | { status: "error" }

function AutocompleteInner<T extends AutocompleteOption>(
  {
    value: valueProp,
    defaultValue = "",
    onValueChange,
    onSelect,
    loadOptions,
    minLength = 1,
    debounceMs = 250,
    renderOption,
    labels: labelsProp,
    className,
    onBlur,
    onKeyDown,
    ...props
  }: AutocompleteProps<T>,
  ref: React.ForwardedRef<HTMLInputElement>,
) {
  const labels = { ...DEFAULT_LABELS, ...labelsProp }
  const id = React.useId()
  const listId = `${id}-list`
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const value = valueProp !== undefined ? valueProp : internalValue
  const [state, setState] = React.useState<LoadState<T>>({ status: "idle" })
  const [open, setOpen] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const listRef = React.useRef<HTMLDivElement>(null)
  const anchorRef = React.useRef<HTMLDivElement>(null)
  const pendingRef = React.useRef<{ timer: number; controller: AbortController } | null>(null)

  const cancelPending = React.useCallback(() => {
    if (pendingRef.current === null) return
    window.clearTimeout(pendingRef.current.timer)
    pendingRef.current.controller.abort()
    pendingRef.current = null
  }, [])

  React.useEffect(() => cancelPending, [cancelPending])

  const options = state.status === "ready" || state.status === "loading" ? state.options : []

  React.useEffect(() => {
    const list = listRef.current
    const option = list?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!list || !option) return
    const bottom = option.offsetTop + option.offsetHeight
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight
  }, [activeIndex])

  const setValue = (next: string) => {
    if (valueProp === undefined) setInternalValue(next)
    onValueChange?.(next)
  }

  const close = () => {
    cancelPending()
    setOpen(false)
    setActiveIndex(-1)
    setState((current) => (current.status === "ready" ? current : { status: "idle" }))
  }

  const search = (query: string, delay: number) => {
    cancelPending()
    setActiveIndex(-1)
    if (query.trim().length < minLength) {
      setOpen(false)
      setState({ status: "idle" })
      return
    }
    setOpen(true)
    // Keep the last suggestions on screen while the next ones load.
    setState({ status: "loading", options })
    const controller = new AbortController()
    const run = async () => {
      try {
        const next = await loadOptions(query, controller.signal)
        if (!controller.signal.aborted) setState({ status: "ready", options: next })
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" })
      }
    }
    const timer = window.setTimeout(() => void run(), delay)
    pendingRef.current = { timer, controller }
  }

  const choose = (option: T) => {
    if (option.disabled) return
    setValue(option.label)
    onSelect?.(option)
    close()
    setState({ status: "idle" })
  }

  const move = (direction: 1 | -1) => {
    const enabled = options.flatMap((option, index) => (option.disabled ? [] : [index]))
    if (enabled.length === 0) return
    const position = enabled.indexOf(activeIndex)
    const next =
      position === -1
        ? direction === 1
          ? 0
          : enabled.length - 1
        : (position + direction + enabled.length) % enabled.length
    setActiveIndex(enabled[next] ?? -1)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    // Enter and arrows also drive input methods for languages such as Japanese.
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (props.readOnly) return
      event.preventDefault()
      if (open) move(event.key === "ArrowDown" ? 1 : -1)
      else if (options.length > 0) setOpen(true)
      else search(value, 0)
    } else if (event.key === "Enter" && open) {
      const active = options[activeIndex]
      if (active !== undefined) {
        event.preventDefault()
        choose(active)
      } else {
        close()
      }
    } else if (event.key === "Escape" && open) {
      event.preventDefault()
      close()
    }
  }

  const message =
    state.status === "loading"
      ? labels.loading
      : state.status === "error"
        ? labels.error
        : state.status === "ready" && options.length === 0
          ? labels.empty
          : null

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (!next) close()
      }}
    >
      <PopoverAnchor asChild>
        <div ref={anchorRef} className={cn("relative w-full", className)}>
          <Input
            autoComplete="off"
            {...props}
            ref={ref}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={open && options.length > 0 ? listId : undefined}
            aria-activedescendant={open && activeIndex >= 0 ? `${id}-${activeIndex}` : undefined}
            className="pe-9"
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              search(event.target.value, debounceMs)
            }}
            onBlur={(event) => {
              close()
              onBlur?.(event)
            }}
            onKeyDown={handleKeyDown}
          />
          {state.status === "loading" && (
            <LoaderCircle
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute end-3 top-3 size-4 motion-safe:animate-spin"
            />
          )}
          <span role="status" className="sr-only">
            {open ? (message ?? labels.results(options.length)) : ""}
          </span>
        </div>
      </PopoverAnchor>
      <PopoverContent
        role="presentation"
        align="start"
        className="w-[var(--radix-popover-trigger-width)] p-0"
        // Focus stays in the field; the list is reached with the arrow keys.
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onInteractOutside={(event) => {
          if (event.target instanceof Node && anchorRef.current?.contains(event.target)) {
            event.preventDefault()
          }
        }}
        // A press in the list must not blur the field before the click lands.
        onMouseDown={(event) => event.preventDefault()}
      >
        {options.length > 0 ? (
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={labels.suggestions}
            aria-busy={state.status === "loading"}
            className="relative max-h-72 overflow-y-auto p-1"
          >
            {options.map((option, index) => (
              <div
                key={option.value}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                aria-disabled={option.disabled || undefined}
                onPointerMove={() => {
                  if (!option.disabled) setActiveIndex(index)
                }}
                onClick={() => choose(option)}
                className={cn(
                  "cursor-default select-none rounded-sm px-2 py-2 text-sm",
                  index === activeIndex && "bg-accent text-accent-foreground",
                  option.disabled && "cursor-not-allowed opacity-50",
                )}
              >
                {renderOption !== undefined ? (
                  renderOption(option)
                ) : (
                  <>
                    <div className="truncate">{option.label}</div>
                    {option.description !== undefined && (
                      <div className="text-muted-foreground truncate text-xs">
                        {option.description}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p
            aria-hidden="true"
            className={cn(
              "px-3 py-4 text-center text-sm",
              state.status === "error" ? "text-destructive" : "text-muted-foreground",
            )}
          >
            {message}
          </p>
        )}
      </PopoverContent>
    </Popover>
  )
}

// forwardRef drops generics, so restore the option type for callers.
const Autocomplete = React.forwardRef(AutocompleteInner) as (<
  T extends AutocompleteOption = AutocompleteOption,
>(
  props: AutocompleteProps<T> & React.RefAttributes<HTMLInputElement>,
) => React.ReactElement | null) & { displayName?: string }
Autocomplete.displayName = "Autocomplete"

export { Autocomplete }
