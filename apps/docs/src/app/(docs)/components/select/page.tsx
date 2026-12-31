"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { SELECT_SOURCE } from "@/lib/registry-source"
import { SelectPreview } from "@/components/previews/interactive-previews"

export default function SelectPage() {
  return (
    <ComponentPage
      name="Select"
      description="A fully accessible single-select dropdown built on Radix UI Select. Handles positioning, keyboard navigation, search, and ARIA attributes automatically."
      radixSource="https://www.radix-ui.com/primitives/docs/components/select"
      features={[
        "Keyboard navigable — Arrow keys, Home, End, type-to-search",
        "Portal-based dropdown — renders outside the DOM flow",
        "Scroll buttons when content overflows",
        "Groups with labels via SelectGroup + SelectLabel",
        "Separator support via SelectSeparator",
        "Controlled and uncontrolled",
      ]}
      preview={<SelectPreview />}
      previewCode={`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SelectDemo() {
  return (
    <Select>
      <SelectTrigger className="w-48" aria-label="Framework">
        <SelectValue placeholder="Select a framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="next">Next.js</SelectItem>
        <SelectItem value="remix">Remix</SelectItem>
        <SelectItem value="vite">Vite</SelectItem>
        <SelectItem value="astro">Astro</SelectItem>
      </SelectContent>
    </Select>
  )
}`}
      cliInstall={`npx @aetherstack/cli add select`}
      manualInstallCode={SELECT_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-select lucide-react`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "With label",
          preview: (
            <div className="w-60 space-y-2">
              <span className="text-foreground text-sm font-medium">Framework</span>
              <SelectPreview />
            </div>
          ),
          code: `import { Label } from "@/components/ui/label"

<div className="space-y-2">
  <Label htmlFor="framework">Framework</Label>
  <Select>
    <SelectTrigger id="framework">
      <SelectValue placeholder="Select…" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="next">Next.js</SelectItem>
      <SelectItem value="remix">Remix</SelectItem>
    </SelectContent>
  </Select>
</div>`,
        },
        {
          title: "Grouped options",
          description: "Use SelectGroup and SelectLabel to group related options.",
          preview: (
            <Select>
              <SelectTrigger className="w-48" aria-label="Timezone">
                <SelectValue placeholder="Select timezone" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>North America</SelectLabel>
                  <SelectItem value="est">Eastern Time (ET)</SelectItem>
                  <SelectItem value="cst">Central Time (CT)</SelectItem>
                  <SelectItem value="pst">Pacific Time (PT)</SelectItem>
                </SelectGroup>
                <SelectSeparator />
                <SelectGroup>
                  <SelectLabel>Europe</SelectLabel>
                  <SelectItem value="gmt">London (GMT)</SelectItem>
                  <SelectItem value="cet">Paris (CET)</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          ),
          code: `<Select>
  <SelectTrigger className="w-48" aria-label="Timezone">
    <SelectValue placeholder="Select timezone" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>North America</SelectLabel>
      <SelectItem value="est">Eastern Time (ET)</SelectItem>
      <SelectItem value="cst">Central Time (CT)</SelectItem>
      <SelectItem value="pst">Pacific Time (PT)</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectLabel>Europe</SelectLabel>
      <SelectItem value="gmt">London (GMT)</SelectItem>
      <SelectItem value="cet">Paris (CET)</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
        },
        {
          title: "Controlled",
          preview: <SelectPreview />,
          code: `"use client"
import { useState } from "react"

export function ControlledSelect() {
  const [value, setValue] = useState("")
  return (
    <Select value={value} onValueChange={setValue}>
      <SelectTrigger aria-label="Plan">
        <SelectValue placeholder="Select a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="free">Free</SelectItem>
        <SelectItem value="pro">Pro</SelectItem>
        <SelectItem value="enterprise">Enterprise</SelectItem>
      </SelectContent>
    </Select>
  )
}`,
        },
        {
          title: "Disabled items",
          preview: (
            <Select defaultValue="active">
              <SelectTrigger className="w-48" aria-label="Status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="draft" disabled>
                  Draft (coming soon)
                </SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          ),
          code: `<SelectContent>
  <SelectItem value="active">Active</SelectItem>
  <SelectItem value="draft" disabled>Draft (coming soon)</SelectItem>
  <SelectItem value="archived">Archived</SelectItem>
</SelectContent>`,
        },
        {
          title: "Sizes and descriptions",
          description: "The trigger shows only the label of the chosen item.",
          preview: (
            <div className="w-full max-w-sm">
              <Select defaultValue="editor">
                <SelectTrigger size="sm" aria-label="Role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="viewer" description="Can read everything">
                    Viewer
                  </SelectItem>
                  <SelectItem value="editor" description="Can change content">
                    Editor
                  </SelectItem>
                  <SelectItem value="admin" description="Can manage people and billing">
                    Admin
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          ),
          code: `<Select defaultValue="editor">
  <SelectTrigger size="sm" aria-label="Role">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="viewer" description="Can read everything">
      Viewer
    </SelectItem>
    <SelectItem value="editor" description="Can change content">
      Editor
    </SelectItem>
    <SelectItem value="admin" description="Can manage people and billing">
      Admin
    </SelectItem>
  </SelectContent>
</Select>`,
        },
      ]}
      props={[]}
      propGroups={[
        {
          title: "Select (Root)",
          props: [
            { name: "value", type: "string", description: "Controlled selected value." },
            { name: "defaultValue", type: "string", description: "Uncontrolled initial value." },
            {
              name: "onValueChange",
              type: "(value: string) => void",
              description: "Callback when selection changes.",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "Disables the entire select.",
            },
            { name: "open", type: "boolean", description: "Controlled open state." },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: "Callback when open state changes.",
            },
          ],
        },
        {
          title: "SelectTrigger",
          props: [
            {
              name: "size",
              type: '"sm" | "default" | "lg"',
              default: '"default"',
              description: "36, 40 or 44px tall, matching Button and Input.",
            },

            {
              name: "className",
              type: "string",
              description: "Use w-* to control width. Defaults to w-full.",
            },
          ],
        },
        {
          title: "SelectItem",
          props: [
            {
              name: "description",
              type: "React.ReactNode",
              description: "Second line in the list. The trigger shows only the label.",
            },

            { name: "value", type: "string", required: true, description: "The item value." },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "Disables this specific item.",
            },
          ],
        },
        {
          title: "SelectContent",
          props: [
            {
              name: "position",
              type: '"popper" | "item-aligned"',
              default: '"popper"',
              description: "Positioning strategy.",
            },
            {
              name: "side",
              type: '"top" | "right" | "bottom" | "left"',
              default: '"bottom"',
              description: "Preferred side to open.",
            },
            {
              name: "sideOffset",
              type: "number",
              default: "4",
              description: "Distance from trigger in px.",
            },
          ],
        },
      ]}
      a11yNotes={[
        "Uses the combobox ARIA pattern — trigger has role='combobox', options have role='option'.",
        "Type characters to jump to matching options.",
        "Arrow keys navigate options. Enter or Space selects. Escape closes.",
        "Always associate with a Label via htmlFor on the SelectTrigger id.",
      ]}
    />
  )
}
