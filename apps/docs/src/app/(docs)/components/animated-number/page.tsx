import { ComponentPage } from "@/components/component-page"
import { AnimatedNumberPreview } from "@/components/previews/animated-number-preview"
import { ANIMATED_NUMBER_SOURCE } from "@/lib/registry-source"

export default function AnimatedNumberPage() {
  return (
    <ComponentPage
      name="Animated Number"
      description="A formatted number for money, percents, and live metrics. It counts from the old value to a new one."
      features={["Intl.NumberFormat", "Currency and percent presets", "Locale override"]}
      preview={<AnimatedNumberPreview />}
      previewCode={`import * as React from "react"
import { AnimatedNumber } from "@/components/ui/animated-number"
import { Button } from "@/components/ui/button"

export function Sales() {
  const [value, setValue] = React.useState(48210)
  return (
    <>
      <AnimatedNumber
        value={value}
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      />
      <Button onClick={() => setValue(value + 1350)}>Add a sale</Button>
    </>
  )
}`}
      cliInstall="npx @aetherstack/cli add animated-number"
      manualInstallCode={ANIMATED_NUMBER_SOURCE}
      examples={[]}
      props={[
        {
          name: "duration",
          type: "number",
          default: "500",
          description:
            "Milliseconds to count to a new value. 0 turns it off, and so does the reduced motion setting.",
        },

        { name: "value", type: "number", default: "—", description: "Numeric value to format." },
        {
          name: "format",
          type: "Intl.NumberFormatOptions",
          default: "{ maximumFractionDigits: 0 }",
          description: "Passed to Intl.NumberFormat.",
        },
        { name: "locale", type: "string", default: '"en-US"', description: "BCP 47 locale tag." },
        {
          name: "className",
          type: "string",
          default: "—",
          description: "Optional class on the root span.",
        },
      ]}
      a11yNotes={["The visible text is the full formatted value; no duplicate hidden copy."]}
    />
  )
}
