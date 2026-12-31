import type { ReactNode } from "react"
import { cn } from "@aetherstack/utils"

export interface HowItWorksProps {
  title: string
  steps: readonly { id: string; title: string; description: ReactNode }[]
  className?: string
}

export function HowItWorks({ title, steps, className }: HowItWorksProps) {
  if (!steps.length) return null
  return (
    <section
      className={cn("text-foreground space-y-6 px-5 py-10 [overflow-wrap:anywhere]", className)}
    >
      <h2 className="text-balance text-2xl font-semibold tracking-tight">{title}</h2>
      <ol className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr))]">
        {steps.map((step, index) => (
          <li className="border-border border-t pt-4" key={step.id}>
            <span aria-hidden="true" className="text-primary font-mono text-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-semibold">{step.title}</h3>
            <div className="text-muted-foreground mt-1 text-sm leading-relaxed">
              {step.description}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
