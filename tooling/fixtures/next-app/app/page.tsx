import {
  AnnouncementBar,
  FeatureTabs,
  HowItWorks,
  LoginBlock,
  OrderSummary,
  PlanPricingTable,
  UsagePricingTable,
} from "@aetherstack/blocks"
import { ConversationStarter, MetricCard } from "@aetherstack/patterns"
import {
  Badge,
  badgeVariants,
  Card,
  CardContent,
  HorizontalBarChart,
  RangeChart,
  WaterfallChart,
} from "@aetherstack/ui"
import { Button, buttonVariants } from "@aetherstack/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@aetherstack/ui/tabs"
import { InteractiveDemo } from "./interactive-demo"

/**
 * Deliberately a Server Component: it renders client components from each
 * package and calls class helpers on the server, as App Router consumers do.
 */
export default function Page() {
  return (
    <main className="mx-auto grid max-w-2xl gap-6 p-8">
      <Button>Installed from packed @aetherstack/ui</Button>
      <a href="#login" className={buttonVariants({ variant: "outline" })}>
        Server-styled link
      </a>
      <Card>
        <CardContent>
          <Badge>Server badge</Badge>
          <span className={badgeVariants()}>Server-styled badge</span>
        </CardContent>
      </Card>
      <Tabs defaultValue="first">
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
        </TabsList>
        <TabsContent value="first">First panel</TabsContent>
        <TabsContent value="second">Second panel</TabsContent>
      </Tabs>
      <MetricCard label="Server metric" value="42" />
      <ConversationStarter
        title="Server starter"
        suggestions={[{ label: "Ask a question", prompt: "Hello" }]}
      />
      <AnnouncementBar variant="soft">Free digital delivery</AnnouncementBar>
      <HowItWorks
        title="How to order"
        steps={[{ id: "choose", title: "Choose a license", description: "Pick a size." }]}
      />
      <FeatureTabs
        variant="pills"
        label="Orders"
        features={[
          {
            id: "summary",
            label: "Summary",
            content: (
              <OrderSummary
                lines={[{ id: "license", label: "Team license", amount: "$68" }]}
                total="$68"
              />
            ),
          },
        ]}
      />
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
      <RangeChart aria-label="Delivery" data={[{ label: "Days", low: 2, high: 4 }]} />
      <WaterfallChart
        aria-label="Balance"
        data={[
          { label: "Orders", value: 42 },
          { label: "Refunds", value: -4 },
        ]}
      />
      <HorizontalBarChart
        aria-label="Order volume"
        data={[{ label: "Online orders", value: 12 }]}
      />
      <InteractiveDemo />
      <div id="login">
        <LoginBlock />
      </div>
    </main>
  )
}
