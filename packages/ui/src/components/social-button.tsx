import * as React from "react"
import { cn } from "@aetherstack/utils"
import { Button } from "./button"

export const SOCIAL_PROVIDERS = {
  google: "Google",
  apple: "Apple",
  microsoft: "Microsoft",
  github: "GitHub",
  gitlab: "GitLab",
  slack: "Slack",
} as const

export type SocialProvider = keyof typeof SOCIAL_PROVIDERS

export interface SocialButtonProps {
  provider: SocialProvider
  verb?: "Sign in" | "Sign up" | "Continue"
  variant?: "outline" | "brand" | "icon"
  loading?: boolean
  disabled?: boolean
  /** The provider's logo, in place of its first letter. */
  icon?: React.ReactNode
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  className?: string
}

function SocialGlyph({ provider, icon }: { provider: SocialProvider; icon?: React.ReactNode }) {
  if (icon) return <span aria-hidden="true">{icon}</span>
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-muted text-foreground inline-flex size-5 shrink-0 items-center justify-center rounded-md text-xs font-semibold",
      )}
    >
      {SOCIAL_PROVIDERS[provider][0]}
    </span>
  )
}

export function SocialButton({
  provider,
  verb = "Sign in",
  variant = "outline",
  loading,
  disabled,
  icon,
  onClick,
  className,
}: SocialButtonProps) {
  const providerName = SOCIAL_PROVIDERS[provider]
  const accessibleName = `${verb} with ${providerName}`
  const isIcon = variant === "icon"

  const clickProps = onClick ? { onClick } : {}
  const sizeProps = isIcon ? { size: "icon" as const } : {}
  const loadingProps = loading !== undefined ? { loading } : {}
  const disabledProps = disabled !== undefined ? { disabled } : {}
  const labelProps = isIcon ? { "aria-label": accessibleName } : {}

  return (
    <Button
      type="button"
      variant="outline"
      data-provider={provider}
      {...sizeProps}
      {...loadingProps}
      {...disabledProps}
      className={cn(
        variant === "brand" &&
          "border-foreground bg-foreground text-background [&:not(:disabled)]:hover:bg-foreground/90 [&:not(:disabled)]:hover:text-background",
        className,
      )}
      {...labelProps}
      {...clickProps}
    >
      {loading ? null : <SocialGlyph provider={provider} icon={icon} />}
      {!isIcon ? accessibleName : null}
    </Button>
  )
}
