"use client"

import { useState, type ReactNode } from "react"
import { RotateCcw, Smartphone, Monitor } from "lucide-react"
import { DirectionProvider } from "@radix-ui/react-direction"
import { cn } from "@aetherstack/utils"

export function PreviewFrame({
  children,
  scale = 1,
  height,
}: {
  children: ReactNode
  scale?: number
  height?: string
}) {
  const [narrow, setNarrow] = useState(false)
  const [rtl, setRtl] = useState(false)
  const [revision, setRevision] = useState(0)
  const button =
    "focus-visible:ring-ring hover:bg-muted hover:text-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 focus-visible:outline-none focus-visible:ring-2"
  const zoom = narrow ? 1 : scale
  return (
    <div data-doc-preview className="border-border bg-card overflow-hidden rounded-xl border">
      <div
        className="border-border text-muted-foreground flex flex-wrap items-center justify-end gap-1 border-b p-1.5 text-xs font-medium"
        role="group"
        aria-label="Preview controls"
      >
        <button
          type="button"
          className={button}
          aria-pressed={narrow}
          onClick={() => setNarrow(!narrow)}
        >
          {narrow ? <Smartphone size={15} aria-hidden /> : <Monitor size={15} aria-hidden />} Narrow
        </button>
        <button type="button" className={button} aria-pressed={rtl} onClick={() => setRtl(!rtl)}>
          RTL
        </button>
        <button type="button" className={button} onClick={() => setRevision((n) => n + 1)}>
          <RotateCcw size={14} aria-hidden />
          Reset
        </button>
      </div>
      <div className={cn("bg-muted/50", narrow && "p-2 sm:p-4")}>
        <div
          dir={rtl ? "rtl" : "ltr"}
          className={cn(
            "bg-background relative mx-auto",
            narrow && "border-border max-w-[360px] overflow-hidden rounded-lg border",
          )}
          style={height ? { height } : undefined}
        >
          <div
            key={revision}
            tabIndex={height ? 0 : undefined}
            role={height ? "region" : undefined}
            aria-label={height ? "Block preview" : undefined}
            className={cn(
              "focus-visible:ring-ring overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset",
              height
                ? "absolute start-0 top-0 h-full w-full"
                : "flex min-h-[180px] items-center justify-center px-1 py-4 [justify-content:safe_center] min-[360px]:px-4 sm:p-8",
            )}
            style={
              zoom === 1
                ? undefined
                : {
                    width: 100 / zoom + "%",
                    height: 100 / zoom + "%",
                    transform: "scale(" + zoom + ")",
                    transformOrigin: rtl ? "top right" : "top left",
                  }
            }
          >
            <DirectionProvider dir={rtl ? "rtl" : "ltr"}>{children}</DirectionProvider>
          </div>
        </div>
      </div>
    </div>
  )
}
