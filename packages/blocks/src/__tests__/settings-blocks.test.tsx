import { renderToString } from "react-dom/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AccountSettings,
  BillingOverview,
  EmptyDashboard,
  NotificationCenter,
  OnboardingChecklist,
  TeamSettings,
} from "../index"

describe("AccountSettings", () => {
  it("saves the edited values", async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(
      <AccountSettings
        defaultValues={{ name: "Ana Pop", email: "ana@example.com" }}
        onSave={onSave}
      />,
    )
    const name = screen.getByLabelText("Display name")
    await user.clear(name)
    await user.type(name, "Ana Ionescu")
    await user.type(screen.getByLabelText(/Bio/), "Designer")
    await user.click(screen.getByRole("button", { name: "Save changes" }))
    expect(onSave).toHaveBeenCalledWith({
      name: "Ana Ionescu",
      email: "ana@example.com",
      bio: "Designer",
      avatarUrl: "",
    })
  })

  it("saves with Enter, and blocks a second save until the first is done", async () => {
    const user = userEvent.setup()
    let finish = () => undefined as void
    const onSave = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)))
    render(<AccountSettings onSave={onSave} />)
    await user.type(screen.getByLabelText("Email address"), "ana@example.com{Enter}")
    expect(onSave).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: "Saving…" })).toBeDisabled()
    finish()
    expect(await screen.findByRole("button", { name: "Save changes" })).toBeEnabled()
  })

  it("offers to change the avatar only when the app can do it", async () => {
    const user = userEvent.setup()
    const onChangeAvatar = vi.fn()
    const { rerender } = render(<AccountSettings />)
    expect(screen.queryByRole("button", { name: "Change avatar" })).not.toBeInTheDocument()
    rerender(<AccountSettings onChangeAvatar={onChangeAvatar} />)
    await user.click(screen.getByRole("button", { name: "Change avatar" }))
    expect(onChangeAvatar).toHaveBeenCalledTimes(1)
  })

  it("shows initials for the avatar, or a question mark without a name", () => {
    const { unmount } = render(
      <AccountSettings defaultValues={{ name: "Ana Maria Pop", email: "" }} />,
    )
    expect(screen.getByText("AM")).toBeInTheDocument()
    unmount()
    render(<AccountSettings />)
    expect(screen.getByText("?")).toBeInTheDocument()
  })
})

