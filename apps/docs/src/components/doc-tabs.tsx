"use client"

import { CodeBlock } from "./code-block"
import { PreviewFrame } from "./preview-frame"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

interface Tab {
  id: string
  label: string
  content: React.ReactNode
}

interface DocTabsProps {
  tabs: Tab[]
  defaultTab?: string
  className?: string
}

export function DocTabs({ tabs, defaultTab, className }: DocTabsProps) {
  return (
    <Tabs defaultValue={defaultTab ?? tabs[0]?.id} className={cn("w-full", className)}>
      {/* The border sits on the wrapper so it stays full width while the tabs scroll */}
      <div className="border-border border-b">
        <TabsList className="-mb-px flex h-auto justify-start gap-1 overflow-x-auto overflow-y-hidden rounded-none bg-transparent p-0">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="hover:text-foreground data-[state=active]:border-primary shrink-0 rounded-none border-b-2 border-transparent px-4 py-2 focus-visible:ring-inset focus-visible:ring-offset-0 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {tabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.id} className="mt-4">
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}

interface PreviewTabsProps {
  preview: React.ReactNode
  code: string
  filename?: string
}

export function PreviewTabs({ preview, code, filename }: PreviewTabsProps) {
  return (
    <DocTabs
      tabs={[
        { id: "preview", label: "Preview", content: <PreviewFrame>{preview}</PreviewFrame> },
        { id: "code", label: "Code", content: <CodeBlock code={code} filename={filename} /> },
      ]}
    />
  )
}
