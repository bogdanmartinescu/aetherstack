import { cn } from "@aetherstack/utils"

export interface UsageRate {
  /** Inclusive upper quantity. The last row must use null for no upper limit. */
  upTo: number | null
  price: string
}
export interface UsagePricingTableProps {
  title: string
  unit: string
  rates: readonly UsageRate[]
  /** Positive whole units determine the current band. This is not a bill calculator. */
  quantity?: number
  locale?: string
  className?: string
}

/** Volume rates apply to the entire quantity, unlike progressive marginal prices. */
export function UsagePricingTable({
  title,
  unit,
  rates,
  quantity,
  locale = "en-US",
  className,
}: UsagePricingTableProps) {
  if (!rates.length) return null
  let next = 1
  const rows = []
  for (const [index, rate] of rates.entries()) {
    const limit = rate.upTo
    if (
      limit === null
        ? index !== rates.length - 1
        : index === rates.length - 1 ||
          !Number.isSafeInteger(limit) ||
          limit < next ||
          limit === Number.MAX_SAFE_INTEGER
    )
      throw new RangeError(
        "Use ascending positive whole-unit limits and finish with an open-ended rate.",
      )
    const active =
      quantity !== undefined &&
      Number.isSafeInteger(quantity) &&
      quantity >= next &&
      (limit === null || quantity <= limit)
    const start = next.toLocaleString(locale)
    const range =
      limit === null
        ? start + "+"
        : limit === next
          ? start
          : start + " – " + limit.toLocaleString(locale)
    rows.push(
      <tr
        key={next}
        aria-current={active ? "true" : undefined}
        className={cn("border-border border-t", active && "bg-primary/5")}
      >
        <th scope="row" className="px-4 py-3 text-start font-normal tabular-nums">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {range}
            {active && <span className="text-primary text-xs font-semibold">Current rate</span>}
          </div>
        </th>
        <td className={cn("px-4 py-3 text-end font-medium tabular-nums", active && "text-primary")}>
          {rate.price}
        </td>
      </tr>,
    )
    if (limit !== null) next = limit + 1
  }
  return (
    <div
      className={cn(
        "border-border bg-card text-card-foreground w-full overflow-hidden rounded-xl border [overflow-wrap:anywhere]",
        className,
      )}
    >
      <table className="w-full table-fixed text-sm">
        <caption className="p-4 text-start text-base font-semibold">{title}</caption>
        <thead className="bg-muted/50 text-muted-foreground">
          <tr>
            <th scope="col" className="w-3/5 px-4 py-2 text-start font-medium">
              Volume
            </th>
            <th scope="col" className="px-4 py-2 text-end font-medium">
              Per {unit}
            </th>
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  )
}
