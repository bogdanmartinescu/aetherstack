import * as React from "react"
import { cn } from "@aetherstack/utils"
import { Badge, Button } from "@aetherstack/ui"

export interface LandingHeroCta {
  label: string
  href: string
}

export interface LandingHeroProps {
  eyebrow?: string
  headline: string
  subheading?: string
  primaryCta?: LandingHeroCta
  secondaryCta?: LandingHeroCta
  media?: React.ReactNode
  className?: string
}

export function LandingHero({
  eyebrow,
  headline,
  subheading,
  primaryCta,
  secondaryCta,
  media,
  className,
}: LandingHeroProps) {
  return (
    <section className={cn("w-full px-4 py-12 [overflow-wrap:anywhere] sm:py-24", className)}>
      <div className="mx-auto max-w-4xl text-center">
        {eyebrow && (
          <div className="mb-6 flex justify-center">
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
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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

        {media && (
          <div className="border-border mt-14 overflow-hidden rounded-xl border shadow-lg">
            {media}
          </div>
        )}
      </div>
    </section>
  )
}
