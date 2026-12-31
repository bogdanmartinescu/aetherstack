"use client"
import { useState } from "react"
import { UsagePricingTable, PlanPricingTable, FeatureTabs } from "@aetherstack/blocks"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const plans = [
  {
    id: "personal",
    name: "Personal",
    description: "1 editor · 5 projects",
    monthly: { price: "$9" },
    annual: { price: "$90", detail: "Save $18" },
  },
  {
    id: "studio",
    name: "Studio",
    description: "5 editors · Unlimited projects",
    badge: "Popular",
    monthly: { price: "$29" },
    annual: { price: "$290", detail: "Save $58" },
  },
  {
    id: "team",
    name: "Team",
    description: "20 editors · Priority support",
    monthly: { price: "$79" },
    annual: { price: "$790", detail: "Save $158" },
  },
]
export const rates = [
  { upTo: 100, price: "$0.40" },
  { upTo: 500, price: "$0.32" },
  { upTo: 1000, price: "$0.24" },
  { upTo: null, price: "$0.18" },
]
export function PlanExample() {
  return <PlanPricingTable title="Workspace plans" plans={plans} />
}
export function UsageExample() {
  const [count, setCount] = useState(350)
  return (
    <div className="space-y-5">
      <label className="block text-sm font-medium">
        Monthly exports
        <span className="text-primary float-end tabular-nums">{count.toLocaleString("en-US")}</span>
        <input
          aria-label="Monthly exports"
          type="range"
          min={1}
          max={1500}
          value={count}
          onChange={(event) => setCount(event.currentTarget.valueAsNumber)}
          className="accent-primary focus-visible:ring-ring mt-2 block h-6 w-full cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2"
        />
      </label>
      <UsagePricingTable title="Export rates" unit="export" rates={rates} quantity={count} />
    </div>
  )
}
export function PricingExamples() {
  const features = [
    {
      id: "plans",
      label: "Plans",
      example: <PlanExample />,
      href: "/blocks/plan-pricing-table",
      link: "Plan pricing table",
    },
    {
      id: "volume",
      label: "Usage",
      example: <UsageExample />,
      href: "/blocks/usage-pricing-table",
      link: "Usage pricing table",
    },
  ]
  return (
    <FeatureTabs
      label="Pricing examples"
      variant="pills"
      features={features.map(({ id, label, example, href, link }) => ({
        id,
        label,
        content: (
          <>
            {example}
            <Link
              className="text-primary mt-4 inline-flex items-center gap-2 text-sm font-medium hover:underline"
              href={href}
            >
              {link}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </>
        ),
      }))}
    />
  )
}
