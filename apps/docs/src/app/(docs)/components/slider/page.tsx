"use client"

import { Slider } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { SLIDER_SOURCE } from "@/lib/registry-source"

export default function SliderPage() {
  return (
    <ComponentPage
      name="Slider"
      description="An input where the user selects a value from within a given range by dragging a thumb along a track."
      radixSource="https://www.radix-ui.com/primitives/docs/components/slider"
      features={[
        "Supports single value and range (multiple thumbs) selection",
        "Configurable min, max, and step values",
        "Controlled and uncontrolled modes via value / defaultValue",
        "Full keyboard support — Arrow keys, Page Up/Down, Home, End",
        "Thumb has visible focus ring for keyboard navigation",
        "Disabled state prevents interaction and dims the control",
        "Forwards ref to the underlying Radix Slider root",
      ]}
      preview={
        <div className="w-full max-w-sm">
          <Slider aria-label="Volume" defaultValue={[50]} />
        </div>
      }
      previewCode={`import { Slider } from "@/components/ui/slider"

export function SliderDemo() {
  return <Slider aria-label="Volume" defaultValue={[50]} />
}`}
      cliInstall={`npx @aetherstack/cli add slider`}
      manualInstallCode={SLIDER_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-slider`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Default",
          description:
            "A basic slider with a default value. The thumb can be dragged or controlled via keyboard.",
          preview: (
            <div className="w-full max-w-sm">
              <Slider aria-label="Volume" defaultValue={[33]} />
            </div>
          ),
          code: `<Slider aria-label="Volume" defaultValue={[33]} />`,
        },
        {
          title: "With steps",
          description:
            "Set step to snap the thumb to discrete values. Useful for quantity selectors or rating inputs.",
          preview: (
            <div className="w-full max-w-sm">
              <Slider aria-label="Volume" defaultValue={[40]} min={0} max={100} step={10} />
            </div>
          ),
          code: `<Slider aria-label="Volume" defaultValue={[40]} min={0} max={100} step={10} />`,
        },
        {
          title: "Range",
          description:
            "Passing two values in the defaultValue array creates two thumbs for selecting a range.",
          preview: (
            <div className="w-full max-w-sm">
              <Slider aria-label="Volume" defaultValue={[25, 75]} />
            </div>
          ),
          code: `<Slider aria-label="Volume" defaultValue={[25, 75]} />`,
        },
        {
          title: "Disabled",
          description: "The disabled prop prevents interaction and reduces opacity.",
          preview: (
            <div className="w-full max-w-sm">
              <Slider aria-label="Volume" defaultValue={[50]} disabled />
            </div>
          ),
          code: `<Slider aria-label="Volume" defaultValue={[50]} disabled />`,
        },
        {
          title: "Formatted value and marks",
          description: "formatValue is shown above the thumb and read by screen readers.",
          preview: (
            <div className="w-full max-w-sm">
              <Slider
                aria-label="Budget"
                defaultValue={[200, 600]}
                max={1000}
                step={50}
                showValue
                formatValue={(value) => `$${value}`}
                marks={[{ value: 0 }, { value: 500 }, { value: 1000 }]}
              />
            </div>
          ),
          code: `<Slider
  aria-label="Budget"
  defaultValue={[200, 600]}
  max={1000}
  step={50}
  showValue
  formatValue={(value) => \`$\${value}\`}
  marks={[{ value: 0 }, { value: 500 }, { value: 1000 }]}
/>`,
        },
        {
          title: "Vertical",
          description: "Set the height with a class.",
          preview: (
            <div className="w-full max-w-sm">
              <Slider
                aria-label="Gain"
                orientation="vertical"
                defaultValue={[60]}
                className="h-32"
              />
            </div>
          ),
          code: `<Slider aria-label="Gain" orientation="vertical" defaultValue={[60]} className="h-32" />`,
        },
      ]}
      props={[
        {
          name: "showValue",
          type: "boolean",
          default: "false",
          description: "Shows the value above a thumb while it is hovered, focused or dragged.",
        },
        {
          name: "formatValue",
          type: "(value: number) => string",
          description: "Turns a value into the text that is shown and announced.",
        },
        {
          name: "thumbLabels",
          type: "readonly string[]",
          description:
            "One accessible name per thumb. A range with an aria-label gets “minimum” and “maximum” without it.",
        },
        {
          name: "marks",
          type: "readonly { value: number; label?: ReactNode }[]",
          description: "Points marked under a horizontal track.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Direction of the track.",
        },

        {
          name: "defaultValue",
          type: "number[]",
          description:
            "Initial value(s) for uncontrolled usage. Use an array with two numbers for a range slider.",
        },
        {
          name: "value",
          type: "number[]",
          description: "Controlled value(s). Use with onValueChange.",
        },
        {
          name: "onValueChange",
          type: "(value: number[]) => void",
          description: "Called continuously as the user drags the thumb.",
        },
        {
          name: "onValueCommit",
          type: "(value: number[]) => void",
          description: "Called once when the user finishes dragging (pointer up or key release).",
        },
        {
          name: "min",
          type: "number",
          default: "0",
          description: "Minimum value of the range.",
        },
        {
          name: "max",
          type: "number",
          default: "100",
          description: "Maximum value of the range.",
        },
        {
          name: "step",
          type: "number",
          default: "1",
          description: "Increment between selectable values.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the slider — prevents pointer events and applies reduced opacity.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional class names applied to the slider root element.",
        },
      ]}
      a11yNotes={[
        "Each thumb is a focusable element with role=slider and aria-valuenow, aria-valuemin, aria-valuemax set automatically.",
        "Arrow Left/Right (or Up/Down) move the thumb by one step. Page Up/Down move by 10 steps. Home/End jump to min/max.",
        "Always pair the slider with a visible label so users understand what value is being set.",
        "For range sliders, each thumb gets its own aria-label — provide them via the name prop or a custom aria-label.",
      ]}
    />
  )
}
