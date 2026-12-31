import * as React from "react"
import { cn } from "@aetherstack/utils"

type FieldSize = "sm" | "default" | "lg"

const FIELD_SIZE: Record<FieldSize, string> = {
  sm: "min-h-16 px-2.5 py-1.5",
  default: "",
  lg: "min-h-24 px-4 py-2.5 text-base",
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Padding and least height, matching the `Input` sizes. */
  fieldSize?: FieldSize
  /**
   * Grows with its content. Set a `max-h-*` class to limit it. Browsers without
   * CSS `field-sizing` keep the fixed height and the resize handle.
   */
  autoResize?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, fieldSize = "default", autoResize = false, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "border-input bg-card flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm shadow-sm transition-colors",
          "ring-offset-background",
          "placeholder:text-muted-foreground",
          "focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "[&[readonly]]:bg-muted [&[readonly]]:shadow-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          // iOS zooms the page when a focused field has text under 16px.
          "[@media(pointer:coarse)]:text-base",
          "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive",
          FIELD_SIZE[fieldSize],
          autoResize && "[field-sizing:content]",
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Textarea.displayName = "Textarea"

export { Textarea }
