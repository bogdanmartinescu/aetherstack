import { OrderSummary } from "@aetherstack/blocks"
import { BlockPage } from "@/components/block-page"

export default function OrderSummaryPage() {
  return (
    <BlockPage
      name="Order Summary"
      category="Commerce"
      description="Review cart items, discounts, shipping and the final total supplied by your store."
      cliInstall="npx @aetherstack/cli add order-summary"
      previewHeight="320px"
      importCode={'import { OrderSummary } from "@/components/blocks/order-summary"'}
      usageCode={
        'import { OrderSummary } from "@/components/blocks/order-summary"\n\nexport function Example() {\n  return (\n    <OrderSummary lines={[{id:"item",label:"Studio notebook × 2",amount:"$48.00"},{id:"shipping",label:"Shipping",amount:"$5.00"},{id:"discount",label:"Member discount",amount:"−$8.00"}]} total="$45.00" />\n  )\n}'
      }
      preview={
        <div className="mx-auto w-full max-w-sm p-5">
          <OrderSummary
            lines={[
              { id: "item", label: "Studio notebook × 2", amount: "$48.00" },
              { id: "shipping", label: "Shipping", amount: "$5.00" },
              { id: "discount", label: "Member discount", amount: "−$8.00" },
            ]}
            total="$45.00"
          />
        </div>
      }
      props={[
        {
          name: "lines",
          type: "{ id, label, amount }[]",
          required: true,
          description: "Amounts formatted by the store.",
        },
        {
          name: "total",
          type: "ReactNode",
          required: true,
          description: "Final formatted amount. The store calculates prices and taxes.",
        },
        { name: "title", type: "string", required: false, description: "Section heading." },
        {
          name: "totalLabel",
          type: "string",
          required: false,
          description: "Label for the final amount.",
        },
        {
          name: "children",
          type: "ReactNode",
          required: false,
          description: "Optional checkout action or shipping notes.",
        },
        {
          name: "className",
          type: "string",
          required: false,
          description: "Additional root classes.",
        },
      ]}
      a11yNotes={["The total is a polite live region. Amounts remain paired with their labels."]}
    />
  )
}
