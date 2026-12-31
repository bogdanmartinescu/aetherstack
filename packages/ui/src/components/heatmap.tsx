"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"

export interface HeatmapProps {
  "aria-label": string
  rowLabels: readonly string[]
  columnLabels: readonly string[]
  values: readonly (readonly number[])[]
  /** Lowest and highest value of the scale. */
  min?: number
  max?: number
  /** Text for a value, in the label and tooltip of each cell. */
  formatValue?: (value: number) => string
  /** Runs when a cell is clicked, or on Enter or Space. */
  onCellSelect?: (cell: { row: number; column: number; value: number }) => void
  /** Shows the scale under the grid. */
  showLegend?: boolean
  size?: "sm" | "default" | "lg"
  className?: string
}

const CELL_SIZES = { sm: "size-6", default: "size-10", lg: "size-12" } as const

function clampValue(value: number): number {
  return Math.min(1, Math.max(0, value))
}

function defaultFormat(value: number): string {
  return String(Number(value.toFixed(2)))
}

/** `share` is the place of a value on the scale, from 0 to 1. */
function cellBackground(share: number): string {
  return `color-mix(in srgb, hsl(var(--primary)) ${Math.round(share * 100)}%, hsl(var(--muted)))`
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export function Heatmap({
  "aria-label": ariaLabel,
  rowLabels,
  columnLabels,
  values,
  min = 0,
  max = 1,
  formatValue = defaultFormat,
  onCellSelect,
  showLegend = false,
  size = "default",
  className,
}: HeatmapProps) {
  const [active, setActive] = React.useState({ row: 0, col: 0 })
  const cellRefs = React.useRef<(HTMLButtonElement | null)[][]>([])

  if (values.length !== rowLabels.length) {
    throw new Error("Heatmap values must match row and column labels")
  }
  for (const row of values) {
    if (row.length !== columnLabels.length) {
      throw new Error("Heatmap values must match row and column labels")
    }
  }

  // Keep one cell reachable by Tab when the data gets smaller.
  const tabStop = {
    row: Math.min(active.row, rowLabels.length - 1),
    col: Math.min(active.col, columnLabels.length - 1),
  }

  const focusCell = (row: number, col: number) => {
    cellRefs.current[row]?.[col]?.focus()
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    row: number,
    col: number,
  ) => {
    const lastRow = rowLabels.length - 1
    const lastCol = columnLabels.length - 1
    const moves: Record<string, { row: number; col: number }> = {
      ArrowRight: { row, col: Math.min(col + 1, lastCol) },
      ArrowLeft: { row, col: Math.max(col - 1, 0) },
      ArrowDown: { row: Math.min(row + 1, lastRow), col },
      ArrowUp: { row: Math.max(row - 1, 0), col },
      Home: { row: event.ctrlKey ? 0 : row, col: 0 },
      End: { row: event.ctrlKey ? lastRow : row, col: lastCol },
    }
    const next = moves[event.key]
    if (!next) return
    event.preventDefault()
    setActive(next)
    focusCell(next.row, next.col)
  }

  const grid = (
    <div
      role="grid"
      aria-label={ariaLabel}
      className={cn(
        "border-border bg-background inline-grid gap-1 rounded-md border p-2",
        !showLegend && className,
      )}
      style={{ gridTemplateColumns: `auto repeat(${columnLabels.length}, auto)` }}
    >
      <div className="contents">
        <div className="text-muted-foreground text-xs font-medium" aria-hidden />
        {columnLabels.map((column, colIndex) => (
          <div
            key={colIndex}
            className="text-muted-foreground px-1 text-center text-xs font-medium"
            aria-hidden
          >
            {column}
          </div>
        ))}
      </div>
      {rowLabels.map((row, rowIndex) => (
        <div role="row" key={rowIndex} className="contents">
          <div
            className="text-muted-foreground flex items-center pr-2 text-xs font-medium"
            aria-hidden
          >
            {row}
          </div>
          {columnLabels.map((column, colIndex) => {
            const value = values[rowIndex]?.[colIndex] ?? 0
            const shownValue = min === 0 && max === 1 ? clampValue(value) : value
            const label = `${row}, ${column}, ${formatValue(shownValue)}`
            const share = max === min ? 0 : clampValue((value - min) / (max - min))
            const isActive = tabStop.row === rowIndex && tabStop.col === colIndex
            return (
              <button
                key={colIndex}
                ref={(node) => {
                  if (!cellRefs.current[rowIndex]) {
                    cellRefs.current[rowIndex] = []
                  }
                  cellRefs.current[rowIndex][colIndex] = node
                }}
                type="button"
                role="gridcell"
                aria-label={label}
                title={label}
                tabIndex={isActive ? 0 : -1}
                onFocus={() => setActive({ row: rowIndex, col: colIndex })}
                {...(onCellSelect
                  ? { onClick: () => onCellSelect({ row: rowIndex, column: colIndex, value }) }
                  : {})}
                onKeyDown={(event) => handleKeyDown(event, rowIndex, colIndex)}
                style={{ background: cellBackground(share) }}
                className={cn(
                  "border-border/50 rounded-sm border",
                  CELL_SIZES[size],
                  !onCellSelect && "cursor-default",
                  focusRing,
                )}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
  if (!showLegend) return grid
  return (
    <div className={cn("inline-flex flex-col items-end gap-2", className)}>
      {grid}
      <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
        <span>{formatValue(min)}</span>
        <span
          aria-hidden="true"
          className="border-border/50 h-2.5 w-24 rounded-sm border"
          style={{
            background: `linear-gradient(to right, ${cellBackground(0)}, ${cellBackground(1)})`,
          }}
        />
        <span>{formatValue(max)}</span>
      </div>
    </div>
  )
}
