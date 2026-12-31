import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { cn } from "@aetherstack/utils"

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 text-sm [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground",
        destructive:
          "border-destructive/30 bg-destructive/5 [&>svg]:text-destructive text-foreground",
        warning: "border-warning/30 bg-warning/5 [&>svg]:text-warning text-foreground",
        success: "border-success/30 bg-success/5 [&>svg]:text-success text-foreground",
        info: "border-info/30 bg-info/5 [&>svg]:text-info text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {
  /** Shows a close button and runs when it is pressed. You remove the alert. */
  onDismiss?: () => void
  /** Name of the close button for screen readers. */
  dismissLabel?: string
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, onDismiss, dismissLabel = "Dismiss", children, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(alertVariants({ variant }), onDismiss && "pr-12", className)}
      {...props}
    >
      {children}
      {onDismiss ? (
        <button
          type="button"
          aria-label={dismissLabel}
          onClick={onDismiss}
          className="text-muted-foreground hover:bg-foreground/5 hover:text-foreground focus-visible:ring-ring absolute right-2 top-2 !translate-y-0 rounded-md p-2 !pl-2 transition-colors focus-visible:outline-none focus-visible:ring-2"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      ) : null}
    </div>
  ),
)
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h5
      ref={ref}
      className={cn("mb-1 font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  ),
)
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-muted-foreground text-sm [&_p]:leading-relaxed", className)}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

/** Row of buttons or links under the message. */
const AlertActions = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("mt-3 flex flex-wrap items-center gap-2", className)} {...props} />
  ),
)
AlertActions.displayName = "AlertActions"

export { Alert, AlertTitle, AlertDescription, AlertActions, alertVariants }
