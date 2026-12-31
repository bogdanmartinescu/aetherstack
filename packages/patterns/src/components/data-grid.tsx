"use client"

import * as React from "react"
import { useVirtualizer } from "@tanstack/react-virtual"
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  SlidersHorizontal,
} from "lucide-react"
import { cn } from "@aetherstack/utils"
import {
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@aetherstack/ui"

// ── Types ─────────────────────────────────────────────────────────────────────

export interface DataGridColumn<T> {
  id: string
  /** Column name, also used in the column menu and for screen readers. */
  header: string
  /** The value to show and sort by. Leave it out for columns that only use `cell`. */
  accessor?: (row: T) => string | number | boolean | Date | null | undefined
  /** Custom cell content. Defaults to the accessor's value. */
  cell?: (row: T) => React.ReactNode
  sortable?: boolean
  /** Custom ascending order for client-side sorting. */
  compare?: (a: T, b: T) => number
  align?: "start" | "end"
  /** Set to `false` to keep the column out of the column menu. */
  hideable?: boolean
  className?: string
}

export interface DataGridSort {
  columnId: string
  direction: "asc" | "desc"
}

export interface DataGridLabels {
  columns: string
  selectAll: string
  selectRow: (row: string) => string
  rowActions: string
  rowsPerPage: string
  previousPage: string
  nextPage: string
  range: (from: number, to: number, total: number) => string
  empty: string
  loading: string
}

const DEFAULT_LABELS: DataGridLabels = {
  columns: "Columns",
  selectAll: "Select all rows on this page",
  selectRow: (row) => `Select ${row}`,
  rowActions: "Actions",
  rowsPerPage: "Rows per page",
  previousPage: "Previous page",
  nextPage: "Next page",
  range: (from, to, total) => `${from}–${to} of ${total}`,
  empty: "No results found.",
  loading: "Loading rows",
}

export interface DataGridProps<T> {
  /** Accessible name of the table. */
  label: string
  columns: DataGridColumn<T>[]
  /** All rows in client mode, or only the current page in server mode. */
  data: T[]
  getRowId: (row: T) => string
  /** `server` leaves sorting and paging to you; the grid only reports changes. */
  mode?: "client" | "server"
  /** Total number of rows across all pages. Used in server mode. */
  rowCount?: number

  sort?: DataGridSort | null
  defaultSort?: DataGridSort | null
  onSortChange?: (sort: DataGridSort | null) => void

  /** Current page, starting at 0. */
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  pageSize?: number
  defaultPageSize?: number
  onPageSizeChange?: (pageSize: number) => void
  pageSizeOptions?: number[]

  selectable?: boolean
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectedIdsChange?: (ids: string[]) => void
  isRowSelectable?: (row: T) => boolean
  /** Names a row for screen readers. Defaults to its first column's value. */
  getRowLabel?: (row: T) => string

  hiddenColumns?: string[]
  defaultHiddenColumns?: string[]
  onHiddenColumnsChange?: (ids: string[]) => void
  showColumnMenu?: boolean

  /** Controls shown at the end of each row, such as a menu. */
  rowActions?: (row: T) => React.ReactNode
  /** Search, filters or bulk actions shown above the table. */
  toolbar?: React.ReactNode

  loading?: boolean
  error?: React.ReactNode
  emptyState?: React.ReactNode

  /** Height in pixels after which the rows scroll under a fixed header. */
  maxHeight?: number
  /** Renders only the visible rows and turns paging off. Needs `maxHeight`. */
  virtualized?: boolean
  estimatedRowHeight?: number

  labels?: Partial<DataGridLabels>
  className?: string
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Keeps its own state until a value is passed in. `null` counts as a value. */
function useControllable<V>(
  value: V | undefined,
  defaultValue: V,
  onChange: ((value: V) => void) | undefined,
): [V, (value: V) => void] {
  const [internal, setInternal] = React.useState(defaultValue)
  const setValue = (next: V) => {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }
  return [value === undefined ? internal : value, setValue]
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })

function isBlank(value: unknown): boolean {
  return value === null || value === undefined || value === ""
}

function sortRows<T>(rows: T[], column: DataGridColumn<T>, direction: "asc" | "desc"): T[] {
  const sign = direction === "asc" ? 1 : -1
  const { accessor, compare } = column
  if (compare) return [...rows].sort((a, b) => sign * compare(a, b))
  if (!accessor) return rows

  return [...rows].sort((a, b) => {
    const av = accessor(a)
    const bv = accessor(b)
    // Blank values stay last in both directions.
    if (isBlank(av) || isBlank(bv)) return Number(isBlank(av)) - Number(isBlank(bv))
    if (typeof av === "string" && typeof bv === "string") return sign * collator.compare(av, bv)
    return sign * (Number(av) - Number(bv))
  })
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return ""
  if (value instanceof Date) return value.toLocaleDateString()
  return String(value)
}

const HEAD_CLASS = "h-11 px-3 text-start"
const CELL_CLASS = "px-3 py-2.5 text-start"

// ── DataGrid ──────────────────────────────────────────────────────────────────

export function DataGrid<T>({
  label,
  columns,
  data,
  getRowId,
  mode = "client",
  rowCount,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  page: pageProp,
  defaultPage = 0,
  onPageChange,
  pageSize: pageSizeProp,
  defaultPageSize = 10,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50],
  selectable = false,
  selectedIds: selectedIdsProp,
  defaultSelectedIds = [],
  onSelectedIdsChange,
  isRowSelectable,
  getRowLabel,
  hiddenColumns: hiddenColumnsProp,
  defaultHiddenColumns = [],
  onHiddenColumnsChange,
  showColumnMenu = true,
  rowActions,
  toolbar,
  loading = false,
  error,
  emptyState,
  maxHeight,
  virtualized = false,
  estimatedRowHeight = 45,
  labels: labelsProp,
  className,
}: DataGridProps<T>) {
  const labels = { ...DEFAULT_LABELS, ...labelsProp }
  const [sort, setSort] = useControllable(sortProp, defaultSort, onSortChange)
  const [page, setPage] = useControllable(pageProp, defaultPage, onPageChange)
  const [pageSize, setPageSize] = useControllable(pageSizeProp, defaultPageSize, onPageSizeChange)
  const [selectedIds, setSelectedIds] = useControllable(
    selectedIdsProp,
    defaultSelectedIds,
    onSelectedIdsChange,
  )
  const [hidden, setHidden] = useControllable(
    hiddenColumnsProp,
    defaultHiddenColumns,
    onHiddenColumnsChange,
  )

  // Rows ---------------------------------------------------------------------

  const isServer = mode === "server"
  const sorted = React.useMemo(() => {
    const column = sort && columns.find((c) => c.id === sort.columnId)
    return isServer || !sort || !column ? data : sortRows(data, column, sort.direction)
  }, [data, columns, sort, isServer])

  const total = isServer ? (rowCount ?? data.length) : data.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const currentPage = Math.min(Math.max(0, page), pageCount - 1)
  const rows =
    isServer || virtualized
      ? sorted
      : sorted.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
  const firstRowIndex = virtualized ? 0 : currentPage * pageSize

  // Columns ------------------------------------------------------------------

  const visibleColumns = columns.filter((c) => !hidden.includes(c.id))
  const hideableColumns = columns.filter((c) => c.hideable !== false)
  const columnCount = visibleColumns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)

  const toggleColumn = (id: string, visible: boolean) =>
    setHidden(visible ? hidden.filter((h) => h !== id) : [...hidden, id])

  const toggleSort = (columnId: string) => {
    if (sort?.columnId !== columnId) setSort({ columnId, direction: "asc" })
    else if (sort.direction === "asc") setSort({ columnId, direction: "desc" })
    else setSort(null)
    if (page !== 0) setPage(0)
  }

  // Selection ----------------------------------------------------------------

  const selected = new Set(selectedIds)
  const selectableIds = selectable
    ? rows.filter((row) => isRowSelectable?.(row) ?? true).map(getRowId)
    : []
  const selectedOnPage = selectableIds.filter((id) => selected.has(id)).length
  const allSelected = selectableIds.length > 0 && selectedOnPage === selectableIds.length

  const toggleAll = (checked: boolean) => {
    const onPage = new Set(selectableIds)
    const elsewhere = selectedIds.filter((id) => !onPage.has(id))
    setSelectedIds(checked ? [...elsewhere, ...selectableIds] : elsewhere)
  }
  const toggleRow = (id: string, checked: boolean) =>
    setSelectedIds(checked ? [...selectedIds, id] : selectedIds.filter((s) => s !== id))

  const rowLabel = (row: T) => {
    if (getRowLabel) return getRowLabel(row)
    const named = columns.find((c) => c.accessor)
    return formatValue(named?.accessor?.(row)) || getRowId(row)
  }

  // Scrolling ----------------------------------------------------------------

  const scrollRef = React.useRef<HTMLDivElement>(null)
  const tableRef = React.useRef<HTMLTableElement>(null)
  const [scrollable, setScrollable] = React.useState(false)

  // Keyboard users can only scroll an area that takes focus.
  React.useEffect(() => {
    const element = scrollRef.current
    const table = tableRef.current
    if (!element || !table) return
    const update = () =>
      setScrollable(
        element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight,
      )
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    observer.observe(table)
    return () => observer.disconnect()
  }, [])

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => estimatedRowHeight,
    getItemKey: (index) => {
      const row = rows[index]
      return row === undefined ? index : getRowId(row)
    },
    overscan: 8,
    enabled: virtualized,
  })
  const virtualRows = virtualized ? virtualizer.getVirtualItems() : []
  const paddingTop = virtualRows[0]?.start ?? 0
  const paddingBottom = virtualized
    ? virtualizer.getTotalSize() - (virtualRows[virtualRows.length - 1]?.end ?? 0)
    : 0

  // Rendering ----------------------------------------------------------------

  const renderRow = (row: T, index: number) => {
    const id = getRowId(row)
    const isSelected = selected.has(id)
    return (
      <TableRow
        key={id}
        ref={virtualized ? virtualizer.measureElement : undefined}
        data-index={index}
        data-state={isSelected ? "selected" : undefined}
        aria-rowindex={firstRowIndex + index + 2}
      >
        {selectable && (
          <TableCell className={cn(CELL_CLASS, "w-10")}>
            <Checkbox
              checked={isSelected}
              disabled={!(isRowSelectable?.(row) ?? true)}
              onCheckedChange={(checked) => toggleRow(id, checked === true)}
              aria-label={labels.selectRow(rowLabel(row))}
              className="block"
            />
          </TableCell>
        )}
        {visibleColumns.map((column) => (
          <TableCell
            key={column.id}
            className={cn(
              CELL_CLASS,
              column.align === "end" && "text-end tabular-nums",
              column.className,
            )}
          >
            {column.cell ? column.cell(row) : formatValue(column.accessor?.(row))}
          </TableCell>
        ))}
        {rowActions && (
          <TableCell className={cn(CELL_CLASS, "w-12 py-1 text-end")}>{rowActions(row)}</TableCell>
        )}
      </TableRow>
    )
  }

  const renderMessage = (content: React.ReactNode, role?: "alert") => (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={columnCount} className="text-muted-foreground h-32 text-center">
        <div role={role}>{content}</div>
      </TableCell>
    </TableRow>
  )

  const renderBody = () => {
    if (error) return renderMessage(error, "alert")
    if (rows.length === 0 && loading) {
      return Array.from({ length: Math.min(pageSize, 5) }, (_, index) => (
        <TableRow key={index} aria-hidden="true" className="hover:bg-transparent">
          {Array.from({ length: columnCount }, (_cell, cell) => (
            <TableCell key={cell} className={CELL_CLASS}>
              <Skeleton className="h-4 w-full max-w-32" />
            </TableCell>
          ))}
        </TableRow>
      ))
    }
    if (rows.length === 0) return renderMessage(emptyState ?? labels.empty)
    if (!virtualized) return rows.map(renderRow)
    return (
      <>
        {paddingTop > 0 && (
          <tr aria-hidden="true">
            <td colSpan={columnCount} style={{ height: paddingTop, padding: 0 }} />
          </tr>
        )}
        {virtualRows.map((item) => {
          const row = rows[item.index]
          return row === undefined ? null : renderRow(row, item.index)
        })}
        {paddingBottom > 0 && (
          <tr aria-hidden="true">
            <td colSpan={columnCount} style={{ height: paddingBottom, padding: 0 }} />
          </tr>
        )}
      </>
    )
  }

  const headClass = cn(
    HEAD_CLASS,
    maxHeight !== undefined &&
      "bg-card sticky top-0 z-10 shadow-[inset_0_-1px_0_hsl(var(--border))]",
  )
  const showPager = !virtualized && !error && total > 0
  const sizeOptions = pageSizeOptions.includes(pageSize)
    ? pageSizeOptions
    : [...pageSizeOptions, pageSize].sort((a, b) => a - b)

  return (
    <div className={cn("space-y-3", className)}>
      {(toolbar || (showColumnMenu && hideableColumns.length > 0)) && (
        <div className="flex flex-wrap items-center gap-2">
          {toolbar}
          {showColumnMenu && hideableColumns.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="ms-auto"
                  icon={<SlidersHorizontal aria-hidden="true" />}
                >
                  {labels.columns}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{labels.columns}</DropdownMenuLabel>
                {hideableColumns.map((column) => {
                  const isVisible = !hidden.includes(column.id)
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      checked={isVisible}
                      // The last column stays, so the table never ends up empty.
                      disabled={isVisible && visibleColumns.length === 1}
                      onCheckedChange={(checked) => toggleColumn(column.id, checked)}
                      onSelect={(event) => event.preventDefault()}
                    >
                      {column.header}
                    </DropdownMenuCheckboxItem>
                  )
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      )}

      <div
        ref={scrollRef}
        className="border-border bg-card focus-visible:ring-ring relative overflow-auto rounded-lg border focus-visible:outline-none focus-visible:ring-2"
        style={maxHeight === undefined ? undefined : { maxHeight }}
        {...(scrollable ? { tabIndex: 0, role: "region", "aria-label": label } : {})}
      >
        <table
          ref={tableRef}
          aria-label={label}
          aria-rowcount={total + 1}
          aria-busy={loading || undefined}
          className={cn(
            "w-full caption-bottom text-sm transition-opacity motion-reduce:transition-none",
            loading && rows.length > 0 && "text-muted-foreground",
          )}
        >
          <TableHeader>
            <TableRow aria-rowindex={1} className="hover:bg-transparent">
              {selectable && (
                <TableHead className={cn(headClass, "w-10")}>
                  <Checkbox
                    checked={allSelected ? true : selectedOnPage > 0 ? "indeterminate" : false}
                    disabled={selectableIds.length === 0}
                    onCheckedChange={(checked) => toggleAll(checked === true)}
                    aria-label={labels.selectAll}
                    className="block"
                  />
                </TableHead>
              )}
              {visibleColumns.map((column) => {
                const direction = sort?.columnId === column.id ? sort.direction : null
                const SortIcon =
                  direction === "asc" ? ArrowUp : direction === "desc" ? ArrowDown : ChevronsUpDown
                return (
                  <TableHead
                    key={column.id}
                    scope="col"
                    aria-sort={
                      !column.sortable
                        ? undefined
                        : direction === "asc"
                          ? "ascending"
                          : direction === "desc"
                            ? "descending"
                            : "none"
                    }
                    className={cn(
                      headClass,
                      "whitespace-nowrap",
                      column.align === "end" && "text-end",
                      column.className,
                    )}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(column.id)}
                        className={cn(
                          "hover:text-foreground focus-visible:ring-ring -mx-2 inline-flex h-8 items-center gap-1.5 rounded-md px-2 font-medium focus-visible:outline-none focus-visible:ring-2",
                          column.align === "end" && "flex-row-reverse",
                          direction && "text-foreground",
                        )}
                      >
                        {column.header}
                        <SortIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    ) : (
                      column.header
                    )}
                  </TableHead>
                )
              })}
              {rowActions && (
                <TableHead scope="col" className={cn(headClass, "w-12")}>
                  <span className="sr-only">{labels.rowActions}</span>
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>{renderBody()}</TableBody>
        </table>
      </div>

      <span role="status" className="sr-only">
        {loading ? labels.loading : ""}
      </span>

      {showPager && (
        <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span aria-hidden="true">{labels.rowsPerPage}</span>
            <Select
              value={String(pageSize)}
              onValueChange={(value) => {
                setPageSize(Number(value))
                if (page !== 0) setPage(0)
              }}
            >
              <SelectTrigger
                aria-label={labels.rowsPerPage}
                className="text-foreground h-9 w-auto gap-2"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sizeOptions.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-3">
            <span aria-live="polite" className="tabular-nums">
              {labels.range(
                currentPage * pageSize + 1,
                Math.min((currentPage + 1) * pageSize, total),
                total,
              )}
            </span>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label={labels.previousPage}
                disabled={currentPage === 0}
                onClick={() => setPage(currentPage - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label={labels.nextPage}
                disabled={currentPage >= pageCount - 1}
                onClick={() => setPage(currentPage + 1)}
              >
                <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
