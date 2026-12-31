import * as React from "react"
import { cn } from "@aetherstack/utils"

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  /** Height of the rows. */
  density?: "compact" | "default" | "comfortable"
  /** Shades every second row. */
  striped?: boolean
  /** Keeps the header in view. Give the container a height with `containerClassName`. */
  stickyHeader?: boolean
  /** Classes for the element that scrolls around the table. */
  containerClassName?: string
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      className,
      density = "default",
      striped = false,
      stickyHeader = false,
      containerClassName,
      ...props
    },
    ref,
  ) => (
    <div className={cn("relative w-full overflow-auto", containerClassName)}>
      <table
        ref={ref}
        data-density={density}
        className={cn(
          "group/table w-full caption-bottom text-sm",
          striped &&
            "[&>tbody>tr:nth-child(even):not([data-state=selected]):not(:hover)]:bg-muted/40",
          // The line is a shadow, because a border does not stick with the header.
          stickyHeader &&
            "[&>thead]:bg-muted [&>thead]:sticky [&>thead]:top-0 [&>thead]:z-10 [&>thead]:shadow-[inset_0_-1px_0_hsl(var(--border))]",
          className,
        )}
        {...props}
      />
    </div>
  ),
)
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn("bg-muted/50 [&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
    {...props}
  />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />
))
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-border bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
      className,
    )}
    {...props}
  />
))
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr
      ref={ref}
      className={cn(
        "border-border hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className,
      )}
      {...props}
    />
  ),
)
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, scope = "col", ...props }, ref) => (
  <th
    ref={ref}
    scope={scope}
    className={cn(
      "text-muted-foreground h-10 px-4 text-left align-middle font-medium group-data-[density=comfortable]/table:h-12 group-data-[density=compact]/table:h-8 group-data-[density=compact]/table:px-3 [&:has([role=checkbox])]:pe-0",
      className,
    )}
    {...props}
  />
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      "px-4 py-3 align-middle group-data-[density=comfortable]/table:py-4 group-data-[density=compact]/table:px-3 group-data-[density=compact]/table:py-1.5 [&:has([role=checkbox])]:pe-0",
      className,
    )}
    {...props}
  />
))
TableCell.displayName = "TableCell"

export interface TableEmptyProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  /** Number of columns in the table. */
  colSpan: number
}

/** One full-width row for a table with no data. */
const TableEmpty = React.forwardRef<HTMLTableCellElement, TableEmptyProps>(
  ({ className, children = "No results.", ...props }, ref) => (
    <tr>
      <td
        ref={ref}
        className={cn("text-muted-foreground h-24 px-4 text-center align-middle", className)}
        {...props}
      >
        {children}
      </td>
    </tr>
  ),
)
TableEmpty.displayName = "TableEmpty"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption ref={ref} className={cn("text-muted-foreground mt-4 text-sm", className)} {...props} />
))
TableCaption.displayName = "TableCaption"

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableEmpty,
  TableCaption,
}
