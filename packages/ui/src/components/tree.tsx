"use client"

import * as React from "react"
import { Check, ChevronRight, LoaderCircle, Minus } from "lucide-react"
import { cn } from "@aetherstack/utils"

export interface TreeNode {
  id: string
  label: string
  icon?: React.ReactNode
  children?: readonly TreeNode[]
  /** Shows an expand arrow before the children are loaded. */
  hasChildren?: boolean
  /** Shows a spinner while the children load. */
  loading?: boolean
  disabled?: boolean
}

export interface TreeProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect" | "children" | "role"
> {
  /** Accessible name of the tree. */
  label: string
  nodes: readonly TreeNode[]
  expandedIds?: readonly string[]
  defaultExpandedIds?: readonly string[]
  onExpandedIdsChange?: (ids: string[]) => void
  /** The highlighted item, such as an open file. */
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelectedIdChange?: (id: string) => void
  /** Adds checkboxes. Checking a parent checks everything inside it. */
  checkable?: boolean
  /** Ids of the checked items that have no children. Parents follow from them. */
  checkedIds?: readonly string[]
  defaultCheckedIds?: readonly string[]
  onCheckedIdsChange?: (ids: string[]) => void
  renderLabel?: (node: TreeNode) => React.ReactNode
}

interface VisibleNode {
  node: TreeNode
  level: number
  position: number
  setSize: number
  parentId: string | null
  disabled: boolean
}

const NO_IDS: readonly string[] = []

const isParent = (node: TreeNode) => node.hasChildren === true || (node.children?.length ?? 0) > 0

function flatten(
  nodes: readonly TreeNode[],
  expanded: ReadonlySet<string>,
  level = 1,
  parentId: string | null = null,
  parentDisabled = false,
): VisibleNode[] {
  return nodes.flatMap((node, index) => {
    const disabled = parentDisabled || node.disabled === true
    return [
      { node, level, position: index + 1, setSize: nodes.length, parentId, disabled },
      ...(expanded.has(node.id)
        ? flatten(node.children ?? [], expanded, level + 1, node.id, disabled)
        : []),
    ]
  })
}

/** Items below a node that have no children of their own, or the node itself. */
function getLeaves(node: TreeNode, onlyEnabled: boolean): string[] {
  if (onlyEnabled && node.disabled) return []
  if (node.children === undefined || node.children.length === 0) return [node.id]
  return node.children.flatMap((child) => getLeaves(child, onlyEnabled))
}

function useControllable<T>(controlled: T | undefined, defaultValue: T) {
  const [internal, setInternal] = React.useState(defaultValue)
  return [controlled !== undefined ? controlled : internal, setInternal] as const
}

