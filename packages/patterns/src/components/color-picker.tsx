"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"
import { Input } from "@aetherstack/ui"

// ── ColorSwatch ───────────────────────────────────────────────────────────────

export interface ColorSwatchProps {
  color: string
  selected?: boolean
  onClick?: () => void
  className?: string
}

export function ColorSwatch({ color, selected, onClick, className }: ColorSwatchProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={color}
      aria-label={`Select color ${color}`}
      aria-pressed={selected}
      className={cn(
        "focus-visible:ring-ring h-7 w-7 cursor-pointer rounded-md border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
        selected
          ? "border-primary ring-primary ring-2 ring-offset-1"
          : "border-input motion-safe:hover:scale-110",
        className,
      )}
      style={{ backgroundColor: color }}
    />
  )
}

// ── ColorPicker ───────────────────────────────────────────────────────────────

export interface ColorPickerProps {
  value: string
  onChange: (value: string) => void
  presets?: string[]
  className?: string
}

function normalizeHex(raw: string): string {
  const v = raw.startsWith("#") ? raw : `#${raw}`
  return v
}

/** The browser's color input only takes the six digit form. */
function toSixDigits(hex: string): string {
  return hex.length === 4 ? hex.replace(/[0-9a-f]/gi, "$&$&") : hex
}

function isValidHex(value: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)
}

export function ColorPicker({ value, onChange, presets, className }: ColorPickerProps) {
  const nativeInputRef = React.useRef<HTMLInputElement>(null)
  const [inputText, setInputText] = React.useState(value)

  // Sync internal text when value changes from outside
  React.useEffect(() => {
    setInputText(value)
  }, [value])

  function handleNativeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const normalized = normalizeHex(e.target.value)
    setInputText(normalized)
    onChange(normalized)
  }

  function handleTextChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value
    setInputText(raw)
    const normalized = normalizeHex(raw)
    if (isValidHex(normalized)) {
      onChange(normalized)
    }
  }

  function handleTextBlur() {
    const normalized = normalizeHex(inputText)
    if (!isValidHex(normalized)) {
      // Revert to last valid value
      setInputText(value)
    }
  }

  const typed = normalizeHex(inputText)
  const shown = isValidHex(typed) ? typed : value

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {/* Preview + native color input trigger */}
      <div className="relative flex items-center gap-3">
        <button
          type="button"
          onClick={() => nativeInputRef.current?.click()}
          className="border-input focus-visible:ring-ring hover:border-primary relative h-9 w-9 cursor-pointer rounded-md border-2 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
          style={{ backgroundColor: shown }}
          title="Open color picker"
          aria-label="Open native color picker"
        />
        <input
          ref={nativeInputRef}
          type="color"
          value={toSixDigits(shown)}
          onChange={handleNativeChange}
          className="sr-only bottom-0 left-0"
          tabIndex={-1}
          aria-hidden="true"
        />

        <Input
          value={inputText}
          onChange={handleTextChange}
          onBlur={handleTextBlur}
          placeholder="#000000"
          className="font-mono uppercase"
          aria-label="Hex color value"
          maxLength={7}
        />
      </div>

      {/* Preset swatches */}
      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preset colors">
          {presets.map((preset) => (
            <ColorSwatch
              key={preset}
              color={preset}
              selected={toSixDigits(typed).toLowerCase() === toSixDigits(preset).toLowerCase()}
              onClick={() => {
                setInputText(preset)
                onChange(preset)
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