describe("NotificationCenter", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2026-03-10T12:00:00Z"), toFake: ["Date"] })
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  const notifications = [
    { id: "a", title: "Build failed", timestamp: "2026-03-10T11:55:00Z" },
    { id: "b", title: "New comment", timestamp: new Date("2026-03-10T09:00:00Z") },
    { id: "c", title: "Invoice paid", timestamp: "2026-03-09T11:00:00Z", read: true },
  ]

  it("counts and marks the unread notifications", () => {
    render(<NotificationCenter notifications={notifications} />)
    expect(screen.getByText("2")).toBeInTheDocument()
    const [first, , third] = screen.getAllByRole("listitem")
    expect(first).toHaveTextContent("Unread: Build failed")
    expect(third).not.toHaveTextContent("Unread")
  })

  it("renders a stable time before hydration even across a day boundary", () => {
    const page = <NotificationCenter notifications={notifications} />
    const html = renderToString(page)
    expect(html).toContain('dateTime="2026-03-10T11:55:00.000Z"')
    vi.setSystemTime(new Date("2026-03-11T12:00:00Z"))
    expect(renderToString(page)).toBe(html)
    render(page)
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("1 day ago")
  })

  it("says how long ago each one arrived", () => {
    render(
      <NotificationCenter
        notifications={[
          ...notifications,
          { id: "d", title: "Now", timestamp: "2026-03-10T11:59:30Z" },
          { id: "e", title: "Older", timestamp: "2026-03-07T12:00:00Z" },
          { id: "f", title: "Worded", timestamp: "Last week" },
        ]}
      />,
    )
    const rows = screen.getAllByRole("listitem")
    const ages = ["5 min ago", "3 hr ago", "1 day ago", "just now", "3 days ago", "Last week"]
    ages.forEach((age, index) => expect(rows[index]).toHaveTextContent(age))
  })

  it("marks, dismisses and marks all from the keyboard", async () => {
    const user = userEvent.setup()
    const onMarkRead = vi.fn()
    const onDismiss = vi.fn()
    const onMarkAllRead = vi.fn()
    render(<NotificationCenter {...{ notifications, onMarkRead, onDismiss, onMarkAllRead }} />)
    await user.tab()
    expect(screen.getByRole("button", { name: "Mark all read" })).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(onMarkAllRead).toHaveBeenCalledTimes(1)
    await user.tab()
    expect(screen.getByRole("button", { name: "Mark as read: Build failed" })).toHaveFocus()
    await user.keyboard(" ")
    expect(onMarkRead).toHaveBeenCalledWith("a")
    await user.click(screen.getByRole("button", { name: "Dismiss: Invoice paid" }))
    expect(onDismiss).toHaveBeenCalledWith("c")
    expect(
      screen.queryByRole("button", { name: "Mark as read: Invoice paid" }),
    ).not.toBeInTheDocument()
  })

  it("has an empty state, with nothing to mark", () => {
    render(<NotificationCenter onMarkAllRead={vi.fn()} />)
    expect(screen.getByText("All caught up")).toBeInTheDocument()
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})

describe("OnboardingChecklist", () => {
  const steps = [
    { id: "1", title: "Create a project", completed: true, href: "/one" },
    { id: "2", title: "Invite your team", href: "/two" },
  ]

  it("tracks progress as steps are ticked", async () => {
    const user = userEvent.setup()
    const onStepToggle = vi.fn()
    render(<OnboardingChecklist steps={steps} onStepToggle={onStepToggle} />)
    const progress = screen.getByRole("progressbar", { name: "Get started" })
    expect(progress).toHaveAttribute("aria-valuenow", "50")
    expect(screen.getByText("1 of 2 completed")).toBeInTheDocument()

    const invite = screen.getByRole("checkbox", { name: "Invite your team" })
    invite.focus()
    await user.keyboard(" ")
    expect(invite).toBeChecked()
    expect(onStepToggle).toHaveBeenLastCalledWith("2", true)
    expect(progress).toHaveAttribute("aria-valuenow", "100")

    await user.click(screen.getByText("Create a project"))
    expect(onStepToggle).toHaveBeenLastCalledWith("1", false)
  })

  it("links to help only for steps still to do", () => {
    render(<OnboardingChecklist steps={steps} />)
    const links = screen.getAllByRole("link")
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveAccessibleName("Learn more about Invite your team")
    expect(links[0]).toHaveAttribute("href", "/two")
  })

  it("hides and shows completed steps", async () => {
    const user = userEvent.setup()
    render(<OnboardingChecklist steps={steps} />)
    await user.click(screen.getByRole("button", { name: "Hide completed steps" }))
    expect(screen.queryByText("Create a project")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Show completed steps" }))
    expect(screen.getByText("Create a project")).toBeInTheDocument()
  })

  it("keeps two checklists on one page apart", async () => {
    const user = userEvent.setup()
    render(
      <>
        <OnboardingChecklist title="First" steps={steps} />
        <OnboardingChecklist title="Second" steps={steps} />
      </>,
    )
    await user.click(screen.getAllByText("Invite your team")[1] as HTMLElement)
    const [first, second] = screen.getAllByRole("checkbox", { name: "Invite your team" })
    expect(first).not.toBeChecked()
    expect(second).toBeChecked()
  })

  it("copes with no steps", () => {
    render(<OnboardingChecklist steps={[]} />)
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0")
  })
})

describe("EmptyDashboard", () => {
  it("has default words, custom words and actions", () => {
    const { rerender } = render(<EmptyDashboard />)
    expect(screen.getByRole("heading", { name: "Welcome to your dashboard" })).toBeInTheDocument()
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
    rerender(
      <EmptyDashboard
        title="No reports"
        description="Create one"
        actions={<button type="button">Create report</button>}
      />,
    )
    expect(screen.getByRole("heading", { name: "No reports" })).toBeInTheDocument()
    expect(screen.getByText("Create one")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Create report" })).toBeInTheDocument()
  })
})

describe("BillingOverview", () => {
  it("starts on the free plan without charges or actions", () => {
    render(<BillingOverview />)
    expect(screen.getByRole("heading", { name: "Free" })).toBeInTheDocument()
    expect(screen.getByText("No upcoming charges.")).toBeInTheDocument()
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })

  it("caps usage at 100% and survives a zero limit", () => {
    render(
      <BillingOverview
        usage={[
          { label: "Storage", used: 1500, limit: 1000, unit: "GB" },
          { label: "Seats", used: 1, limit: 0 },
        ]}
      />,
    )
    expect(screen.getByRole("progressbar", { name: "Storage" })).toHaveAttribute(
      "aria-valuenow",
      "100",
    )
    expect(screen.getByText("1,500 GB / 1,000 GB")).toBeInTheDocument()
    expect(screen.getByRole("progressbar", { name: "Seats" })).toHaveAttribute("aria-valuenow", "0")
  })

  it("calls the upgrade and manage actions", async () => {
    const user = userEvent.setup()
    const onUpgrade = vi.fn()
    const onManageBilling = vi.fn()
    render(
      <BillingOverview
        nextBillingDate="1 February"
        onUpgrade={onUpgrade}
        onManageBilling={onManageBilling}
      />,
    )
    await user.click(screen.getByRole("button", { name: "Upgrade plan" }))
    await user.click(screen.getByRole("button", { name: "Manage billing" }))
    expect(onUpgrade).toHaveBeenCalledTimes(1)
    expect(onManageBilling).toHaveBeenCalledTimes(1)
    expect(screen.getByText("1 February")).toBeInTheDocument()
  })
})

describe("TeamSettings", () => {
  const members = [
    { id: "1", name: "Ana Pop", email: "ana@example.com", role: "owner" as const },
    { id: "2", name: "Bob Chen", email: "bob@example.com", role: "member" as const },
  ]

  it("invites with the chosen role, trims the address and resets the form", async () => {
    const user = userEvent.setup()
    const onInvite = vi.fn()
    render(<TeamSettings onInvite={onInvite} />)
    const email = screen.getByLabelText("Invite teammate")
    const role = screen.getByRole("combobox", { name: "Role" })
    await user.type(email, "new@example.com")
    role.focus()
    await user.keyboard("{Enter}")
    await user.click(await screen.findByRole("option", { name: "Admin" }))
    await user.click(screen.getByRole("button", { name: "Invite" }))
    expect(onInvite).toHaveBeenCalledWith("new@example.com", "admin")
    expect(email).toHaveValue("")
    expect(role).toHaveTextContent("Member")
  })

  it("does not invite an empty address", async () => {
    const user = userEvent.setup()
    const onInvite = vi.fn()
    render(<TeamSettings onInvite={onInvite} />)
    await user.click(screen.getByRole("button", { name: "Invite" }))
    expect(onInvite).not.toHaveBeenCalled()
    expect(screen.getByText(/No team members yet/)).toBeInTheDocument()
  })

  it("changes a role and removes a member, but never the owner", async () => {
    const user = userEvent.setup()
    const onRoleChange = vi.fn()
    const onRemove = vi.fn()
    render(<TeamSettings {...{ members, onRoleChange, onRemove }} />)
    const [owner] = screen.getAllByRole("listitem")
    expect(within(owner as HTMLElement).queryByRole("button")).not.toBeInTheDocument()
    expect(within(owner as HTMLElement).queryByRole("combobox")).not.toBeInTheDocument()

    screen.getByRole("combobox", { name: "Role for Bob Chen" }).focus()
    await user.keyboard("{Enter}")
    await user.click(await screen.findByRole("option", { name: "Admin" }))
    expect(onRoleChange).toHaveBeenCalledWith("2", "admin")

    await user.click(screen.getByRole("button", { name: "Remove Bob Chen" }))
    await waitFor(() => expect(onRemove).toHaveBeenCalledWith("2"))
  })
})
