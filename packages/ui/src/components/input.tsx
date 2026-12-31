import * as React from "react"
import { cn } from "@aetherstack/utils"

type FieldSize = "sm" | "default" | "lg"

const FIELD_SIZE: Record<FieldSize, string> = {
  sm: "h-9 px-2.5",
  default: "",
  lg: "h-11 px-4 text-base",
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Height of the field, matching the button sizes. The native `size` attribute still works. */
  fieldSize?: FieldSize
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, fieldSize = "default", ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "border-input bg-card flex h-10 w-full rounded-md border px-3 py-2 text-sm shadow-sm transition-colors",
          "ring-offset-background",
          "file:text-foreground file:border-0 file:bg-transparent file:text-sm file:font-medium",
          "placeholder:text-muted-foreground",
          "focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "[&[readonly]]:bg-muted [&[readonly]]:shadow-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          // iOS zooms the page when a focused field has text under 16px.
          "[@media(pointer:coarse)]:text-base",
          "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive",
          FIELD_SIZE[fieldSize],
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Input.displayName = "Input"

export { Input }
