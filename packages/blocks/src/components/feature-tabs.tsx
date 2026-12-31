"use client"

import type { ReactNode } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

export interface FeatureTabsProps {
  variant?: "underline" | "pills" | "outline"
  label: string
  features: readonly { id: string; label: string; content: ReactNode }[]
  className?: string
}

export function FeatureTabs({
  variant = "underline",
  label,
  features,
  className,
}: FeatureTabsProps) {
  const first = features[0]
  if (!first) return null
  return (
    <Tabs defaultValue={first.id} className={cn("min-w-0", className)}>
      {/* Keep copied blocks compatible with the original TabsList API in UI 0.5.1. */}
      <TabsList
        aria-label={label}
        className={cn(
          "max-w-full justify-start overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          variant !== "pills" && "gap-1 rounded-none bg-transparent p-0",
          variant === "underline" && "border-border flex border-b",
        )}
      >
        {features.map((feature) => (
          <TabsTrigger
            key={feature.id}
            value={feature.id}
            className={cn(
              "shrink-0 focus-visible:ring-inset focus-visible:ring-offset-0",
              variant === "underline" &&
                "data-[state=active]:border-primary h-full rounded-b-none border-b-2 border-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none",
              variant === "outline" &&
                "data-[state=active]:border-border data-[state=active]:bg-accent data-[state=active]:text-accent-foreground border border-transparent data-[state=active]:shadow-none",
            )}
          >
            {feature.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {features.map((feature) => (
        <TabsContent className="mt-5 min-w-0" key={feature.id} value={feature.id}>
          {feature.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}
