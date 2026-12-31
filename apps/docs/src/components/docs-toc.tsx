"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { cn } from "@aetherstack/utils"

interface TocEntry {
  id: string
  text: string
  nested: boolean
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/** Page headings, without those that belong to a live preview or a tab that can be hidden. */
function collectHeadings(): TocEntry[] {
  const headings = document.querySelectorAll<HTMLHeadingElement>("#content h2, #content h3")
  const used = new Set<string>()
  const entries: TocEntry[] = []
  for (const heading of headings) {
    if (heading.closest("[data-doc-preview], [role=tabpanel]")) continue
    const text = heading.textContent?.trim()
    if (!text) continue
    if (!heading.id) {
      const base = slugify(text) || "section"
      let id = base
      for (let n = 2; used.has(id) || document.getElementById(id); n++) id = `${base}-${n}`
      heading.id = id
    }
    used.add(heading.id)
    entries.push({ id: heading.id, text, nested: heading.tagName === "H3" })
  }
  return entries
}

/** "On this page" column for wide screens. Also gives headings ids so sections can be linked. */
export function DocsToc() {
  const pathname = usePathname()
  const [entries, setEntries] = useState<TocEntry[]>([])
  const [activeId, setActiveId] = useState<string>()

  useEffect(() => {
    const found = collectHeadings()
    setEntries(found)

    // The browser looked for the hash before the headings had ids
    const hash = decodeURIComponent(window.location.hash.slice(1))
    if (found.some((entry) => entry.id === hash)) {
      document.getElementById(hash)?.scrollIntoView()
    }

    function update() {
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = atBottom ? found.at(-1)?.id : undefined
      if (!current) {
        for (const entry of found) {
          const top = document.getElementById(entry.id)?.getBoundingClientRect().top
          if (top !== undefined && top <= 120) current = entry.id
        }
      }
      setActiveId(current)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [pathname])

  return (
    <aside className="hidden w-48 shrink-0 py-10 xl:block">
      {entries.length > 1 && (
        <nav
          aria-labelledby="toc-title"
          className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto"
        >
          <p id="toc-title" className="text-foreground mb-3 text-xs font-semibold">
            On this page
          </p>
          <ul className="border-border border-l text-sm">
            {entries.map((entry) => (
              <li key={entry.id}>
                <a
                  href={`#${entry.id}`}
                  aria-current={entry.id === activeId ? "location" : undefined}
                  className={cn(
                    "-ml-px block border-l py-1 transition-colors",
                    entry.nested ? "pl-6" : "pl-3",
                    entry.id === activeId
                      ? "border-primary text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground border-transparent",
                  )}
                >
                  {entry.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  )
}
