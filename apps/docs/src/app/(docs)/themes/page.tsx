import { pageMetadata } from "@/lib/seo"
import { ThemeShowcase } from "@/components/theme-showcase"

export const metadata = pageMetadata({
  title: "Themes",
  description:
    "Five ready-made Aether UI themes and sixteen accent colors, each with a light and a dark mode that meets WCAG AA contrast.",
  path: "/themes/",
})

export default function ThemesPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight">Themes</h1>
        <p className="text-muted-foreground max-w-2xl">
          Pick a theme, then an accent color. Every combination has a light and a dark mode, and an
          automated check holds text to a contrast of at least 4.5:1, and field borders and focus
          rings to at least 3:1.
        </p>
      </header>
      <ThemeShowcase />
    </div>
  )
}
