"use client"

import { useSyncExternalStore } from "react"
import { Check, Palette } from "lucide-react"
import { accentColors, type AccentColor } from "@aetherstack/themes"
import { Popover, PopoverTrigger, PopoverContent } from "@aetherstack/ui"

const key = "aether-accent"
const eventName = "aether-accent-change"
function subscribe(listener: () => void) {
  window.addEventListener(eventName, listener)
  return () => window.removeEventListener(eventName, listener)
}
function readAccent() {
  return document.documentElement.dataset.accent ?? ""
}
function selectAccent(id: string) {
  if (id) document.documentElement.dataset.accent = id
  else delete document.documentElement.dataset.accent
  window.dispatchEvent(new Event(eventName))
  try {
    if (id) localStorage.setItem(key, id)
    else localStorage.removeItem(key)
  } catch {
    /* Color selection also works without storage. */
  }
}

export function AccentPicker({ inline = false }: { inline?: boolean }) {
  const active = useSyncExternalStore(subscribe, readAccent, () => "")
  const current = accentColors.find((item) => item.id === active)
  const name = current?.label ?? "Default"
  const swatch = ({ id, label }: AccentColor) => (
    <button
      type="button"
      key={id}
      data-accent={id}
      title={label}
      aria-label={label}
      aria-pressed={active === id}
      onClick={() => selectAccent(id)}
      className="focus-visible:ring-ring grid size-9 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2"
    >
      <span className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-full">
        {active === id && <Check size={15} aria-hidden />}
      </span>
    </button>
  )
  return (
    <div className="flex flex-wrap items-center gap-1">
      {inline && (
        <div role="group" aria-label="Quick accent colors" className="flex items-center">
          {accentColors
            .filter(({ id }) => ["violet", "blue", "jade", "copper", "pink"].includes(id))
            .map(swatch)}
        </div>
      )}
      <Popover>
        <PopoverTrigger
          type="button"
          aria-label={(inline ? "All colors, " : "Accent color, ") + name}
          className="border-border bg-card hover:bg-muted focus-visible:ring-ring inline-flex min-h-9 min-w-9 items-center justify-center gap-2 rounded-md border px-2 text-sm focus-visible:outline-none focus-visible:ring-2"
        >
          {inline ? (
            <>
              <Palette size={16} aria-hidden />
              All colors
            </>
          ) : (
            <span className="bg-primary size-4 rounded-full" />
          )}
        </PopoverTrigger>
        <PopoverContent
          aria-label="Choose an accent"
          align="end"
          collisionPadding={12}
          className="max-h-[var(--radix-popover-content-available-height)] w-64 overflow-auto"
        >
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-semibold" aria-live="polite">
              {name}
            </span>
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground min-h-9 text-xs underline underline-offset-4"
              onClick={() => selectAccent("")}
            >
              Use default
            </button>
          </div>
          <div
            role="group"
            aria-label="Accent colors"
            className="mt-2 grid grid-cols-4 justify-items-center gap-2"
          >
            {accentColors.map(swatch)}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
