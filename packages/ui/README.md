# @aetherstack/ui

> Aether UI — 83 open-code, accessible UI primitives (69 core + 14 AI-native) for modern web products.

Part of the [Aetherstack](https://aether-ui.dev) design system monorepo.

## What this is

`@aetherstack/ui` ships compiled React component source for use as a **library dependency** inside monorepos or projects that prefer a traditional npm install. For the standard Aether UI workflow — where you own and edit the source — use the CLI instead.

## Install

```bash
pnpm add @aetherstack/ui
# or
npm install @aetherstack/ui
```

**Peer dependencies** (install separately):

```bash
pnpm add react react-dom tailwindcss
```

## Usage

```tsx
import { Button, Card, CardContent } from "@aetherstack/ui"

export function Example() {
  return (
    <Card>
      <CardContent>
        <Button variant="default">Get started</Button>
      </CardContent>
    </Card>
  )
}
```

Individual imports are tree-shaken automatically:

```tsx
import { Button } from "@aetherstack/ui/button"
import { Dialog, DialogContent } from "@aetherstack/ui/dialog"
```

## Components (69)

**Accordion, Alert, AlertDialog, AnimatedNumber, AspectRatio, Autocomplete, Avatar** (+ AvatarGroup)**, Badge, Button, ButtonGroup, Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Combobox, ContextMenu, DatePicker, DescriptionList, Dialog, Drawer, DropdownMenu, FloatingDock, Heatmap, HoverCard, Input, InputGroup, InputOTP, Kbd, Label, Menubar, NavigationMenu, NumberInput, Pagination, PasswordField, PasswordStrength, Popover, PriorityBars, Progress** (+ ProgressRing)**, RadioGroup, Resizable, ScrollArea, SegmentedControl, Select, Separator, Sheet, Sidebar, Skeleton, Slider, SocialButton, Sonner, Spinner, StatusDot, Switch, Table, Tabs, Tag** (+ TagGroup)**, Textarea, TimePicker, TimeSlots, TimelineScrubber, Toast** (+ `useToast`)**, Toggle, ToggleGroup, Tooltip, Tree, UptimeBar, VisuallyHidden**

## AI-native primitives (14)

SDK-agnostic streaming-ready components. Accept both `string` and `AsyncIterable<string>` props; you wire your own AI SDK.

```tsx
import {
  StreamingText,
  PromptInput,
  ChatBubble,
  ThinkingIndicator,
  MarkdownRenderer,
  CodeBlock,
  SourceCard,
  FeedbackButtons,
  ModelBadge,
  TokenCounter,
  PromptSuggestion,
  ToolCallCard,
  ReasoningBlock,
  AttachmentChip,
} from "@aetherstack/ui/ai"
```

## CSS setup

With Tailwind CSS 4, import the theme after Tailwind in your main stylesheet:

```css
@import "tailwindcss";
@import "@aetherstack/ui/tailwind.css";
```

With Tailwind CSS 3, import `globals.css`, which already contains the `@tailwind` directives:

```css
@import "@aetherstack/ui/globals.css";
```

Tailwind CSS 3 also needs the Aether UI theme and the package path in `tailwind.config.ts`. Copy the config from the [Tailwind CSS guide](https://github.com/bogdanmartinescu/aetherstack/blob/main/docs/architecture/tailwind-4.md#tailwind-css-3).

Or install components via the CLI for a fully configured setup:

```bash
npx @aetherstack/cli init
```

## CLI-first workflow

For the recommended open-code workflow where you own component source:

```bash
npx @aetherstack/cli add button
npx @aetherstack/cli add dialog
npx @aetherstack/cli add sidebar
```

See [aether-ui.dev/installation](https://aether-ui.dev/installation).

## Documentation

- [Component reference](https://aether-ui.dev/components) — all 83 primitives with props, usage, and examples
- [Installation guide](https://aether-ui.dev/installation) — Next.js, Vite, Remix, Astro setup
- [CLI reference](https://aether-ui.dev/cli) — `aether-ui add`, `init`, `generate`
- [AI & MCP](https://aether-ui.dev/llms) — MCP server setup, AI metadata, prompt recipes
- [Design tokens](https://aether-ui.dev/tokens) — color, spacing, typography, radius reference

## License

MIT — see [LICENSE](../../LICENSE)

## Compact charts

Import `Sparkline`, `HorizontalBarChart`, `DistributionChart` or `WaterfallChart` from `@aetherstack/ui`. Each accepts an
`aria-label`, an ordered array of `{ label, value }` points in `data` and an optional
`valueFormatter`. Non-finite values are omitted. Use `emptyMessage` to customize
the fallback. The sparkline treats observations as equally spaced. Horizontal
bars share a zero baseline for positive and negative values.
Use `variant="area"` to fill the sparkline. Distribution shows each nonnegative
value as a share of the total and falls back when the total is zero. Waterfall
adds each signed change to a running balance starting at zero. For intervals,
use `RangeChart` with `{ label, low, high }` points. It skips reversed or
non-finite endpoints and marks single values.
