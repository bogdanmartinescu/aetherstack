import * as React from "react"
import { Card, CardContent, Skeleton } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

export type MetricTrend = "up" | "down" | "neutral"

const METRIC_SIZES = {
  sm: { root: "p-4", value: "text-xl", icon: "h-8 w-8 [&_svg]:h-4 [&_svg]:w-4" },
  default: { root: "p-5", value: "text-2xl", icon: "h-10 w-10" },
  lg: { root: "p-6", value: "text-4xl", icon: "h-12 w-12" },
} as const

export interface MetricCardProps {
  label: string
  value: string | number
  /** e.g. "+12.5%" */
  change?: string
  /** What the change is compared with, e.g. "vs last month" */
  changeLabel?: string
  trend?: MetricTrend
  /** Which direction is good news. Set `down` for costs, churn or response time. */
  goodTrend?: "up" | "down"
  /** Icon to display in the top-right */
  icon?: React.ReactNode
  /** Optional sublabel below the value */
  sublabel?: string
  size?: keyof typeof METRIC_SIZES
  /** `outline` and `muted` sit flat on the page, as in Card. */
  variant?: React.ComponentProps<typeof Card>["variant"]
  /** Makes the whole card a link to the details. */
  href?: string
  /** Shows placeholders in place of the numbers. */
  loading?: boolean
  /** A small chart, progress bar or other content along the bottom. */
  children?: React.ReactNode
  className?: string
}

function TrendArrow({ trend }: { trend: MetricTrend }) {
  if (trend === "neutral") return null
  return (
    <svg
      className={cn("h-3 w-3", trend === "up" ? "rotate-0" : "rotate-90")}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

export function MetricCard({
  label,
  value,
  change,
  changeLabel,
  trend = "neutral",
  goodTrend = "up",
  icon,
  sublabel,
  size = "default",
  variant,
  href,
  loading = false,
  children,
  className,
}: MetricCardProps) {
  const styles = METRIC_SIZES[size]
  const tone = trend === "neutral" ? "neutral" : trend === goodTrend ? "good" : "bad"
  return (
    <Card
      {...(variant ? { variant } : {})}
      interactive={href !== undefined}
      aria-busy={loading || undefined}
      className={cn("relative overflow-hidden", className)}
    >
      <CardContent className={styles.root}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-muted-foreground text-sm font-medium">
              {href === undefined ? (
                label
              ) : (
                <a href={href} className="outline-none after:absolute after:inset-0">
                  {label}
                </a>
              )}
            </p>
            {loading ? (
              <div className="mt-2 space-y-2.5">
                <Skeleton className="h-7 w-24 max-w-full" />
                <Skeleton className="h-4 w-16 max-w-full" />
                <span className="sr-only">Loading</span>
              </div>
            ) : (
              <>
                <p
                  className={cn(
                    "text-foreground mt-1 font-semibold tabular-nums tracking-tight",
                    styles.value,
                  )}
                >
                  {value}
                </p>
                {sublabel && <p className="text-muted-foreground mt-0.5 text-xs">{sublabel}</p>}
                {change && (
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
                        tone === "good" && "bg-success/10 text-success",
                        tone === "bad" && "bg-destructive/10 text-destructive",
                        tone === "neutral" && "bg-muted text-muted-foreground",
                      )}
                    >
                      <TrendArrow trend={trend} />
                      {change}
                    </span>
                    {changeLabel && (
                      <span className="text-muted-foreground text-xs">{changeLabel}</span>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
          {icon && (
            <div
              className={cn(
                "bg-primary/10 text-primary flex shrink-0 items-center justify-center rounded-lg",
                styles.icon,
              )}
            >
              {icon}
            </div>
          )}
        </div>
        {children && !loading && <div className="mt-4">{children}</div>}
      </CardContent>
    </Card>
  )
}
