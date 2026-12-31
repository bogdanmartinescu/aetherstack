import * as React from "react"
import { cn } from "@aetherstack/utils"

const ACTIVITY_TONES = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-accent text-accent-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  destructive: "bg-destructive text-destructive-foreground",
} as const

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ActivityEntry {
  id: string
  user?: string
  action: string
  target?: string
  timestamp: Date | string
  icon?: React.ReactNode
  avatarUrl?: string
  /** Colour behind the icon. */
  tone?: keyof typeof ACTIVITY_TONES
  /** Content under the line, such as a comment or a preview of the change. */
  detail?: React.ReactNode
}

export interface ActivityItemProps {
  item: ActivityEntry
  className?: string
}

export interface ActivityFeedProps {
  items: ActivityEntry[]
  /** `list` has lines between the rows and `compact` puts each entry on one line. */
  variant?: "timeline" | "list" | "compact"
  /** Puts entries under "Today", "Yesterday" or their date. Entries need real dates. */
  groupByDay?: boolean
  /** Shown when there are no entries. */
  emptyMessage?: React.ReactNode
  /** Accessible name of the list. */
  label?: string
  className?: string
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function formatRelativeTime(timestamp: Date | string): string {
  const date = timestamp instanceof Date ? timestamp : new Date(timestamp)
  // Not a date, so already worded by the caller ("Yesterday").
  if (Number.isNaN(date.getTime())) return typeof timestamp === "string" ? timestamp : ""
  const diffMs = Date.now() - date.getTime()
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSeconds < 60) return "just now"
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`
  return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`
}

function dayLabel(timestamp: Date | string): string {
  const date = timestamp instanceof Date ? timestamp : new Date(timestamp)
  if (Number.isNaN(date.getTime())) return typeof timestamp === "string" ? timestamp : ""
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  if (date.toDateString() === today.toDateString()) return "Today"
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday"
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    ...(date.getFullYear() === today.getFullYear() ? {} : { year: "numeric" }),
  })
}

function ActivityTime({ timestamp, className }: { timestamp: Date | string; className?: string }) {
  const date = timestamp instanceof Date ? timestamp : new Date(timestamp)
  const isDate = !Number.isNaN(date.getTime())
  return (
    <time
      {...(isDate ? { dateTime: date.toISOString() } : {})}
      className={cn("text-muted-foreground text-xs", className)}
    >
      {formatRelativeTime(timestamp)}
    </time>
  )
}

// ── ActivityItem ──────────────────────────────────────────────────────────────

// The feed sets the look through a data attribute, so both parts stay server components.
export function ActivityItem({ item, className }: ActivityItemProps) {
  return (
    <li
      className={cn(
        "relative flex gap-3 pb-6 pl-8 last:pb-0",
        "group-data-[variant=list]/feed:py-3 group-data-[variant=list]/feed:pl-10 group-data-[variant=list]/feed:last:pb-3",
        "group-data-[variant=compact]/feed:py-1 group-data-[variant=compact]/feed:pl-7",
        className,
      )}
    >
      {/* Avatar / icon */}
      <div
        className={cn(
          "ring-background absolute left-0 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-semibold ring-2 [&_svg]:h-3.5 [&_svg]:w-3.5",
          "group-data-[variant=compact]/feed:h-5 group-data-[variant=compact]/feed:w-5 group-data-[variant=compact]/feed:text-[9px] group-data-[variant=compact]/feed:ring-0 group-data-[variant=compact]/feed:[&_svg]:h-3 group-data-[variant=compact]/feed:[&_svg]:w-3",
          ACTIVITY_TONES[item.tone ?? "default"],
        )}
      >
        {item.avatarUrl ? (
          <img src={item.avatarUrl} alt="" className="h-full w-full object-cover" />
        ) : item.icon ? (
          item.icon
        ) : item.user ? (
          <span aria-hidden="true">{getInitials(item.user)}</span>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
          </svg>
        )}
      </div>

      <div className="min-w-0 flex-1 group-data-[variant=compact]/feed:flex group-data-[variant=compact]/feed:items-baseline group-data-[variant=compact]/feed:justify-between group-data-[variant=compact]/feed:gap-3">
        <p className="text-foreground text-sm group-data-[variant=compact]/feed:truncate">
          {item.user && <span className="font-medium">{item.user} </span>}
          <span>{item.action}</span>
          {item.target && <span className="font-medium"> {item.target}</span>}
        </p>
        <ActivityTime
          timestamp={item.timestamp}
          className="mt-0.5 block shrink-0 group-data-[variant=compact]/feed:mt-0"
        />
        {item.detail && (
          <div className="border-border bg-muted/40 text-foreground mt-2 rounded-lg border px-3 py-2 text-sm group-data-[variant=compact]/feed:hidden">
            {item.detail}
          </div>
        )}
      </div>
    </li>
  )
}

// ── ActivityFeed ──────────────────────────────────────────────────────────────

export function ActivityFeed({
  items,
  variant = "timeline",
  groupByDay = false,
  emptyMessage,
  label = "Activity feed",
  className,
}: ActivityFeedProps) {
  if (items.length === 0 && emptyMessage) {
    return (
      <div className={cn("text-muted-foreground py-8 text-center text-sm", className)}>
        {emptyMessage}
      </div>
    )
  }

  const groups: { day: string | null; items: ActivityEntry[] }[] = []
  for (const item of items) {
    const day = groupByDay ? dayLabel(item.timestamp) : null
    const last = groups[groups.length - 1]
    if (last && last.day === day) last.items.push(item)
    else groups.push({ day, items: [item] })
  }
  if (groups.length === 0) groups.push({ day: null, items: [] })

  return (
    <div data-variant={variant} className={cn("group/feed space-y-6", className)}>
      {groups.map((group, index) => (
        <div key={`${group.day}-${index}`}>
          {group.day && (
            <p className="text-muted-foreground mb-3 text-xs font-semibold">{group.day}</p>
          )}
          <div className="relative">
            {variant === "timeline" && (
              <div className="bg-border absolute left-3.5 top-0 h-full w-px" aria-hidden="true" />
            )}
            <ul
              className={cn("space-y-0", variant === "list" && "divide-border divide-y")}
              role="list"
              aria-label={group.day ? `${label}, ${group.day}` : label}
            >
              {group.items.map((item) => (
                <ActivityItem key={item.id} item={item} />
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}
