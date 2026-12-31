"use client"
import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { cn } from "@aetherstack/utils"

const SWITCH_SIZE = {
  sm: { track: "h-5 w-9", thumb: "h-4 w-4 data-[state=checked]:translate-x-4" },
  default: { track: "h-6 w-11", thumb: "h-5 w-5 data-[state=checked]:translate-x-5" },
  lg: { track: "h-7 w-[52px]", thumb: "h-6 w-6 data-[state=checked]:translate-x-6" },
} as const

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  size?: keyof typeof SWITCH_SIZE
}

const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  ({ className, size = "default", ...props }, ref) => (
    <SwitchPrimitive.Root
      className={cn(
        "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent",
        "transition-colors",
        "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        "aria-[invalid=true]:ring-destructive aria-[invalid=true]:ring-1",
        SWITCH_SIZE[size].track,
        className,
      )}
      {...props}
      ref={ref}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "bg-background pointer-events-none block rounded-full shadow-sm ring-0 transition-transform",
          "data-[state=unchecked]:translate-x-0",
          SWITCH_SIZE[size].thumb,
        )}
      />
    </SwitchPrimitive.Root>
  ),
)
Switch.displayName = SwitchPrimitive.Root.displayName

export { Switch }
