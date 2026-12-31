"use client"

import { Group, Panel, Separator } from "react-resizable-panels"
import type { GroupProps, SeparatorProps } from "react-resizable-panels"
import { GripVerticalIcon } from "lucide-react"
import { cn } from "@aetherstack/utils"

function ResizablePanelGroup({ className, ...props }: GroupProps) {
  return <Group className={cn("h-full w-full", className)} {...props} />
}
ResizablePanelGroup.displayName = "ResizablePanelGroup"

const ResizablePanel = Panel

interface ResizableHandleProps extends SeparatorProps {
  withHandle?: boolean
}

function ResizableHandle({ className, withHandle, ...props }: ResizableHandleProps) {
  return (
    <Separator
      className={cn(
        "bg-border hover:bg-input data-[separator=active]:bg-primary relative flex w-px items-center justify-center transition-colors",
        "after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2",
        "focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-1",
        // A horizontal line sits between panels that are stacked.
        "aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full",
        "aria-[orientation=horizontal]:after:inset-x-0 aria-[orientation=horizontal]:after:bottom-auto aria-[orientation=horizontal]:after:top-1/2 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:-translate-y-1/2 aria-[orientation=horizontal]:after:translate-x-0",
        "[&[aria-orientation=horizontal]>div]:rotate-90",
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div className="border-border bg-border z-10 flex h-4 w-3 items-center justify-center rounded-sm border">
          <GripVerticalIcon className="h-2.5 w-2.5" />
        </div>
      )}
    </Separator>
  )
}
ResizableHandle.displayName = "ResizableHandle"

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
