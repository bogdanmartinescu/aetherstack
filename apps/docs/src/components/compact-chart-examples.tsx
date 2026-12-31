import {
  HorizontalBarChart,
  Sparkline,
  DistributionChart,
  RangeChart,
  WaterfallChart,
} from "@aetherstack/ui"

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

const distributionData = [
  { label: "Storefront", value: 263 },
  { label: "Marketplace", value: 118 },
  { label: "Retail", value: 47 },
]
const rangeData = [
  { label: "Express", low: 1, high: 2 },
  { label: "Standard", low: 2, high: 5 },
  { label: "Economy", low: 4, high: 9 },
]
const waterfallData = [
  { label: "Opening balance", value: 2400 },
  { label: "Orders", value: 1520 },
  { label: "Refunds", value: -180 },
  { label: "Shipping", value: -390 },
]
export const compactChartExamples = [
  {
    title: "Area sparkline",
    description:
      "Compare equally spaced observations in a small space. Screen readers can read each day and value.",
    preview: (
      <Sparkline variant="area" aria-label="Daily visits" data={visits} className="h-24 max-w-lg" />
    ),
    code: `import { Sparkline } from "@/components/ui/chart"

const data = ${JSON.stringify(visits, null, 2)}

export function Visits() {
  return <Sparkline variant="area" aria-label="Daily visits" data={data} className="h-24" />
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
  {
    title: "Distribution",
    description: "Compare shares of a total. Each channel lists its order count and percentage.",
    preview: (
      <DistributionChart
        aria-label="Orders by channel"
        data={distributionData}
        className="max-w-lg"
      />
    ),
    code: `import { DistributionChart } from "@/components/ui/chart"

const data = ${JSON.stringify(distributionData, null, 2)}

export function DistributionChartDemo() {
  return <DistributionChart aria-label="Orders by channel" data={data} />
}`,
  },
  {
    title: "Range",
    description: "Compare earliest and latest delivery days on the same scale.",
    preview: (
      <RangeChart aria-label="Delivery time in days" data={rangeData} className="max-w-lg" />
    ),
    code: `import { RangeChart } from "@/components/ui/chart"

const data = ${JSON.stringify(rangeData, null, 2)}

export function RangeChartDemo() {
  return <RangeChart aria-label="Delivery time in days" data={data} />
}`,
  },
  {
    title: "Waterfall",
    description: "Follow each signed change and read the running balance after the arrow.",
    preview: (
      <WaterfallChart
        aria-label="Quarterly cash flow in dollars"
        data={waterfallData}
        className="max-w-lg"
      />
    ),
    code: `import { WaterfallChart } from "@/components/ui/chart"

const data = ${JSON.stringify(waterfallData, null, 2)}

export function WaterfallChartDemo() {
  return <WaterfallChart aria-label="Quarterly cash flow in dollars" data={data} />
}`,
  },
]
