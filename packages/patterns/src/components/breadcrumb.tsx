"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@aetherstack/utils"

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbLinkProps {
  href: string
  className: string
  children: React.ReactNode
}

export interface BreadcrumbProps {
  /** From the top level to the current page. */
  items: BreadcrumbItem[]
  /** Shown between items. Defaults to a chevron that follows the reading direction. */
  separator?: React.ReactNode
  /** Hides the middle items behind a button when there are more than this. */
  maxItems?: number
  /** Renders links with your router, such as Next.js Link. */
  renderLink?: (props: BreadcrumbLinkProps) => React.ReactNode
  label?: string
  expandLabel?: string
  className?: string
}

const linkClass =
  "hover:text-foreground focus-visible:ring-ring rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2"

export function Breadcrumb({
  items,
  separator = <ChevronRight className="size-3.5 rtl:rotate-180" />,
  maxItems,
  renderLink = ({ children, ...props }) => <a {...props}>{children}</a>,
  label = "Breadcrumb",
  expandLabel = "Show hidden pages",
  className,
}: BreadcrumbProps) {
  const [expanded, setExpanded] = React.useState(false)
  const listRef = React.useRef<HTMLOListElement>(null)
  const limit = Math.max(2, maxItems ?? items.length)
  const isCollapsed = !expanded && items.length > limit
  // The first page always stays, next to the pages closest to the current one.
  const tail = items.length - (limit - 1)

  const expand = () => {
    setExpanded(true)
    // The button is about to disappear, so move focus to the first page it hid.
    requestAnimationFrame(() => {
      listRef.current?.querySelector<HTMLElement>('[data-index="1"] a')?.focus()
    })
  }

  return (
    <nav aria-label={label} className={cn("mb-2", className)}>
      <ol
        ref={listRef}
        className="text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm"
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          const isHidden = isCollapsed && index > 0 && index < tail
          if (isHidden && index > 1) return null
          return (
            <React.Fragment key={index}>
              <li data-index={index} className="min-w-0">
                {isHidden ? (
                  <button
                    type="button"
                    aria-label={expandLabel}
                    onClick={expand}
                    className={cn(linkClass, "px-1")}
                  >
                    …
                  </button>
                ) : item.href !== undefined && !isLast ? (
                  renderLink({ href: item.href, className: linkClass, children: item.label })
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={cn("break-words", isLast && "text-foreground font-medium")}
                  >
                    {item.label}
                  </span>
                )}
              </li>
              {!isLast && (
                <li aria-hidden="true" className="select-none">
                  {separator}
                </li>
              )}
            </React.Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
