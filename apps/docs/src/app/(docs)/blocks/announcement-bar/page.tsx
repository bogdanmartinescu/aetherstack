import { AnnouncementBar } from "@aetherstack/blocks"
import { BlockPage } from "@/components/block-page"

export default function AnnouncementBarPage() {
  return (
    <BlockPage
      name="Announcement Bar"
      category="Marketing"
      description="Display a site-wide update and an optional link to the details."
      cliInstall="npx @aetherstack/cli add announcement-bar"
      previewHeight="144px"
      importCode={'import { AnnouncementBar } from "@/components/blocks/announcement-bar"'}
      usageCode={
        'import { AnnouncementBar } from "@/components/blocks/announcement-bar"\n\nexport function Example() {\n  return (\n    <AnnouncementBar action={{href:"/charts",label:"Explore charts"}}>New chart examples are available.</AnnouncementBar>\n  )\n}'
      }
      preview={
        <div className="mx-auto w-full p-5">
          <AnnouncementBar action={{ href: "/charts", label: "Explore charts" }}>
            New chart examples are available.
          </AnnouncementBar>
        </div>
      }
      variations={[
        {
          title: "Soft and outlined banners",
          example: (
            <div className="space-y-4">
              <AnnouncementBar variant="soft">Free delivery this weekend</AnnouncementBar>
              <AnnouncementBar variant="outline" action={{ href: "/charts", label: "View charts" }}>
                New chart examples
              </AnnouncementBar>
            </div>
          ),
          code: `import { AnnouncementBar } from "@/components/blocks/announcement-bar"

export function Example() {
  return (
    <div className="space-y-4">
      <AnnouncementBar variant="soft">Free delivery this weekend</AnnouncementBar>
      <AnnouncementBar variant="outline" action={{href:"/charts",label:"View charts"}}>New chart examples</AnnouncementBar>
    </div>
  )
}`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"solid" | "soft" | "outline"',
          default: '"solid"',
          description: "Choose the emphasis of the banner.",
        },
        { name: "children", type: "ReactNode", required: true, description: "Message to display." },
        {
          name: "action",
          type: "{ href, label }",
          required: false,
          description: "Optional destination and link text.",
        },
        {
          name: "className",
          type: "string",
          required: false,
          description: "Additional root classes.",
        },
      ]}
      a11yNotes={["Use descriptive link text. Static notices do not interrupt screen readers."]}
    />
  )
}
