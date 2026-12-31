"use client"

import * as React from "react"
import { themePresets, generateCssVariables, type ThemePreset } from "@aetherstack/themes"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Label,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@aetherstack/ui"
import { MetricCard } from "@aetherstack/patterns"
import { cn } from "@aetherstack/utils"
import { CircleCheck, CreditCard, TriangleAlert, Users } from "lucide-react"
import { CodeBlock } from "./code-block"

type Mode = "light" | "dark"

const INVOICES = [
  { customer: "Northwind", initials: "NW", status: "Paid", variant: "success", amount: "$1,240" },
  {
    customer: "Lumen Labs",
    initials: "LL",
    status: "Due soon",
    variant: "warning",
    amount: "$860",
  },
  { customer: "Harbor", initials: "HB", status: "Draft", variant: "secondary", amount: "$2,015" },
] as const

/** Representative components drawn with one theme, in one mode. */
export function ThemePanel({ preset, mode }: { preset: ThemePreset; mode: Mode }) {
  const id = React.useId()
  const themeStyle = { ...preset.theme[mode], colorScheme: mode } as React.CSSProperties
  return (
    <section
      aria-label={`${preset.label}, ${mode}`}
      style={themeStyle}
      className={cn(
        "border-border bg-background text-foreground min-w-0 space-y-4 rounded-xl border p-4 sm:p-6",
        mode === "dark" && "dark",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
        </Tabs>
        <Badge variant="outline">{mode === "light" ? "Light" : "Dark"}</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Revenue"
          value="$48,290"
          change="+12.5%"
          trend="up"
          icon={<CreditCard className="h-5 w-5" aria-hidden="true" />}
        />
        <MetricCard
          label="Active users"
          value="2,318"
          change="-3.1%"
          trend="down"
          icon={<Users className="h-5 w-5" aria-hidden="true" />}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invite a teammate</CardTitle>
          <CardDescription>They will get an email with a link to join.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input id={`${id}-email`} type="email" placeholder="name@company.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${id}-role`}>Role</Label>
              <Select defaultValue="editor">
                <SelectTrigger id={`${id}-role`}>
                  <SelectValue />
                </SelectTrigger>
                {/* The menu opens outside this section, so it needs the theme too. */}
                <SelectContent style={themeStyle} className={cn(mode === "dark" && "dark")}>
                  <SelectItem value="viewer">Viewer</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Checkbox id={`${id}-welcome`} defaultChecked />
              <Label htmlFor={`${id}-welcome`}>Send a welcome message</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id={`${id}-billing`} defaultChecked />
              <Label htmlFor={`${id}-billing`}>Billing access</Label>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-wrap gap-2">
          <Button>Send invite</Button>
          <Button variant="outline">Copy link</Button>
          <Button variant="ghost">Cancel</Button>
        </CardFooter>
      </Card>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {INVOICES.map((invoice) => (
              <TableRow key={invoice.customer}>
                <TableCell>
                  <span className="flex items-center gap-2 font-medium">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="text-xs">{invoice.initials}</AvatarFallback>
                    </Avatar>
                    {invoice.customer}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant={invoice.variant}>{invoice.status}</Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">{invoice.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Storage</span>
          <span className="text-muted-foreground tabular-nums">68 of 100 GB</span>
        </div>
        <Progress value={68} aria-label="Storage used" />
      </div>

      <Alert variant="success">
        <CircleCheck className="h-4 w-4" aria-hidden="true" />
        <AlertTitle>Payment received</AlertTitle>
        <AlertDescription>Your plan renews on 1 March.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlert className="h-4 w-4" aria-hidden="true" />
        <AlertTitle>Card declined</AlertTitle>
        <AlertDescription>Update your card to keep your workspace active.</AlertDescription>
      </Alert>
    </section>
  )
}

export function ThemeShowcase() {
  const [selected, setSelected] = React.useState(themePresets[0]!.id)
  const preset = themePresets.find((item) => item.id === selected) ?? themePresets[0]!

  return (
    <div className="space-y-8">
      <div role="group" aria-label="Theme" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {themePresets.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === preset.id}
            onClick={() => setSelected(item.id)}
            className="border-border bg-card hover:border-input focus-visible:ring-ring aria-pressed:border-primary aria-pressed:ring-primary flex flex-col gap-2 rounded-lg border p-4 text-left shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 aria-pressed:ring-1"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span aria-hidden="true" className="flex -space-x-1">
                {(["light", "dark"] as const).map((mode) => (
                  <span
                    key={mode}
                    className="border-card h-5 w-5 rounded-full border-2"
                    style={{ background: `hsl(${item.theme[mode]["--primary"]})` }}
                  />
                ))}
              </span>
              {item.label}
            </span>
            <span className="text-muted-foreground text-xs leading-relaxed">
              {item.description}
            </span>
          </button>
        ))}
      </div>

      <div data-doc-preview className="grid gap-6 xl:grid-cols-2">
        <ThemePanel preset={preset} mode="light" />
        <ThemePanel preset={preset} mode="dark" />
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Use {preset.label} in your app</h2>
        <p className="text-muted-foreground text-sm">
          Replace the <code>:root</code> and <code>.dark</code> rules in your global stylesheet.
        </p>
        <CodeBlock
          code={generateCssVariables(preset.theme)}
          lang="css"
          filename="app/globals.css"
        />
      </div>
    </div>
  )
}
