import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarGroupLabel,
  SidebarMenuBadge,
  SidebarMenuSub,
} from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { SIDEBAR_SOURCE } from "@/lib/registry-source"
import { LayoutDashboard, Settings, Users, HelpCircle } from "lucide-react"

const MANUAL_SOURCE = SIDEBAR_SOURCE

function SidebarPreview() {
  return (
    <div
      className="border-border w-full max-w-sm overflow-hidden rounded-lg border"
      style={{ height: 280 }}
    >
      <SidebarProvider defaultOpen>
        <div className="flex h-full">
          <Sidebar>
            <SidebarHeader className="border-border border-b p-3">
              <span className="text-sm font-semibold">My App</span>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Users className="h-4 w-4" />
                      <span>Users</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-border border-t p-3">
              <SidebarMenuButton>
                <HelpCircle className="h-4 w-4" />
                <span>Help</span>
              </SidebarMenuButton>
            </SidebarFooter>
          </Sidebar>
          <div className="bg-background flex-1 p-4">
            <div className="mb-3 flex items-center gap-2">
              <SidebarTrigger />
              <span className="text-sm font-medium">Main content</span>
            </div>
            <p className="text-muted-foreground text-xs">
              Click the trigger to collapse the sidebar.
            </p>
          </div>
        </div>
      </SidebarProvider>
    </div>
  )
}

export default function SidebarPage() {
  return (
    <ComponentPage
      name="Sidebar"
      description="A context-driven collapsible sidebar with icon-only collapsed mode. Uses SidebarProvider for state management so any descendant can trigger open/close."
      features={[
        "Collapsible to 64px icon-only mode",
        "Full 240px open mode with labels",
        "Context-based state via SidebarProvider",
        "Flexible menu, group, and footer slots",
      ]}
      preview={<SidebarPreview />}
      previewCode={`"use client"

import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { LayoutDashboard, Users, Settings } from "lucide-react"

export function SidebarDemo() {
  return (
    <SidebarProvider>
      <div className="flex h-screen">
        <Sidebar>
          <SidebarHeader>
            <span className="font-semibold">My App</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Users className="h-4 w-4" />
                  <span>Users</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <main className="flex-1 p-6">
          <SidebarTrigger />
        </main>
      </div>
    </SidebarProvider>
  )
}`}
      cliInstall={`npx @aetherstack/cli add sidebar`}
      manualInstallCode={MANUAL_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install lucide-react`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "With group labels",
          description: "Use SidebarGroup with SidebarGroupLabel to organize menu sections.",
          preview: (
            <div
              className="border-border w-full max-w-xs overflow-hidden rounded-lg border"
              style={{ height: 240 }}
            >
              <SidebarProvider defaultOpen>
                <div className="flex h-full">
                  <Sidebar>
                    <SidebarContent>
                      <SidebarGroup>
                        <SidebarMenu>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <LayoutDashboard className="h-4 w-4" />
                              <span>Overview</span>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <Users className="h-4 w-4" />
                              <span>Team</span>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        </SidebarMenu>
                      </SidebarGroup>
                    </SidebarContent>
                  </Sidebar>
                </div>
              </SidebarProvider>
            </div>
          ),
          code: `<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <LayoutDashboard className="h-4 w-4" />
                <span>Overview</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>`,
        },
        {
          title: "Badges and a second level",
          description:
            "Both hide when the sidebar collapses to icons, and tooltip then names the item.",
          preview: (
            <div
              className="border-border w-full overflow-hidden rounded-lg border"
              style={{ height: 260 }}
            >
              <SidebarProvider>
                <Sidebar>
                  <SidebarContent>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton isActive tooltip="Dashboard">
                          <LayoutDashboard />
                          <span>Dashboard</span>
                        </SidebarMenuButton>
                        <SidebarMenuBadge>12</SidebarMenuBadge>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton tooltip="Settings">
                          <Settings />
                          <span>Settings</span>
                        </SidebarMenuButton>
                        <SidebarMenuSub>
                          <SidebarMenuItem>
                            <SidebarMenuButton size="sm">Profile</SidebarMenuButton>
                          </SidebarMenuItem>
                          <SidebarMenuItem>
                            <SidebarMenuButton size="sm">Billing</SidebarMenuButton>
                          </SidebarMenuItem>
                        </SidebarMenuSub>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarContent>
                </Sidebar>
                <div className="p-4">
                  <SidebarTrigger />
                </div>
              </SidebarProvider>
            </div>
          ),
          code: `<div className="border-border w-full overflow-hidden rounded-lg border" style={{ height: 260 }}>
  <SidebarProvider>
    <Sidebar>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="Dashboard">
              <LayoutDashboard />
              <span>Dashboard</span>
            </SidebarMenuButton>
            <SidebarMenuBadge>12</SidebarMenuBadge>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuItem>
                <SidebarMenuButton size="sm">Profile</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="sm">Billing</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenuSub>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
    <div className="p-4">
      <SidebarTrigger />
    </div>
  </SidebarProvider>
</div>`,
        },
      ]}
      props={[
        {
          name: "Sidebar side",
          type: '"left" | "right"',
          default: '"left"',
          description: "Edge of the page the sidebar is on.",
        },
        {
          name: "Sidebar collapsible",
          type: '"icon" | "offcanvas" | "none"',
          default: '"icon"',
          description: "Closed, it keeps a rail of icons, hides, or never closes.",
        },
        {
          name: "Sidebar mobileTitle",
          type: "string",
          default: '"Navigation"',
          description: "Title of the sheet on small screens, for screen readers.",
        },
      ]}
      propGroups={[
        {
          title: "SidebarProvider",
          props: [
            {
              name: "mobileBreakpoint",
              type: "number",
              description: "Below this width the sidebar opens in a sheet. Use 768 for md.",
            },
            {
              name: "shortcut",
              type: "string",
              description: "Letter that toggles the sidebar with Ctrl or Cmd.",
            },

            {
              name: "defaultOpen",
              type: "boolean",
              default: "true",
              description: "Initial open state (uncontrolled).",
            },
            {
              name: "open",
              type: "boolean",
              description: "Controlled open state.",
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: "Callback fired when the sidebar open state changes.",
            },
          ],
        },
        {
          title: "SidebarMenuButton",
          props: [
            {
              name: "size",
              type: '"sm" | "default" | "lg"',
              default: '"default"',
              description: "Height of the item.",
            },
            {
              name: "tooltip",
              type: "string",
              description: "Name shown on hover while collapsed to icons.",
            },

            {
              name: "isActive",
              type: "boolean",
              default: "false",
              description: "Highlights the button as the currently active route.",
            },
            {
              name: "asChild",
              type: "boolean",
              description: "Render as a child component (e.g. a Next.js Link).",
            },
          ],
        },
        {
          title: "useSidebar",
          props: [
            {
              name: "open",
              type: "boolean",
              description: "Current open state of the sidebar.",
            },
            {
              name: "setOpen",
              type: "(open: boolean) => void",
              description: "Programmatically set the sidebar open state.",
            },
            {
              name: "toggle",
              type: "() => void",
              description: "Toggle the sidebar between open and collapsed.",
            },
          ],
        },
      ]}
      a11yNotes={[
        "SidebarTrigger renders as a Button with an aria-label describing the open/close action.",
        "When collapsed to icon-only mode, visible text labels are hidden but remain in the DOM for screen readers.",
        "Use SidebarMenuButton with asChild and a Next.js Link for proper keyboard and screen reader navigation.",
        "Ensure SidebarMenuButton isActive is set on the current route for aria-current support.",
      ]}
    />
  )
}
