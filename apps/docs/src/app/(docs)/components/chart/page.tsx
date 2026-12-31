"use client"

import { compactChartExamples } from "@/components/compact-chart-examples"

import { BarChart, LineChart, AreaChart, DonutChart } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { CHART_SOURCE } from "@/lib/registry-source"

const MANUAL_SOURCE = CHART_SOURCE

const SAMPLE_DATA = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 6000 },
  { month: "Jun", revenue: 5500 },
]

const LINE_DATA = [
  { month: "Jan", users: 240 },
  { month: "Feb", users: 380 },
  { month: "Mar", users: 320 },
  { month: "Apr", users: 500 },
  { month: "May", users: 480 },
  { month: "Jun", users: 620 },
]

export default function ChartPage() {
  return (
    <ComponentPage
      name="Chart"
      description="Explore trends, proportions and signed values with responsive charts, from compact sparklines to multi-series dashboards."
      features={[
        "Bar, line, area, pie, donut, sparkline, horizontal bar, distribution, range and waterfall",
        "Responsive by default (100% width)",
        "Token-based color palette via CSS variables",
        "Accepts series array with optional per-series colors",
      ]}
      preview={
        <div className="w-full max-w-lg">
          <BarChart
            data={SAMPLE_DATA}
            xKey="month"
            series={[{ dataKey: "revenue", color: "hsl(var(--primary))" }]}
            height={220}
          />
        </div>
      }
      previewCode={`import { BarChart } from "@/components/ui/chart"

const data = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 6000 },
  { month: "Jun", revenue: 5500 },
]

export function ChartDemo() {
  return (
    <BarChart
      data={data}
      xKey="month"
      series={[{ dataKey: "revenue" }]}
      height={220}
    />
  )
}`}
      cliInstall={`npx @aetherstack/cli add chart`}
      manualInstallCode={MANUAL_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install recharts`,
          filename: "terminal",
        },
      ]}
      examples={[
        ...compactChartExamples,
        {
          title: "Bar chart",
          description: "Display categorical data as vertical bars.",
          preview: (
            <div className="w-full max-w-lg">
              <BarChart
                data={SAMPLE_DATA}
                xKey="month"
                series={[{ dataKey: "revenue", color: "hsl(var(--primary))" }]}
                height={200}
              />
            </div>
          ),
          code: `<BarChart
  data={data}
  xKey="month"
  series={[{ dataKey: "revenue", color: "hsl(var(--primary))" }]}
  height={200}
/>`,
        },
        {
          title: "Line chart",
          description: "Track trends over time with a line chart.",
          preview: (
            <div className="w-full max-w-lg">
              <LineChart
                data={LINE_DATA}
                xKey="month"
                series={[{ dataKey: "users", color: "hsl(var(--primary))" }]}
                height={200}
              />
            </div>
          ),
          code: `<LineChart
  data={data}
  xKey="month"
  series={[{ dataKey: "users", color: "hsl(var(--primary))" }]}
  height={200}
/>`,
        },
        {
          title: "Multi-series",
          description: "Pass multiple series objects to overlay data sets.",
          preview: (
            <div className="w-full max-w-lg">
              <BarChart
                data={[
                  { month: "Jan", revenue: 4000, cost: 2400 },
                  { month: "Feb", revenue: 3000, cost: 1398 },
                  { month: "Mar", revenue: 5000, cost: 2800 },
                  { month: "Apr", revenue: 4500, cost: 3000 },
                ]}
                xKey="month"
                series={[
                  { dataKey: "revenue", color: "hsl(var(--primary))" },
                  { dataKey: "cost", color: "hsl(var(--muted-foreground))" },
                ]}
                height={200}
              />
            </div>
          ),
          code: `<BarChart
  data={data}
  xKey="month"
  series={[
    { dataKey: "revenue", color: "hsl(var(--primary))" },
    { dataKey: "cost", color: "hsl(var(--muted-foreground))" },
  ]}
  height={200}
/>`,
        },
        {
          title: "Stacked area",
          description:
            "xKey names the field under each point. The colors come from the chart palette.",
          preview: (
            <div className="w-full max-w-lg">
              <AreaChart
                data={[
                  { month: "Jan", web: 2400, store: 1200 },
                  { month: "Feb", web: 2900, store: 1500 },
                  { month: "Mar", web: 2700, store: 2100 },
                  { month: "Apr", web: 3600, store: 2300 },
                ]}
                series={[
                  { dataKey: "web", label: "Website" },
                  { dataKey: "store", label: "Store" },
                ]}
                xKey="month"
                valueFormatter={(value) => `$${value.toLocaleString("en-US")}`}
                stacked
                showLegend
                height={220}
                aria-label="Revenue by channel"
              />
            </div>
          ),
          code: `<div className="w-full max-w-lg">
  <AreaChart
    data={[
      { month: "Jan", web: 2400, store: 1200 },
      { month: "Feb", web: 2900, store: 1500 },
      { month: "Mar", web: 2700, store: 2100 },
      { month: "Apr", web: 3600, store: 2300 },
    ]}
    series={[
      { dataKey: "web", label: "Website" },
      { dataKey: "store", label: "Store" },
    ]}
    xKey="month"
    valueFormatter={(value) => \`$\${value.toLocaleString("en-US")}\`}
    stacked
    showLegend
    height={220}
    aria-label="Revenue by channel"
  />
</div>`,
        },
        {
          title: "Horizontal bars",
          description: "Suits long names.",
          preview: (
            <div className="w-full max-w-lg">
              <BarChart
                data={[
                  { page: "Pricing", visits: 4200 },
                  { page: "Documentation", visits: 3100 },
                  { page: "Blog", visits: 1800 },
                ]}
                series={[{ dataKey: "visits", label: "Visits" }]}
                xKey="page"
                layout="horizontal"
                height={180}
                aria-label="Visits by page"
              />
            </div>
          ),
          code: `<div className="w-full max-w-lg">
  <BarChart
    data={[
      { page: "Pricing", visits: 4200 },
      { page: "Documentation", visits: 3100 },
      { page: "Blog", visits: 1800 },
    ]}
    series={[{ dataKey: "visits", label: "Visits" }]}
    xKey="page"
    layout="horizontal"
    height={180}
    aria-label="Visits by page"
  />
</div>`,
        },
        {
          title: "Donut with a total",
          description: "",
          preview: (
            <div className="w-full max-w-sm">
              <DonutChart
                data={[
                  { name: "Free", value: 620 },
                  { name: "Team", value: 280 },
                  { name: "Business", value: 100 },
                ]}
                centerValue="1,000"
                centerLabel="customers"
                height={240}
                aria-label="Customers by plan"
              />
            </div>
          ),
          code: `<div className="w-full max-w-sm">
  <DonutChart
    data={[
      { name: "Free", value: 620 },
      { name: "Team", value: 280 },
      { name: "Business", value: 100 },
    ]}
    centerValue="1,000"
    centerLabel="customers"
    height={240}
    aria-label="Customers by plan"
  />
</div>`,
        },
      ]}
      props={[
        {
          name: "data",
          type: "readonly { label: string; value: number }[]",
          description:
            "Finite values for Sparkline and HorizontalBarChart, nonnegative weights for DistributionChart and signed changes for WaterfallChart.",
        },
        {
          name: "emptyMessage",
          type: "string",
          default: '"No data"',
          description: "Compact chart fallback if there are no finite points.",
        },
        {
          name: "variant",
          type: '"line" | "area"',
          default: '"line"',
          description: "Sparkline can fill the space below the line.",
        },
        {
          name: "RangeChart data",
          type: "{ label: string; low: number; high: number }[]",
          description: "Finite endpoints in ascending order. Equal endpoints appear as a marker.",
        },
        {
          name: "xKey",
          type: "string",
          default: '"name"',
          description: "Field with the text under each point.",
        },
        {
          name: "valueFormatter",
          type: "(value: number) => string",
          description: "Text for a value on the axis and in the tooltip.",
        },
        {
          name: "aria-label",
          type: "string",
          description: "What the chart shows, required for all five compact charts.",
        },
        {
          name: "stacked",
          type: "boolean",
          default: "false",
          description: "BarChart and AreaChart: puts the series on top of each other.",
        },
        {
          name: "layout",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description: "BarChart: direction of the bars.",
        },
        {
          name: "curve",
          type: '"monotone" | "linear" | "step"',
          default: '"monotone"',
          description: "LineChart and AreaChart: shape of the line.",
        },
        {
          name: "showDots",
          type: "boolean",
          default: "false",
          description: "LineChart and AreaChart: marks every point.",
        },
        {
          name: "centerValue / centerLabel",
          type: "string",
          description: "DonutChart: text in the hole.",
        },
        {
          name: "emptyMessage",
          type: "string",
          default: '"No data yet"',
          description: "Shown when data is empty.",
        },

        {
          name: "data",
          type: "Record<string, unknown>[]",
          description: "Array of data objects. Each key maps to a dataKey in series.",
        },
        {
          name: "series",
          type: "{ dataKey: string; label?: string; color?: string }[]",
          description: "Defines which keys to render. Optional color overrides the default token.",
        },
        {
          name: "height",
          type: "number",
          default: "300",
          description: "Fixed pixel height of the chart container.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional Tailwind classes on the wrapper element.",
        },
      ]}
      a11yNotes={[
        "Charts are rendered as SVG — add an aria-label or visually hidden description for screen reader users.",
        "Recharts tooltips are not keyboard accessible by default; consider pairing with a data table for full accessibility.",
        "Use sufficient color contrast when overriding series colors.",
      ]}
    />
  )
}
