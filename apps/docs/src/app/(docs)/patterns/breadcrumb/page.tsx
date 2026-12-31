import { Breadcrumb } from "@aetherstack/patterns"
import { PatternPage } from "@/components/pattern-page"

export default function BreadcrumbPage() {
  return (
    <PatternPage
      name="Breadcrumb"
      description="An accessible navigation aid that shows the current page's location in a hierarchy. The last crumb is marked as the current page."
      cliInstall="npx @aetherstack/cli add breadcrumb"
      importCode={`import { Breadcrumb } from "@aetherstack/patterns"`}
      usageCode={`<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Settings", href: "/settings" },
    { label: "Team" },
  ]}
/>

// With Next.js links, in a client component
<Breadcrumb items={items} renderLink={(props) => <Link {...props} />} />

// Hide the middle of a long path
<Breadcrumb items={items} maxItems={3} />`}
      preview={
        <div className="space-y-6">
          <Breadcrumb
            items={["Home", "Teams", "Design", "Brand", "Logos"].map((label) => ({
              label,
              href: "#",
            }))}
            maxItems={3}
          />
          <Breadcrumb
            items={[
              { label: "Home", href: "#" },
              { label: "Settings", href: "#" },
              { label: "Team" },
            ]}
          />
        </div>
      }
      props={[
        {
          name: "items",
          type: "BreadcrumbItem[]",
          required: true,
          description: "Array of crumbs. Last item is the current page.",
        },
        {
          name: "separator",
          type: "ReactNode",
          default: "chevron",
          description: "Shown between items.",
        },
        {
          name: "maxItems",
          type: "number",
          description: "Hides the middle items behind a button when there are more than this.",
        },
        {
          name: "renderLink",
          type: "(props: BreadcrumbLinkProps) => ReactNode",
          description: "Renders links with your router.",
        },
        {
          name: "label / expandLabel",
          type: "string",
          description: "Replace the built-in English names.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes on the <nav> element.",
        },
      ]}
      a11yNotes={[
        'Wraps in <nav aria-label="Breadcrumb"> for landmark navigation.',
        "Rendered as an ordered list (<ol>) — correct semantic structure for a sequence.",
        'The last item receives aria-current="page" automatically.',
        "Showing the hidden pages moves focus to the first one.",
        "Separators are aria-hidden to avoid being read aloud.",
      ]}
    />
  )
}
