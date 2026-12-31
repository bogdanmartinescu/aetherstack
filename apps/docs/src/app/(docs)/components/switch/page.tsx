"use client"

import { Switch, Label } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { SWITCH_SOURCE } from "@/lib/registry-source"
import { SwitchPreview } from "@/components/previews/interactive-previews"

export default function SwitchPage() {
  return (
    <ComponentPage
      name="Switch"
      description="An on/off toggle control built on Radix UI Switch. Semantically equivalent to a checkbox but styled as a slide toggle. Use it for settings that take immediate effect without a submit step."
      radixSource="https://www.radix-ui.com/primitives/docs/components/switch"
      features={[
        "Smooth sliding thumb animation via translate",
        "Space and Enter key toggle",
        "Controlled and uncontrolled usage",
        "Disabled state",
        "Peer CSS for Label dimming",
      ]}
      preview={<SwitchPreview />}
      previewCode={`"use client"
import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function SwitchDemo() {
  const [enabled, setEnabled] = useState(false)
  return (
    <div className="flex items-center space-x-3">
      <Switch id="mode" checked={enabled} onCheckedChange={setEnabled} />
      <Label htmlFor="mode">{enabled ? "Enabled" : "Disabled"}</Label>
    </div>
  )
}`}
      cliInstall={`npx @aetherstack/cli add switch`}
      manualInstallCode={SWITCH_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-switch`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Settings list",
          description: "Common pattern: a list of toggleable settings.",
          preview: (
            <div className="w-full max-w-sm space-y-4">
              {["Email notifications", "Push notifications", "Marketing emails"].map((s) => (
                <div key={s} className="flex items-center justify-between">
                  <div>
                    <Label htmlFor={s}>{s}</Label>
                    <p className="text-muted-foreground text-xs">
                      {s === "Marketing emails"
                        ? "We respect your inbox."
                        : "Delivered to your inbox."}
                    </p>
                  </div>
                  <Switch id={s} defaultChecked={s === "Email notifications"} />
                </div>
              ))}
            </div>
          ),
          code: `const settings = [
  { id: "email", label: "Email notifications", description: "Delivered to your inbox." },
  { id: "push", label: "Push notifications", description: "Real-time alerts." },
]

{settings.map((s) => (
  <div key={s.id} className="flex items-center justify-between">
    <div>
      <Label htmlFor={s.id} className="font-medium">{s.label}</Label>
      <p className="text-xs text-muted-foreground">{s.description}</p>
    </div>
    <Switch id={s.id} />
  </div>
))}`,
        },
        {
          title: "Disabled",
          preview: (
            <div className="flex items-center space-x-2">
              <Switch id="switch-disabled" disabled />
              <Label htmlFor="switch-disabled">Disabled</Label>
            </div>
          ),
          code: `<Switch id="disabled" disabled />
<Label htmlFor="disabled" >Disabled</Label>`,
        },
        {
          title: "Sizes",
          description: "Use small switches in dense tables and settings lists.",
          preview: (
            <div className="flex items-center gap-4">
              <Switch size="sm" aria-label="Small" defaultChecked />
              <Switch aria-label="Default" defaultChecked />
              <Switch size="lg" aria-label="Large" defaultChecked />
            </div>
          ),
          code: `<div className="flex items-center gap-4">
  <Switch size="sm" aria-label="Small" defaultChecked />
  <Switch aria-label="Default" defaultChecked />
  <Switch size="lg" aria-label="Large" defaultChecked />
</div>`,
        },
      ]}
      props={[
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "20, 24 or 28px tall.",
        },

        {
          name: "checked",
          type: "boolean",
          description: "Controlled on/off state.",
        },
        {
          name: "defaultChecked",
          type: "boolean",
          default: "false",
          description: "Uncontrolled initial state.",
        },
        {
          name: "onCheckedChange",
          type: "(checked: boolean) => void",
          description: "Callback when the toggle state changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents interaction.",
        },
        {
          name: "required",
          type: "boolean",
          default: "false",
          description: "Required in form context.",
        },
        {
          name: "name",
          type: "string",
          description: "Form field name for submission.",
        },
        {
          name: "value",
          type: "string",
          default: '"on"',
          description: "Value submitted when the switch is on.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes.",
        },
      ]}
      a11yNotes={[
        "Has role='switch' — screen readers announce 'on' or 'off' states.",
        "Space key toggles the switch. Enter activates it.",
        "Always pair with a Label for a descriptive accessible name.",
        "Prefer Switch over Checkbox when the setting takes immediate effect — semantically clearer.",
      ]}
    />
  )
}
