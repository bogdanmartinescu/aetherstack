import { BlockPage } from "@/components/block-page"
import { UsageExample } from "@/components/landing/pricing-examples"
export default function Page() {
  return (
    <BlockPage
      name="Usage Pricing Table"
      category="Marketing"
      description="Show volume pricing bands and mark the rate that applies to a whole quantity."
      cliInstall="npx @aetherstack/cli add usage-pricing-table"
      preview={
        <div className="w-full min-w-0">
          <UsageExample />
        </div>
      }
      previewHeight="auto"
      importCode={`import { UsagePricingTable } from "@/components/blocks/usage-pricing-table"`}
      usageCode={`import { UsagePricingTable } from "@/components/blocks/usage-pricing-table"

export function Example() {
  return (
    <UsagePricingTable title="Export rates" unit="export" quantity={350} rates={[
      { upTo: 100, price: "$0.40" },
      { upTo: 500, price: "$0.32" },
      { upTo: 1000, price: "$0.24" },
      { upTo: null, price: "$0.18" }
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
          name: "unit",
          type: "string",
          description: "Singular unit for the price column.",
          required: true,
        },
        {
          name: "rates",
          type: "readonly UsageRate[]",
          description:
            "Set price strings and ascending inclusive positive safe integer upTo limits. Finish with null for the open band. Invalid schedules throw RangeError.",
          required: true,
        },
        {
          name: "quantity",
          type: "number",
          description: "Positive whole quantity for the current band. Other values select no row.",
        },
        {
          name: "locale",
          type: "string",
          default: '"en-US"',
          description: "Locale for formatting volume limits.",
        },
        { name: "className", type: "string", description: "Additional classes on the wrapper." },
      ]}
      a11yNotes={[
        "The current row has a text label and aria-current. This example applies one rate to the full quantity. Supply the quantity from your own input.",
      ]}
    />
  )
}