const Tree = React.forwardRef<HTMLDivElement, TreeProps>(
  (
    {
      label,
      nodes,
      expandedIds: expandedProp,
      defaultExpandedIds = NO_IDS,
      onExpandedIdsChange,
      selectedId: selectedProp,
      defaultSelectedId = null,
      onSelectedIdChange,
      checkable = false,
      checkedIds: checkedProp,
      defaultCheckedIds = NO_IDS,
      onCheckedIdsChange,
      renderLabel,
      className,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [expandedIds, setExpandedIds] = useControllable(expandedProp, defaultExpandedIds)
    const [selectedId, setSelectedId] = useControllable(selectedProp, defaultSelectedId)
    const [checkedIds, setCheckedIds] = useControllable(checkedProp, defaultCheckedIds)
    const [focusedId, setFocusedId] = React.useState<string | null>(null)
    const itemRefs = React.useRef(new Map<string, HTMLDivElement>())
    const typeahead = React.useRef({ text: "", time: 0 })

    const expanded = new Set(expandedIds)
    const checked = new Set(checkedIds)
    const visible = flatten(nodes, expanded)
    const tabStop =
      visible.find((item) => item.node.id === focusedId) ??
      visible.find((item) => item.node.id === selectedId) ??
      visible[0]

    const focusItem = (item: VisibleNode | undefined) => {
      if (item === undefined) return
      setFocusedId(item.node.id)
      itemRefs.current.get(item.node.id)?.focus()
    }

    const setExpanded = (id: string, open: boolean) => {
      const next = open ? [...expandedIds, id] : expandedIds.filter((other) => other !== id)
      setExpandedIds(next)
      onExpandedIdsChange?.(next)
    }

    const getChecked = (node: TreeNode): boolean | "mixed" => {
      const leaves = getLeaves(node, false)
      const count = leaves.filter((id) => checked.has(id)).length
      return count === 0 ? false : count === leaves.length ? true : "mixed"
    }

    const toggleChecked = (node: TreeNode) => {
      const leaves = getLeaves(node, true)
      const allChecked = leaves.every((id) => checked.has(id))
      const next = allChecked
        ? checkedIds.filter((id) => !leaves.includes(id))
        : [...checkedIds, ...leaves.filter((id) => !checked.has(id))]
      setCheckedIds(next)
      onCheckedIdsChange?.(next)
    }

    const activate = ({ node, disabled }: VisibleNode) => {
      if (disabled) return
      if (checkable) {
        toggleChecked(node)
        return
      }
      setSelectedId(node.id)
      onSelectedIdChange?.(node.id)
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented || tabStop === undefined) return
      const index = visible.indexOf(tabStop)
      const { node } = tabStop
      const isRtl = getComputedStyle(event.currentTarget).direction === "rtl"
      const openKey = isRtl ? "ArrowLeft" : "ArrowRight"
      const closeKey = isRtl ? "ArrowRight" : "ArrowLeft"

      if (event.key === "ArrowDown") focusItem(visible[index + 1])
      else if (event.key === "ArrowUp") focusItem(visible[index - 1])
      else if (event.key === "Home") focusItem(visible[0])
      else if (event.key === "End") focusItem(visible[visible.length - 1])
      else if (event.key === openKey) {
        if (isParent(node) && !expanded.has(node.id)) setExpanded(node.id, true)
        else if (visible[index + 1]?.parentId === node.id) focusItem(visible[index + 1])
      } else if (event.key === closeKey) {
        if (isParent(node) && expanded.has(node.id)) setExpanded(node.id, false)
        else focusItem(visible.find((item) => item.node.id === tabStop.parentId))
      } else if (event.key === "Enter" || event.key === " ") {
        activate(tabStop)
      } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const now = Date.now()
        const previous = now - typeahead.current.time < 500 ? typeahead.current.text : ""
        const text = previous + event.key.toLowerCase()
        typeahead.current = { text, time: now }
        // A new search starts after the current item; a longer one may keep it.
        const start = text.length > 1 ? index : index + 1
        const ordered = [...visible.slice(start), ...visible.slice(0, start)]
        focusItem(ordered.find((item) => item.node.label.toLowerCase().startsWith(text)))
      } else return
      event.preventDefault()
    }

    return (
      <div
        {...props}
        ref={ref}
        role="tree"
        aria-label={label}
        aria-multiselectable={checkable || undefined}
        onKeyDown={handleKeyDown}
        className={cn("text-sm", className)}
      >
        {visible.map((item) => {
          const { node, level, disabled } = item
          const parent = isParent(node)
          const isExpanded = expanded.has(node.id)
          const isSelected = !checkable && node.id === selectedId
          const checkedState = checkable ? getChecked(node) : undefined
          return (
            <div
              key={node.id}
              ref={(element) => {
                if (element) itemRefs.current.set(node.id, element)
                else itemRefs.current.delete(node.id)
              }}
              role="treeitem"
              aria-label={node.label}
              aria-level={level}
              aria-posinset={item.position}
              aria-setsize={item.setSize}
              aria-expanded={parent ? isExpanded : undefined}
              aria-selected={checkable ? undefined : isSelected}
              aria-checked={checkedState}
              aria-disabled={disabled || undefined}
              aria-busy={node.loading || undefined}
              tabIndex={item === tabStop ? 0 : -1}
              onFocus={() => setFocusedId(node.id)}
              onClick={() => activate(item)}
              style={{ paddingInlineStart: `${(level - 1) * 1.25 + 0.25}rem` }}
              className={cn(
                "focus-visible:ring-ring flex min-h-9 cursor-default select-none items-center gap-2 rounded-md pe-2 outline-none focus-visible:ring-2 focus-visible:ring-inset",
                isSelected
                  ? "bg-accent text-accent-foreground font-medium"
                  : !disabled && "hover:bg-muted",
                disabled && "cursor-not-allowed opacity-50",
              )}
            >
              <span
                aria-hidden="true"
                className="text-muted-foreground flex size-6 shrink-0 items-center justify-center"
                onClick={(event) => {
                  if (!parent) return
                  event.stopPropagation()
                  setExpanded(node.id, !isExpanded)
                }}
              >
                {node.loading ? (
                  <LoaderCircle className="size-4 motion-safe:animate-spin" />
                ) : (
                  parent && (
                    <ChevronRight
                      className={cn(
                        "size-4 motion-safe:transition-transform",
                        isExpanded ? "rotate-90" : "rtl:rotate-180",
                      )}
                    />
                  )
                )}
              </span>
              {checkable && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "border-primary flex size-4 shrink-0 items-center justify-center rounded-sm border",
                    checkedState !== false && "bg-primary text-primary-foreground",
                  )}
                >
                  {checkedState === true && <Check className="size-3" />}
                  {checkedState === "mixed" && <Minus className="size-3" />}
                </span>
              )}
              {node.icon !== undefined && (
                <span aria-hidden="true" className="shrink-0 [&_svg]:size-4">
                  {node.icon}
                </span>
              )}
              <span className="min-w-0 flex-1 truncate">
                {renderLabel !== undefined ? renderLabel(node) : node.label}
              </span>
            </div>
          )
        })}
      </div>
    )
  },
)
Tree.displayName = "Tree"

export { Tree }
