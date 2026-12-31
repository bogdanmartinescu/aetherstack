"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Button } from "@aetherstack/ui"

export interface BulkActionBarProps {
  /** Number of selected items. The bar shows only when it is above 0. */
  selectedCount: number
  onClear: () => void
  /** Total number of items. With `onSelectAll`, offers to select them all. */
  totalCount?: number
  onSelectAll?: () => void
  /** Action buttons for the selected items. */
  children?: React.ReactNode
  /** `floating` pins the bar to the bottom of the screen. */
  position?: "inline" | "floating"
  /** Accessible name of the bar. */
  label?: string
  selectedLabel?: (count: number) => string
  selectAllLabel?: (total: number) => string
  clearLabel?: string
  className?: string
}

export function BulkActionBar({
  selectedCount,
  onClear,
  totalCount,
  onSelectAll,
  children,
  position = "inline",
  label = "Bulk actions",
  selectedLabel = (count) => `${count} selected`,
  selectAllLabel = (total) => `Select all ${total}`,
  clearLabel = "Clear selection",
  className,
}: BulkActionBarProps) {
  const isOpen = selectedCount > 0
  const barRef = React.useRef<HTMLDivElement>(null)
  const returnFocusRef = React.useRef<HTMLElement | null>(null)

  // Remember what had focus outside the bar, usually a row's checkbox.
  React.useEffect(() => {
    if (!isOpen) return
    const remember = () => {
      const active = document.activeElement
      if (active instanceof HTMLElement && !barRef.current?.contains(active)) {
        returnFocusRef.current = active === document.body ? null : active
      }
    }
    remember()
    document.addEventListener("focusin", remember)
    return () => document.removeEventListener("focusin", remember)
  }, [isOpen])

  // The bar disappears with its buttons, so send keyboard focus back.
  const handleClear = () => {
    onClear()
    if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus()
  }

  return (
    <>
      <span role="status" className="sr-only">
        {isOpen ? selectedLabel(selectedCount) : ""}
      </span>
      {isOpen && (
        <div
          ref={barRef}
          role="region"
          aria-label={label}
          className={cn(
            "border-border bg-popover text-popover-foreground flex flex-wrap items-center gap-2 rounded-md border px-3 py-2 text-sm",
            position === "floating" &&
              "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 fixed inset-x-4 bottom-4 z-40 mx-auto w-fit max-w-[calc(100%-2rem)] shadow-lg",
            className,
          )}
        >
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={clearLabel}
            onClick={handleClear}
            className="-ms-1"
          >
            <X aria-hidden="true" />
          </Button>
          <span className="font-medium tabular-nums">{selectedLabel(selectedCount)}</span>
          {onSelectAll && totalCount !== undefined && selectedCount < totalCount && (
            <Button type="button" variant="link" size="xs" onClick={onSelectAll} className="px-1">
              {selectAllLabel(totalCount)}
            </Button>
          )}
          {children && (
            <div className="ms-auto flex flex-wrap items-center gap-2 ps-2">{children}</div>
          )}
        </div>
      )}
    </>
  )
}
