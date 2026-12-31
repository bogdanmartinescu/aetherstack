import * as React from "react"
import { cn } from "@aetherstack/utils"

const KBD_SIZES = {
  sm: "h-4 rounded-[3px] px-1 text-[10px]",
  default: "h-5 rounded px-1.5 text-[11px]",
  lg: "h-7 rounded-md px-2 text-sm",
} as const

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  size?: keyof typeof KBD_SIZES
}

const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, size = "default", ...props }, ref) => (
    <kbd
      ref={ref}
      className={cn(
        "border-border bg-muted text-muted-foreground inline-flex select-none items-center gap-1 border border-b-2 font-mono font-medium",
        KBD_SIZES[size],
        className,
      )}
      {...props}
    />
  ),
)
Kbd.displayName = "Kbd"

/** Keys that are pressed together, such as Ctrl and K. */
const KbdGroup = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <kbd
      ref={ref}
      className={cn("inline-flex items-center gap-1 font-sans", className)}
      {...props}
    />
  ),
)
KbdGroup.displayName = "KbdGroup"

export { Kbd, KbdGroup }
