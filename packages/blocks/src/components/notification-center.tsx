"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"
import { Button, Badge } from "@aetherstack/ui"

export type NotificationType = "info" | "success" | "warning" | "error"

export interface NotificationEntry {
  id: string
  title: string
  description?: string
  timestamp: Date | string
  read?: boolean
  icon?: React.ReactNode
  type?: NotificationType
}

export interface NotificationCenterProps {
  notifications?: NotificationEntry[]
  onMarkRead?: (id: string) => void
  onMarkAllRead?: () => void
  onDismiss?: (id: string) => void
  className?: string
}

// The server and initial browser render must agree even if the page was exported days ago.
const subscribeToHydration = () => () => {}
function NotificationTime({ timestamp }: { timestamp: Date | string }) {
  const hydrated = React.useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  )
  const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp
  if (Number.isNaN(date.getTime())) return typeof timestamp === "string" ? timestamp : null
  const iso = date.toISOString()
  return (
    <time dateTime={iso} title={iso}>
      {hydrated ? relativeTime(date.getTime()) : iso.slice(0, 10)}
    </time>
  )
}

function relativeTime(ts: number): string {
  const diffMs = Date.now() - ts
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHr = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHr / 24)
  if (diffSec < 60) return "just now"
  if (diffMin < 60) return `${diffMin} min ago`
  if (diffHr < 24) return `${diffHr} hr ago`
  return `${diffDay} day${diffDay !== 1 ? "s" : ""} ago`
}

const TYPE_ICONS: Record<NotificationType, React.ReactNode> = {
  info: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-info"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  ),
  success: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-success"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  warning: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-warning"
      aria-hidden
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
  error: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-destructive"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  ),
}

/** A single notification row, exported for external composition */
export function NotificationItem({
  notification,
  onMarkRead,
  onDismiss,
}: {
  notification: NotificationEntry
  onMarkRead?: (id: string) => void
  onDismiss?: (id: string) => void
}) {
  const typeIcon =
    notification.icon ?? (notification.type ? TYPE_ICONS[notification.type] : TYPE_ICONS.info)

  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-lg px-3 py-3 transition-colors",
        !notification.read && "bg-primary/5",
        "hover:bg-muted/50",
      )}
    >
      {/* Type icon */}
      <div className="bg-muted mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
        {typeIcon}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm leading-snug",
            notification.read ? "text-muted-foreground font-normal" : "text-foreground font-medium",
          )}
        >
          {!notification.read && <span className="sr-only">Unread: </span>}
          {notification.title}
        </p>
        {notification.description && (
          <p className="text-muted-foreground mt-0.5 line-clamp-2 text-xs">
            {notification.description}
          </p>
        )}
        <p className="text-muted-foreground mt-1 text-xs">
          <NotificationTime timestamp={notification.timestamp} />
        </p>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-1 transition-opacity focus-within:opacity-100 group-hover:opacity-100 [@media(hover:hover)]:opacity-0">
        {!notification.read && onMarkRead && (
          <button
            type="button"
            onClick={() => onMarkRead(notification.id)}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring flex h-6 w-6 items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2"
            aria-label={`Mark as read: ${notification.title}`}
            title="Mark as read"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={() => onDismiss(notification.id)}
            className="text-muted-foreground hover:text-destructive focus-visible:ring-ring flex h-6 w-6 items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2"
            aria-label={`Dismiss: ${notification.title}`}
            title="Dismiss"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export function NotificationCenter({
  notifications = [],
  onMarkRead,
  onMarkAllRead,
  onDismiss,
  className,
}: NotificationCenterProps) {
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className={cn("border-border bg-card w-full rounded-xl border shadow-sm", className)}>
      {/* Header */}
      <div className="border-border flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <h2 className="text-foreground text-sm font-semibold">Notifications</h2>
          {unreadCount > 0 && (
            <Badge variant="default" className="h-5 min-w-5 px-1.5 text-xs tabular-nums">
              {unreadCount}
            </Badge>
          )}
        </div>
        {unreadCount > 0 && onMarkAllRead && (
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground h-7 text-xs"
            onClick={onMarkAllRead}
          >
            Mark all read
          </Button>
        )}
      </div>

      {/* List */}
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-muted-foreground mb-3"
            aria-hidden
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <p className="text-muted-foreground text-sm font-medium">All caught up</p>
          <p className="text-muted-foreground mt-1 text-xs">No new notifications.</p>
        </div>
      ) : (
        <ul className="divide-border/50 divide-y p-2">
          {notifications.map((notification) => (
            <li key={notification.id}>
              <NotificationItem
                notification={notification}
                {...(onMarkRead && { onMarkRead })}
                {...(onDismiss && { onDismiss })}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
