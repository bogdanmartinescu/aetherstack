import { HowItWorks } from "@aetherstack/blocks"
import { BlockPage } from "@/components/block-page"

export default function HowItWorksPage() {
  return (
    <BlockPage
      name="How It Works"
      category="Marketing"
      description="Explain a workflow in a responsive ordered list of steps."
      cliInstall="npx @aetherstack/cli add how-it-works"
      previewHeight="450px"
      importCode={'import { HowItWorks } from "@/components/blocks/how-it-works"'}
      usageCode={
        'import { HowItWorks } from "@/components/blocks/how-it-works"\n\nexport function Example() {\n  return (\n    <HowItWorks title="From preview to project" steps={[{id:"choose",title:"Choose a block",description:"Try the controls in a live example."},{id:"install",title:"Install the source",description:"Run the install command in your project."},{id:"edit",title:"Make it yours",description:"Edit the copied file and apply your theme."}]} />\n  )\n}'
      }
      preview={
        <div className="mx-auto w-full p-5">
          <HowItWorks
            title="From preview to project"
            steps={[
              {
                id: "choose",
                title: "Choose a block",
                description: "Try the controls in a live example.",
              },
              {
                id: "install",
                title: "Install the source",
                description: "Run the install command in your project.",
              },
              {
                id: "edit",
                title: "Make it yours",
                description: "Edit the copied file and apply your theme.",
              },
            ]}
          />
        </div>
      }
      props={[
        { name: "title", type: "string", required: true, description: "Section heading." },
        {
          name: "steps",
          type: "{ id, title, description }[]",
          required: true,
          description: "Ordered steps with unique IDs. An empty list hides the section.",
        },
        {
          name: "className",
          type: "string",
          required: false,
          description: "Additional root classes.",
        },
      ]}
      a11yNotes={["The ordered list preserves the sequence when the layout stacks."]}
    />
  )
}
