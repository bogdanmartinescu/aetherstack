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
      <TabsList aria-label={label} scrollable variant={variant === "pills" ? "default" : variant}>
        {features.map((feature) => (
          <TabsTrigger key={feature.id} value={feature.id}>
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
