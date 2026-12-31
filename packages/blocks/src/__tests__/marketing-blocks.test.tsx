import { describe, expect, it, vi } from "vitest"
import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AppHeader,
  CTASection,
  ChangelogBlock,
  ErrorPage,
  FAQSection,
  FeaturesSection,
  FooterSection,
  LandingHero,
  LogoCloud,
  MarketingNavbar,
  PricingComparison,
  PricingSection,
  StatsSection,
  TestimonialsSection,
  UserProfilePage,
  WaitlistBlock,
} from "../index"

describe("PricingSection", () => {
  const tier = { name: "Pro", price: "$20", cta: "Choose Pro", features: [] }

  it("links to the plan, or shows a button when there is no link", () => {
    render(
      <PricingSection
        tiers={[
          { ...tier, ctaHref: "/pro", period: "month", badge: "Popular", highlighted: true },
          { ...tier, name: "Team", cta: "Choose Team" },
        ]}
      />,
    )
    expect(screen.getByRole("link", { name: "Choose Pro" })).toHaveAttribute("href", "/pro")
    expect(screen.getByRole("button", { name: "Choose Team" })).toBeInTheDocument()
    expect(screen.getByText("/ month")).toBeInTheDocument()
    expect(screen.getByText("Popular")).toBeInTheDocument()
  })

  it("says in words which features are missing", () => {
    render(
      <PricingSection
        tiers={[
          {
            ...tier,
            features: [
              { text: "Projects", included: true },
              { text: "SSO", included: false },
            ],
          },
        ]}
      />,
    )
    const [projects, sso] = screen.getAllByRole("listitem")
    expect(projects).toHaveTextContent(/^Projects$/)
    expect(sso).toHaveTextContent("Not included: SSO")
  })
})

describe("PricingComparison", () => {
  it("reads as a table with column and row headers", () => {
    render(
      <PricingComparison
        tiers={[
          { id: "free", name: "Free" },
          { id: "pro", name: "Pro", highlight: true, cta: { label: "Buy", href: "/buy" } },
        ]}
        features={[
          { category: "Core", label: "Projects", tiers: { free: "3", pro: "Unlimited" } },
          { category: "Core", label: "SSO", tiers: { pro: true } },
          { category: "Help", label: "Chat", tiers: { free: false, pro: true } },
        ]}
      />,
    )
    expect(screen.getByRole("columnheader", { name: /Pro/ })).toBeInTheDocument()
    const sso = screen.getByRole("row", { name: /SSO/ })
    expect(within(sso).getByRole("rowheader", { name: "SSO" })).toBeInTheDocument()
    // A tier the feature does not mention does not have it.
    expect(within(sso).getByRole("img", { name: "Not included" })).toBeInTheDocument()
    expect(within(sso).getByRole("img", { name: "Included" })).toBeInTheDocument()
    expect(screen.getAllByText("Core")).toHaveLength(1)
    expect(screen.getByRole("link", { name: "Buy" })).toHaveAttribute("href", "/buy")
  })
})

