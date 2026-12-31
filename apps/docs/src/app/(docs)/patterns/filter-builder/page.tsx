"use client"

import { PatternPage } from "@/components/pattern-page"
import { FilterBuilderPreview } from "./preview"

export default function FilterBuilderPage() {
  return (
    <PatternPage
      name="Filter Builder"
      description="Lets people combine conditions such as “status is open and amount is at least 500”. Use it inline, or behind a button that counts the active filters."
      cliInstall="npx @aetherstack/cli add filter-builder"
      importCode={`import { FilterBuilder, FilterBuilderButton, applyFilters } from "@aetherstack/patterns"`}
      usageCode={`import * as React from "react"
import {
  applyFilters,
  EMPTY_FILTER_GROUP,
  FilterBuilderButton,
  type FilterField,
} from "@aetherstack/patterns"

const fields: FilterField[] = [
  { id: "title", label: "Title", type: "text" },
  { id: "amount", label: "Amount", type: "number" },
  { id: "due", label: "Due date", type: "date" },
  {
    id: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "open", label: "Open" },
      { value: "closed", label: "Closed" },
    ],
  },
]

export function Tickets({ tickets }) {
  const [filters, setFilters] = React.useState(EMPTY_FILTER_GROUP)
  // Filter in the browser, or send \`filters\` to your API.
  const visible = applyFilters(tickets, filters, fields)

  return (
    <FilterBuilderButton fields={fields} value={filters} onValueChange={setFilters} />
  )
}`}
      preview={<FilterBuilderPreview />}
      props={[
        {
          name: "fields",
          type: "FilterField[]",
          required: true,
          description:
            "What people can filter by. Types are text, number, date, select and boolean, and each has its own conditions.",
        },
        {
          name: "value",
          type: "FilterGroup",
          required: true,
          description:
            "The conditions, and whether all or any must match. It is plain data, so you can save it or put it in a URL.",
        },
        {
          name: "onValueChange",
          type: "(value: FilterGroup) => void",
          required: true,
          description: "Called on every edit. applyFilters ignores unfinished conditions.",
        },
        {
          name: "labels",
          type: "Partial<FilterBuilderLabels>",
          description: "Replaces the built-in English text.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "Popover position. FilterBuilderButton only.",
        },
        { name: "className", type: "string", description: "Additional classes on the wrapper." },
      ]}
      a11yNotes={[
        "Each filter is a named group, and every control in it has its own name.",
        "Adding a filter moves focus to its first control. Removing one moves focus to the add button.",
        "Filters stack in one column on small screens.",
      ]}
    />
  )
}
