"use client"

import { Alert, AlertTitle, AlertDescription, AlertActions, Button } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { ALERT_SOURCE } from "@/lib/registry-source"
import { Info, AlertTriangle, CheckCircle2, XCircle } from "lucide-react"

export default function AlertPage() {
  return (
    <ComponentPage
      name="Alert"
      description="Contextual feedback banners with five severity variants. Pure CSS — no Radix dependency."
      features={[
        "5 variants: default, destructive, warning, success, info",
        "Icon slot via svg sibling selectors — just drop an SVG inside",
        "AlertTitle for bold heading, AlertDescription for body text",
        'role="alert" for screen reader announcement',
      ]}
      preview={
        <div className="flex w-full max-w-md flex-col gap-3">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Default</AlertTitle>
            <AlertDescription>A neutral informational message.</AlertDescription>
          </Alert>
          <Alert variant="info">
            <Info className="h-4 w-4" />
            <AlertTitle>Info</AlertTitle>
            <AlertDescription>Your session will expire in 10 minutes.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <CheckCircle2 className="h-4 w-4" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>Your changes have been saved.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Warning</AlertTitle>
            <AlertDescription>This action cannot be undone.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Destructive</AlertTitle>
            <AlertDescription>Failed to save changes. Please try again.</AlertDescription>
          </Alert>
        </div>
      }
      previewCode={`import { Alert, AlertTitle, AlertDescription, AlertActions, Button } from "@aetherstack/ui"
import { CheckCircle2 } from "lucide-react"

<Alert variant="success">
  <CheckCircle2 className="h-4 w-4" />
  <AlertTitle>Success</AlertTitle>
  <AlertDescription>Your changes have been saved.</AlertDescription>
</Alert>`}
      cliInstall="npx @aetherstack/cli add alert"
      manualInstallCode={ALERT_SOURCE}
      examples={[
        {
          title: "Without icon",
          description: "The icon slot is optional — the layout adapts automatically.",
          preview: (
            <Alert variant="info">
              <AlertTitle>Heads up</AlertTitle>
              <AlertDescription>
                Maintenance window is scheduled for Sunday at 02:00 UTC.
              </AlertDescription>
            </Alert>
          ),
          code: `<Alert variant="info">
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>Maintenance window scheduled for Sunday at 02:00 UTC.</AlertDescription>
</Alert>`,
        },
        {
          title: "Description only",
          description: "AlertTitle is optional — use just AlertDescription for brief messages.",
          preview: (
            <Alert variant="warning">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>You have unsaved changes.</AlertDescription>
            </Alert>
          ),
          code: `<Alert variant="warning">
  <AlertTriangle className="h-4 w-4" />
  <AlertDescription>You have unsaved changes.</AlertDescription>
</Alert>`,
        },
        {
          title: "With actions",
          description: "onDismiss adds the close button. You remove the alert.",
          preview: (
            <div className="w-full max-w-sm">
              <Alert variant="warning" onDismiss={() => {}}>
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <AlertTitle>Your trial ends tomorrow</AlertTitle>
                <AlertDescription>Pick a plan to keep your projects.</AlertDescription>
                <AlertActions>
                  <Button size="xs">See plans</Button>
                  <Button size="xs" variant="ghost">
                    Remind me later
                  </Button>
                </AlertActions>
              </Alert>
            </div>
          ),
          code: `<Alert variant="warning" onDismiss={() => {}}>
  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
  <AlertTitle>Your trial ends tomorrow</AlertTitle>
  <AlertDescription>Pick a plan to keep your projects.</AlertDescription>
  <AlertActions>
    <Button size="xs">See plans</Button>
    <Button size="xs" variant="ghost">
      Remind me later
    </Button>
  </AlertActions>
</Alert>`,
        },
      ]}
      props={[
        {
          name: "onDismiss",
          type: "() => void",
          description: "Shows a close button and runs when it is pressed.",
        },
        {
          name: "dismissLabel",
          type: "string",
          default: '"Dismiss"',
          description: "Name of the close button for screen readers.",
        },

        {
          name: "variant",
          type: '"default" | "destructive" | "warning" | "success" | "info"',
          default: '"default"',
          description: "Controls border and text colour of the alert.",
        },
        { name: "className", type: "string", description: "Additional classes on the alert div." },
        {
          name: "...props",
          type: "React.HTMLAttributes<HTMLDivElement>",
          description: "All standard HTML div attributes.",
        },
      ]}
      a11yNotes={[
        'Alert has role="alert" so screen readers announce it immediately when it appears in the DOM.',
        'For non-urgent updates consider role="status" instead — override via the role prop.',
        "If the alert contains a link or button, ensure those are keyboard-accessible.",
      ]}
    />
  )
}
