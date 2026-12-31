"use client"

import * as React from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"
import { cn } from "@aetherstack/utils"

const HoverCard = HoverCardPrimitive.Root
const HoverCardTrigger = HoverCardPrimitive.Trigger

export interface HoverCardContentProps extends React.ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Content
> {
  /** Points a small arrow at the trigger. */
  showArrow?: boolean
}

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  HoverCardContentProps
>(
  (
    {
      className,
      children,
      showArrow = false,
      align = "center",
      sideOffset = showArrow ? 8 : 4,
      ...props
    },
    ref,
  ) => (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "border-border bg-popover text-popover-foreground z-50 w-64 rounded-lg border p-4 shadow-md outline-none",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className,
        )}
        {...props}
      >
        {showArrow ? (
          <>
            {children}
            <HoverCardPrimitive.Arrow asChild>
              <span className="border-border bg-popover block h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-r" />
            </HoverCardPrimitive.Arrow>
          </>
        ) : (
          children
        )}
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  ),
)
HoverCardContent.displayName = "HoverCardContent"

export { HoverCard, HoverCardTrigger, HoverCardContent }
