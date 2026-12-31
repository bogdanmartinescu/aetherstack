import { ProductCard } from "@aetherstack/blocks"
import { BlockPage } from "@/components/block-page"

export default function ProductCardPage() {
  return (
    <BlockPage
      name="Product Card"
      category="Commerce"
      description="Show a product link, price, media and availability with separate purchase controls."
      cliInstall="npx @aetherstack/cli add product-card"
      previewHeight="320px"
      importCode={'import { ProductCard } from "@aetherstack/blocks"'}
      usageCode={
        'import { ProductCard } from "@aetherstack/blocks"\n\nexport function Example() {\n  return (\n    <ProductCard name="Studio notebook" href="#details" price="$24.00" description="A5 format, 160 dotted pages." availability="In stock" actions={<details id="details"><summary className="cursor-pointer">Product details</summary>Recycled paper with a linen cover.</details>} />\n  )\n}'
      }
      preview={
        <div className="mx-auto w-full max-w-sm p-5">
          <ProductCard
            name="Studio notebook"
            href="#details"
            price="$24.00"
            description="A5 format, 160 dotted pages."
            availability="In stock"
            actions={
              <details id="details">
                <summary className="cursor-pointer">Product details</summary>Recycled paper with a
                linen cover.
              </details>
            }
          />
        </div>
      }
      props={[
        { name: "name", type: "string", required: true, description: "Linked product name." },
        { name: "href", type: "string", required: true, description: "Product destination." },
        {
          name: "price",
          type: "ReactNode",
          required: true,
          description: "Formatted product price.",
        },
        {
          name: "media",
          type: "ReactNode",
          required: false,
          description: "Product image with appropriate alternative text.",
        },
        {
          name: "description",
          type: "string",
          required: false,
          description: "Short product details.",
        },
        {
          name: "availability",
          type: "string",
          required: false,
          description: "Visible availability text.",
        },
        {
          name: "actions",
          type: "ReactNode",
          required: false,
          description: "Independent controls for the product.",
        },
        {
          name: "className",
          type: "string",
          required: false,
          description: "Additional root classes.",
        },
      ]}
      a11yNotes={[
        "Use an informative image alternative and keep buttons outside the product link.",
      ]}
    />
  )
}
