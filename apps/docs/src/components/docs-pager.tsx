"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { getPager } from "@/lib/docs-nav"

const linkClass =
  "border-border hover:border-primary/40 hover:bg-muted/50 focus-visible:ring-ring flex min-w-0 flex-col gap-1 rounded-lg border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2"

/** Previous/next links between pages of the same section. */
export function DocsPager() {
  const { previous, next } = getPager(usePathname())
  if (!previous && !next) return null

  return (
    <nav aria-label="Previous and next page" className="mt-16 grid max-w-3xl grid-cols-2 gap-3">
      {previous && (
        <Link href={previous.href} className={linkClass}>
          <span className="text-muted-foreground flex items-center gap-1 text-xs">
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            Previous
          </span>
          <span className="text-foreground truncate text-sm font-medium">{previous.label}</span>
        </Link>
      )}
      {next && (
        <Link href={next.href} className={`${linkClass} col-start-2 items-end text-right`}>
          <span className="text-muted-foreground flex items-center gap-1 text-xs">
            Next
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </span>
          <span className="text-foreground max-w-full truncate text-sm font-medium">
            {next.label}
          </span>
        </Link>
      )}
    </nav>
  )
}
