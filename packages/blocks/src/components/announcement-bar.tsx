import type { ReactNode } from "react"
import { cn } from "@aetherstack/utils"

export interface AnnouncementBarProps {
  variant?: "solid" | "soft" | "outline"
  children: ReactNode
  action?: { href: string; label: string }
  className?: string
}

export function AnnouncementBar({
  variant = "solid",
  children,
  action,
  className,
}: AnnouncementBarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center text-sm [overflow-wrap:anywhere]",
        variant === "solid" && "bg-primary text-primary-foreground",
        variant === "soft" && "bg-accent text-accent-foreground",
        variant === "outline" && "bg-background border-border text-foreground border-y",
        className,
      )}
    >
      <span>{children}</span>
      {action && (
        <a
          className="rounded-sm py-1 font-medium underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          href={action.href}
        >
          {action.label}
        </a>
      )}
    </div>
  )
}
