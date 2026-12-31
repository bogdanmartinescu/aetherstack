"use client"
import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"
import { cn } from "@aetherstack/utils"

const Collapsible = CollapsiblePrimitive.Root
const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger

export interface CollapsibleContentProps extends React.ComponentPropsWithoutRef<
  typeof CollapsiblePrimitive.CollapsibleContent
> {
  /** Slides open and closed. Anything that sticks out of the content is cut off. */
  animated?: boolean
}

const CollapsibleContent = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.CollapsibleContent>,
  CollapsibleContentProps
>(({ className, animated = false, ...props }, ref) => (
  <CollapsiblePrimitive.CollapsibleContent
    ref={ref}
    className={cn(
      // The accordion animation reads its height from this variable.
      animated &&
        "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden [--radix-accordion-content-height:var(--radix-collapsible-content-height)] motion-reduce:animate-none",
      className,
    )}
    {...props}
  />
))
CollapsibleContent.displayName = "CollapsibleContent"

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
