"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { TABS_SOURCE } from "@/lib/registry-source"
import { TabsPreview } from "@/components/previews/interactive-previews"

export default function TabsPage() {
  return (
    <ComponentPage
      name="Tabs"
      description="Layered content sections with tab-based navigation. Built on Radix UI Tabs — handles roving focus, keyboard navigation, and ARIA tabpanel semantics automatically."
      radixSource="https://www.radix-ui.com/primitives/docs/components/tabs"
      features={[
        "Arrow key navigation between tabs",
        "Active tab shows bg-background with a subtle shadow",
        "Controlled and uncontrolled usage",
        "Content panels are hidden (not removed) when inactive",
        "Full keyboard accessibility",
      ]}
      preview={<TabsPreview />}
      previewCode={`import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export function TabsDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        Account settings content.
      </TabsContent>
      <TabsContent value="password">
        Password settings content.
      </TabsContent>
    </Tabs>
  )
}`}
      cliInstall={`npx @aetherstack/cli add tabs`}
      manualInstallCode={TABS_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-tabs`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Default",
          preview: <TabsPreview />,
          code: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview content</TabsContent>
  <TabsContent value="analytics">Analytics content</TabsContent>
  <TabsContent value="settings">Settings content</TabsContent>
</Tabs>`,
        },
        {
          title: "Full width tabs",
          description: "Make the TabsList and triggers fill the full container width.",
          preview: <TabsPreview />,
          code: `<Tabs defaultValue="account">
  <TabsList className="w-full">
    <TabsTrigger value="account" className="flex-1">Account</TabsTrigger>
    <TabsTrigger value="billing" className="flex-1">Billing</TabsTrigger>
    <TabsTrigger value="team" className="flex-1">Team</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Account</TabsContent>
  <TabsContent value="billing">Billing</TabsContent>
  <TabsContent value="team">Team</TabsContent>
</Tabs>`,
        },
        {
          title: "Controlled",
          preview: <TabsPreview />,
          code: `"use client"
import { useState } from "react"

export function ControlledTabs() {
  const [tab, setTab] = useState("account")
  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings</TabsContent>
      <TabsContent value="billing">Billing settings</TabsContent>
    </Tabs>
  )
}`,
        },
        {
          title: "With disabled tab",
          preview: <TabsPreview />,
          code: `<TabsTrigger value="pro" disabled>
  Pro features (upgrade required)
</TabsTrigger>`,
        },
        {
          title: "Underline",
          description:
            "For the sections of a page. Add scrollable when the row can be wider than a phone.",
          preview: (
            <div className="w-full max-w-sm">
              <Tabs defaultValue="overview">
                <TabsList variant="underline" scrollable>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="billing">Billing</TabsTrigger>
                  <TabsTrigger value="members">Members</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="pt-2 text-sm">
                  Your project at a glance.
                </TabsContent>
                <TabsContent value="activity" className="pt-2 text-sm">
                  Nothing happened today.
                </TabsContent>
                <TabsContent value="billing" className="pt-2 text-sm">
                  You are on the free plan.
                </TabsContent>
                <TabsContent value="members" className="pt-2 text-sm">
                  Three people have access.
                </TabsContent>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="overview">
  <TabsList variant="underline" scrollable>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
    <TabsTrigger value="members">Members</TabsTrigger>
  </TabsList>
  <TabsContent value="overview" className="pt-2 text-sm">Your project at a glance.</TabsContent>
  <TabsContent value="activity" className="pt-2 text-sm">Nothing happened today.</TabsContent>
  <TabsContent value="billing" className="pt-2 text-sm">You are on the free plan.</TabsContent>
  <TabsContent value="members" className="pt-2 text-sm">Three people have access.</TabsContent>
</Tabs>`,
        },
        {
          title: "Vertical",
          description: "For settings. The up and down arrows move between the tabs.",
          preview: (
            <div className="w-full max-w-sm">
              <Tabs defaultValue="profile" orientation="vertical">
                <TabsList variant="outline">
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="security">Security</TabsTrigger>
                  <TabsTrigger value="alerts">Notifications</TabsTrigger>
                </TabsList>
                <TabsContent value="profile" className="text-sm">
                  Change your name and photo.
                </TabsContent>
                <TabsContent value="security" className="text-sm">
                  Change your password.
                </TabsContent>
                <TabsContent value="alerts" className="text-sm">
                  Choose what we email you about.
                </TabsContent>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="profile" orientation="vertical">
  <TabsList variant="outline">
    <TabsTrigger value="profile">Profile</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="alerts">Notifications</TabsTrigger>
  </TabsList>
  <TabsContent value="profile" className="text-sm">Change your name and photo.</TabsContent>
  <TabsContent value="security" className="text-sm">Change your password.</TabsContent>
  <TabsContent value="alerts" className="text-sm">Choose what we email you about.</TabsContent>
</Tabs>`,
        },
      ]}
      props={[
        {
          name: "TabsList variant",
          type: '"default" | "underline" | "outline"',
          default: '"default"',
          description: "Look of the tabs.",
        },
        {
          name: "TabsList size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Height of the row.",
        },
        {
          name: "TabsList fullWidth",
          type: "boolean",
          default: "false",
          description: "Shares the full width equally between the tabs.",
        },
        {
          name: "TabsList scrollable",
          type: "boolean",
          default: "false",
          description: "Lets a long row scroll sideways.",
        },
      ]}
      propGroups={[
        {
          title: "Tabs (Root)",
          props: [
            { name: "defaultValue", type: "string", description: "Uncontrolled active tab value." },
            { name: "value", type: "string", description: "Controlled active tab value." },
            {
              name: "onValueChange",
              type: "(value: string) => void",
              description: "Callback when active tab changes.",
            },
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: "Layout direction — affects arrow key behavior.",
            },
            {
              name: "activationMode",
              type: '"automatic" | "manual"',
              default: '"automatic"',
              description:
                "Whether tabs activate on focus (automatic) or require Enter/Space (manual).",
            },
          ],
        },
        {
          title: "TabsTrigger",
          props: [
            {
              name: "value",
              type: "string",
              required: true,
              description: "Matches a TabsContent value.",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "Disables this tab.",
            },
          ],
        },
        {
          title: "TabsContent",
          props: [
            {
              name: "value",
              type: "string",
              required: true,
              description: "Matches a TabsTrigger value.",
            },
            {
              name: "forceMount",
              type: "boolean",
              description:
                "Keep the content in the DOM even when inactive (useful for forms that should not lose state).",
            },
          ],
        },
      ]}
      a11yNotes={[
        "Uses the tablist/tab/tabpanel ARIA pattern.",
        "Arrow keys navigate between tabs. Home goes to first, End to last.",
        "Tab key moves focus between the tab list and the active tab panel.",
        "Inactive panels are hidden with aria-hidden='true' but remain in the DOM.",
        "Use forceMount on TabsContent to keep form state alive across tab switches.",
      ]}
    />
  )
}
