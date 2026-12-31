import { cn } from "@aetherstack/utils"
import { Button } from "@aetherstack/ui"

export interface CTASectionCta {
  label: string
  href: string
}

export interface CTASectionProps {
  headline: string
  subheading?: string
  primaryCta?: CTASectionCta
  secondaryCta?: CTASectionCta
  variant?: "default" | "muted" | "primary"
  className?: string
}

export function CTASection({
  headline,
  subheading,
  primaryCta,
  secondaryCta,
  variant = "default",
  className,
}: CTASectionProps) {
  return (
    <section
      className={cn(
        "w-full px-4 py-10 [overflow-wrap:anywhere] sm:py-16",
        variant === "primary" && "bg-primary text-primary-foreground",
        variant === "muted" && "bg-muted",
        variant === "default" && "border-border bg-background border-y",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2
          className={cn(
            "text-balance text-3xl font-bold tracking-tight sm:text-4xl",
            variant === "primary" ? "text-primary-foreground" : "text-foreground",
          )}
        >
          {headline}
        </h2>
        {subheading && (
          <p
            className={cn(
              "mt-4 text-base",
              variant === "primary" ? "text-primary-foreground" : "text-muted-foreground",
            )}
          >
            {subheading}
          </p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {primaryCta && (
              <Button
                className="h-auto min-h-11 whitespace-normal py-3"
                asChild
                size="lg"
                variant={variant === "primary" ? "secondary" : "default"}
              >
                <a href={primaryCta.href}>{primaryCta.label}</a>
              </Button>
            )}
            {secondaryCta && (
              <Button
                asChild
                size="lg"
                variant={variant === "primary" ? "ghost" : "outline"}
                className={cn(
                  "h-auto min-h-11 whitespace-normal py-3",
                  variant === "primary" &&
                    "text-primary-foreground border-primary-foreground/60 hover:bg-primary-foreground/10 hover:text-primary-foreground bg-transparent",
                )}
              >
                <a href={secondaryCta.href}>{secondaryCta.label}</a>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
