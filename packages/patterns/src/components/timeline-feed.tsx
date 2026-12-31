import * as React from "react"
import { cn } from "@aetherstack/utils"

export interface TimelineEntry {
  id: string
  title: string
  description?: string
  timestamp: string
  icon?: React.ReactNode
  iconClassName?: string
  /** Where the entry stands. Later steps are drawn quieter, with a dashed line before them. */
  status?: "done" | "current" | "upcoming"
  /** Content under the description, such as images, tags or links. */
  content?: React.ReactNode
}

export interface TimelineItemProps {
  item: TimelineEntry
  isLast?: boolean
  className?: string
}

const STATUS_LABELS = { done: "Completed", current: "In progress", upcoming: "Upcoming" } as const

const MARKERS = {
  none: "border-border bg-background",
  done: "border-primary bg-primary text-primary-foreground",
  current: "border-primary bg-background text-primary ring-primary/20 ring-4",
  upcoming: "border-input bg-background text-muted-foreground",
} as const

// The feed sets the look through a data attribute, so both parts stay server components.
export function TimelineItem({ item, isLast = false, className }: TimelineItemProps) {
  const { status } = item
  return (
    <li
      {...(status === "current" ? { "aria-current": "step" as const } : {})}
      className={cn(
        "group/entry relative flex gap-4",
        !isLast && "pb-6 group-data-[size=sm]/timeline:pb-4",
        // Alternate: the marker sits in the middle and every second entry moves to the other side.
        "sm:group-data-[align=alternate]/timeline:w-1/2 sm:group-data-[align=alternate]/timeline:odd:translate-x-3.5 sm:group-data-[align=alternate]/timeline:odd:flex-row-reverse sm:group-data-[align=alternate]/timeline:odd:text-right sm:group-data-[align=alternate]/timeline:even:ml-[50%] sm:group-data-[align=alternate]/timeline:even:-translate-x-3.5",
        className,
      )}
    >
      {!isLast && (
        <div
          className={cn(
            "absolute bottom-0 left-3.5 top-7 border-l sm:group-data-[align=alternate]/timeline:group-odd/entry:left-auto sm:group-data-[align=alternate]/timeline:group-odd/entry:right-3.5",
            status === "done" ? "border-primary" : "border-border",
            (status === "current" || status === "upcoming") && "border-input border-dashed",
          )}
          aria-hidden="true"
        />
      )}

      <div
        className={cn(
          "relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border [&_svg]:h-3.5 [&_svg]:w-3.5",
          MARKERS[status ?? "none"],
          item.iconClassName,
        )}
        aria-hidden="true"
      >
        {item.icon ??
          (status === "done" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <div
              className={cn(
                "h-2 w-2 rounded-full",
                status === "upcoming" ? "bg-muted-foreground" : "bg-primary",
              )}
            />
          ))}
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 sm:group-data-[align=alternate]/timeline:block">
          <p
            className={cn(
              "text-sm font-medium",
              status === "upcoming" ? "text-muted-foreground" : "text-foreground",
            )}
          >
            {item.title}
            {status && <span className="sr-only"> ({STATUS_LABELS[status]})</span>}
          </p>
          <time className="text-muted-foreground shrink-0 text-xs">{item.timestamp}</time>
        </div>
        {item.description && (
          <p className="text-muted-foreground mt-0.5 text-pretty text-sm">{item.description}</p>
        )}
        {item.content && <div className="mt-3">{item.content}</div>}
      </div>
    </li>
  )
}

export interface TimelineFeedProps {
  items: TimelineEntry[]
  /** `alternate` puts entries on both sides of the line on wider screens. */
  align?: "start" | "alternate"
  /** Space between the entries. */
  size?: "sm" | "default"
  /** Accessible name of the list. */
  label?: string
  className?: string
}

export function TimelineFeed({
  items,
  align = "start",
  size = "default",
  label = "Timeline",
  className,
}: TimelineFeedProps) {
  return (
    <ol
      aria-label={label}
      data-align={align}
      data-size={size}
      className={cn("group/timeline relative", className)}
    >
      {items.map((item, index) => (
        <TimelineItem key={item.id} item={item} isLast={index === items.length - 1} />
      ))}
    </ol>
  )
}
