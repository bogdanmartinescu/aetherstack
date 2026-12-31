import { useState } from "react"
import {
  LoginBlock,
  ProductCard,
  VariantPicker,
  PlanPricingTable,
  UsagePricingTable,
} from "@aetherstack/blocks"
import { AetherMark, Check } from "@aetherstack/icons"
import { MetricCard } from "@aetherstack/patterns"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Switch,
  Sparkline,
  DistributionChart,
} from "@aetherstack/ui"
import { Button } from "@aetherstack/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@aetherstack/ui/tabs"

export function App() {
  const [license, setLicense] = useState("Personal")
  const [enabled, setEnabled] = useState(false)

  return (
    <main className="mx-auto grid max-w-2xl gap-6 p-8">
      <Switch aria-label="Notifications" checked={enabled} onCheckedChange={setEnabled} />
      <p>Notifications {enabled ? "on" : "off"}</p>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Fixture dialog</DialogTitle>
          <DialogDescription>Rendered from the packed package.</DialogDescription>
        </DialogContent>
      </Dialog>
      <Tabs defaultValue="first">
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
        </TabsList>
        <TabsContent value="first">First panel</TabsContent>
        <TabsContent value="second">Second panel</TabsContent>
      </Tabs>
      <AetherMark aria-hidden={false} aria-label="Aether" />
      <Check role="img" aria-label="Lucide check" />
      <MetricCard label="Revenue" value="42" />
      <PlanPricingTable
        title="Subscriptions"
        plans={[
          { id: "studio", name: "Studio", monthly: { price: "$29" }, annual: { price: "$290" } },
        ]}
      />
      <UsagePricingTable
        title="Rates"
        unit="export"
        rates={[{ upTo: null, price: "$1" }]}
        quantity={20}
      />
      <DistributionChart
        aria-label="Channels"
        data={[
          { label: "Retail", value: 25 },
          { label: "Online", value: 75 },
        ]}
      />
      <Sparkline
        variant="area"
        aria-label="Daily sales"
        data={[
          { label: "Mon", value: 10 },
          { label: "Tue", value: 18 },
        ]}
      />
      <ProductCard
        layout="row"
        name="Journal"
        href="#journal"
        price={license === "Personal" ? "$24" : "$68"}
        actions={
          <VariantPicker
            name="license"
            label="License"
            value={license}
            options={[
              { value: "Personal", label: "Personal" },
              { value: "Team", label: "Team" },
            ]}
            onValueChange={setLicense}
          />
        }
      />
      <LoginBlock />
    </main>
  )
}
