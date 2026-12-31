"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"
import {
  Button,
  Input,
  Textarea,
  Label,
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@aetherstack/ui"

export interface AccountSettingsData {
  name: string
  email: string
  bio?: string
  avatarUrl?: string
}

export interface AccountSettingsProps {
  defaultValues?: AccountSettingsData
  /** Called by the "Change avatar" button. Without it the button is not shown. */
  onChangeAvatar?: () => void
  onSave?: (data: AccountSettingsData) => void | Promise<void>
  className?: string
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export function AccountSettings({
  defaultValues,
  onChangeAvatar,
  onSave,
  className,
}: AccountSettingsProps) {
  const [name, setName] = React.useState(defaultValues?.name ?? "")
  const [email, setEmail] = React.useState(defaultValues?.email ?? "")
  const [bio, setBio] = React.useState(defaultValues?.bio ?? "")
  const [avatarUrl] = React.useState(defaultValues?.avatarUrl ?? "")
  const [isSaving, setIsSaving] = React.useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!onSave) return
    setIsSaving(true)
    try {
      await onSave({ name, email, bio, avatarUrl })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className={cn("border-border bg-card w-full rounded-xl border p-6 shadow-sm", className)}>
      <h2 className="text-foreground mb-6 text-base font-semibold">Account settings</h2>

      {/* Avatar section */}
      <div className="mb-6 flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="text-lg">{getInitials(name) || "?"}</AvatarFallback>
        </Avatar>
        {onChangeAvatar && (
          <div>
            <Button type="button" variant="outline" size="sm" onClick={onChangeAvatar}>
              Change avatar
            </Button>
            <p className="text-muted-foreground mt-1.5 text-xs">JPG, PNG or GIF. Max 2 MB.</p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div className="[&>*+*]:mt-1.5">
          <Label htmlFor="account-name">Display name</Label>
          <Input
            id="account-name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>

        {/* Email */}
        <div className="[&>*+*]:mt-1.5">
          <Label htmlFor="account-email">Email address</Label>
          <Input
            id="account-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>

        {/* Bio */}
        <div className="[&>*+*]:mt-1.5">
          <Label htmlFor="account-bio">
            Bio <span className="text-muted-foreground text-xs font-normal">(optional)</span>
          </Label>
          <Textarea
            id="account-bio"
            placeholder="Tell us a little about yourself…"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="resize-none"
          />
        </div>

        <div className="flex justify-end pt-1">
          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </form>
    </div>
  )
}
