"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@aetherstack/ui"

interface AIAssistantPanelProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title?: string
  children?: React.ReactNode
  footer?: React.ReactNode
  side?: "right" | "left"
  className?: string
}

function AIAssistantPanel({
  open,
  onOpenChange,
  title = "AI Assistant",
  children,
  footer,
  side = "right",
  className,
}: AIAssistantPanelProps) {
  return (
    <Sheet
      {...(open !== undefined ? { open } : {})}
      {...(onOpenChange !== undefined ? { onOpenChange } : {})}
    >
      <SheetContent
        side={side}
        aria-describedby={undefined}
        className={cn("flex w-[420px] max-w-full flex-col p-0 sm:max-w-[420px]", className)}
      >
        <SheetHeader className="border-border border-b py-3 pl-4 pr-12 text-left">
          <SheetTitle className="text-base">{title}</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">{children}</div>

        {footer && <div className="border-border shrink-0 border-t p-4">{footer}</div>}
      </SheetContent>
    </Sheet>
  )
}

export { AIAssistantPanel }
