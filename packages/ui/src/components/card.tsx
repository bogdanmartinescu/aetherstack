import * as React from "react"
import { cn } from "@aetherstack/utils"

const CARD_VARIANTS = {
  default: "border-border bg-card shadow-sm",
  outline: "border-border bg-transparent",
  muted: "bg-muted border-transparent",
} as const

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `outline` and `muted` sit flat on the page, for cards inside other cards. */
  variant?: keyof typeof CARD_VARIANTS
  /** `sm` tightens the padding of every part. */
  size?: "sm" | "default"
  /** Lifts on hover and shows a ring when the link or button inside has focus. */
  interactive?: boolean
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", size = "default", interactive = false, ...props }, ref) => (
    <div
      ref={ref}
      data-size={size}
      className={cn(
        "text-card-foreground group/card rounded-xl border",
        CARD_VARIANTS[variant],
        interactive &&
          "hover:border-input has-[:focus-visible]:ring-ring relative transition-[border-color,box-shadow] duration-150 hover:shadow-md has-[:focus-visible]:ring-2",
        className,
      )}
      {...props}
    />
  ),
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col space-y-1.5 p-6 group-data-[size=sm]/card:p-4",
        "has-[>[data-card-action]]:grid has-[>[data-card-action]]:grid-cols-[minmax(0,1fr)_auto] has-[>[data-card-action]]:gap-x-4",
        className,
      )}
      {...props}
    />
  ),
)
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "text-lg font-semibold leading-tight tracking-tight group-data-[size=sm]/card:text-base",
        className,
      )}
      {...props}
    />
  ),
)
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-muted-foreground text-sm", className)} {...props} />
))
CardDescription.displayName = "CardDescription"

/** Button, menu or badge at the end of the header, level with the title. */
const CardAction = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-card-action=""
      className={cn("col-start-2 row-span-2 row-start-1 !mt-0 self-start", className)}
      {...props}
    />
  ),
)
CardAction.displayName = "CardAction"

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "p-6 pt-0 group-data-[size=sm]/card:p-4 group-data-[size=sm]/card:pt-0",
        className,
      )}
      {...props}
    />
  ),
)
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex items-center p-6 pt-0 group-data-[size=sm]/card:p-4 group-data-[size=sm]/card:pt-0",
        className,
      )}
      {...props}
    />
  ),
)
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter }
