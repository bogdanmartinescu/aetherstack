import { Progress, ProgressRing } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { PROGRESS_SOURCE } from "@/lib/registry-source"

export default function ProgressPage() {
  return (
    <ComponentPage
      name="Progress"
      description="Displays an indicator showing the completion progress of a task, typically rendered as a horizontal bar."
      radixSource="https://www.radix-ui.com/primitives/docs/components/progress"
      features={[
        "Smooth CSS transition on value change",
        "Built on Radix Progress for correct ARIA semantics (role=progressbar, aria-valuenow)",
        "Indeterminate state supported via value={null}",
        "Fully styleable height, color, and border-radius via className",
        "Forwards ref to the underlying element",
      ]}
      preview={
        <div className="w-full max-w-sm">
          <Progress aria-label="Progress" value={60} />
        </div>
      }
      previewCode={`import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  return <Progress aria-label="Progress" value={60} />
}`}
      cliInstall={`npx @aetherstack/cli add progress`}
      manualInstallCode={PROGRESS_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-progress`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Different values",
          description: "Pass any number between 0 and 100 to control the fill level.",
          preview: (
            <div className="flex w-full max-w-sm flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground w-8 text-right text-sm">0%</span>
                <Progress aria-label="Progress" value={0} className="flex-1" />
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground w-8 text-right text-sm">25%</span>
                <Progress aria-label="Progress" value={25} className="flex-1" />
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground w-8 text-right text-sm">50%</span>
                <Progress aria-label="Progress" value={50} className="flex-1" />
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground w-8 text-right text-sm">75%</span>
                <Progress aria-label="Progress" value={75} className="flex-1" />
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground w-8 text-right text-sm">100%</span>
                <Progress aria-label="Progress" value={100} className="flex-1" />
              </div>
            </div>
          ),
          code: `<Progress aria-label="Progress" value={0} />
<Progress aria-label="Progress" value={25} />
<Progress aria-label="Progress" value={50} />
<Progress aria-label="Progress" value={75} />
<Progress aria-label="Progress" value={100} />`,
        },
        {
          title: "Custom height",
          description:
            "Override the default h-2 height with a className to create thicker or thinner bars.",
          preview: (
            <div className="flex w-full max-w-sm flex-col gap-4">
              <Progress aria-label="Progress" value={65} className="h-1" />
              <Progress aria-label="Progress" value={65} className="h-2" />
              <Progress aria-label="Progress" value={65} className="h-4" />
            </div>
          ),
          code: `<Progress aria-label="Progress" value={65} className="h-1" />
<Progress aria-label="Progress" value={65} className="h-2" />
<Progress aria-label="Progress" value={65} className="h-4" />`,
        },
        {
          title: "Ring",
          description:
            "Circular progress for compact layouts. Provide aria-label for accessibility.",
          preview: (
            <div className="flex items-center gap-6">
              <ProgressRing value={25} aria-label="Upload" />
              <ProgressRing indeterminate aria-label="Loading" />
            </div>
          ),
          code: `<ProgressRing value={25} aria-label="Upload" />
<ProgressRing indeterminate aria-label="Loading" />`,
        },
        {
          title: "Status, size and value",
          description: "",
          preview: (
            <div className="w-full max-w-sm space-y-4">
              <Progress
                value={92}
                variant="warning"
                size="lg"
                showValue
                aria-label="Storage used"
              />
              <Progress value={100} variant="success" size="sm" aria-label="Upload" />
              <Progress indeterminate aria-label="Preparing" />
            </div>
          ),
          code: `<div className="w-full max-w-sm space-y-4">
  <Progress value={92} variant="warning" size="lg" showValue aria-label="Storage used" />
  <Progress value={100} variant="success" size="sm" aria-label="Upload" />
  <Progress indeterminate aria-label="Preparing" />
</div>`,
        },
        {
          title: "Ring with a value",
          description: "",
          preview: (
            <div className="flex items-center gap-6">
              <ProgressRing size="xl" value={72} showValue aria-label="Goal reached" />
              <ProgressRing size="lg" value={3} max={5} variant="info" aria-label="Steps done">
                3/5
              </ProgressRing>
            </div>
          ),
          code: `<div className="flex items-center gap-6">
  <ProgressRing size="xl" value={72} showValue aria-label="Goal reached" />
  <ProgressRing size="lg" value={3} max={5} variant="info" aria-label="Steps done">
    3/5
  </ProgressRing>
</div>`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"default" | "success" | "warning" | "destructive" | "info"',
          default: '"default"',
          description: "Color of the bar or ring.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Height of the bar. The ring also has xl.",
        },
        {
          name: "showValue",
          type: "boolean",
          default: "false",
          description: "Shows the percentage beside the bar or inside the ring.",
        },
        {
          name: "indeterminate",
          type: "boolean",
          default: "false",
          description: "Moves without a value, when the length of the work is not known.",
        },

        {
          name: "value",
          type: "number | null",
          description:
            "Current progress value between 0 and max. Out-of-range values are clamped. Pass null for indeterminate state.",
        },
        {
          name: "max",
          type: "number",
          default: "100",
          description: "Upper bound of the value range.",
        },
        {
          name: "indicatorClassName",
          type: "string",
          description:
            "Classes for the filled indicator — e.g. bg-destructive for an over-limit state.",
        },
        {
          name: "className",
          type: "string",
          description:
            "Additional class names applied to the root track element. Use to override height, color, or radius.",
        },
        {
          name: "...props",
          type: "React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>",
          description:
            "All Radix Progress Root props are forwarded, including max and getValueLabel.",
        },
        {
          name: "indeterminate",
          type: "boolean",
          description: "ProgressRing only. When true, the ring spins and aria-valuenow is omitted.",
        },
        {
          name: "aria-label",
          type: "string",
          description:
            "ProgressRing only. Required accessible name for the circular progress indicator.",
        },
      ]}
      a11yNotes={[
        "Radix sets role=progressbar, aria-valuemin=0, aria-valuemax=100, and aria-valuenow automatically.",
        "When value is null the component enters indeterminate state — screen readers announce it as in-progress.",
        "Provide a visible label near the progress bar so users understand what is being measured.",
      ]}
    />
  )
}
