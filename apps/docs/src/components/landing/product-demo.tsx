"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { FeatureTabs, ProductCard, VariantPicker, OrderSummary } from "@aetherstack/blocks"
import { DistributionChart, HorizontalBarChart, Sparkline, Button } from "@aetherstack/ui"
import { ArrowUpRight, ShoppingBag, X } from "lucide-react"
import Link from "next/link"

const Assistant = dynamic(() => import("./hero-chat-demo").then((m) => m.HeroChatDemo), {
  loading: () => (
    <p role="status" className="p-6">
      Loading assistant…
    </p>
  ),
})

const reports = [
  { period: "7 days", sales: [510, 760, 680, 1120, 920, 1380, 1570], channels: [3470, 2150] },
  {
    period: "30 days",
    sales: [
      610, 910, 880, 1080, 1340, 990, 1150, 1230, 1160, 1590, 1540, 1660, 1480, 1290, 1470, 1760,
      1620, 1900, 2120, 1790, 2010, 1970, 1920, 2240, 2030, 2130, 2440, 2210, 2730, 2860,
    ],
    channels: [28400, 14720],
  },
] as const
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
function Report() {
  const [share, setShare] = useState(false)
  const [index, setIndex] = useState(1)
  const report = reports[index]!
  const total = report.sales.reduce((sum, n) => sum + n, 0)
  const data = report.sales.map((value, i) => ({ label: "Day " + (i + 1), value }))
  const Chart = share ? DistributionChart : HorizontalBarChart
  const [online, retail] = report.channels
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-muted-foreground text-sm">Net sales</p>
          <p
            className="mt-1 text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl"
            aria-live="polite"
          >
            {usd.format(total)}
          </p>
        </div>
        <div className="bg-muted flex rounded-lg p-1" role="group" aria-label="Reporting period">
          {reports.map((r, i) => (
            <Button
              type="button"
              size="sm"
              key={r.period}
              variant={index === i ? "outline" : "ghost"}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {r.period}
            </Button>
          ))}
        </div>
      </div>
      <div className="relative my-6">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 flex h-28 flex-col justify-between sm:h-36"
        >
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="border-border border-t border-dashed" />
          ))}
        </div>
        <Sparkline
          variant="area"
          aria-label="Daily sales"
          data={data}
          valueFormatter={usd.format}
          className="relative h-28 sm:h-36"
        />
        <div className="text-muted-foreground mt-2 flex justify-between text-xs">
          <span>Day 1</span>
          <span>Day {data.length}</span>
        </div>
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">Sales by channel</h2>
        <button
          type="button"
          className="text-primary min-h-8 rounded px-1 text-xs font-medium underline-offset-4 hover:underline"
          onClick={() => setShare(!share)}
        >
          {share ? "Show bars" : "Show share"}
        </button>
      </div>
      <Chart
        aria-label="Sales by channel"
        data={[
          { label: "Online store", value: online },
          { label: "Retail", value: retail },
          { label: "Partners", value: total - online - retail },
        ]}
        valueFormatter={usd.format}
      />
    </div>
  )
}

function Shop() {
  const [size, setSize] = useState("Personal")
  const [inCart, setInCart] = useState(false)
  const action = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)
  useEffect(() => {
    if (restoreFocus.current) action.current?.focus()
    restoreFocus.current = false
  }, [inCart])
  function toggleCart() {
    restoreFocus.current = true
    setInCart((previous) => !previous)
  }
  const price = size === "Personal" ? "$24" : "$68"
  if (inCart)
    return (
      <OrderSummary
        lines={[
          { id: "1", label: "Field notes · " + size, amount: price },
          { id: "2", label: "Digital delivery", amount: "Free" },
        ]}
        total={price}
      >
        <Button type="button" variant="outline" icon={<X />} ref={action} onClick={toggleCart}>
          Remove from cart
        </Button>
      </OrderSummary>
    )
  return (
    <ProductCard
      name="Field notes"
      href="/blocks/product-card"
      price={price}
      description="A digital journal template for recording ideas and observations."
      media={
        <div
          aria-hidden
          className="bg-accent text-accent-foreground grid h-36 place-items-center overflow-hidden"
        >
          <div className="bg-primary text-primary-foreground flex h-28 w-24 -rotate-6 flex-col justify-between rounded-r-lg border-s-4 p-3 font-serif text-xl leading-none shadow-lg">
            Field
            <br />
            notes<span className="font-mono text-xs">No. 01</span>
          </div>
        </div>
      }
      actions={
        <div className="space-y-5">
          <VariantPicker
            name="license"
            label="License"
            value={size}
            options={[
              { label: "Personal", value: "Personal" },
              { label: "Team", value: "Team" },
            ]}
            onValueChange={setSize}
          />
          <Button
            className="w-full"
            icon={<ShoppingBag />}
            type="button"
            ref={action}
            onClick={toggleCart}
          >
            Add to cart
          </Button>
        </div>
      }
    />
  )
}

export function ProductDemo() {
  const demos = [
    { id: "sales", label: "Analytics", href: "/components/chart", example: <Report /> },
    { id: "store", label: "Store", href: "/blocks/product-card", example: <Shop /> },
    { id: "chat", label: "AI chat", href: "/blocks/chat-layout", example: <Assistant /> },
  ]
  return (
    <div className="border-border bg-card text-card-foreground shadow-foreground/5 min-w-0 rounded-2xl border p-4 shadow-xl sm:p-6">
      <FeatureTabs
        label="Interactive component examples"
        features={demos.map(({ id, label, href, example }) => ({
          id,
          label,
          content: (
            <>
              <div className="sm:min-h-[410px]">{example}</div>
              <div className="border-border mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs">
                <span className="text-muted-foreground">Interactive demo · Sample data</span>
                <Link
                  className="text-primary inline-flex items-center gap-1 font-medium hover:underline"
                  href={href}
                >
                  View docs
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </>
          ),
        }))}
      />
    </div>
  )
}
