import { useState } from "react"
import { LoginBlock } from "@aetherstack/blocks"
import { AetherMark, Check } from "@aetherstack/icons"
import { MetricCard } from "@aetherstack/patterns"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Switch,
} from "@aetherstack/ui"
import { Button } from "@aetherstack/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@aetherstack/ui/tabs"

export function App() {
  const [enabled, setEnabled] = useState(false)

  return (
    <main className="mx-auto grid max-w-2xl gap-6 p-8">
      <Switch aria-label="Notifications" checked={enabled} onCheckedChange={setEnabled} />
      <p>Notifications {enabled ? "on" : "off"}</p>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Fixture dialog</DialogTitle>
          <DialogDescription>Rendered from the packed package.</DialogDescription>
        </DialogContent>
      </Dialog>
      <Tabs defaultValue="first">
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
        </TabsList>
        <TabsContent value="first">First panel</TabsContent>
        <TabsContent value="second">Second panel</TabsContent>
      </Tabs>
      <AetherMark aria-hidden={false} aria-label="Aether" />
      <Check role="img" aria-label="Lucide check" />
      <MetricCard label="Revenue" value="42" />
      <LoginBlock />
    </main>
  )
}
