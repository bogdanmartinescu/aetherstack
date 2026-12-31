"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@aetherstack/ui"
import {
  CommandGroup,
  CommandItem,
  CommandPalette,
  CommandPaletteEmpty,
  CommandPaletteInput,
  CommandPaletteList,
} from "@aetherstack/patterns"
import { nav, searchKeywords } from "@/lib/docs-nav"

/**
 * Every typed word has to appear in the page name or its keywords. The default
 * fuzzy match ranks "Charts" above "Chat Bubble" for "chat".
 */
function matchPage(value: string, search: string, keywords: string[] = []): number {
  const label = value.toLowerCase()
  const query = search.toLowerCase().trim()
  if (label.startsWith(query)) return 1
  const haystack = `${label} ${keywords.join(" ").toLowerCase()}`
  if (!query.split(/\s+/).every((word) => haystack.includes(word))) return 0
  if (label.includes(` ${query}`)) return 0.8
  if (label.includes(query)) return 0.6
  return 0.4
}

export function DocsSearch() {
  const [open, setOpen] = useState(false)
  const [shortcut, setShortcut] = useState("⌘K")
  const router = useRouter()

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) setShortcut("Ctrl K")

    function handleKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [])

  function handleSelect(href: string) {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border-border bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex h-9 items-center gap-2 rounded-md border px-2.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 lg:h-8 lg:px-3"
        aria-keyshortcuts="Meta+k Control+k"
      >
        <Search className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Search</span>
        <kbd className="border-border bg-background text-muted-foreground ml-2 hidden rounded border px-1.5 py-0.5 font-mono text-[10px] lg:inline-flex">
          {shortcut}
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0">
          <DialogTitle className="sr-only">Search documentation</DialogTitle>
          <DialogDescription className="sr-only">
            Type to filter pages, then press Enter to open one.
          </DialogDescription>
          <CommandPalette filter={matchPage}>
            {" "}
            <CommandPaletteInput
              placeholder="Search components, patterns, blocks…"
              className="pr-8"
            />
            <CommandPaletteList className="max-h-[min(24rem,60vh)]">
              <CommandPaletteEmpty>No matching pages.</CommandPaletteEmpty>
              {nav.map((g) => (
                <CommandGroup key={g.group} heading={g.group}>
                  {g.items.map((item) => (
                    <CommandItem
                      key={item.href}
                      value={`${item.label} ${g.group}`}
                      keywords={searchKeywords[item.href]}
                      onSelect={() => handleSelect(item.href)}
                    >
                      {item.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandPaletteList>
          </CommandPalette>
        </DialogContent>
      </Dialog>
    </>
  )
}
