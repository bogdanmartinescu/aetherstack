"use client"

import { Label, NumberInput } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { NUMBER_INPUT_SOURCE } from "@/lib/registry-source"

export default function NumberInputPage() {
  return (
    <ComponentPage
      name="Number Input"
      description="A number field with step buttons, limits and formatting. Works for quantities, prices and percentages."
      features={[
        "Buttons, arrow keys and Page Up or Page Down",
        "Limits applied when typing ends",
        "Currency, percent and other locales",
        "Submits the plain number in a form",
      ]}
      preview={
        <div className="w-40 space-y-2">
          <Label htmlFor="quantity">Quantity</Label>
          <NumberInput id="quantity" defaultValue={1} min={1} max={10} />
        </div>
      }
      previewCode={`import { Label } from "@/components/ui/label"
import { NumberInput } from "@/components/ui/number-input"

export function Quantity() {
  return (
    <>
      <Label htmlFor="quantity">Quantity</Label>
      <NumberInput id="quantity" name="quantity" defaultValue={1} min={1} max={10} />
    </>
  )
}`}
      cliInstall="npx @aetherstack/cli add number-input"
      manualInstallCode={NUMBER_INPUT_SOURCE}
      examples={[
        {
          title: "Currency",
          preview: (
            <NumberInput
              className="w-48"
              aria-label="Price"
              defaultValue={1250}
              step={50}
              min={0}
              hideControls
              formatOptions={{ style: "currency", currency: "EUR" }}
            />
          ),
          code: `<NumberInput
  aria-label="Price"
  defaultValue={1250}
  step={50}
  min={0}
  hideControls
  formatOptions={{ style: "currency", currency: "EUR" }}
/>`,
        },
        {
          title: "Percent",
          preview: (
            <NumberInput
              className="w-48"
              aria-label="Discount"
              defaultValue={0.15}
              step={0.05}
              min={0}
              max={1}
              formatOptions={{ style: "percent" }}
            />
          ),
          code: `// 15% is the number 0.15
<NumberInput
  aria-label="Discount"
  defaultValue={0.15}
  step={0.05}
  min={0}
  max={1}
  formatOptions={{ style: "percent" }}
/>`,
        },
      ]}
      props={[
        {
          name: "value / defaultValue",
          type: "number | null",
          default: "—",
          description: "The number. null means empty.",
        },
        {
          name: "onValueChange",
          type: "(value: number | null) => void",
          default: "—",
          description:
            "Called on each step, and when typing ends with Enter or by leaving the field.",
        },
        {
          name: "min / max",
          type: "number",
          default: "—",
          description: "Limits. Typed values outside them move to the nearest limit.",
        },
        {
          name: "step",
          type: "number",
          default: "1",
          description: "Amount for the buttons and arrow keys.",
        },
        {
          name: "largeStep",
          type: "number",
          default: "step × 10",
          description: "Amount for Page Up and Page Down.",
        },
        {
          name: "formatOptions",
          type: "Intl.NumberFormatOptions",
          default: "—",
          description: "Decimal, percent or currency formatting.",
        },
        {
          name: "locale",
          type: "string",
          default: '"en-US"',
          description: "Used to show and read numbers. Set it to your user's language.",
        },
        {
          name: "hideControls",
          type: "boolean",
          default: "false",
          description: "Hides the buttons.",
        },
        {
          name: "incrementLabel / decrementLabel",
          type: "string",
          default: '"Increase" / "Decrease"',
          description: "Accessible names of the buttons.",
        },
        {
          name: "name",
          type: "string",
          default: "—",
          description: "Submits the plain number, without formatting.",
        },
      ]}
      a11yNotes={[
        "Uses the spinbutton role and announces the formatted value.",
        "The buttons are not in the tab order, because the arrow keys do the same.",
        "Text that is not a number restores the last value.",
      ]}
    />
  )
}
