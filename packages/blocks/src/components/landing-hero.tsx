import * as React from "react"
import { cn } from "@aetherstack/utils"
import { Badge, Button } from "@aetherstack/ui"

export interface LandingHeroCta {
  label: string
  href: string
}

export interface LandingHeroProps {
  layout?: "centered" | "split"
  eyebrow?: string
  headline: string
  subheading?: string
  primaryCta?: LandingHeroCta
  secondaryCta?: LandingHeroCta
  media?: React.ReactNode
  className?: string
}

export function LandingHero({
  layout = "centered",
  eyebrow,
  headline,
  subheading,
  primaryCta,
  secondaryCta,
  media,
  className,
}: LandingHeroProps) {
  const split = layout === "split" && Boolean(media)
  return (
    <section className={cn("w-full px-4 py-12 [overflow-wrap:anywhere] sm:py-24", className)}>
      <div
        className={cn(
          "mx-auto max-w-4xl text-center",
          split &&
            "grid max-w-6xl items-center gap-8 text-start [grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr))]",
        )}
      >
        <div className="min-w-0">
          {eyebrow && (
            <div className={cn("mb-6 flex", !split && "justify-center")}>
              <Badge variant="secondary" className="px-3 py-1 text-xs font-medium">
                {eyebrow}
              </Badge>
            </div>
          )}

          <h1 className="text-foreground text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          {subheading && (
            <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg">{subheading}</p>
          )}

          {(primaryCta || secondaryCta) && (
            <div
              className={cn(
                "mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center",
                !split && "justify-center",
              )}
            >
              {primaryCta && (
                <Button className="h-auto min-h-11 whitespace-normal py-3" asChild size="lg">
                  <a href={primaryCta.href}>{primaryCta.label}</a>
                </Button>
              )}
              {secondaryCta && (
                <Button
                  className="h-auto min-h-11 whitespace-normal py-3"
                  asChild
                  variant="outline"
                  size="lg"
                >
                  <a href={secondaryCta.href}>{secondaryCta.label}</a>
                </Button>
              )}
            </div>
          )}
        </div>
        {media && (
          <div
            className={cn(
              "border-border min-w-0 overflow-hidden rounded-xl border shadow-lg",
              !split && "mt-14",
            )}
          >
            {media}
          </div>
        )}
      </div>
    </section>
  )
}
