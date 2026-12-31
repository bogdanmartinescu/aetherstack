"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Button,
  Input,
} from "@aetherstack/ui"
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react"

// ── Types ─────────────────────────────────────────────────────────────────────

export interface DataTableColumn<T> {
  key: keyof T
  header: string
  render?: (value: T[keyof T], row: T) => React.ReactNode
  sortable?: boolean
  className?: string
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  data: T[]
  pageSize?: number
  searchable?: boolean
  searchKeys?: (keyof T)[]
  className?: string
  emptyMessage?: string
}

type SortDir = "asc" | "desc"

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })

function compareValues(a: unknown, b: unknown): number {
  if (typeof a === "string" && typeof b === "string") return collator.compare(a, b)
  if (a === b) return 0
  return (a as number) < (b as number) ? -1 : 1
}

// ── DataTable ─────────────────────────────────────────────────────────────────

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  pageSize = 10,
  searchable = false,
  searchKeys,
  className,
  emptyMessage = "No results found.",
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<keyof T | null>(null)
  const [sortDir, setSortDir] = React.useState<SortDir>("asc")
  const [page, setPage] = React.useState(0)
  const [searchQuery, setSearchQuery] = React.useState("")

  // Filter
  const filtered = React.useMemo(() => {
    if (!searchable || !searchQuery.trim()) return data
    const query = searchQuery.toLowerCase()
    const keys = searchKeys ?? (columns.map((c) => c.key) as (keyof T)[])
    return data.filter((row) =>
      keys.some((key) => {
        const val = row[key]
        return val !== null && val !== undefined && String(val).toLowerCase().includes(query)
      }),
    )
  }, [data, searchable, searchQuery, searchKeys, columns])

  // Sort — stable sort using index as tiebreaker
  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered
    return [...filtered].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      const aEmpty = av === null || av === undefined
      const bEmpty = bv === null || bv === undefined
      // Rows without a value stay last in both directions.
      if (aEmpty || bEmpty) return Number(aEmpty) - Number(bEmpty)
      const result = compareValues(av, bv)
      return sortDir === "asc" ? result : -result
    })
  }, [filtered, sortKey, sortDir])

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, totalPages - 1)
  const paginated = sorted.slice(safePage * pageSize, (safePage + 1) * pageSize)

  function handleSort(key: keyof T) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir("asc")
    }
    setPage(0)
  }

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchQuery(e.target.value)
    setPage(0)
  }

  return (
    <div className={cn("space-y-3", className)}>
      {searchable && (
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search…"
            value={searchQuery}
            onChange={handleSearch}
            className="max-w-xs"
            aria-label="Search table"
          />
        </div>
      )}

      <div className="border-border bg-card overflow-x-auto rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead
                  key={String(col.key)}
                  className={col.className}
                  aria-sort={
                    sortKey === col.key
                      ? sortDir === "asc"
                        ? "ascending"
                        : "descending"
                      : col.sortable
                        ? "none"
                        : undefined
                  }
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className="hover:text-foreground focus-visible:ring-ring -mx-1 inline-flex min-h-6 select-none items-center gap-1.5 rounded px-1 transition-colors focus-visible:outline-none focus-visible:ring-2"
                    >
                      {col.header}
                      <span className="text-muted-foreground" aria-hidden="true">
                        {sortKey === col.key ? (
                          sortDir === "asc" ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )
                        ) : (
                          <ChevronsUpDown className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="text-muted-foreground h-24 text-center"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {columns.map((col) => (
                    <TableCell key={String(col.key)} className={col.className}>
                      {col.render
                        ? col.render(row[col.key], row)
                        : (row[col.key] as React.ReactNode)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="text-muted-foreground flex items-center justify-between text-sm">
          <span>
            Page {safePage + 1} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(Math.max(0, safePage - 1))}
              disabled={safePage === 0}
              aria-label="Previous page"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(Math.min(totalPages - 1, safePage + 1))}
              disabled={safePage === totalPages - 1}
              aria-label="Next page"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
