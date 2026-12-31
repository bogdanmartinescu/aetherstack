import { VariantPicker } from "@aetherstack/blocks"
import { BlockPage } from "@/components/block-page"

export default function VariantPickerPage() {
  return (
    <BlockPage
      name="Variant Picker"
      category="Commerce"
      description="Select a product option with native radios and show unavailable variants."
      cliInstall="npx @aetherstack/cli add variant-picker"
      previewHeight="180px"
      importCode={'import { VariantPicker } from "@/components/blocks/variant-picker"'}
      usageCode={
        'import { VariantPicker } from "@/components/blocks/variant-picker"\n\nexport function Example() {\n  return (\n    <VariantPicker name="size" label="Notebook size" defaultValue="a5" options={[{value:"a6",label:"A6"},{value:"a5",label:"A5"},{value:"a4",label:"A4",disabled:true}]} />\n  )\n}'
      }
      preview={
        <div className="mx-auto w-full max-w-sm p-5">
          <VariantPicker
            name="size"
            label="Notebook size"
            defaultValue="a5"
            options={[
              { value: "a6", label: "A6" },
              { value: "a5", label: "A5" },
              { value: "a4", label: "A4", disabled: true },
            ]}
          />
        </div>
      }
      props={[
        {
          name: "name",
          type: "string",
          required: true,
          description: "Unique form field name for the group.",
        },
        { name: "label", type: "string", required: true, description: "Visible legend." },
        {
          name: "options",
          type: "{ value, label, disabled? }[]",
          required: true,
          description: "Unique option values with display labels.",
        },
        { name: "value", type: "string", required: false, description: "Controlled selection." },
        {
          name: "defaultValue",
          type: "string",
          required: false,
          description: "Initial uncontrolled selection.",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          required: false,
          description: "Reports selection changes.",
        },
        {
          name: "required",
          type: "boolean",
          required: false,
          description: "Require a selection on form submission.",
        },
        {
          name: "className",
          type: "string",
          required: false,
          description: "Additional root classes.",
        },
      ]}
      a11yNotes={[
        "Arrow keys select available options. Disabled options are excluded from form submission.",
      ]}
    />
  )
}
