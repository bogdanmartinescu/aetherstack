"use client"

import * as React from "react"
import {
  FilterBuilder,
  FilterBuilderButton,
  type FilterField,
  type FilterGroup,
} from "@aetherstack/patterns"

const FIELDS: FilterField[] = [
  { id: "title", label: "Title", type: "text" },
  {
    id: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "open", label: "Open" },
      { value: "closed", label: "Closed" },
    ],
  },
  { id: "amount", label: "Amount", type: "number" },
  { id: "due", label: "Due date", type: "date" },
  { id: "archived", label: "Archived", type: "boolean" },
]

const INITIAL: FilterGroup = {
  match: "all",
  conditions: [
    { id: "filter-1", field: "status", operator: "is", value: "open" },
    { id: "filter-2", field: "amount", operator: "gte", value: "500" },
  ],
}

export function FilterBuilderPreview() {
  const [value, setValue] = React.useState(INITIAL)
  return (
    <div className="w-full space-y-8">
      <FilterBuilder fields={FIELDS} value={value} onValueChange={setValue} />
      <div className="space-y-2">
        <p className="text-muted-foreground text-sm">The same filters behind a button</p>
        <FilterBuilderButton fields={FIELDS} value={value} onValueChange={setValue} />
      </div>
    </div>
  )
}
