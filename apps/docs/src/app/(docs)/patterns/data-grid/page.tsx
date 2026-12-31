"use client"

import { PatternPage } from "@/components/pattern-page"
import { DataGridPreview, VirtualizedDataGridPreview } from "./preview"

export default function DataGridPage() {
  return (
    <PatternPage
      name="Data Grid"
      description="A table for larger data sets, with row selection, a column menu, and sorting and paging in the browser or on your server. For a short, simple list, use Data Table."
      cliInstall="npx @aetherstack/cli add data-grid"
      importCode={`import { DataGrid } from "@aetherstack/patterns"
import type { DataGridColumn } from "@aetherstack/patterns"`}
      usageCode={`import { DataGrid, type DataGridColumn } from "@aetherstack/patterns"

type Invoice = { id: string; customer: string; amount: number }

const columns: DataGridColumn<Invoice>[] = [
  { id: "id", header: "Invoice", accessor: (row) => row.id, sortable: true },
  { id: "customer", header: "Customer", accessor: (row) => row.customer, sortable: true },
  {
    id: "amount",
    header: "Amount",
    accessor: (row) => row.amount,
    cell: (row) => \`$\${row.amount}\`,
    sortable: true,
    align: "end",
  },
]

// In the browser: pass all rows.
<DataGrid
  label="Invoices"
  columns={columns}
  data={invoices}
  getRowId={(row) => row.id}
  selectable
/>

// On the server: pass one page, and fetch again when something changes.
<DataGrid
  label="Invoices"
  mode="server"
  columns={columns}
  data={result.rows}
  rowCount={result.total}
  loading={isLoading}
  getRowId={(row) => row.id}
  page={page}
  onPageChange={setPage}
  pageSize={pageSize}
  onPageSizeChange={setPageSize}
  sort={sort}
  onSortChange={setSort}
/>

// Thousands of rows: render only what is on screen.
<DataGrid
  label="Invoices"
  columns={columns}
  data={invoices}
  getRowId={(row) => row.id}
  maxHeight={480}
  virtualized
/>`}
      preview={
        <div className="w-full min-w-0 space-y-10">
          <DataGridPreview />
          <div className="space-y-3">
            <p className="text-muted-foreground text-sm">5,000 rows with virtualized scrolling</p>
            <VirtualizedDataGridPreview />
          </div>
        </div>
      }
      props={[
        {
          name: "label",
          type: "string",
          required: true,
          description: "Accessible name of the table.",
        },
        {
          name: "columns",
          type: "DataGridColumn<T>[]",
          required: true,
          description:
            "Each column has an id, header and accessor, plus optional cell, sortable, compare, align, hideable and className. Define them outside the component or memoize them.",
        },
        {
          name: "data",
          type: "T[]",
          required: true,
          description: "All rows in client mode, or the current page in server mode.",
        },
        {
          name: "getRowId",
          type: "(row: T) => string",
          required: true,
          description: "Returns a unique id for a row. Selection uses it across pages.",
        },
        {
          name: "mode",
          type: '"client" | "server"',
          default: '"client"',
          description: "Server mode leaves sorting and paging to you and only reports changes.",
        },
        {
          name: "rowCount",
          type: "number",
          description: "Total rows across all pages. Needed in server mode.",
        },
        {
          name: "sort / defaultSort / onSortChange",
          type: "DataGridSort | null",
          description: "The sorted column and direction. Leave sort out to let the grid keep it.",
        },
        {
          name: "page / defaultPage / onPageChange",
          type: "number",
          default: "0",
          description: "The current page, starting at 0.",
        },
        {
          name: "pageSize / defaultPageSize / onPageSizeChange",
          type: "number",
          default: "10",
          description: "Rows per page.",
        },
        {
          name: "pageSizeOptions",
          type: "number[]",
          default: "[10, 25, 50]",
          description: "Choices in the rows per page menu.",
        },
        {
          name: "selectable",
          type: "boolean",
          default: "false",
          description: "Adds a checkbox to each row and one for the whole page.",
        },
        {
          name: "selectedIds / defaultSelectedIds / onSelectedIdsChange",
          type: "string[]",
          description: "Ids of the selected rows, including rows on other pages.",
        },
        {
          name: "isRowSelectable",
          type: "(row: T) => boolean",
          description: "Turns off selection for some rows.",
        },
        {
          name: "getRowLabel",
          type: "(row: T) => string",
          description: "Names a row for screen readers. Defaults to its first column.",
        },
        {
          name: "hiddenColumns / defaultHiddenColumns / onHiddenColumnsChange",
          type: "string[]",
          description: "Ids of the hidden columns.",
        },
        {
          name: "showColumnMenu",
          type: "boolean",
          default: "true",
          description: "Shows the menu that hides and shows columns.",
        },
        {
          name: "rowActions",
          type: "(row: T) => ReactNode",
          description: "Controls at the end of each row.",
        },
        {
          name: "toolbar",
          type: "ReactNode",
          description: "Search or filters above the table.",
        },
        {
          name: "loading",
          type: "boolean",
          default: "false",
          description: "Shows placeholder rows at first, and dims existing rows on a refresh.",
        },
        {
          name: "error / emptyState",
          type: "ReactNode",
          description: "Shown in place of the rows.",
        },
        {
          name: "maxHeight",
          type: "number",
          description: "Height in pixels after which rows scroll under a fixed header.",
        },
        {
          name: "virtualized",
          type: "boolean",
          default: "false",
          description: "Renders only the visible rows and turns paging off. Needs maxHeight.",
        },
        {
          name: "estimatedRowHeight",
          type: "number",
          default: "45",
          description: "Starting guess for virtualized rows. Real heights are measured.",
        },
        {
          name: "labels",
          type: "Partial<DataGridLabels>",
          description: "Replaces the built-in English text.",
        },
        { name: "className", type: "string", description: "Additional classes on the wrapper." },
      ]}
      a11yNotes={[
        "Sortable headers are buttons, and aria-sort gives the current order.",
        "Each checkbox names its row, and the header checkbox reports a partly selected page.",
        "The scroll area takes keyboard focus only when its content overflows.",
        "Virtualized rows keep their position through aria-rowindex and aria-rowcount.",
        "Page changes and loading are announced without moving focus.",
      ]}
    />
  )
}
