"use client"

import * as React from "react"
import {
  BarChart as RechartsBarChart,
  Bar,
  LineChart as RechartsLineChart,
  Line,
  AreaChart as RechartsAreaChart,
  Area,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Label,
  ResponsiveContainer,
  type TooltipProps,
} from "recharts"
import { cn } from "@aetherstack/utils"

type ChartRecord = Record<string, string | number>

export interface ChartSeries {
  dataKey: string
  /** Name in the legend and tooltip. Defaults to `dataKey`. */
  label?: string
  color?: string
}

export interface ChartProps {
  data: ChartRecord[]
  series: ChartSeries[]
  height?: number
  className?: string
  /** What the chart shows. Screen readers announce it. */
  "aria-label"?: string
  showGrid?: boolean
  showLegend?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  /** Field with the text under each point. */
  xKey?: string
  /** Turns a value into text for the axis and the tooltip, such as `$1,200`. */
  valueFormatter?: (value: number) => string
  /** Shown instead of the chart when `data` is empty. */
  emptyMessage?: string
}

export interface BarChartProps extends ChartProps {
  /** Puts the series on top of each other instead of side by side. */
  stacked?: boolean
  /** `horizontal` suits long names. */
  layout?: "vertical" | "horizontal"
}

export interface LineChartProps extends ChartProps {
  /** `linear` joins the points with straight lines, `step` suits values that jump. */
  curve?: "monotone" | "linear" | "step"
  showDots?: boolean
}

export interface AreaChartProps extends LineChartProps {
  stacked?: boolean
}

const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

function resolveColor(series: ChartSeries, index: number): string {
  return series.color ?? CHART_COLORS[index % CHART_COLORS.length] ?? "hsl(var(--chart-1))"
}

function chartName(label: string | undefined) {
  return label === undefined ? {} : { role: "figure", "aria-label": label }
}

const AXIS = {
  tickLine: false,
  axisLine: false,
  tickMargin: 8,
  tick: { fill: "hsl(var(--muted-foreground))", fontSize: 12 },
} as const

function tickFormatter(formatter: ((value: number) => string) | undefined) {
  return formatter ? { tickFormatter: formatter } : {}
}

interface ChartTooltipContentProps extends TooltipProps<number | string, string> {
  valueFormatter?: ((value: number) => string) | undefined
}

function ChartTooltipContent({ active, payload, label, valueFormatter }: ChartTooltipContentProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="border-border bg-popover text-popover-foreground rounded-md border p-3 shadow-md">
      {label != null && label !== "" && (
        <p className="text-muted-foreground mb-1.5 text-xs font-medium">{label}</p>
      )}
      {payload.map((entry, i) => (
        <div
          key={`${String(entry.dataKey ?? entry.name)}-${i}`}
          className="flex items-center gap-2 text-sm"
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: entry.color ?? (entry.payload as { fill?: string }).fill }}
          />
          <span className="font-medium">{entry.name}</span>
          <span className="text-muted-foreground ml-auto pl-4 tabular-nums">
            {typeof entry.value === "number" && valueFormatter
              ? valueFormatter(entry.value)
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  )
}

interface ChartLegendProps {
  payload?: { value?: string; color?: string }[]
}

/** The text stays in the text colour: some series colours are too light to read. */
function ChartLegend({ payload = [] }: ChartLegendProps) {
  return (
    <ul className="text-muted-foreground flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-3 text-xs">
      {payload.map((entry, i) => (
        <li key={`${entry.value}-${i}`} className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ background: entry.color }}
          />
          {entry.value}
        </li>
      ))}
    </ul>
  )
}

function ChartEmpty({
  height,
  label,
  message,
  className,
}: {
  height: number
  label: string | undefined
  message: string
  className: string | undefined
}) {
  return (
    <div
      {...chartName(label)}
      style={{ height }}
      className={cn(
        "border-border text-muted-foreground flex w-full items-center justify-center rounded-md border border-dashed text-sm",
        className,
      )}
    >
      {message}
    </div>
  )
}

