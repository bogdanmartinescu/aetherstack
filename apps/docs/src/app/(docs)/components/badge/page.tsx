import { Badge } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { BADGE_SOURCE } from "@/lib/registry-source"

export default function BadgePage() {
  return (
    <ComponentPage
      name="Badge"
      description="A small, non-interactive label used to highlight status, category, count, or other short metadata. Renders as a div — not a button."
      features={[
        "4 variants: default (primary), secondary, destructive, outline",
        "Pill-shaped by default (rounded-full)",
        "Inherits all standard HTML div attributes",
        "Composable — works alongside text, buttons, and table cells",
      ]}
      preview={
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      }
      previewCode={`import { Badge } from "@/components/ui/badge"

export function BadgeDemo() {
  return (
    <div className="flex gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  )
}`}
      cliInstall={`npx @aetherstack/cli add badge`}
      manualInstallCode={BADGE_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install class-variance-authority`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Variants",
          description: "Use variant to communicate semantic meaning.",
          preview: (
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Active</Badge>
              <Badge variant="secondary">Draft</Badge>
              <Badge variant="destructive">Error</Badge>
              <Badge variant="outline">Pending</Badge>
            </div>
          ),
          code: `<Badge variant="default">Active</Badge>
<Badge variant="secondary">Draft</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="outline">Pending</Badge>`,
        },
        {
          title: "With status dots",
          description: "Combine with a colored dot for richer status indicators.",
          preview: (
            <div className="flex flex-wrap gap-2">
              <Badge variant="default" className="gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                Online
              </Badge>
              <Badge variant="secondary" className="gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                Away
              </Badge>
              <Badge variant="outline" className="gap-1.5">
                <span className="bg-muted-foreground h-1.5 w-1.5 rounded-full" />
                Offline
              </Badge>
            </div>
          ),
          code: `<Badge className="gap-1.5">
  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
  Online
</Badge>`,
        },
        {
          title: "In a table cell",
          description: "Badges work naturally as inline elements within other components.",
          preview: (
            <div className="border-border overflow-hidden rounded-md border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left">
                  <tr>
                    <th className="text-muted-foreground px-4 py-2 font-medium">Name</th>
                    <th className="text-muted-foreground px-4 py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-border border-t">
                    <td className="px-4 py-2">Alice Chen</td>
                    <td className="px-4 py-2">
                      <Badge>Active</Badge>
                    </td>
                  </tr>
                  <tr className="border-border border-t">
                    <td className="px-4 py-2">Bob Marsh</td>
                    <td className="px-4 py-2">
                      <Badge variant="secondary">Inactive</Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          code: `<TableCell>
  <Badge variant="default">Active</Badge>
</TableCell>`,
        },
        {
          title: "Custom colors",
          description: "Extend with arbitrary Tailwind classes for custom badge colors.",
          preview: (
            <div className="flex flex-wrap gap-2">
              <Badge className="border-blue-200 bg-blue-100 text-blue-800 hover:bg-blue-100/80">
                Info
              </Badge>
              <Badge className="border-green-200 bg-green-100 text-green-800 hover:bg-green-100/80">
                Success
              </Badge>
              <Badge className="border-amber-200 bg-amber-100 text-amber-800 hover:bg-amber-100/80">
                Warning
              </Badge>
            </div>
          ),
          code: `<Badge className="bg-blue-100 text-blue-800 border-blue-200">Info</Badge>
<Badge className="bg-green-100 text-green-800 border-green-200">Success</Badge>
<Badge className="bg-amber-100 text-amber-800 border-amber-200">Warning</Badge>`,
        },
        {
          title: "Sizes, dot and link",
          description: "",
          preview: (
            <div className="flex flex-wrap items-center gap-2">
              <Badge size="sm">New</Badge>
              <Badge variant="success" dot>
                Active
              </Badge>
              <Badge variant="warning" dot size="lg">
                Paused
              </Badge>
              <Badge variant="outline" asChild>
                <a href="#badge">Release notes</a>
              </Badge>
            </div>
          ),
          code: `<div className="flex flex-wrap items-center gap-2">
  <Badge size="sm">New</Badge>
  <Badge variant="success" dot>
    Active
  </Badge>
  <Badge variant="warning" dot size="lg">
    Paused
  </Badge>
  <Badge variant="outline" asChild>
    <a href="#badge">Release notes</a>
  </Badge>
</div>`,
        },
      ]}
      props={[
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Size of the badge and of an icon inside it.",
        },
        {
          name: "dot",
          type: "boolean",
          default: "false",
          description: "Small dot in the text color.",
        },
        {
          name: "asChild",
          type: "boolean",
          default: "false",
          description: "Renders the child instead, such as a link.",
        },

        {
          name: "variant",
          type: '"default" | "secondary" | "destructive" | "outline"',
          default: '"default"',
          description: "Controls the visual style of the badge.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional Tailwind classes for custom styling.",
        },
        {
          name: "...props",
          type: "React.HTMLAttributes<HTMLDivElement>",
          description: "All standard HTML div attributes.",
        },
      ]}
      a11yNotes={[
        "Badge is a presentational div — it has no implicit ARIA role.",
        "If a badge communicates important information not conveyed elsewhere, add aria-label or visually-hidden text.",
        "Do not use a badge as an interactive element — for clickable labels, use Button with a badge-like class.",
      ]}
    />
  )
}
