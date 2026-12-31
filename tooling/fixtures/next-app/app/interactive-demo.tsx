"use client"

import { useState } from "react"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Switch,
} from "@aetherstack/ui"

export function InteractiveDemo() {
  const [enabled, setEnabled] = useState(false)

  return (
    <section className="flex items-center gap-4">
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
    </section>
  )
}
