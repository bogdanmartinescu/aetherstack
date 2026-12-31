"use client"

import { Badge, DescriptionItem, DescriptionList } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { DESCRIPTION_LIST_SOURCE } from "@/lib/registry-source"

export default function DescriptionListPage() {
  return (
    <ComponentPage
      name="Description List"
      description="Label and value pairs for one record, such as a customer, an order or an invoice."
      features={[
        "Side by side or stacked",
        "One, two or three columns",
        "Shows a dash for missing values",
        "Stacks on small screens",
      ]}
      preview={
        <DescriptionList className="w-full max-w-md">
          <DescriptionItem label="Customer">Acme Studio</DescriptionItem>
          <DescriptionItem label="Plan">
            <Badge variant="secondary">Team</Badge>
          </DescriptionItem>
          <DescriptionItem label="Seats">24</DescriptionItem>
          <DescriptionItem label="Phone" />
        </DescriptionList>
      }
      previewCode={`import { Badge } from "@/components/ui/badge"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"

export function CustomerDetails() {
  return (
    <DescriptionList>
      <DescriptionItem label="Customer">Acme Studio</DescriptionItem>
      <DescriptionItem label="Plan">
        <Badge variant="secondary">Team</Badge>
      </DescriptionItem>
      <DescriptionItem label="Seats">24</DescriptionItem>
      <DescriptionItem label="Phone" />
    </DescriptionList>
  )
}`}
      cliInstall="npx @aetherstack/cli add description-list"
      manualInstallCode={DESCRIPTION_LIST_SOURCE}
      examples={[
        {
          title: "Stacked in columns",
          preview: (
            <DescriptionList layout="stacked" columns={3} className="w-full">
              <DescriptionItem label="Invoice">INV-1042</DescriptionItem>
              <DescriptionItem label="Issued">March 3, 2027</DescriptionItem>
              <DescriptionItem label="Due">April 2, 2027</DescriptionItem>
            </DescriptionList>
          ),
          code: `<DescriptionList layout="stacked" columns={3}>
  <DescriptionItem label="Invoice">INV-1042</DescriptionItem>
  <DescriptionItem label="Issued">March 3, 2027</DescriptionItem>
  <DescriptionItem label="Due">April 2, 2027</DescriptionItem>
</DescriptionList>`,
        },
      ]}
      props={[
        {
          name: "layout",
          type: '"horizontal" | "stacked"',
          default: '"horizontal"',
          description: "Label beside the value, or above it.",
        },
        {
          name: "columns",
          type: "1 | 2 | 3",
          default: "1",
          description: "Columns on wider screens. Stacked layout only.",
        },
        {
          name: "DescriptionItem label",
          type: "ReactNode",
          default: "—",
          description: "The label.",
        },
        {
          name: "DescriptionItem children",
          type: "ReactNode",
          default: "—",
          description: "The value. A dash is shown when it is missing.",
        },
        {
          name: "DescriptionItem emptyLabel",
          type: "string",
          default: '"Not set"',
          description: "Read by screen readers in place of the dash.",
        },
      ]}
      a11yNotes={["Uses dl, dt and dd, so screen readers connect each label to its value."]}
    />
  )
}
