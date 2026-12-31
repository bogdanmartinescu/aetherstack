"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, X } from "lucide-react"

export interface CatalogItem {
  name: string
  href: string
  description: string
}

export interface CatalogGroup {
  category: string
  items: CatalogItem[]
}

/** Filterable card grid used by the components, patterns and blocks index pages. */
export function Catalog({ groups, noun }: { groups: CatalogGroup[]; noun: string }) {
  const [query, setQuery] = useState("")
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const total = groups.reduce((sum, group) => sum + group.items.length, 0)

  const visible = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const text = `${item.name} ${item.description} ${group.category}`.toLowerCase()
        return words.every((word) => text.includes(word))
      }),
    }))
    .filter((group) => group.items.length > 0)
  const count = visible.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <div>
      <div className="mb-10 flex items-center gap-4">
        <div className="relative min-w-0 flex-1 sm:max-w-sm">
          <Search
            className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            aria-hidden="true"
          />
          {/* 16px text on phones, so iOS does not zoom in on focus */}
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("")
            }}
            placeholder={`Filter ${noun}`}
            aria-label={`Filter ${noun}`}
            className="border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring h-10 w-full rounded-md border pl-9 pr-9 text-base outline-none focus-visible:ring-2 sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="text-muted-foreground hover:text-foreground absolute right-0 top-0 flex h-10 w-10 items-center justify-center"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="text-muted-foreground shrink-0 text-sm tabular-nums" aria-live="polite">
          {words.length > 0 ? `${count} of ${total}` : `${total} ${noun}`}
        </p>
      </div>

      {visible.length === 0 && (
        <p className="border-border text-muted-foreground rounded-lg border border-dashed p-8 text-center text-sm">
          Nothing matches “{query.trim()}”. Try a shorter word.
        </p>
      )}

      <div className="space-y-10">
        {visible.map((group) => (
          <section key={group.category}>
            <h2 className="text-muted-foreground mb-4 text-xs font-semibold uppercase tracking-wider">
              {group.category}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-border bg-card hover:border-primary/40 hover:bg-muted/50 focus-visible:ring-ring group flex flex-col gap-1 rounded-lg border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2"
                >
                  <span className="text-foreground group-hover:text-primary text-sm font-medium transition-colors">
                    {item.name}
                  </span>
                  <span className="text-muted-foreground text-xs">{item.description}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
