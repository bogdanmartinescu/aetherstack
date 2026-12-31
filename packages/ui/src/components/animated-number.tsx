"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"

const DEFAULT_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }

export interface AnimatedNumberProps {
  value: number
  format?: Intl.NumberFormatOptions
  locale?: string
  /** Milliseconds to count from the old value to a new one. 0 turns it off. */
  duration?: number
  className?: string
}

/**
 * Shows the value at once on the first render, then counts to each new value.
 * People who ask for less motion see the new value straight away.
 */
export function AnimatedNumber({
  value,
  format,
  locale,
  duration = 500,
  className,
}: AnimatedNumberProps) {
  const [shown, setShown] = React.useState(value)
  const shownRef = React.useRef(value)

  React.useEffect(() => {
    const from = shownRef.current
    if (from === value) return
    const show = (next: number) => {
      shownRef.current = next
      setShown(next)
    }
    const still =
      duration <= 0 ||
      !Number.isFinite(from) ||
      !Number.isFinite(value) ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (still) {
      show(value)
      return
    }
    let frame = 0
    let start: number | null = null
    const step = (time: number) => {
      start ??= time
      const progress = Math.min((time - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      show(progress === 1 ? value : from + (value - from) * eased)
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  const text = new Intl.NumberFormat(locale ?? "en-US", format ?? DEFAULT_FORMAT).format(shown)
  return <span className={cn("tabular-nums", className)}>{text}</span>
}
