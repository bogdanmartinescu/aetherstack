import { describe, expect, it } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AISettings, BillingOverview, DashboardShell, TeamSettings } from "../index"

describe("DashboardShell on phones", () => {
  it("opens the navigation in a sheet", async () => {
    const user = userEvent.setup()
    render(<DashboardShell>Content</DashboardShell>)
    await user.click(screen.getByRole("button", { name: "Open navigation" }))
    const sheet = await screen.findByRole("dialog", { name: "Navigation" })
    expect(within(sheet).getByRole("link", { name: /Dashboard/ })).toBeInTheDocument()
  })
})

describe("accessible names", () => {
  it("names the AI settings controls", () => {
    render(
      <AISettings
        models={[{ id: "a", name: "Model A", provider: "Acme" }]}
        model="a"
        onModelChange={() => undefined}
      />,
    )
    expect(screen.getByRole("combobox", { name: "Model" })).toBeInTheDocument()
    expect(screen.getByRole("slider", { name: "Temperature" })).toBeInTheDocument()
    expect(screen.getByRole("slider", { name: "Max tokens" })).toBeInTheDocument()
  })

  it("names the team settings fields", () => {
    render(
      <TeamSettings
        members={[{ id: "1", name: "Bob Chen", email: "bob@example.com", role: "member" }]}
        onInvite={() => undefined}
        onRoleChange={() => undefined}
      />,
    )
    expect(screen.getByRole("combobox", { name: "Role" })).toBeInTheDocument()
    expect(screen.getByRole("combobox", { name: "Role for Bob Chen" })).toBeInTheDocument()
    expect(screen.getByLabelText("Invite teammate")).toBeInTheDocument()
  })

  it("names the billing usage bars", () => {
    render(<BillingOverview usage={[{ label: "API calls", used: 5, limit: 10 }]} />)
    expect(screen.getByRole("progressbar", { name: "API calls" })).toBeInTheDocument()
  })
})
