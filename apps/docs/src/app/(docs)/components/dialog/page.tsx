"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button,
} from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { DIALOG_SOURCE } from "@/lib/registry-source"
import { DialogPreview } from "@/components/previews/interactive-previews"

const MANUAL_SOURCE = DIALOG_SOURCE

export default function DialogPage() {
  return (
    <ComponentPage
      name="Dialog"
      description="A modal dialog that interrupts user flow to focus attention on a critical action or information. Built on Radix UI Dialog — manages focus trapping, scroll locking, Escape key, and ARIA modal pattern automatically."
      radixSource="https://www.radix-ui.com/primitives/docs/components/dialog"
      features={[
        "Focus is trapped inside while open",
        "Page scroll is locked when dialog is open",
        "Escape key closes the dialog",
        "Animated open/close transitions",
        "Backdrop overlay with click-to-close",
        "Fully accessible with correct ARIA dialog role",
      ]}
      preview={<DialogPreview />}
      previewCode={`import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`}
      cliInstall={`npx @aetherstack/cli add dialog`}
      manualInstallCode={MANUAL_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-dialog lucide-react`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Confirmation dialog",
          description: "Use for destructive or irreversible actions.",
          preview: <DialogPreview />,
          code: `<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive">Delete account</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete account</DialogTitle>
      <DialogDescription>
        This will permanently delete your account and all associated data.
        This action cannot be undone.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button variant="destructive" onClick={handleDelete}>
        Yes, delete
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
        },
        {
          title: "Form dialog",
          description: "Use dialogs for quick-entry forms without navigating away.",
          preview: <DialogPreview />,
          code: `<Dialog>
  <DialogTrigger asChild>
    <Button>Invite team member</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Invite team member</DialogTitle>
      <DialogDescription>
        Enter their email to send an invitation.
      </DialogDescription>
    </DialogHeader>
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="invite-email">Email address</Label>
        <Input id="invite-email" type="email" placeholder="colleague@company.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="invite-role">Role</Label>
        <Select>
          <SelectTrigger id="invite-role">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="editor">Editor</SelectItem>
            <SelectItem value="viewer">Viewer</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button>Send invitation</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
        },
        {
          title: "Controlled open state",
          description: "Control the dialog from parent state for programmatic open/close.",
          preview: <DialogPreview />,
          code: `"use client"
import { useState } from "react"

export function ControlledDialog() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Controlled dialog</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}`,
        },
        {
          title: "Long content",
          description: "A dialog never grows past the screen. What does not fit scrolls.",
          preview: (
            <div className="w-full max-w-sm">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Read the terms</Button>
                </DialogTrigger>
                <DialogContent size="lg">
                  <DialogHeader>
                    <DialogTitle>Terms of service</DialogTitle>
                    <DialogDescription>Last updated in January 2026.</DialogDescription>
                  </DialogHeader>
                  {Array.from({ length: 24 }, (_, index) => (
                    <p key={index} className="text-sm leading-relaxed">
                      {index + 1}. You keep the rights to everything you make with the product.
                    </p>
                  ))}
                </DialogContent>
              </Dialog>
            </div>
          ),
          code: `<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Read the terms</Button>
  </DialogTrigger>
  <DialogContent size="lg">
    <DialogHeader>
      <DialogTitle>Terms of service</DialogTitle>
      <DialogDescription>Last updated in January 2026.</DialogDescription>
    </DialogHeader>
    {Array.from({ length: 24 }, (_, index) => (
      <p key={index} className="text-sm leading-relaxed">
        {index + 1}. You keep the rights to everything you make with the product.
      </p>
    ))}
  </DialogContent>
</Dialog>`,
        },
      ]}
      props={[]}
      propGroups={[
        {
          title: "Dialog (Root)",
          props: [
            { name: "open", type: "boolean", description: "Controlled open state." },
            {
              name: "defaultOpen",
              type: "boolean",
              default: "false",
              description: "Uncontrolled initial open state.",
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: "Callback when open state changes.",
            },
            {
              name: "modal",
              type: "boolean",
              default: "true",
              description: "When true, focus is trapped and backdrop is shown.",
            },
          ],
        },
        {
          title: "DialogContent",
          props: [
            {
              name: "size",
              type: '"sm" | "default" | "lg" | "xl" | "full"',
              default: '"default"',
              description: "Greatest width: 384, 512, 672 or 896px, or the whole screen.",
            },
            {
              name: "showCloseButton",
              type: "boolean",
              default: "true",
              description: "Hides the X when false. Give people another way to close it.",
            },
            {
              name: "closeLabel",
              type: "string",
              default: '"Close"',
              description: "Name of the X for screen readers.",
            },

            {
              name: "className",
              type: "string",
              description: "Use sm:max-w-* to control dialog width.",
            },
            {
              name: "onInteractOutside",
              type: "(e: Event) => void",
              description:
                "Called when user clicks outside. Call e.preventDefault() to prevent closing.",
            },
            {
              name: "onEscapeKeyDown",
              type: "(e: KeyboardEvent) => void",
              description: "Called on Escape. Call e.preventDefault() to prevent closing.",
            },
          ],
        },
        {
          title: "DialogClose",
          props: [
            {
              name: "asChild",
              type: "boolean",
              default: "false",
              description: "Render as a child element (e.g., wrap a Button).",
            },
          ],
        },
      ]}
      a11yNotes={[
        "Has role='dialog' and aria-modal='true' — screen readers announce it as a modal.",
        "Focus moves to the first focusable element when the dialog opens.",
        "Focus returns to the trigger element when the dialog closes.",
        "DialogTitle is required — it provides the accessible name for the dialog.",
        "DialogDescription is optional but recommended for supplementary context.",
        "The overlay backdrop has aria-hidden='true' to prevent screen readers from reading it.",
      ]}
    />
  )
}
