import { BlockPage } from "@/components/block-page"
import { PlanExample } from "@/components/landing/pricing-examples"
export default function Page() {
  return (
    <BlockPage
      name="Plan Pricing Table"
      category="Marketing"
      description="Compare subscription plans with a monthly or annual billing switch and optional plan links."
      cliInstall="npx @aetherstack/cli add plan-pricing-table"
      preview={
        <div className="w-full min-w-0">
          <PlanExample />
        </div>
      }
      previewHeight="auto"
      importCode={`import { PlanPricingTable } from "@/components/blocks/plan-pricing-table"`}
      usageCode={`import { PlanPricingTable } from "@/components/blocks/plan-pricing-table"

export function Example() {
  return (
    <PlanPricingTable title="Workspace plans" plans={[
      { id: "personal", name: "Personal", monthly: { price: "$9" }, annual: { price: "$90", detail: "Save $18" } },
      { id: "studio", name: "Studio", badge: "Popular", monthly: { price: "$29" }, annual: { price: "$290", detail: "Save $58" } }
    ]} />
  )
}`}
      props={[
        {
          name: "title",
          type: "string",
          description: "Accessible name of the table.",
          required: true,
        },
        {
          name: "plans",
          type: "readonly PricingPlan[]",
          description:
            "Each plan needs a unique id, name and prices for monthly and annual billing. Each price includes a formatted price string, optional detail and optional action with href and label.",
          required: true,
        },
        {
          name: "defaultPeriod",
          type: '"monthly" | "annual"',
          default: '"monthly"',
          description: "Initial billing period.",
        },
        {
          name: "onPeriodChange",
          type: "(period: BillingPeriod) => void",
          description: "Runs when a visitor selects a different period.",
        },
        { name: "className", type: "string", description: "Additional classes on the wrapper." },
      ]}
      a11yNotes={[
        "The native radio group supports arrow keys. Supply the actual amount charged each period and verify discount text for your currency.",
      ]}
    />
  )
}
