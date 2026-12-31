import type { ReactNode } from "react"
import { cn } from "@aetherstack/utils"

export interface OrderSummaryProps {
  title?: string
  lines: readonly { id: string; label: string; amount: ReactNode }[]
  total: ReactNode
  totalLabel?: string
  children?: ReactNode
  className?: string
}

/** The host supplies formatted amounts including tax and any discounts. */
export function OrderSummary({
  title = "Order summary",
  lines,
  total,
  totalLabel = "Total",
  children,
  className,
}: OrderSummaryProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "bg-card text-card-foreground border-border min-w-0 space-y-5 rounded-xl border p-5 [overflow-wrap:anywhere]",
        className,
      )}
    >
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <dl className="space-y-3 text-sm">
        {lines.map((line) => (
          <div key={line.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1">
            <dt className="text-muted-foreground">{line.label}</dt>
            <dd className="ms-auto text-end tabular-nums">{line.amount}</dd>
          </div>
        ))}
        <div className="border-border flex flex-wrap justify-between gap-x-4 gap-y-1 border-t pt-4 text-base font-semibold">
          <dt>{totalLabel}</dt>
          <dd aria-live="polite" aria-atomic="true" className="ms-auto text-end tabular-nums">
            {total}
          </dd>
        </div>
      </dl>
      {children}
    </section>
  )
}
