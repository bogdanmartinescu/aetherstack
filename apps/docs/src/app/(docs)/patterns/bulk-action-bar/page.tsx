"use client"

import { PatternPage } from "@/components/pattern-page"
import { BulkActionBarPreview } from "./preview"

export default function BulkActionBarPage() {
  return (
    <PatternPage
      name="Bulk Action Bar"
      description="Appears when items are selected, and offers actions for all of them at once. Works with Data Grid or any list with checkboxes."
      cliInstall="npx @aetherstack/cli add bulk-action-bar"
      importCode={`import { BulkActionBar } from "@aetherstack/patterns"`}
      usageCode={`import { BulkActionBar } from "@aetherstack/patterns"
import { Button } from "@aetherstack/ui"

<BulkActionBar
  position="floating"
  selectedCount={selectedIds.length}
  totalCount={total}
  onSelectAll={selectEverything}
  onClear={() => setSelectedIds([])}
>
  <Button variant="outline" size="xs">Archive</Button>
</BulkActionBar>`}
      preview={<BulkActionBarPreview />}
      props={[
        {
          name: "selectedCount",
          type: "number",
          required: true,
          description: "Number of selected items. The bar is hidden at 0.",
        },
        {
          name: "onClear",
          type: "() => void",
          required: true,
          description: "Called by the clear button.",
        },
        { name: "children", type: "ReactNode", description: "The action buttons." },
        {
          name: "totalCount / onSelectAll",
          type: "number / () => void",
          description: "Together they show a button that selects every item.",
        },
        {
          name: "position",
          type: '"inline" | "floating"',
          default: '"inline"',
          description: "Floating pins the bar to the bottom of the screen.",
        },
        {
          name: "label",
          type: "string",
          default: '"Bulk actions"',
          description: "Accessible name of the bar.",
        },
        {
          name: "selectedLabel / selectAllLabel / clearLabel",
          type: "function / function / string",
          description: "Replace the built-in English text.",
        },
        { name: "className", type: "string", description: "Additional classes on the bar." },
      ]}
      a11yNotes={[
        "The number of selected items is announced as it changes.",
        "Clearing the selection returns focus to the control used before the bar.",
        "The floating bar only slides in when reduced motion is off.",
      ]}
    />
  )
}
