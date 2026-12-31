"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"
import { cn } from "@aetherstack/utils"

export interface SeparatorProps extends React.ComponentPropsWithoutRef<
  typeof SeparatorPrimitive.Root
> {
  /** Text in the middle of a horizontal line, such as "or". */
  label?: React.ReactNode
}

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  SeparatorProps
>(({ className, orientation = "horizontal", decorative = true, label, ...props }, ref) => {
  if (label != null && orientation === "horizontal") {
    return (
      <div
        ref={ref}
        className={cn(
          "text-muted-foreground before:bg-border after:bg-border flex w-full items-center gap-3 text-xs before:h-px before:flex-1 after:h-px after:flex-1",
          className,
        )}
        {...props}
      >
        {label}
      </div>
    )
  }
  return (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "bg-border shrink-0",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className,
      )}
      {...props}
    />
  )
})
Separator.displayName = "Separator"

export { Separator }
