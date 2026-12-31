"use client"

import { useId, useState } from "react"
import { Badge, Button } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

export type BillingPeriod = "monthly" | "annual"
export interface PlanPrice {
  /** Full, formatted charge for this billing period. */
  price: string
  detail?: string
  action?: { label: string; href: string }
}
export interface PricingPlan {
  id: string
  name: string
  description?: string
  badge?: string
  monthly: PlanPrice
  annual: PlanPrice
}
export interface PlanPricingTableProps {
  title: string
  plans: readonly PricingPlan[]
  defaultPeriod?: BillingPeriod
  onPeriodChange?: (period: BillingPeriod) => void
  className?: string
}

/** Switch complete, host-supplied offers without guessing currency or discount rules. */
export function PlanPricingTable({
  title,
  plans,
  defaultPeriod = "monthly",
  onPeriodChange,
  className,
}: PlanPricingTableProps) {
  const [period, setPeriod] = useState(defaultPeriod)
  const name = useId()
  if (!plans.length) return null
  return (
    <div
      className={cn(
        "border-border bg-card text-card-foreground w-full min-w-0 overflow-hidden rounded-xl border [overflow-wrap:anywhere]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <h3 id={name} className="text-base font-semibold">
          {title}
        </h3>
        <fieldset className="bg-muted flex min-w-0 flex-wrap gap-1 rounded-lg p-1">
          <legend className="sr-only">Billing period</legend>
          {(["monthly", "annual"] as const).map((value) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name={name}
                className="peer sr-only"
                value={value}
                checked={period === value}
                onChange={() => {
                  setPeriod(value)
                  onPeriodChange?.(value)
                }}
              />
              <span className="text-muted-foreground peer-checked:bg-background peer-checked:text-foreground peer-focus-visible:ring-ring block rounded-md px-3 py-2 text-sm font-medium peer-checked:shadow-sm peer-focus-visible:ring-2">
                {value === "monthly" ? "Monthly" : "Annual"}
              </span>
            </label>
          ))}
        </fieldset>
      </div>
      <table aria-labelledby={name} className="w-full table-fixed text-sm">
        <thead className="text-muted-foreground bg-muted/50">
          <tr>
            <th scope="col" className="w-[46%] px-4 py-2 text-start font-medium">
              Plan
            </th>
            <th scope="col" className="px-4 py-2 text-end font-medium" aria-live="polite">
              {period === "monthly" ? "Per month" : "Per year"}
            </th>
          </tr>
        </thead>
        <tbody>
          {plans.map((plan) => {
            const { price, detail, action } = plan[period]
            return (
              <tr
                key={plan.id}
                className={cn("border-border border-t", plan.badge && "bg-primary/5")}
              >
                <th scope="row" className="p-4 text-start align-middle font-normal">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{plan.name}</span>
                    {plan.badge && <Badge className="whitespace-normal">{plan.badge}</Badge>}
                  </div>
                  {plan.description && (
                    <div className="text-muted-foreground mt-1 text-xs leading-5">
                      {plan.description}
                    </div>
                  )}
                </th>
                <td className="p-4 text-end">
                  <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
                    <div>
                      <div className="text-xl font-semibold tabular-nums tracking-tight">
                        {price}
                      </div>
                      {detail && <div className="text-muted-foreground text-xs">{detail}</div>}
                    </div>
                    {action && (
                      <Button
                        size="sm"
                        variant={plan.badge ? "default" : "outline"}
                        asChild
                        className="h-auto min-h-9 max-w-full whitespace-normal"
                      >
                        <a
                          href={action.href}
                          aria-label={`${action.label} ${plan.name} · ${period}`}
                        >
                          {action.label}
                        </a>
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