function BarChart({
  data,
  series,
  height = 300,
  className,
  "aria-label": ariaLabel,
  showGrid = true,
  showLegend = false,
  showXAxis = true,
  showYAxis = true,
  xKey = "name",
  valueFormatter,
  emptyMessage = "No data yet",
  stacked = false,
  layout = "vertical",
}: BarChartProps) {
  if (data.length === 0) {
    return (
      <ChartEmpty height={height} label={ariaLabel} className={className} message={emptyMessage} />
    )
  }
  // Recharts names the layout after the direction of the categories, not the bars.
  const sideways = layout === "horizontal"
  const end: [number, number, number, number] = sideways ? [0, 4, 4, 0] : [4, 4, 0, 0]
  return (
    <div {...chartName(ariaLabel)} className={cn("w-full", className)}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart
          data={data}
          accessibilityLayer
          layout={sideways ? "vertical" : "horizontal"}
        >
          {showGrid && (
            <CartesianGrid vertical={sideways} horizontal={!sideways} className="stroke-border" />
          )}
          {/* Recharts does not find axes inside a fragment under React 19: keep them direct children. */}
          {(sideways || showXAxis) && (
            <XAxis
              {...(sideways
                ? { type: "number" as const, hide: !showXAxis, ...tickFormatter(valueFormatter) }
                : { dataKey: xKey })}
              {...AXIS}
            />
          )}
          {(sideways || showYAxis) && (
            <YAxis
              {...(sideways
                ? { type: "category" as const, dataKey: xKey, width: 96, hide: !showYAxis }
                : tickFormatter(valueFormatter))}
              {...AXIS}
            />
          )}
          <Tooltip
            cursor={{ fill: "hsl(var(--muted-foreground) / 0.12)" }}
            content={<ChartTooltipContent valueFormatter={valueFormatter} />}
          />
          {showLegend && <Legend content={<ChartLegend />} />}
          {series.map((s, i) => (
            <Bar
              key={s.dataKey}
              dataKey={s.dataKey}
              name={s.label ?? s.dataKey}
              fill={resolveColor(s, i)}
              maxBarSize={40}
              {...(stacked
                ? // The line in the card colour keeps neighbours apart without relying on hue.
                  {
                    stackId: "stack",
                    stroke: "hsl(var(--card))",
                    strokeWidth: 1,
                    ...(i === series.length - 1 ? { radius: end } : {}),
                  }
                : { radius: end })}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}

function LineChart({
  data,
  series,
  height = 300,
  className,
  "aria-label": ariaLabel,
  showGrid = true,
  showLegend = false,
  showXAxis = true,
  showYAxis = true,
  xKey = "name",
  valueFormatter,
  emptyMessage = "No data yet",
  curve = "monotone",
  showDots = false,
}: LineChartProps) {
  if (data.length === 0) {
    return (
      <ChartEmpty height={height} label={ariaLabel} className={className} message={emptyMessage} />
    )
  }
  return (
    <div {...chartName(ariaLabel)} className={cn("w-full", className)}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsLineChart data={data} accessibilityLayer>
          {showGrid && <CartesianGrid vertical={false} className="stroke-border" />}
          {showXAxis && <XAxis dataKey={xKey} {...AXIS} />}
          {showYAxis && <YAxis {...AXIS} {...tickFormatter(valueFormatter)} />}
          <Tooltip
            cursor={{ stroke: "hsl(var(--input))" }}
            content={<ChartTooltipContent valueFormatter={valueFormatter} />}
          />
          {showLegend && <Legend content={<ChartLegend />} />}
          {series.map((s, i) => {
            const color = resolveColor(s, i)
            return (
              <Line
                key={s.dataKey}
                type={curve}
                dataKey={s.dataKey}
                name={s.label ?? s.dataKey}
                stroke={color}
                strokeWidth={2}
                dot={showDots ? { r: 3, strokeWidth: 0, fill: color } : false}
                activeDot={{ r: 5, stroke: "hsl(var(--card))", strokeWidth: 2 }}
              />
            )
          })}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  )
}

function AreaChart({
  data,
  series,
  height = 300,
  className,
  "aria-label": ariaLabel,
  showGrid = true,
  showLegend = false,
  showXAxis = true,
  showYAxis = true,
  xKey = "name",
  valueFormatter,
  emptyMessage = "No data yet",
  curve = "monotone",
  showDots = false,
  stacked = false,
}: AreaChartProps) {
  if (data.length === 0) {
    return (
      <ChartEmpty height={height} label={ariaLabel} className={className} message={emptyMessage} />
    )
  }
  return (
    <div {...chartName(ariaLabel)} className={cn("w-full", className)}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsAreaChart data={data} accessibilityLayer>
          {showGrid && <CartesianGrid vertical={false} className="stroke-border" />}
          {showXAxis && <XAxis dataKey={xKey} {...AXIS} />}
          {showYAxis && <YAxis {...AXIS} {...tickFormatter(valueFormatter)} />}
          <Tooltip
            cursor={{ stroke: "hsl(var(--input))" }}
            content={<ChartTooltipContent valueFormatter={valueFormatter} />}
          />
          {showLegend && <Legend content={<ChartLegend />} />}
          {series.map((s, i) => {
            const color = resolveColor(s, i)
            return (
              <Area
                key={s.dataKey}
                type={curve}
                dataKey={s.dataKey}
                name={s.label ?? s.dataKey}
                stroke={color}
                fill={color}
                fillOpacity={0.15}
                strokeWidth={2}
                dot={showDots ? { r: 3, strokeWidth: 0, fill: color } : false}
                activeDot={{ r: 5, stroke: "hsl(var(--card))", strokeWidth: 2 }}
                {...(stacked ? { stackId: "stack" } : {})}
              />
            )
          })}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export interface PieChartProps {
  data: { name: string; value: number; color?: string }[]
  height?: number
  className?: string
  /** What the chart shows. Screen readers announce it. */
  "aria-label"?: string
  showLegend?: boolean
  valueFormatter?: (value: number) => string
  /** Shown instead of the chart when `data` is empty. */
  emptyMessage?: string
}

export interface DonutChartProps extends PieChartProps {
  /** Large text in the hole, such as the total. */
  centerValue?: string
  /** Small text under it. */
  centerLabel?: string
}

function RoundChart({
  data,
  height = 300,
  className,
  "aria-label": ariaLabel,
  showLegend = true,
  valueFormatter,
  emptyMessage = "No data yet",
  innerRadius,
  label = false,
  children,
}: PieChartProps & { innerRadius?: string; label?: boolean; children?: React.ReactNode }) {
  if (data.length === 0) {
    return (
      <ChartEmpty height={height} label={ariaLabel} className={className} message={emptyMessage} />
    )
  }
  return (
    <div {...chartName(ariaLabel)} className={cn("w-full", className)}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsPieChart>
          <Tooltip content={<ChartTooltipContent valueFormatter={valueFormatter} />} />
          {showLegend && <Legend content={<ChartLegend />} />}
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            {...(innerRadius === undefined ? {} : { innerRadius })}
            outerRadius="80%"
            dataKey="value"
            stroke="hsl(var(--card))"
            strokeWidth={2}
            {...(label
              ? {
                  label: ({ value, x, y, textAnchor }: PieLabel) => (
                    <text
                      x={x}
                      y={y}
                      textAnchor={textAnchor}
                      dominantBaseline="central"
                      className="fill-muted-foreground text-xs"
                    >
                      {valueFormatter ? valueFormatter(value) : value}
                    </text>
                  ),
                  labelLine: { stroke: "hsl(var(--border))" },
                }
              : {})}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color ?? CHART_COLORS[index % CHART_COLORS.length]}
              />
            ))}
            {children}
          </Pie>
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  )
}

interface PieLabel {
  value: number
  x: number
  y: number
  textAnchor: "start" | "middle" | "end"
}

function PieChart(props: PieChartProps) {
  return <RoundChart label {...props} />
}

function DonutChart({ centerValue, centerLabel, ...props }: DonutChartProps) {
  const center = [centerValue, centerLabel].filter((text) => text !== undefined)
  return (
    <RoundChart innerRadius="55%" {...props}>
      {center.length > 0 ? (
        <Label
          content={({ viewBox }) => {
            const { cx, cy } = viewBox as { cx: number; cy: number }
            const both = center.length === 2
            return (
              <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
                {centerValue !== undefined ? (
                  <tspan
                    x={cx}
                    dy={both ? "-0.4em" : 0}
                    className="fill-foreground text-2xl font-semibold"
                  >
                    {centerValue}
                  </tspan>
                ) : null}
                {centerLabel !== undefined ? (
                  <tspan x={cx} dy={both ? "1.8em" : 0} className="fill-muted-foreground text-xs">
                    {centerLabel}
                  </tspan>
                ) : null}
              </text>
            )
          }}
        />
      ) : null}
    </RoundChart>
  )
}

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  /** Buttons or a range picker beside the title. */
  actions?: React.ReactNode
}

function ChartContainer({
  title,
  description,
  actions,
  className,
  children,
  ...props
}: ChartContainerProps) {
  return (
    <div className={cn("border-border bg-card rounded-lg border p-4", className)} {...props}>
      {(title || description || actions) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 [overflow-wrap:anywhere]">
            {title && <p className="text-sm font-semibold">{title}</p>}
            {description && <p className="text-muted-foreground text-xs">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </div>
  )
}

export { BarChart, LineChart, AreaChart, PieChart, DonutChart, ChartContainer }

export interface CompactChartProps {
  "aria-label": string
  data: readonly { label: string; value: number }[]
  className?: string
  valueFormatter?: (value: number) => string
  emptyMessage?: string
}

export interface SparklineProps extends CompactChartProps {
  variant?: "line" | "area"
}

// Halving preserves the ratio when subtracting opposite finite extremes would overflow.
function chartScale(low: number, high: number) {
  const divisor = Number.isFinite(high - low) ? 1 : 2
  const range = high / divisor - low / divisor
  const position = (value: number) => (range ? (value / divisor - low / divisor) / range : 0.5)
  const width = (value: number) => (range ? Math.abs(value / divisor) / range : 0)
  return { position, width }
}

/** Equal intervals, in input order. The text equivalent includes every point. */
export function Sparkline({
  variant = "line",
  "aria-label": label,
  data,
  className,
  valueFormatter = String,
  emptyMessage = "No data",
}: SparklineProps) {
  const points = data.filter((point) => Number.isFinite(point.value))
  if (!points.length)
    return <p className={cn("text-muted-foreground text-sm", className)}>{emptyMessage}</p>
  const low = points.reduce((min, p) => Math.min(min, p.value), Infinity)
  const high = points.reduce((max, p) => Math.max(max, p.value), -Infinity)
  const { position } = chartScale(low, high)
  const path = points
    .map(({ value }, index) => {
      const x = points.length === 1 ? 50 : 1 + (index * 98) / (points.length - 1)
      const y = 30 - 28 * position(value)
      return x + "," + y
    })
    .join(" ")
  return (
    <figure aria-label={label} className={cn("text-primary w-full", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 32"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {variant === "area" && points.length > 1 && (
          <polygon points={`1,32 ${path} 99,32`} fill="currentColor" fillOpacity={0.14} />
        )}
        {points.length === 1 ? (
          <circle cx="50" cy="16" r="1.5" fill="currentColor" />
        ) : (
          <polyline
            points={path}
            fill="none"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
      <figcaption className="sr-only">
        {points.map((p) => p.label + ": " + valueFormatter(p.value)).join(", ")}
      </figcaption>
    </figure>
  )
}

/** All bars share a zero baseline, including mixed positive and negative values. */
export function HorizontalBarChart({
  "aria-label": label,
  data,
  className,
  valueFormatter = String,
  emptyMessage = "No data",
}: CompactChartProps) {
  const points = data.filter((point) => Number.isFinite(point.value))
  if (!points.length)
    return <p className={cn("text-muted-foreground text-sm", className)}>{emptyMessage}</p>
  const low = points.reduce((min, p) => Math.min(min, p.value), 0)
  const high = points.reduce((max, p) => Math.max(max, p.value), 0)
  const { position, width } = chartScale(low, high)
  return (
    <figure aria-label={label} className={cn("w-full", className)}>
      <dl className="space-y-4">
        {points.map(({ label: name, value }, index) => (
          <div
            key={index}
            className="flex flex-wrap justify-between gap-x-3 gap-y-1.5 text-sm [overflow-wrap:anywhere]"
          >
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="text-foreground ms-auto font-medium tabular-nums">
              {valueFormatter(value)}
            </dd>
            <dd
              aria-hidden="true"
              className="bg-muted relative h-2 w-full overflow-hidden rounded-sm"
            >
              <span
                className={cn(
                  "absolute inset-y-0 rounded-sm",
                  value < 0 ? "bg-destructive" : "bg-primary",
                )}
                style={{
                  insetInlineStart: position(Math.min(0, value)) * 100 + "%",
                  width: width(value) * 100 + "%",
                }}
              />
              {low < 0 && high > 0 && (
                <span
                  className="bg-foreground absolute inset-y-0 w-px"
                  style={{ insetInlineStart: position(0) * 100 + "%" }}
                />
              )}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

/** One proportional strip plus a text key. Zero categories stay in the key. */
export function DistributionChart({
  "aria-label": label,
  data,
  className,
  valueFormatter = String,
  emptyMessage = "No data",
}: CompactChartProps) {
  const points = data.filter(({ value }) => Number.isFinite(value) && value >= 0)
  const largest = points.reduce((max, p) => Math.max(max, p.value), 0)
  if (!largest)
    return <p className={cn("text-muted-foreground text-sm", className)}>{emptyMessage}</p>
  const total = points.reduce((sum, p) => sum + p.value / largest, 0)
  const shares = points.map(({ label: name, value }, i) => ({
    name,
    value,
    portion: value / largest / total,
    color: CHART_COLORS[i % CHART_COLORS.length],
  }))
  return (
    <figure aria-label={label} className={cn("w-full space-y-4", className)}>
      <div aria-hidden className="flex h-4 overflow-hidden rounded-md">
        {shares.map(({ portion, color }, i) => (
          <span key={i} style={{ width: portion * 100 + "%", backgroundColor: color }} />
        ))}
      </div>
      <dl className="space-y-2 text-sm">
        {shares.map(({ name, value, color, portion }, i) => (
          <div
            key={i}
            className="flex flex-wrap items-baseline justify-between gap-x-3 [overflow-wrap:anywhere]"
          >
            <dt className="flex items-center gap-2">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: color }}
              />
              {name}
            </dt>
            <dd className="ms-auto font-medium tabular-nums">
              {valueFormatter(value)}{" "}
              <span className="text-muted-foreground text-xs">
                ({Math.round(portion * 1000) / 10}%)
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

interface Interval {
  name: string
  start: number
  end: number
  text: string
}
function Intervals({
  label,
  rows,
  className,
  emptyMessage = "No data",
}: {
  label: string
  rows: Interval[]
  className?: string | undefined
  emptyMessage?: string | undefined
}) {
  if (!rows.length)
    return <p className={cn("text-muted-foreground text-sm", className)}>{emptyMessage}</p>
  const low = rows.reduce((n, r) => Math.min(n, r.start, r.end), Infinity)
  const high = rows.reduce((n, r) => Math.max(n, r.start, r.end), -Infinity)
  const scale = chartScale(low, high)
  const position = (value: number) => scale.position(value) * 100
  return (
    <figure aria-label={label} className={cn("w-full", className)}>
      <dl className="space-y-4">
        {rows.map(({ name, start, end, text }, index) => {
          const from = position(Math.min(start, end)),
            to = position(Math.max(start, end))
          return (
            <div
              key={index}
              className="flex flex-wrap justify-between gap-x-3 gap-y-1.5 text-sm [overflow-wrap:anywhere]"
            >
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="ms-auto text-end font-medium tabular-nums">{text}</dd>
              <dd aria-hidden className="bg-muted relative h-2.5 w-full overflow-hidden rounded-sm">
                <span
                  className={cn(
                    "absolute inset-y-0 min-w-px rounded-sm",
                    end < start ? "bg-destructive" : "bg-primary",
                  )}
                  style={{
                    insetInlineStart: "min(" + from + "%, calc(100% - 1px))",
                    width: to - from + "%",
                  }}
                />
                {low < 0 && high > 0 && (
                  <span
                    className="bg-foreground absolute inset-y-0 w-px"
                    style={{ insetInlineStart: position(0) + "%" }}
                  />
                )}
              </dd>
            </div>
          )
        })}
      </dl>
    </figure>
  )
}

export interface RangeChartProps extends Omit<CompactChartProps, "data"> {
  data: readonly { label: string; low: number; high: number }[]
}

/** Compare intervals on a single scale. Equal endpoints render as a marker. */
export function RangeChart({
  "aria-label": label,
  data,
  valueFormatter = String,
  ...rest
}: RangeChartProps) {
  const rows = data
    .filter((p) => Number.isFinite(p.low) && Number.isFinite(p.high) && p.low <= p.high)
    .map((p) => ({
      name: p.label,
      start: p.low,
      end: p.high,
      text: valueFormatter(p.low) + " – " + valueFormatter(p.high),
    }))
  return <Intervals label={label} rows={rows} {...rest} />
}

/** Signed changes start at the previous balance. Each row states the new balance. */
export function WaterfallChart({
  "aria-label": label,
  data,
  valueFormatter = String,
  ...rest
}: CompactChartProps) {
  let balance = 0
  const rows: Interval[] = []
  for (const { label: name, value } of data) {
    if (!Number.isFinite(value)) continue
    const next = balance + value
    if (!Number.isFinite(next)) return <Intervals label={label} rows={[]} {...rest} />
    rows.push({
      name,
      start: balance,
      end: next,
      text: (value > 0 ? "+" : "") + valueFormatter(value) + " → " + valueFormatter(next),
    })
    balance = next
  }
  return <Intervals label={label} rows={rows} {...rest} />
}
