"use client"

import { useCopy } from "../use-copy"
import { Check, Copy } from "lucide-react"
import { Button } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

export function InstallCommand({ command, className }: { command: string; className?: string }) {
  const { code, copy, copied, manual, message } = useCopy(command)
  return (
    <div
      className={cn(
        "border-border bg-muted/50 inline-grid min-h-10 min-w-0 max-w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 rounded-md border pl-4 pr-1 font-mono text-sm",
        className,
      )}
    >
      <span aria-hidden="true" className="text-muted-foreground select-none">
        $
      </span>
      <code
        ref={code}
        className="text-foreground min-w-0 whitespace-pre-wrap py-1.5 [overflow-wrap:anywhere]"
      >
        {command}
      </code>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        icon={copied ? <Check /> : <Copy />}
        aria-label={copied ? "Copied" : `Copy “${command}”`}
        onClick={copy}
        className="ml-auto shrink-0"
      />
      <span
        className={manual ? "col-span-full w-full pb-2 font-sans text-xs" : "sr-only"}
        aria-live="polite"
      >
        {message}
      </span>
    </div>
  )
}
