# @aetherstack/blocks

> Aether UI — 42 full-section layout blocks for SaaS, marketing, and AI-powered products.

Part of the [Aetherstack](https://aether-ui.dev) design system monorepo.

## What this is

`@aetherstack/blocks` ships complete, installable UI sections — auth pages, settings panels, billing flows, marketing pages, and AI-native chat layouts. Each block is self-contained and ready to drop into a Next.js route.

## Install

```bash
pnpm add @aetherstack/blocks @aetherstack/patterns @aetherstack/ui @aetherstack/utils
```

**Peer dependencies:**

```bash
pnpm add react react-dom tailwindcss
```

## CSS setup

With Tailwind CSS 4, add this package's stylesheet after the `@aetherstack/ui` theme:

```css
@import "tailwindcss";
@import "@aetherstack/ui/tailwind.css";
@import "@aetherstack/patterns/tailwind.css";
@import "@aetherstack/blocks/tailwind.css";
```

For Tailwind CSS 3, see the [Tailwind CSS guide](https://github.com/bogdanmartinescu/aetherstack/blob/main/docs/architecture/tailwind-4.md#tailwind-css-3).

## Usage

```tsx
import { AccountSettings } from "@aetherstack/blocks"

export default function SettingsPage() {
  return (
    <AccountSettings
      defaultValues={{ name: "Jane Doe", email: "jane@example.com" }}
      onSave={async (data) => {
        await updateProfile(data)
      }}
    />
  )
}
```

## Blocks (31)

**Commerce** includes ProductCard, VariantPicker and OrderSummary. The store supplies prices and handles transactions.

**Landing pages** also include AnnouncementBar, FeatureTabs and HowItWorks.

**Dashboard:** DashboardShell, EmptyDashboard  
**Auth:** LoginBlock, SignupBlock  
**Settings:** AccountSettings, TeamSettings  
**Billing:** BillingOverview  
**Onboarding:** OnboardingChecklist  
**Notifications:** NotificationCenter  
**Marketing:** AppHeader, MarketingNavbar, FooterSection, LandingHero, FeaturesSection, TestimonialsSection, CTASection, FAQSection, LogoCloud, StatsSection, PricingSection, PricingComparison, PlanPricingTable, UsagePricingTable

**Pages:** UserProfilePage, ErrorPage, WaitlistBlock, ChangelogBlock

## AI-native blocks (9)

Full-page AI application layouts. SDK-agnostic — wire your own AI SDK.

```tsx
import {
  ChatLayout,
  ChatSidebar,
  AIAssistantPanel,
  AIOnboarding,
  AgentWorkspace,
  CompareOutput,
  AISettings,
  PromptLibraryPage,
  AIUsageDashboard,
} from "@aetherstack/blocks/ai"
```

## CLI-first workflow

```bash
npx @aetherstack/cli add dashboard-shell
npx @aetherstack/cli add account-settings
npx @aetherstack/cli add landing-hero
npx @aetherstack/cli add chat-layout
```

See [aether-ui.dev/blocks](https://aether-ui.dev/blocks).

## Documentation

- [Block reference](https://aether-ui.dev/blocks) — all 42 blocks with props, usage, and examples
- [Pattern reference](https://aether-ui.dev/patterns) — composable patterns used inside blocks
- [Installation guide](https://aether-ui.dev/installation) — project setup
- [CLI reference](https://aether-ui.dev/cli) — `aether-ui add`, `init`, `generate`

## License

MIT — see [LICENSE](../../LICENSE)

## Landing and storefront options

`AnnouncementBar` supports solid, soft and outline variants. `FeatureTabs` supports underline, pills and outline variants with the same keyboard navigation. Use `layout="split"` on `LandingHero` or `layout="row"` on `ProductCard` for alternative layouts. The existing defaults are preserved.

## Pricing tables

`PlanPricingTable` switches between your formatted monthly and annual prices. Offer links and discount labels belong to each billing period. Use `onPeriodChange` to synchronize an external summary.

`UsagePricingTable` shows a volume rate for a positive whole quantity. Supply strictly increasing inclusive `upTo` values and end with `null`. Invalid schedules throw a RangeError and empty lists render nothing. One rate applies to every unit. The table displays prices supplied by the host and performs no billing or checkout.
