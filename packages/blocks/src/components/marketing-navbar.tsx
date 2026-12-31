"use client"

import * as React from "react"
import { Menu } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Button, Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@aetherstack/ui"

export interface MarketingNavbarNavItem {
  label: string
  href: string
}

export interface MarketingNavbarCta {
  label: string
  href: string
  variant?: "default" | "outline"
}

export interface MarketingNavbarProps {
  logo?: React.ReactNode
  brand?: string
  navItems?: MarketingNavbarNavItem[]
  cta?: MarketingNavbarCta
  className?: string
}

export function MarketingNavbar({
  logo,
  brand,
  navItems = [],
  cta,
  className,
}: MarketingNavbarProps) {
  return (
    <header
      className={cn(
        "border-border bg-background/80 sticky top-0 z-40 w-full border-b backdrop-blur-sm",
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <div className="flex min-w-0 items-center gap-2">
          {logo}
          {brand && <span className="text-foreground truncate text-base font-bold">{brand}</span>}
        </div>

        {/* Desktop nav */}
        {navItems.length > 0 && (
          <nav className="hidden flex-1 justify-center md:flex" aria-label="Marketing navigation">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground text-sm"
                  >
                    <a href={item.href}>{item.label}</a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {cta && (
            <Button asChild variant={cta.variant ?? "default"} size="sm">
              <a href={cta.href}>{cta.label}</a>
            </Button>
          )}
        </div>

        {/* Mobile hamburger */}
        {(navItems.length > 0 || cta) && (
          <div className="flex md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64" aria-describedby={undefined}>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex items-center gap-2 pb-6">
                  {logo}
                  {brand && (
                    <span className="text-foreground truncate text-base font-bold">{brand}</span>
                  )}
                </div>
                {navItems.length > 0 && (
                  <nav aria-label="Mobile marketing navigation">
                    <ul className="space-y-1">
                      {navItems.map((item) => (
                        <li key={item.href}>
                          <SheetClose asChild>
                            <a
                              href={item.href}
                              className="text-muted-foreground hover:bg-accent hover:text-accent-foreground flex w-full items-center rounded-md px-3 py-2 text-sm transition-colors"
                            >
                              {item.label}
                            </a>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
                {cta && (
                  <div className="mt-6">
                    <SheetClose asChild>
                      <Button asChild variant={cta.variant ?? "default"} className="w-full">
                        <a href={cta.href}>{cta.label}</a>
                      </Button>
                    </SheetClose>
                  </div>
                )}
              </SheetContent>
            </Sheet>
          </div>
        )}
      </div>
    </header>
  )
}
