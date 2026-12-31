"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"
import { getSection, isWithin, nav, normalizePath, topNav } from "@/lib/docs-nav"
import { DocsPager } from "./docs-pager"
import { DocsSearch } from "./docs-search"
import { DocsToc } from "./docs-toc"
import { AccentPicker } from "./accent-picker"
import { ThemeToggle, FontPicker } from "./theme-font-controls"

const GITHUB_URL = "https://github.com/bogdanmartinescu/aetherstack"

// ── Icons ─────────────────────────────────────────────────────────────────────

export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

// ── Sidebar nav item ──────────────────────────────────────────────────────────

function NavItem({ href, label }: { href: string; label: string }) {
  const active = normalizePath(usePathname()) === href
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "focus-visible:ring-ring block rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset",
        active
          ? "bg-primary/10 text-foreground font-medium"
          : "text-muted-foreground hover:text-foreground hover:bg-muted",
      )}
    >
      {label}
    </Link>
  )
}

// ── Top nav link ──────────────────────────────────────────────────────────────

function TopNavLink({ href, label, match }: { href: string; label: string; match: string[] }) {
  const active = isWithin(usePathname(), match)
  return (
    <Link
      href={href}
      className={cn(
        "text-sm transition-colors",
        active ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </Link>
  )
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

export function DocsSidebar() {
  const section = getSection(usePathname())
  const visibleGroups = nav.filter((g) => g.section === section)

  return (
    <nav className="space-y-6" aria-label="Section">
      {visibleGroups.map((g) => (
        <div key={g.group}>
          <p className="text-muted-foreground mb-2 px-3 text-xs font-semibold uppercase tracking-wider">
            {g.group}
          </p>
          <div className="space-y-0.5">
            {g.items.map((item) => (
              <NavItem key={item.href} href={item.href} label={item.label} />
            ))}
          </div>
        </div>
      ))}
    </nav>
  )
}

/** Keeps the current page visible in the sidebar's own scroll area. */
function DesktopSidebar() {
  const pathname = usePathname()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = ref.current
    const current = container?.querySelector<HTMLElement>("[aria-current=page]")
    if (!container || !current) return
    const box = container.getBoundingClientRect()
    const item = current.getBoundingClientRect()
    if (item.top >= box.top && item.bottom <= box.bottom) return
    container.scrollTop += item.top - box.top - container.clientHeight / 2
  }, [pathname])

  return (
    <aside className="hidden w-56 shrink-0 py-10 lg:block">
      <div ref={ref} className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
        <DocsSidebar />
      </div>
    </aside>
  )
}

// ── Mobile navigation ─────────────────────────────────────────────────────────

/** Menu for small screens: every section, the current section's pages and display settings. */
export function MobileNav({ className }: { className?: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close once the new page is showing
  useEffect(() => setOpen(false), [pathname])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className={cn("lg:hidden", className)}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="flex w-[85%] max-w-xs flex-col gap-0 p-0 data-[state=closed]:duration-200 data-[state=open]:duration-200"
      >
        <div className="border-border flex h-14 shrink-0 items-center border-b px-5">
          <SheetTitle className="text-sm font-semibold">Aether UI</SheetTitle>
          <SheetDescription className="sr-only">Site navigation and settings</SheetDescription>
        </div>
        <div
          className="min-h-0 flex-1 overflow-y-auto px-2 py-4"
          onClick={(event) => {
            // Also close when the tapped link is the page already showing
            if ((event.target as HTMLElement).closest("a")) setOpen(false)
          }}
        >
          <nav aria-label="Main navigation" className="border-border mb-5 border-b pb-4">
            {topNav.map((link) => {
              const active = isWithin(pathname, link.match)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block rounded-md px-3 py-2 text-base transition-colors",
                    active
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground block rounded-md px-3 py-2 text-base transition-colors"
            >
              GitHub
            </a>
          </nav>
          <DocsSidebar />
        </div>
        <div className="border-border flex shrink-0 flex-wrap items-center justify-between gap-2 border-t p-4">
          <ThemeToggle />
          <AccentPicker />
          <FontPicker side="top" />
        </div>
      </SheetContent>
    </Sheet>
  )
}

// ── DocsShell ─────────────────────────────────────────────────────────────────

export function DocsShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background min-h-screen">
      <a
        href="#content"
        className="bg-background text-foreground ring-ring sr-only z-50 rounded-md px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:ring-2"
      >
        Skip to content
      </a>

      {/* Top bar */}
      <header className="border-border bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40 border-b backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-4 px-4 sm:px-6">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Aether UI home">
            <div
              className="bg-primary text-primary-foreground flex h-6 w-6 items-center justify-center rounded text-[10px] font-bold"
              aria-hidden="true"
            >
              A
            </div>
            <span className="text-foreground text-sm font-semibold">Aether UI</span>
          </Link>

          {/* Separator */}
          <div className="bg-border hidden h-5 w-px shrink-0 md:block" aria-hidden="true" />

          {/* Top-level nav links */}
          <nav className="hidden items-center gap-5 md:flex" aria-label="Main navigation">
            {topNav.map((link) => (
              <TopNavLink key={link.href} href={link.href} label={link.label} match={link.match} />
            ))}
          </nav>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Right-side controls */}
          <div className="flex items-center gap-2">
            <DocsSearch />

            <div className="hidden items-center gap-2 lg:flex">
              <AccentPicker />
              <FontPicker />
              <ThemeToggle />
            </div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:bg-muted hover:text-foreground hidden h-8 w-8 items-center justify-center rounded-md transition-colors lg:flex"
              aria-label="GitHub repository"
            >
              <GitHubIcon />
            </a>

            <MobileNav />
          </div>
        </div>
      </header>

      {/* Page body */}
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6">
        <div className="flex gap-8">
          <DesktopSidebar />

          <main id="content" tabIndex={-1} className="min-w-0 flex-1 py-10 outline-none">
            {children}
            <DocsPager />
          </main>

          <DocsToc />
        </div>
      </div>
    </div>
  )
}
