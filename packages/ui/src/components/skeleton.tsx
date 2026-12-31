import * as React from "react"
import { cn } from "@aetherstack/utils"

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `circle` suits avatars. Set the size with `className`. */
  shape?: "default" | "circle"
}

function Skeleton({ className, shape = "default", ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "bg-muted animate-pulse motion-reduce:animate-none",
        shape === "circle" ? "rounded-full" : "rounded-md",
        className,
      )}
      {...props}
    />
  )
}

export interface SkeletonTextProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: number
}

/** Lines that stand in for a paragraph. The last one is shorter. */
function SkeletonText({ className, lines = 3, ...props }: SkeletonTextProps) {
  return (
    <div className={cn("space-y-2.5", className)} {...props}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={cn("h-3.5", lines > 1 && index === lines - 1 ? "w-3/5" : "w-full")}
        />
      ))}
    </div>
  )
}

export { Skeleton, SkeletonText }
