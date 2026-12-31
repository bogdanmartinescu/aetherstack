"use client"

import * as React from "react"
import { MoreHorizontal } from "lucide-react"
import {
  applyFilters,
  BulkActionBar,
  DataGrid,
  EMPTY_FILTER_GROUP,
  FilterBuilderButton,
  type DataGridColumn,
  type FilterField,
} from "@aetherstack/patterns"
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@aetherstack/ui"

interface Invoice {
  id: string
  customer: string
  status: "Paid" | "Open" | "Overdue"
  amount: number
  due: string
}

const CUSTOMERS = ["Acme", "Globex", "Initech", "Umbrella", "Stark", "Wayne", "Hooli"]
const STATUSES = ["Paid", "Open", "Overdue"] as const

function makeInvoices(count: number): Invoice[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `INV-${1001 + i}`,
    customer: CUSTOMERS[(i * 3) % CUSTOMERS.length] ?? "Acme",
    status: STATUSES[(i * 5) % 7 < 4 ? 0 : i % 2 ? 1 : 2] ?? "Paid",
    amount: 120 + ((i * 7919) % 4800),
    due: `2027-0${1 + (i % 6)}-${String(1 + ((i * 11) % 28)).padStart(2, "0")}`,
  }))
}

const INVOICES = makeInvoices(48)
const MANY_INVOICES = makeInvoices(5000)

const STATUS_VARIANT = { Paid: "secondary", Open: "outline", Overdue: "destructive" } as const

const COLUMNS: DataGridColumn<Invoice>[] = [
  {
    id: "id",
    header: "Invoice",
    accessor: (row) => row.id,
    cell: (row) => <span className="font-medium">{row.id}</span>,
    sortable: true,
    hideable: false,
  },
  { id: "customer", header: "Customer", accessor: (row) => row.customer, sortable: true },
  {
    id: "status",
    header: "Status",
    accessor: (row) => row.status,
    cell: (row) => <Badge variant={STATUS_VARIANT[row.status]}>{row.status}</Badge>,
    sortable: true,
  },
  {
    id: "due",
    header: "Due",
    accessor: (row) => row.due,
    sortable: true,
    className: "whitespace-nowrap",
  },
  {
    id: "amount",
    header: "Amount",
    accessor: (row) => row.amount,
    cell: (row) => `$${row.amount.toLocaleString("en-US")}`,
    sortable: true,
    align: "end",
  },
]

const FIELDS: FilterField[] = [
  { id: "customer", label: "Customer", type: "text" },
  {
    id: "status",
    label: "Status",
    type: "select",
    options: STATUSES.map((status) => ({ value: status, label: status })),
  },
  { id: "amount", label: "Amount", type: "number" },
  { id: "due", label: "Due", type: "date" },
]

export function DataGridPreview() {
  const [filters, setFilters] = React.useState(EMPTY_FILTER_GROUP)
  const [selectedIds, setSelectedIds] = React.useState<string[]>([])
  const rows = React.useMemo(() => applyFilters(INVOICES, filters, FIELDS), [filters])

  return (
    <div className="w-full space-y-3">
      <DataGrid
        label="Invoices"
        columns={COLUMNS}
        data={rows}
        getRowId={(row) => row.id}
        defaultPageSize={5}
        pageSizeOptions={[5, 10, 25]}
        selectable
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelectedIds}
        toolbar={<FilterBuilderButton fields={FIELDS} value={filters} onValueChange={setFilters} />}
        rowActions={(row) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-xs" aria-label={`Actions for ${row.id}`}>
                <MoreHorizontal aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View invoice</DropdownMenuItem>
              <DropdownMenuItem>Download PDF</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
      <BulkActionBar
        selectedCount={selectedIds.length}
        totalCount={rows.length}
        onSelectAll={() => setSelectedIds(rows.map((row) => row.id))}
        onClear={() => setSelectedIds([])}
      >
        <Button variant="outline" size="xs">
          Export
        </Button>
        <Button size="xs">Send reminder</Button>
      </BulkActionBar>
    </div>
  )
}

export function VirtualizedDataGridPreview() {
  return (
    <DataGrid
      label="All invoices"
      columns={COLUMNS}
      data={MANY_INVOICES}
      getRowId={(row) => row.id}
      maxHeight={320}
      virtualized
      showColumnMenu={false}
      className="w-full"
    />
  )
}
