"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"
import { cn } from "@aetherstack/utils"
import { StatusDot, type StatusDotStatus } from "./status-dot"

const AvatarGroupContext = React.createContext<AvatarSize>("default")

const AVATAR_SIZES = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  default: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-xl",
} as const

export type AvatarSize = keyof typeof AVATAR_SIZES

export type AvatarProps = React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> & {
  status?: StatusDotStatus
  size?: AvatarSize
  /** `square` suits companies and workspaces. */
  shape?: "circle" | "square"
}

const Avatar = React.forwardRef<React.ElementRef<typeof AvatarPrimitive.Root>, AvatarProps>(
  ({ className, status, size, shape = "circle", children, ...props }, ref) => {
    const groupSize = React.useContext(AvatarGroupContext)
    return (
      <AvatarPrimitive.Root
        ref={ref}
        className={cn(
          "relative flex shrink-0",
          AVATAR_SIZES[size ?? groupSize],
          shape === "circle" ? "rounded-full" : "rounded-lg",
          className,
        )}
        {...props}
      >
        <span className="size-full overflow-hidden rounded-[inherit]">{children}</span>
        {status ? (
          <span className="ring-background absolute bottom-0 right-0 inline-flex translate-x-0.5 translate-y-0.5 rounded-full ring-2">
            <StatusDot status={status} />
          </span>
        ) : null}
      </AvatarPrimitive.Root>
    )
  },
)
Avatar.displayName = "Avatar"

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full w-full object-cover", className)}
    {...props}
  />
))
AvatarImage.displayName = "AvatarImage"

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      "bg-muted text-muted-foreground flex h-full w-full items-center justify-center rounded-[inherit] font-medium",
      className,
    )}
    {...props}
  />
))
AvatarFallback.displayName = "AvatarFallback"

export interface AvatarGroupProps {
  children: React.ReactNode
  className?: string
  /** Avatars to show before the rest become a count. */
  max?: number
  /** Real number of people, when you pass only the first few avatars. */
  total?: number
  /** Size of every avatar in the group. */
  size?: AvatarSize
}

function AvatarGroup({ children, className, max, total, size = "default" }: AvatarGroupProps) {
  const childArray = React.Children.toArray(children)
  const visible = max !== undefined ? childArray.slice(0, max) : childArray
  const overflow = Math.max(total ?? 0, childArray.length) - visible.length

  return (
    <AvatarGroupContext.Provider value={size}>
      <div
        className={cn(
          "[&>*]:ring-background flex items-center [&>*]:ring-2",
          size === "xs" || size === "sm" ? "-space-x-1.5" : "-space-x-2",
          className,
        )}
      >
        {visible}
        {overflow > 0 && (
          <Avatar aria-label={`${overflow} more`} role="img">
            <AvatarFallback aria-hidden="true">+{overflow}</AvatarFallback>
          </Avatar>
        )}
      </div>
    </AvatarGroupContext.Provider>
  )
}
AvatarGroup.displayName = "AvatarGroup"

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup }
