import { ButtonGroup, Button, ButtonGroupText, ButtonGroupSeparator } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { BUTTON_GROUP_SOURCE } from "@/lib/registry-source"

export default function ButtonGroupPage() {
  return (
    <ComponentPage
      name="Button Group"
      description="Groups multiple buttons into a segmented row with shared border treatment. Inner border radii are flattened automatically so buttons visually connect without gaps or double borders."
      features={[
        "Horizontal and vertical orientations",
        "Flattens inner border radii automatically",
        "Works with any Button variant",
      ]}
      preview={
        <ButtonGroup>
          <Button variant="outline">Left</Button>
          <Button variant="outline">Middle</Button>
          <Button variant="outline">Right</Button>
        </ButtonGroup>
      }
      previewCode={`import { ButtonGroup, Button } from "@/components/ui/button-group"

export function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline">Left</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  )
}`}
      cliInstall={`npx @aetherstack/cli add button-group`}
      manualInstallCode={BUTTON_GROUP_SOURCE}
      examples={[
        {
          title: "Horizontal (default)",
          description: "Default orientation — buttons share horizontal borders.",
          preview: (
            <ButtonGroup>
              <Button variant="outline">Day</Button>
              <Button variant="outline">Week</Button>
              <Button variant="outline">Month</Button>
            </ButtonGroup>
          ),
          code: `<ButtonGroup>
  <Button variant="outline">Day</Button>
  <Button variant="outline">Week</Button>
  <Button variant="outline">Month</Button>
</ButtonGroup>`,
        },
        {
          title: "Vertical",
          description: "Stack buttons vertically with shared vertical borders.",
          preview: (
            <ButtonGroup orientation="vertical">
              <Button variant="outline">Top</Button>
              <Button variant="outline">Middle</Button>
              <Button variant="outline">Bottom</Button>
            </ButtonGroup>
          ),
          code: `<ButtonGroup orientation="vertical">
  <Button variant="outline">Top</Button>
  <Button variant="outline">Middle</Button>
  <Button variant="outline">Bottom</Button>
</ButtonGroup>`,
        },
        {
          title: "With default variant",
          description: "Mix solid and outline variants within a group.",
          preview: (
            <ButtonGroup>
              <Button variant="default">Save</Button>
              <Button variant="outline">Cancel</Button>
            </ButtonGroup>
          ),
          code: `<ButtonGroup>
  <Button variant="default">Save</Button>
  <Button variant="outline">Cancel</Button>
</ButtonGroup>`,
        },
        {
          title: "With text and a separator",
          description:
            "ButtonGroupText joins static text to the buttons. ButtonGroupSeparator draws a line between filled buttons.",
          preview: (
            <div className="flex flex-wrap gap-4">
              <ButtonGroup aria-label="Pages">
                <Button variant="outline">Previous</Button>
                <ButtonGroupText>2 of 8</ButtonGroupText>
                <Button variant="outline">Next</Button>
              </ButtonGroup>
              <ButtonGroup aria-label="Publish">
                <Button>Publish</Button>
                <ButtonGroupSeparator className="bg-primary-foreground/30" />
                <Button>Schedule</Button>
              </ButtonGroup>
            </div>
          ),
          code: `<div className="flex flex-wrap gap-4">
  <ButtonGroup aria-label="Pages">
    <Button variant="outline">Previous</Button>
    <ButtonGroupText>2 of 8</ButtonGroupText>
    <Button variant="outline">Next</Button>
  </ButtonGroup>
  <ButtonGroup aria-label="Publish">
    <Button>Publish</Button>
    <ButtonGroupSeparator className="bg-primary-foreground/30" />
    <Button>Schedule</Button>
  </ButtonGroup>
</div>`,
        },
      ]}
      props={[
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description:
            "Layout direction. Horizontal groups buttons left-to-right; vertical stacks them.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional Tailwind classes applied to the wrapper div.",
        },
        {
          name: "...props",
          type: "React.HTMLAttributes<HTMLDivElement>",
          description: "All standard HTML div attributes.",
        },
      ]}
      a11yNotes={[
        "ButtonGroup renders with role='group' — assistive technology treats children as a related set.",
        "Ensure each child Button has a meaningful accessible name via its text content or aria-label.",
        "For toggle-style button groups (only one active), use ToggleGroup instead to get proper aria-pressed semantics.",
      ]}
    />
  )
}
