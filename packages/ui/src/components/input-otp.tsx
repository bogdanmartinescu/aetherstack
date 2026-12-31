"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "lucide-react"
import { cn } from "@aetherstack/utils"

const InputOTP = React.forwardRef<
  React.ElementRef<typeof OTPInput>,
  React.ComponentPropsWithoutRef<typeof OTPInput>
>(({ className, containerClassName, ...props }, ref) => (
  <OTPInput
    ref={ref}
    containerClassName={cn(
      "group/otp flex max-w-full items-center gap-1 min-[360px]:gap-2 has-[:disabled]:opacity-50",
      containerClassName,
    )}
    className={cn("disabled:cursor-not-allowed", className)}
    {...props}
  />
))
InputOTP.displayName = "InputOTP"

const InputOTPGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex min-w-0 items-center", className)} {...props} />
  ),
)
InputOTPGroup.displayName = "InputOTPGroup"

const SLOT_SIZE = {
  sm: "h-9 w-9",
  default: "h-10 w-10",
  lg: "h-12 w-12 text-base",
} as const

const InputOTPSlot = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    index: number
    size?: keyof typeof SLOT_SIZE
    /** Shows a dot instead of the character. */
    masked?: boolean
  }
>(({ index, className, size = "default", masked = false, ...props }, ref) => {
  const inputOTPContext = React.useContext(OTPInputContext)
  const slot = inputOTPContext.slots[index]
  const char = slot?.char ?? null
  const hasFakeCaret = slot?.hasFakeCaret ?? false
  const isActive = slot?.isActive ?? false

  return (
    <div
      ref={ref}
      className={cn(
        "border-input bg-card relative flex items-center justify-center border-y border-r text-sm transition-all",
        "first:rounded-l-md first:border-l",
        "last:rounded-r-md",
        // Set `aria-invalid` on InputOTP to mark every slot.
        "group-has-[[aria-invalid=true]]/otp:border-destructive",
        isActive &&
          "ring-ring ring-offset-background group-has-[[aria-invalid=true]]/otp:ring-destructive z-10 ring-2",
        SLOT_SIZE[size],
        className,
      )}
      {...props}
    >
      {masked && char ? <span className="bg-foreground h-2 w-2 rounded-full" /> : char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  )
})
InputOTPSlot.displayName = "InputOTPSlot"

const InputOTPSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => (
    <div ref={ref} role="separator" {...props}>
      <MinusIcon className="text-muted-foreground h-4 w-4" />
    </div>
  ),
)
InputOTPSeparator.displayName = "InputOTPSeparator"

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
