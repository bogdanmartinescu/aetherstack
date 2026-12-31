"use client"

import * as React from "react"
import { ListFilter, Plus, X } from "lucide-react"
import { cn } from "@aetherstack/utils"
import {
  Badge,
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@aetherstack/ui"

// ── Types ─────────────────────────────────────────────────────────────────────

export type FilterFieldType = "text" | "number" | "date" | "select" | "boolean"

export interface FilterField {
  id: string
  label: string
  type: FilterFieldType
  /** Choices for a `select` field. */
  options?: { value: string; label: string }[]
}

export type FilterOperator =
  | "contains"
  | "notContains"
  | "is"
  | "isNot"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "before"
  | "after"
  | "isEmpty"
  | "isNotEmpty"

export interface FilterCondition {
  id: string
  field: string
  operator: FilterOperator
  /** Always a string, so filters fit in a URL. Dates use YYYY-MM-DD, booleans "true" or "false". */
  value: string
}

export interface FilterGroup {
  match: "all" | "any"
  conditions: FilterCondition[]
}

export interface FilterBuilderLabels {
  title: string
  match: string
  all: string
  any: string
  empty: string
  add: string
  remove: (position: number) => string
  clear: string
  condition: (position: number) => string
  field: string
  operator: string
  value: string
  chooseValue: string
  yes: string
  no: string
  operators: Record<FilterOperator, string>
}

const DEFAULT_LABELS: FilterBuilderLabels = {
  title: "Filters",
  match: "Match",
  all: "All conditions",
  any: "Any condition",
  empty: "No filters yet.",
  add: "Add filter",
  remove: (position) => `Remove filter ${position}`,
  clear: "Clear all",
  condition: (position) => `Filter ${position}`,
  field: "Field",
  operator: "Condition",
  value: "Value",
  chooseValue: "Choose…",
  yes: "Yes",
  no: "No",
  operators: {
    contains: "contains",
    notContains: "does not contain",
    is: "is",
    isNot: "is not",
    gt: "is greater than",
    gte: "is at least",
    lt: "is less than",
    lte: "is at most",
    before: "is before",
    after: "is after",
    isEmpty: "is empty",
    isNotEmpty: "is not empty",
  },
}

const OPERATORS: Record<FilterFieldType, readonly [FilterOperator, ...FilterOperator[]]> = {
  text: ["contains", "notContains", "is", "isNot", "isEmpty", "isNotEmpty"],
  number: ["is", "isNot", "gt", "gte", "lt", "lte", "isEmpty", "isNotEmpty"],
  date: ["is", "before", "after", "isEmpty", "isNotEmpty"],
  select: ["is", "isNot", "isEmpty", "isNotEmpty"],
  boolean: ["is"],
}

export const EMPTY_FILTER_GROUP: FilterGroup = { match: "all", conditions: [] }

// ── Applying filters ──────────────────────────────────────────────────────────

function needsValue(operator: FilterOperator): boolean {
  return operator !== "isEmpty" && operator !== "isNotEmpty"
}

/** Conditions that are filled in. Half-finished ones have no effect. */
export function getActiveConditions(group: FilterGroup): FilterCondition[] {
  return group.conditions.filter((c) => !needsValue(c.operator) || c.value.trim() !== "")
}

function toDateString(value: unknown): string {
  if (!(value instanceof Date)) return String(value).slice(0, 10)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`
}

function matches(actual: unknown, condition: FilterCondition, type: FilterFieldType): boolean {
  const { operator } = condition
  const isEmpty = actual === null || actual === undefined || actual === ""
  if (operator === "isEmpty") return isEmpty
  if (operator === "isNotEmpty") return !isEmpty
  if (isEmpty) return operator === "isNot" || operator === "notContains"

  let left: string | number = String(actual).toLowerCase()
  let right: string | number = condition.value.trim().toLowerCase()
  if (type === "select") {
    // Option values are identifiers, so "US" and "us" are different choices.
    left = String(actual)
    right = condition.value
  } else if (type === "number") {
    left = Number(actual)
    right = Number(condition.value)
  } else if (type === "date") {
    left = toDateString(actual)
  }

  switch (operator) {
    case "contains":
      return String(left).includes(String(right))
    case "notContains":
      return !String(left).includes(String(right))
    case "is":
      return left === right
    case "isNot":
      return left !== right
    case "gt":
    case "after":
      return left > right
    case "gte":
      return left >= right
    case "lt":
    case "before":
      return left < right
    case "lte":
      return left <= right
  }
}

/** Filters rows in the browser. For server-side data, send the group to your API instead. */
export function applyFilters<T>(
  rows: T[],
  group: FilterGroup,
  fields: FilterField[],
  getValue: (row: T, fieldId: string) => unknown = (row, fieldId) =>
    (row as Record<string, unknown>)[fieldId],
): T[] {
  const types = new Map(fields.map((field) => [field.id, field.type]))
  const active = getActiveConditions(group).filter((c) => types.has(c.field))
  if (active.length === 0) return rows
  return rows.filter((row) => {
    const test = (c: FilterCondition) =>
      matches(getValue(row, c.field), c, types.get(c.field) ?? "text")
    return group.match === "all" ? active.every(test) : active.some(test)
  })
}

// ── FilterBuilder ─────────────────────────────────────────────────────────────

export interface FilterBuilderProps {
  fields: FilterField[]
  value: FilterGroup
  onValueChange: (value: FilterGroup) => void
  labels?: Partial<FilterBuilderLabels>
  className?: string
}

function nextId(conditions: FilterCondition[]): string {
  const taken = new Set(conditions.map((c) => c.id))
  let n = conditions.length + 1
  while (taken.has(`filter-${n}`)) n += 1
  return `filter-${n}`
}

export function FilterBuilder({
  fields,
  value,
  onValueChange,
  labels: labelsProp,
  className,
}: FilterBuilderProps) {
  const labels = { ...DEFAULT_LABELS, ...labelsProp }
  const rootRef = React.useRef<HTMLDivElement>(null)
  const addRef = React.useRef<HTMLButtonElement>(null)
  const focusLastRef = React.useRef(false)
  const { conditions } = value

  const setConditions = (next: FilterCondition[]) => onValueChange({ ...value, conditions: next })
  const update = (id: string, patch: Partial<FilterCondition>) =>
    setConditions(conditions.map((c) => (c.id === id ? { ...c, ...patch } : c)))

  const add = () => {
    const field = fields[0]
    if (!field) return
    focusLastRef.current = true
    setConditions([
      ...conditions,
      {
        id: nextId(conditions),
        field: field.id,
        operator: OPERATORS[field.type][0],
        value: "",
      },
    ])
  }

  // Move focus into the row that was just added.
  React.useEffect(() => {
    if (!focusLastRef.current) return
    focusLastRef.current = false
    const triggers = rootRef.current?.querySelectorAll<HTMLElement>("[data-filter-field]")
    triggers?.[triggers.length - 1]?.focus()
  }, [conditions.length])

  const remove = (id: string) => {
    setConditions(conditions.filter((c) => c.id !== id))
    addRef.current?.focus()
  }

  return (
    <div ref={rootRef} className={cn("space-y-3", className)}>
      {conditions.length === 0 ? (
        <p className="text-muted-foreground text-sm">{labels.empty}</p>
      ) : (
        <>
          {conditions.length > 1 && (
            <div className="flex items-center gap-2 text-sm">
              <span aria-hidden="true">{labels.match}</span>
              <Select
                value={value.match}
                onValueChange={(match) =>
                  onValueChange({ ...value, match: match === "any" ? "any" : "all" })
                }
              >
                <SelectTrigger aria-label={labels.match} className="h-9 w-auto gap-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{labels.all}</SelectItem>
                  <SelectItem value="any">{labels.any}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          <ul className="space-y-2">
            {conditions.map((condition, index) => {
              const field = fields.find((f) => f.id === condition.field)
              const type = field?.type ?? "text"
              return (
                <li key={condition.id}>
                  <div
                    role="group"
                    aria-label={labels.condition(index + 1)}
                    className="border-border grid grid-cols-[minmax(0,1fr)_auto] gap-2 rounded-md border p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] sm:border-0 sm:p-0"
                  >
                    <Select
                      value={condition.field}
                      onValueChange={(id) => {
                        const next = fields.find((f) => f.id === id)
                        if (!next) return
                        update(condition.id, {
                          field: id,
                          operator: OPERATORS[next.type][0],
                          value: "",
                        })
                      }}
                    >
                      <SelectTrigger
                        aria-label={labels.field}
                        data-filter-field=""
                        className="col-start-1 h-9"
                      >
                        <SelectValue placeholder={labels.field} />
                      </SelectTrigger>
                      <SelectContent>
                        {fields.map((f) => (
                          <SelectItem key={f.id} value={f.id}>
                            {f.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select
                      value={condition.operator}
                      onValueChange={(operator) =>
                        update(condition.id, { operator: operator as FilterOperator })
                      }
                    >
                      <SelectTrigger
                        aria-label={labels.operator}
                        className="col-start-1 h-9 sm:col-start-2"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {OPERATORS[type].map((operator) => (
                          <SelectItem key={operator} value={operator}>
                            {labels.operators[operator]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {needsValue(condition.operator) && (
                      <div className="col-start-1 sm:col-start-3">
                        <ValueControl
                          field={field}
                          value={condition.value}
                          onChange={(next) => update(condition.id, { value: next })}
                          labels={labels}
                        />
                      </div>
                    )}

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={labels.remove(index + 1)}
                      onClick={() => remove(condition.id)}
                      className="col-start-2 row-start-1 sm:col-start-4"
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </div>
                </li>
              )
            })}
          </ul>
        </>
      )}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          ref={addRef}
          variant="outline"
          size="sm"
          icon={<Plus aria-hidden="true" />}
          onClick={add}
          disabled={fields.length === 0}
        >
          {labels.add}
        </Button>
        {conditions.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setConditions([])
              addRef.current?.focus()
            }}
          >
            {labels.clear}
          </Button>
        )}
      </div>
    </div>
  )
}

function ValueControl({
  field,
  value,
  onChange,
  labels,
}: {
  field: FilterField | undefined
  value: string
  onChange: (value: string) => void
  labels: FilterBuilderLabels
}) {
  if (field?.type === "select" || field?.type === "boolean") {
    const options =
      field.type === "boolean"
        ? [
            { value: "true", label: labels.yes },
            { value: "false", label: labels.no },
          ]
        : (field.options ?? [])
    return (
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={labels.value} className="h-9">
          <SelectValue placeholder={labels.chooseValue} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }
  return (
    <Input
      type={field?.type === "number" || field?.type === "date" ? field.type : "text"}
      {...(field?.type === "number" ? { step: "any" } : {})}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={labels.value}
      placeholder={labels.value}
      className="h-9"
    />
  )
}

// ── FilterBuilderButton ───────────────────────────────────────────────────────

export interface FilterBuilderButtonProps extends FilterBuilderProps {
  align?: "start" | "center" | "end"
}

/** The builder inside a popover, opened by a button that counts the active filters. */
export function FilterBuilderButton({
  align = "start",
  className,
  ...props
}: FilterBuilderButtonProps) {
  const title = props.labels?.title ?? DEFAULT_LABELS.title
  const count = getActiveConditions(props.value).length
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          icon={<ListFilter aria-hidden="true" />}
          className={className}
        >
          {title}
          {count > 0 && (
            <Badge variant="secondary" className="px-1.5 tabular-nums">
              {count}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align={align}
        aria-label={title}
        collisionPadding={16}
        className="max-h-[var(--radix-popover-content-available-height)] w-[calc(100vw-2rem)] max-w-xl overflow-y-auto"
      >
        <FilterBuilder {...props} />
      </PopoverContent>
    </Popover>
  )
}
