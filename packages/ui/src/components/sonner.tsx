"use client"

import { Toaster as SonnerToaster, toast } from "sonner"
import type { ToasterProps } from "sonner"
import type * as React from "react"
import { cn } from "@aetherstack/utils"

/**
 * Sonner paints toasts from these variables. Pointing them at the theme makes
 * toasts follow light and dark mode without passing a `theme` prop.
 */
const themeVariables = {
  "--normal-bg": "hsl(var(--popover))",
  "--normal-text": "hsl(var(--popover-foreground))",
  "--normal-border": "hsl(var(--border))",
  "--border-radius": "var(--radius)",
} as React.CSSProperties

function Toaster({ className, style, toastOptions, ...props }: ToasterProps) {
  return (
    <SonnerToaster
      className={cn(className)}
      style={{ ...themeVariables, ...style }}
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast: "border shadow-lg",
          title: "font-medium text-sm",
          description: "!text-muted-foreground text-sm",
          actionButton: "!bg-primary !text-primary-foreground",
          cancelButton: "!bg-muted !text-muted-foreground",
          closeButton: "border-border",
          error: "!border-destructive/40 [&_[data-icon]]:text-destructive",
          success: "!border-success/40 [&_[data-icon]]:text-success",
          warning: "!border-warning/40 [&_[data-icon]]:text-warning",
          info: "!border-info/40 [&_[data-icon]]:text-info",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  )
}
Toaster.displayName = "Toaster"

export { Toaster, toast }
