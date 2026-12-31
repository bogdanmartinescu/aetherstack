import { HorizontalBarChart, Sparkline } from "@aetherstack/ui"

const visits = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 26 },
  { label: "Wed", value: 21 },
  { label: "Thu", value: 37 },
  { label: "Fri", value: 29 },
  { label: "Sat", value: 42 },
]
const orders = [
  { label: "Online", value: 86 },
  { label: "Retail", value: 52 },
  { label: "Returns", value: -24 },
]

export const compactChartExamples = [
  {
    title: "Sparkline",
    description:
      "Compare equally spaced observations in a small space. Screen readers can read each day and value.",
    preview: <Sparkline aria-label="Daily visits" data={visits} className="h-24 max-w-lg" />,
    code: `import { Sparkline } from "@/components/ui/chart"

const data = ${JSON.stringify(visits, null, 2)}

export function Visits() {
  return <Sparkline aria-label="Daily visits" data={data} className="h-24" />
}`,
  },
  {
    title: "Horizontal bars",
    description:
      "Compare categories with a common zero line. Exact values stay visible without hovering.",
    preview: <HorizontalBarChart aria-label="Net orders" data={orders} className="max-w-lg" />,
    code: `import { HorizontalBarChart } from "@/components/ui/chart"

const data = ${JSON.stringify(orders, null, 2)}

export function Orders() {
  return <HorizontalBarChart aria-label="Net orders" data={data} />
}`,
  },
]
