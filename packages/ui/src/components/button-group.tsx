import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@aetherstack/utils"

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
}

const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ className, orientation = "horizontal", ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      className={cn(
        // Lift the focused item so its ring is not covered by the next one.
        "inline-flex [&>*:focus-visible]:z-10",
        orientation === "horizontal"
          ? [
              "flex-row",
              "[&>*:not(:first-child)]:rounded-l-none",
              "[&>*:not(:last-child)]:rounded-r-none",
              "[&>*:not(:first-child)]:border-l-0",
            ]
          : [
              "flex-col",
              "[&>*:not(:first-child)]:rounded-t-none",
              "[&>*:not(:last-child)]:rounded-b-none",
              "[&>*:not(:first-child)]:border-t-0",
            ],
        className,
      )}
      {...props}
    />
  ),
)
ButtonGroup.displayName = "ButtonGroup"

export interface ButtonGroupTextProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
}

/** Static text joined to the buttons, such as a page count. */
const ButtonGroupText = React.forwardRef<HTMLDivElement, ButtonGroupTextProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "div"
    return (
      <Comp
        ref={ref}
        className={cn(
          "border-border bg-muted text-muted-foreground flex items-center gap-2 rounded-md border px-3 text-sm font-medium",
          className,
        )}
        {...props}
      />
    )
  },
)
ButtonGroupText.displayName = "ButtonGroupText"

/** A line between filled buttons, which have no border of their own. */
const ButtonGroupSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("bg-border min-h-px min-w-px shrink-0 self-stretch", className)}
      {...props}
    />
  ),
)
ButtonGroupSeparator.displayName = "ButtonGroupSeparator"

export { ButtonGroup, ButtonGroupText, ButtonGroupSeparator }
