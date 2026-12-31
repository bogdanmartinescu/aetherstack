"use client"

import { useCopy } from "./use-copy"
import { cn } from "@aetherstack/utils"

interface CodeBlockProps {
  code: string
  lang?: string
  filename?: string
  className?: string
}

export function CodeBlock({ code, filename, className }: CodeBlockProps) {
  const { code: codeRef, copy, copied, manual, message } = useCopy(code.trim())
  return (
    <div
      className={cn(
        "border-border bg-muted/50 relative overflow-hidden rounded-lg border",
        className,
      )}
    >
      <div className="border-border bg-muted flex items-center justify-between gap-3 border-b px-3 py-1">
        <span className="text-muted-foreground font-mono text-xs [overflow-wrap:anywhere]">
          {filename}
        </span>
        <button
          type="button"
          onClick={copy}
          className="focus-visible:ring-ring text-muted-foreground hover:bg-background hover:text-foreground min-h-9 shrink-0 rounded-md px-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2"
          aria-label={filename ? "Copy " + filename : "Copy code"}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <span aria-live="polite" className={manual ? "block px-4 pt-3 text-xs" : "sr-only"}>
        {message}
      </span>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code ref={codeRef} className="text-foreground font-mono">
          {code.trim()}
        </code>
      </pre>
    </div>
  )
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-[0.85em]">
      {children}
    </code>
  )
}
