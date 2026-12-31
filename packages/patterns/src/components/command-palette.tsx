"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { cn } from "@aetherstack/utils"
import { Dialog, DialogContent, DialogTitle } from "@aetherstack/ui"

// ── CommandPalette (root) ─────────────────────────────────────────────────────

export interface CommandPaletteProps extends React.ComponentPropsWithoutRef<
  typeof CommandPrimitive
> {
  className?: string
}

export function CommandPalette({ className, ...props }: CommandPaletteProps) {
  return (
    <CommandPrimitive
      className={cn(
        "bg-popover text-popover-foreground flex flex-col overflow-hidden rounded-md",
        className,
      )}
      {...props}
    />
  )
}

// ── CommandPaletteInput ───────────────────────────────────────────────────────

export interface CommandPaletteInputProps extends React.ComponentPropsWithoutRef<
  typeof CommandPrimitive.Input
> {
  className?: string
}

export function CommandPaletteInput({ className, ...props }: CommandPaletteInputProps) {
  return (
    <div className="border-border flex items-center border-b px-3" cmdk-input-wrapper="">
      <svg
        className="text-muted-foreground mr-2 h-4 w-4 shrink-0"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <CommandPrimitive.Input
        className={cn(
          "placeholder:text-muted-foreground flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  )
}

// ── CommandPaletteList ────────────────────────────────────────────────────────

export interface CommandPaletteListProps extends React.ComponentPropsWithoutRef<
  typeof CommandPrimitive.List
> {
  className?: string
}

export function CommandPaletteList({ className, ...props }: CommandPaletteListProps) {
  return (
    <CommandPrimitive.List
      className={cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className)}
      {...props}
    />
  )
}

// ── CommandPaletteEmpty ───────────────────────────────────────────────────────

export interface CommandPaletteEmptyProps extends React.ComponentPropsWithoutRef<
  typeof CommandPrimitive.Empty
> {
  className?: string
}

export function CommandPaletteEmpty({ className, ...props }: CommandPaletteEmptyProps) {
  return (
    <CommandPrimitive.Empty
      className={cn("text-muted-foreground py-6 text-center text-sm", className)}
      {...props}
    />
  )
}

// ── CommandGroup (re-export with styling) ─────────────────────────────────────

export interface CommandGroupProps extends React.ComponentPropsWithoutRef<
  typeof CommandPrimitive.Group
> {
  className?: string
}

export function CommandGroup({ className, ...props }: CommandGroupProps) {
  return (
    <CommandPrimitive.Group
      className={cn(
        "text-foreground [&_[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium",
        className,
      )}
      {...props}
    />
  )
}

// ── CommandItem (re-export with styling) ──────────────────────────────────────

export interface CommandItemProps extends React.ComponentPropsWithoutRef<
  typeof CommandPrimitive.Item
> {
  className?: string
}

export function CommandItem({ className, ...props }: CommandItemProps) {
  return (
    <CommandPrimitive.Item
      className={cn(
        "aria-selected:bg-accent aria-selected:text-accent-foreground relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        className,
      )}
      {...props}
    />
  )
}

// ── CommandPaletteSeparator ───────────────────────────────────────────────────

export interface CommandPaletteSeparatorProps extends React.ComponentPropsWithoutRef<
  typeof CommandPrimitive.Separator
> {
  className?: string
}

export function CommandPaletteSeparator({ className, ...props }: CommandPaletteSeparatorProps) {
  // Hidden from screen readers: a listbox may only hold options and groups.
  return (
    <CommandPrimitive.Separator
      aria-hidden="true"
      className={cn("bg-border -mx-1 h-px", className)}
      {...props}
    />
  )
}

// ── CommandPaletteDialog ──────────────────────────────────────────────────────

export interface CommandPaletteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
  /** Accessible name of the dialog and its search field. */
  title?: string
}

export function CommandPaletteDialog({
  open,
  onOpenChange,
  children,
  title = "Command palette",
}: CommandPaletteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 shadow-lg" aria-describedby={undefined}>
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <CommandPalette
          label={title}
          className="[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5"
        >
          {children}
        </CommandPalette>
      </DialogContent>
    </Dialog>
  )
}
