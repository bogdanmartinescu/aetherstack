import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { TOOLTIP_SOURCE } from "@/lib/registry-source"
import { TooltipPreview } from "@/components/previews/interactive-previews"

export default function TooltipPage() {
  return (
    <ComponentPage
      name="Tooltip"
      description="A small contextual label that appears on hover or keyboard focus. Built on Radix UI Tooltip. Requires a TooltipProvider ancestor — add it once at your app root or layout."
      radixSource="https://www.radix-ui.com/primitives/docs/components/tooltip"
      features={[
        "Opens on hover and keyboard focus",
        "Animated entry/exit with fade and zoom",
        "Portal-based — renders outside the DOM flow",
        "Configurable delay, side, alignment",
        "Requires TooltipProvider once at the root",
      ]}
      preview={<TooltipPreview />}
      previewCode={`import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

// Add TooltipProvider once in your layout or root component
export function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>This is a tooltip</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`}
      cliInstall={`npx @aetherstack/cli add tooltip`}
      manualInstallCode={TOOLTIP_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-tooltip`,
          filename: "terminal",
        },
        {
          title: "Add TooltipProvider to your root layout",
          code: `import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </body>
    </html>
  )
}`,
          filename: "src/app/layout.tsx",
        },
      ]}
      examples={[
        {
          title: "Icon button tooltip",
          description: "Always add tooltips to icon-only buttons.",
          preview: <TooltipPreview />,
          code: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline" size="icon" aria-label="Copy to clipboard">
        <Copy className="h-4 w-4" />
      </Button>
    </TooltipTrigger>
    <TooltipContent>Copy to clipboard</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
        },
        {
          title: "Different sides",
          description: "Control tooltip position with the side prop.",
          preview: <TooltipPreview />,
          code: `<TooltipProvider>
  {(["top", "right", "bottom", "left"] as const).map((side) => (
    <Tooltip key={side}>
      <TooltipTrigger asChild>
        <Button variant="outline" className="capitalize">{side}</Button>
      </TooltipTrigger>
      <TooltipContent side={side}>
        Tooltip on {side}
      </TooltipContent>
    </Tooltip>
  ))}
</TooltipProvider>`,
        },
        {
          title: "With delay",
          description: "Use delayDuration to control how long before the tooltip appears.",
          preview: <TooltipPreview />,
          code: `<TooltipProvider delayDuration={700}>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">700ms delay</Button>
    </TooltipTrigger>
    <TooltipContent>Took a moment to appear</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
        },
        {
          title: "Rich tooltip content",
          preview: <TooltipPreview />,
          code: `<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="ghost" size="icon">
      <HelpCircle className="h-4 w-4 text-muted-foreground" />
    </Button>
  </TooltipTrigger>
  <TooltipContent className="max-w-xs">
    <p className="font-medium">Pro plan required</p>
    <p className="text-xs opacity-80 mt-1">
      This feature is available on the Pro plan and above.
    </p>
  </TooltipContent>
</Tooltip>`,
        },
        {
          title: "With an arrow",
          description: "Long text wraps at 320px.",
          preview: (
            <div className="w-full max-w-sm">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Archive</Button>
                  </TooltipTrigger>
                  <TooltipContent showArrow>
                    Archived projects stay searchable, but nobody can change them until you restore
                    them.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          ),
          code: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Archive</Button>
    </TooltipTrigger>
    <TooltipContent showArrow>
      Archived projects stay searchable, but nobody can change them until you restore them.
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`,
        },
      ]}
      props={[]}
      propGroups={[
        {
          title: "TooltipProvider",
          props: [
            {
              name: "delayDuration",
              type: "number",
              default: "700",
              description: "Milliseconds before the tooltip opens after hovering.",
            },
            {
              name: "skipDelayDuration",
              type: "number",
              default: "300",
              description:
                "Milliseconds before delay is skipped (when moving between tooltips quickly).",
            },
            {
              name: "disableHoverableContent",
              type: "boolean",
              default: "false",
              description:
                "When true, tooltip closes immediately when the pointer moves to the content.",
            },
          ],
        },
        {
          title: "Tooltip (Root)",
          props: [
            { name: "open", type: "boolean", description: "Controlled open state." },
            {
              name: "defaultOpen",
              type: "boolean",
              default: "false",
              description: "Uncontrolled initial open state.",
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: "Callback when open state changes.",
            },
            {
              name: "delayDuration",
              type: "number",
              description: "Override the provider delay for this specific tooltip.",
            },
          ],
        },
        {
          title: "TooltipContent",
          props: [
            {
              name: "showArrow",
              type: "boolean",
              default: "false",
              description: "Points a small arrow at the trigger.",
            },

            {
              name: "side",
              type: '"top" | "right" | "bottom" | "left"',
              default: '"top"',
              description: "Preferred side to render.",
            },
            {
              name: "sideOffset",
              type: "number",
              default: "4",
              description: "Distance from the trigger in pixels.",
            },
            {
              name: "align",
              type: '"start" | "center" | "end"',
              default: '"center"',
              description: "Alignment relative to the trigger.",
            },
            {
              name: "className",
              type: "string",
              description: "Additional classes. Use max-w-* for rich content.",
            },
          ],
        },
      ]}
      a11yNotes={[
        "Tooltip text is announced by screen readers when the trigger receives focus.",
        "Tooltip content is not interactive — do not put buttons or links inside a tooltip.",
        "For interactive content on hover, use Popover (not included in this set) instead.",
        "Always add aria-label to icon-only triggers — the tooltip alone is not sufficient for screen readers that don't use hover.",
        "Tooltips must not contain essential information — always ensure the UI is usable without tooltip text visible.",
      ]}
    />
  )
}
