import { FeatureTabs } from "@aetherstack/blocks"
import { BlockPage } from "@/components/block-page"

export default function FeatureTabsPage() {
  return (
    <BlockPage
      name="Feature Tabs"
      category="Marketing"
      description="Switch between product features and interactive previews with keyboard navigation."
      cliInstall="npx @aetherstack/cli add feature-tabs"
      previewHeight="230px"
      importCode={'import { FeatureTabs } from "@/components/blocks/feature-tabs"'}
      usageCode={
        'import { FeatureTabs } from "@/components/blocks/feature-tabs"\n\nexport function Example() {\n  return (\n    <FeatureTabs label="Product features" features={[{id:"search",label:"Search",content:<p>Find components by name or purpose.</p>},{id:"install",label:"Install",content:<p>Copy source files into your project with the CLI.</p>}]} />\n  )\n}'
      }
      preview={
        <div className="mx-auto w-full p-5">
          <FeatureTabs
            label="Product features"
            features={[
              {
                id: "search",
                label: "Search",
                content: <p>Find components by name or purpose.</p>,
              },
              {
                id: "install",
                label: "Install",
                content: <p>Copy source files into your project with the CLI.</p>,
              },
            ]}
          />
        </div>
      }
      variations={[
        {
          title: "Pill tabs",
          example: (
            <FeatureTabs
              variant="pills"
              label="Plan features"
              className="p-4"
              features={[
                { id: "personal", label: "Personal", content: <p>One private journal.</p> },
                { id: "team", label: "Team", content: <p>Shared journals and comments.</p> },
              ]}
            />
          ),
          code: `import { FeatureTabs } from "@/components/blocks/feature-tabs"

export function Example() {
  return (
    <FeatureTabs variant="pills" label="Plan features" className="p-4" features={[
      {id:"personal",label:"Personal",content:<p>One private journal.</p>},
      {id:"team",label:"Team",content:<p>Shared journals and comments.</p>}
    ]}/>
  )
}`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"underline" | "pills" | "outline"',
          default: '"underline"',
          description: "Choose a line, filled pill or outline to indicate selection.",
        },
        {
          name: "label",
          type: "string",
          required: true,
          description: "Accessible name of the tab list.",
        },
        {
          name: "features",
          type: "{ id, label, content }[]",
          required: true,
          description: "Unique stable IDs with tab names and panel content.",
        },
        {
          name: "className",
          type: "string",
          required: false,
          description: "Additional root classes.",
        },
      ]}
      a11yNotes={["Use the arrow keys to change tabs and Tab to reach the selected panel."]}
    />
  )
}
