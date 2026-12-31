import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { render } from "@testing-library/react"
import * as blocks from "../index"
import { findA11yProblems } from "./axe"

declare global {
  interface ImportMeta {
    /** Filled in by Vite, which runs these tests. */
    glob(pattern: string): Record<string, unknown>
  }
}

const noop = () => undefined

/**
 * One filled-in example per block, keyed by its file name. A new block without an example fails
 * the coverage test below.
 */
const examples: Record<string, React.ReactElement> = {
  "announcement-bar": (
    <blocks.AnnouncementBar action={{ href: "/charts", label: "Explore charts" }}>
      New chart examples are available.
    </blocks.AnnouncementBar>
  ),
  "feature-tabs": (
    <blocks.FeatureTabs
      label="Product features"
      features={[
        { id: "search", label: "Search", content: <p>Find components by name or purpose.</p> },
        {
          id: "install",
          label: "Install",
          content: <p>Copy source files into your project with the CLI.</p>,
        },
      ]}
    />
  ),
  "how-it-works": (
    <blocks.HowItWorks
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
  ),
  "product-card": (
    <blocks.ProductCard
      name="Studio notebook"
      href="#details"
      price="$24.00"
      description="A5 format, 160 dotted pages."
      availability="In stock"
      actions={
        <details id="details">
          <summary className="cursor-pointer">Product details</summary>Recycled paper with a linen
          cover.
        </details>
      }
    />
  ),
  "variant-picker": (
    <blocks.VariantPicker
      name="size"
      label="Notebook size"
      defaultValue="a5"
      options={[
        { value: "a6", label: "A6" },
        { value: "a5", label: "A5" },
        { value: "a4", label: "A4", disabled: true },
      ]}
    />
  ),
  "order-summary": (
    <blocks.OrderSummary
      lines={[
        { id: "item", label: "Studio notebook × 2", amount: "$48.00" },
        { id: "shipping", label: "Shipping", amount: "$5.00" },
        { id: "discount", label: "Member discount", amount: "−$8.00" },
      ]}
      total="$45.00"
    />
  ),
  "account-settings": (
    <blocks.AccountSettings
      defaultValues={{ name: "Ana Pop", email: "ana@example.com", bio: "Designer" }}
      onChangeAvatar={noop}
      onSave={noop}
    />
  ),
  "app-header": (
    <blocks.AppHeader
      appName="Acme"
      navItems={[
        { label: "Home", href: "/", active: true },
        { label: "Reports", href: "/reports" },
      ]}
      actions={<button type="button">New</button>}
    />
  ),
  "billing-overview": (
    <blocks.BillingOverview
      usage={[{ label: "API calls", used: 90, limit: 100 }]}
      nextBillingDate="1 February"
      onUpgrade={noop}
      onManageBilling={noop}
    />
  ),
  "changelog-block": (
    <blocks.ChangelogBlock
      entries={[
        {
          id: "1",
          version: "1.1.0",
          date: "2026-02-01",
          title: "Faster search",
          tags: ["Search"],
          changes: [
            { type: "added", items: ["Filters"] },
            { type: "fixed", items: ["Empty results"] },
          ],
        },
        { id: "2", date: "2026-01-01", title: "First release" },
      ]}
    />
  ),
  "cta-section": (
    <blocks.CTASection
      headline="Start today"
      subheading="Free for small teams"
      primaryCta={{ label: "Sign up", href: "/signup" }}
      secondaryCta={{ label: "Talk to us", href: "/contact" }}
      variant="primary"
    />
  ),
  "dashboard-shell": <blocks.DashboardShell>Content</blocks.DashboardShell>,
  "empty-dashboard": <blocks.EmptyDashboard actions={<button type="button">Create</button>} />,
  "error-page": <blocks.ErrorPage />,
  "faq-section": (
    <blocks.FAQSection
      headline="Questions"
      items={[
        { id: "a", question: "Is it free?", answer: "Yes." },
        { id: "b", question: "Can I cancel?", answer: "Any time." },
      ]}
    />
  ),
  "features-section": (
    <blocks.FeaturesSection
      headline="Features"
      features={[
        { icon: <svg aria-hidden />, title: "Fast", description: "Loads quickly" },
        { title: "Safe", description: "Encrypted" },
      ]}
    />
  ),
  "footer-section": (
    <blocks.FooterSection
      brand="Acme"
      columns={[{ title: "Product", links: [{ label: "Pricing", href: "/pricing" }] }]}
      socialLinks={[{ platform: "GitHub", href: "https://example.com", icon: <svg aria-hidden /> }]}
      legalLinks={[{ label: "Privacy", href: "/privacy" }]}
    />
  ),
  "landing-hero": (
    <blocks.LandingHero
      eyebrow="New"
      headline="Build faster"
      primaryCta={{ label: "Start", href: "/start" }}
      media={<img src="/hero.png" alt="The dashboard" />}
    />
  ),
  "login-block": <blocks.LoginBlock onSubmit={noop} />,
  "logo-cloud": (
    <blocks.LogoCloud
      headline="Trusted by"
      logos={[
        { name: "Acme", src: "/acme.svg", href: "https://example.com" },
        { name: "Globex", icon: <svg aria-hidden /> },
        { name: "Initech" },
      ]}
    />
  ),
  "marketing-navbar": (
    <blocks.MarketingNavbar
      brand="Acme"
      navItems={[{ label: "Pricing", href: "/pricing" }]}
      cta={{ label: "Sign up", href: "/signup" }}
    />
  ),
  "notification-center": (
    <blocks.NotificationCenter
      notifications={[
        { id: "1", title: "Build failed", timestamp: "2026-01-01T00:00:00Z", type: "error" },
        { id: "2", title: "Invoice paid", timestamp: "2026-01-01T00:00:00Z", read: true },
      ]}
      onMarkRead={noop}
      onMarkAllRead={noop}
      onDismiss={noop}
    />
  ),
  "onboarding-checklist": (
    <blocks.OnboardingChecklist
      steps={[
        { id: "1", title: "Create a project", completed: true },
        { id: "2", title: "Invite your team", description: "Up to 5", href: "/docs/team" },
      ]}
    />
  ),
  "plan-pricing-table": (
    <blocks.PlanPricingTable
      title="Subscriptions"
      plans={[
        {
          id: "studio",
          name: "Studio",
          badge: "Popular",
          monthly: { price: "$29", action: { label: "Choose", href: "/studio" } },
          annual: { price: "$290" },
        },
      ]}
    />
  ),
  "usage-pricing-table": (
    <blocks.UsagePricingTable
      title="Rates"
      unit="export"
      rates={[
        { upTo: 100, price: "$1" },
        { upTo: null, price: "$0.50" },
      ]}
      quantity={20}
    />
  ),
  "pricing-comparison": (
    <blocks.PricingComparison
      tiers={[
        { id: "free", name: "Free", price: "$0" },
        { id: "pro", name: "Pro", highlight: true, cta: { label: "Buy", href: "/buy" } },
      ]}
      features={[
        { category: "Core", label: "Projects", tiers: { free: "3", pro: "Unlimited" } },
        { category: "Core", label: "SSO", tiers: { free: false, pro: true } },
      ]}
    />
  ),
  "pricing-section": (
    <blocks.PricingSection
      tiers={[
        {
          name: "Free",
          price: "$0",
          cta: "Start",
          ctaHref: "/start",
          features: [
            { text: "3 projects", included: true },
            { text: "SSO", included: false },
          ],
        },
      ]}
    />
  ),
  "signup-block": <blocks.SignupBlock onSubmit={noop} />,
  "stats-section": <blocks.StatsSection stats={[{ value: "99.9%", label: "Uptime" }]} />,
  "team-settings": (
    <blocks.TeamSettings
      members={[
        { id: "1", name: "Ana Pop", email: "ana@example.com", role: "owner" },
        { id: "2", name: "Bob Chen", email: "bob@example.com", role: "member" },
      ]}
      onInvite={noop}
      onRoleChange={noop}
      onRemove={noop}
    />
  ),
  "testimonials-section": (
    <blocks.TestimonialsSection
      headline="Loved by teams"
      testimonials={[{ id: "1", quote: "Great", author: "Ana Pop", role: "CTO", rating: 4 }]}
    />
  ),
  "user-profile-page": (
    <blocks.UserProfilePage
      user={{ name: "Ana Pop", username: "ana", email: "ana@example.com", role: "Admin" }}
      stats={[{ label: "Posts", value: 12 }]}
      tabs={[
        { label: "Activity", content: "Recent activity" },
        { label: "Teams", content: "Her teams" },
      ]}
    />
  ),
  "waitlist-block": <blocks.WaitlistBlock subheading="Soon" />,
  "ai/agent-workspace": (
    <blocks.AgentWorkspace
      task="Summarise the report"
      steps={[
        { id: "1", toolName: "read_file", status: "done", args: { path: "a.md" } },
        { id: "2", toolName: "write_file", status: "running" },
      ]}
      reasoning="Reading first."
      output="Done."
      isRunning
    />
  ),
  "ai/ai-assistant-panel": (
    <blocks.AIAssistantPanel open footer={<button type="button">Send</button>}>
      Hello
    </blocks.AIAssistantPanel>
  ),
  "ai/ai-onboarding": <blocks.AIOnboarding />,
  "ai/ai-settings": (
    <blocks.AISettings models={[{ id: "m", name: "Model", provider: "Provider" }]} model="m" />
  ),
  "ai/ai-usage-dashboard": (
    <blocks.AIUsageDashboard
      stats={{ totalRequests: 1200, totalTokens: 3_400_000, estimatedCost: 1.5, period: "30 days" }}
      tokensByModel={[{ model: "model-a", tokens: 1200, cost: 0.5 }]}
      requestsOverTime={[
        { date: "2026-01-01", requests: 4, tokens: 100 },
        { date: "2026-01-02", requests: 8, tokens: 200 },
      ]}
    />
  ),
  "ai/chat-layout": (
    <blocks.ChatLayout sidebar="Chats" header="Chat" footer="Composer">
      Messages
    </blocks.ChatLayout>
  ),
  "ai/chat-sidebar": (
    <blocks.ChatSidebar
      conversations={[
        { id: "1", title: "Trip ideas", active: true },
        { id: "2", title: "Bug report" },
      ]}
    />
  ),
  "ai/compare-output": (
    <blocks.CompareOutput
      outputs={[
        { model: "model-a", content: "One", timestamp: "10:00" },
        { model: "model-b", content: "Two" },
      ]}
    />
  ),
  "ai/prompt-library-page": (
    <blocks.PromptLibraryPage
      prompts={[
        {
          id: "1",
          title: "Summarise",
          content: "Summarise this",
          category: "Writing",
          tags: ["x"],
        },
        { id: "2", title: "Translate", content: "Translate this", category: "Language" },
      ]}
      onInsert={noop}
      onSave={noop}
      onDelete={noop}
    />
  ),
}

describe("every block", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("has an example here", () => {
    const files = Object.keys(import.meta.glob("../components/**/*.tsx"))
      .map((path) => path.replace("../components/", "").replace(".tsx", ""))
      .sort()
    expect(Object.keys(examples).sort()).toEqual(files)
  })

  it.each(Object.entries(examples))("%s has no accessibility problems", async (_name, example) => {
    const logged = vi.spyOn(console, "error").mockImplementation(noop)
    render(example)
    expect(await findA11yProblems()).toEqual([])
    // React and Radix report missing keys, titles and invalid markup here.
    expect(logged.mock.calls.map((call) => String(call[0]))).toEqual([])
  })
})