describe("AppHeader on phones", () => {
  it("opens a named menu from the keyboard and gives focus back on Escape", async () => {
    const user = userEvent.setup()
    render(
      <AppHeader
        appName="Acme"
        navItems={[
          { label: "Home", href: "/", active: true },
          { label: "Reports", href: "/reports" },
        ]}
      />,
    )
    const trigger = screen.getByRole("button", { name: "Open navigation" })
    trigger.focus()
    await user.keyboard("{Enter}")
    const menu = await screen.findByRole("dialog", { name: "Navigation" })
    expect(within(menu).getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page")
    expect(within(menu).getByRole("link", { name: "Reports" })).not.toHaveAttribute("aria-current")
    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
    expect(trigger).toHaveFocus()
  })

  it("keeps the actions reachable without nav items", async () => {
    const user = userEvent.setup()
    render(<AppHeader actions={<button type="button">New report</button>} />)
    await user.click(screen.getByRole("button", { name: "Open navigation" }))
    const menu = await screen.findByRole("dialog", { name: "Navigation" })
    expect(within(menu).getByRole("button", { name: "New report" })).toBeInTheDocument()
    expect(within(menu).queryByRole("navigation")).not.toBeInTheDocument()
  })

  it("has no menu button when there is nothing to put in it", () => {
    render(<AppHeader />)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})

describe("MarketingNavbar on phones", () => {
  it("opens a named menu with the links and the call to action", async () => {
    const user = userEvent.setup()
    render(
      <MarketingNavbar
        brand="Acme"
        navItems={[{ label: "Pricing", href: "/pricing" }]}
        cta={{ label: "Sign up", href: "/signup" }}
      />,
    )
    await user.click(screen.getByRole("button", { name: "Open menu" }))
    const menu = await screen.findByRole("dialog", { name: "Menu" })
    expect(within(menu).getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/pricing")
    expect(within(menu).getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/signup")
  })

  it("closes after following a same-page link", async () => {
    const user = userEvent.setup()
    render(<MarketingNavbar brand="Acme" navItems={[{ label: "Plans", href: "#plans" }]} />)
    await user.click(screen.getByRole("button", { name: "Open menu" }))
    const menu = await screen.findByRole("dialog", { name: "Menu" })
    await user.click(within(menu).getByRole("link", { name: "Plans" }))
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
  })

  it("has no menu button when there is nothing to put in it", () => {
    render(<MarketingNavbar brand="Acme" />)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})

describe("FAQSection", () => {
  const items = [
    { id: "a", question: "Is it free?", answer: "Yes, always." },
    { id: "b", question: "Can I cancel?", answer: "Any time." },
  ]

  it("opens one answer at a time from the keyboard", async () => {
    const user = userEvent.setup()
    render(<FAQSection headline="Questions" items={items} />)
    const [free, cancel] = screen.getAllByRole("button")
    await user.tab()
    expect(free).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(free).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("Yes, always.")).toBeVisible()
    await user.keyboard("{ArrowDown}")
    expect(cancel).toHaveFocus()
    await user.keyboard(" ")
    expect(cancel).toHaveAttribute("aria-expanded", "true")
    expect(free).toHaveAttribute("aria-expanded", "false")
    await user.keyboard(" ")
    expect(cancel).toHaveAttribute("aria-expanded", "false")
  })

  it("works without a heading", () => {
    render(<FAQSection items={items} />)
    expect(screen.queryByRole("heading", { level: 2 })).not.toBeInTheDocument()
    expect(screen.getAllByRole("button")).toHaveLength(2)
  })
})

describe("StatsSection", () => {
  const stats = ["a", "b", "c", "d", "e"].map((label) => ({ value: "1", label }))
  const gridOf = (container: HTMLElement) => container.querySelector(".grid") as HTMLElement

  it("fills the row with as many columns as there are numbers", () => {
    const { container, rerender } = render(<StatsSection stats={stats.slice(0, 1)} />)
    expect(gridOf(container)).toHaveClass("grid-cols-1")
    rerender(<StatsSection stats={stats.slice(0, 2)} />)
    expect(gridOf(container)).toHaveClass("sm:grid-cols-2")
    rerender(<StatsSection stats={stats} cols={3} />)
    expect(gridOf(container)).toHaveClass("sm:grid-cols-3")
  })
})

describe("FooterSection", () => {
  it("writes the copyright line with and without a brand", () => {
    const year = new Date().getFullYear()
    const { rerender } = render(<FooterSection brand="Acme" />)
    expect(screen.getByText(`© ${year} Acme. All rights reserved.`)).toBeInTheDocument()
    rerender(<FooterSection />)
    expect(screen.getByText(`© ${year}. All rights reserved.`)).toBeInTheDocument()
  })

  it("names icon-only social links", () => {
    render(
      <FooterSection
        socialLinks={[{ platform: "GitHub", href: "https://example.com/gh", icon: <svg /> }]}
        legalLinks={[{ label: "Privacy", href: "/privacy" }]}
        columns={[{ title: "Product", links: [{ label: "Pricing", href: "/pricing" }] }]}
      />,
    )
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://example.com/gh",
    )
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy")
    expect(screen.getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/pricing")
  })
})

describe("TestimonialsSection", () => {
  it("reads the rating out and joins role and company", () => {
    render(
      <TestimonialsSection
        testimonials={[
          { id: "1", quote: "Great", author: "Ana Pop", role: "CTO", company: "Acme", rating: 4 },
          { id: "2", quote: "Good", author: "Bob Chen", company: "Globex" },
        ]}
      />,
    )
    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument()
    expect(screen.getAllByRole("img")).toHaveLength(1)
    expect(screen.getByText("CTO, Acme")).toBeInTheDocument()
    expect(screen.getByText("Globex")).toBeInTheDocument()
    expect(screen.getByText("AP")).toBeInTheDocument()
  })
})

describe("LogoCloud", () => {
  it("uses the name as alt text and links the logos that have a link", () => {
    render(
      <LogoCloud
        logos={[
          { name: "Acme", src: "/acme.svg", href: "https://example.com" },
          { name: "Globex", src: "/globex.svg" },
        ]}
      />,
    )
    expect(screen.getByRole("link", { name: "Acme" })).toHaveAttribute(
      "href",
      "https://example.com",
    )
    expect(screen.getByRole("img", { name: "Globex" })).toHaveAttribute("src", "/globex.svg")
  })
})

describe("LandingHero and CTASection", () => {
  it("use the right heading level and link both calls to action", () => {
    const ctas = {
      primaryCta: { label: "Start", href: "/start" },
      secondaryCta: { label: "Docs", href: "/docs" },
    }
    const { unmount } = render(<LandingHero headline="Build faster" {...ctas} media="Picture" />)
    expect(screen.getByRole("heading", { level: 1, name: "Build faster" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Start" })).toHaveAttribute("href", "/start")
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs")
    expect(screen.getByText("Picture")).toBeInTheDocument()
    unmount()

    render(<CTASection headline="Join us" {...ctas} variant="primary" />)
    expect(screen.getByRole("heading", { level: 2, name: "Join us" })).toBeInTheDocument()
    expect(screen.getAllByRole("link")).toHaveLength(2)
  })
})

describe("FeaturesSection", () => {
  it.each(["grid", "list"] as const)("shows every feature in the %s layout", (layout) => {
    render(
      <FeaturesSection
        layout={layout}
        features={[
          { title: "Fast", description: "Loads quickly", icon: <svg data-testid="icon" /> },
          { title: "Safe", description: "Encrypted" },
        ]}
      />,
    )
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Fast",
      "Safe",
    ])
    expect(screen.getAllByTestId("icon")).toHaveLength(1)
    expect(screen.getByText("Encrypted")).toBeInTheDocument()
  })
})

describe("ErrorPage", () => {
  it("has words for known and unknown codes, and can drop the link", () => {
    const { rerender } = render(<ErrorPage code="500" />)
    expect(screen.getByRole("heading", { name: "Server error" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Go back home" })).toHaveAttribute("href", "/")
    rerender(<ErrorPage code="418" backHref="" />)
    expect(screen.getByRole("heading", { name: "An error occurred" })).toBeInTheDocument()
    expect(screen.queryByRole("link")).not.toBeInTheDocument()
  })
})

describe("ChangelogBlock", () => {
  it("groups the changes of each release under its title", () => {
    render(
      <ChangelogBlock
        entries={[
          {
            id: "1",
            date: "1 Feb",
            title: "Faster search",
            changes: [
              { type: "added", items: ["Filters", "Sorting"] },
              { type: "removed", items: ["Old search"] },
            ],
          },
          { id: "2", date: "1 Jan", title: "First release" },
        ]}
      />,
    )
    expect(screen.getAllByRole("heading").map((h) => h.textContent)).toEqual([
      "Faster search",
      "First release",
    ])
    const [added, removed] = screen.getAllByRole("list")
    expect(within(added as HTMLElement).getAllByRole("listitem")).toHaveLength(2)
    expect(removed).toHaveTextContent("Old search")
    expect(screen.getByText("Removed")).toBeInTheDocument()
  })
})

describe("UserProfilePage", () => {
  it("switches tabs with the arrow keys", async () => {
    const user = userEvent.setup()
    render(
      <UserProfilePage
        user={{ name: "Ana Pop" }}
        tabs={[
          { label: "Activity", content: "Recent activity" },
          { label: "Teams", content: "Two teams" },
        ]}
      />,
    )
    expect(screen.getByText("Recent activity")).toBeInTheDocument()
    await user.click(screen.getByRole("tab", { name: "Activity" }))
    await user.keyboard("{ArrowRight}")
    expect(screen.getByRole("tab", { name: "Teams" })).toHaveFocus()
    expect(await screen.findByText("Two teams")).toBeInTheDocument()
  })

  it("links the website without its protocol, and the email", () => {
    render(
      <UserProfilePage
        user={{ name: "Ana Pop", website: "https://ana.example", email: "ana@example.com" }}
        stats={[{ label: "Posts", value: 0 }]}
      />,
    )
    expect(screen.getByRole("link", { name: "ana.example" })).toHaveAttribute(
      "href",
      "https://ana.example",
    )
    expect(screen.getByRole("link", { name: "ana@example.com" })).toHaveAttribute(
      "href",
      "mailto:ana@example.com",
    )
    expect(screen.getByText("0")).toBeInTheDocument()
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument()
  })
})

describe("WaitlistBlock", () => {
  it("announces success", async () => {
    const user = userEvent.setup()
    render(<WaitlistBlock onSubmit={async () => undefined} />)
    expect(screen.getByRole("button")).toBeDisabled()
    await user.type(screen.getByLabelText("Email address"), "ana@example.com{Enter}")
    expect(await screen.findByRole("status")).toHaveTextContent("You're on the list!")
    expect(screen.queryByLabelText("Email address")).not.toBeInTheDocument()
  })

  it("announces a failure, keeps the address and lets you try again", async () => {
    const user = userEvent.setup()
    const onSubmit = vi
      .fn<[string], Promise<void>>()
      .mockRejectedValueOnce(new Error("Already on the list"))
      .mockResolvedValueOnce(undefined)
    render(<WaitlistBlock onSubmit={onSubmit} />)
    const email = screen.getByLabelText("Email address")
    await user.type(email, "ana@example.com{Enter}")
    expect(await screen.findByRole("alert")).toHaveTextContent("Already on the list")
    expect(email).toHaveValue("ana@example.com")
    await user.click(screen.getByRole("button"))
    expect(await screen.findByRole("status")).toBeInTheDocument()
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })
})
