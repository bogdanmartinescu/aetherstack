"use client"

import * as React from "react"
import { useId, useImperativeHandle, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Eye, EyeOff } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Input, type InputProps } from "./input"
import { Button } from "./button"
import { Label } from "./label"

export interface PasswordFieldProps extends Omit<InputProps, "type" | "autoComplete"> {
  label?: string
  autoComplete?: "current-password" | "new-password"
  /** Help text under the field. */
  description?: React.ReactNode
  /** Error under the field. It also marks the field as invalid. */
  error?: React.ReactNode
}

const PasswordField = React.forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(
  {
    label = "Password",
    autoComplete = "current-password",
    description,
    error,
    disabled,
    id,
    className,
    onKeyDown,
    onKeyUp,
    "aria-describedby": ariaDescribedby,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const statusId = useId()
  const descriptionId = useId()
  const errorId = useId()
  const inputId = id ?? generatedId
  const [revealed, setRevealed] = useState(false)
  const [capsLockOn, setCapsLockOn] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => inputRef.current!, [])

  const syncCapsLockFromKeyboard = (
    event: KeyboardEvent | React.KeyboardEvent<HTMLInputElement>,
  ) => {
    const on = event.getModifierState("CapsLock")
    flushSync(() => setCapsLockOn(on))
  }

  useLayoutEffect(() => {
    const input = inputRef.current
    if (!input) return
    const onKey = (event: KeyboardEvent) => syncCapsLockFromKeyboard(event)
    input.addEventListener("keydown", onKey)
    input.addEventListener("keyup", onKey)
    return () => {
      input.removeEventListener("keydown", onKey)
      input.removeEventListener("keyup", onKey)
    }
  }, [])

  const describedBy = [
    ariaDescribedby,
    description ? descriptionId : undefined,
    error ? errorId : undefined,
    capsLockOn ? statusId : undefined,
  ]
    .filter(Boolean)
    .join(" ")

  const inputSpread: React.ComponentProps<typeof Input> = {
    ...props,
    id: inputId,
    ref: inputRef,
    type: revealed ? "text" : "password",
    autoComplete,
    onKeyDown: (event) => {
      syncCapsLockFromKeyboard(event)
      onKeyDown?.(event)
    },
    onKeyUp: (event) => {
      syncCapsLockFromKeyboard(event)
      onKeyUp?.(event)
    },
    className: cn("pr-10", className),
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
    ...(error ? { "aria-invalid": true } : {}),
    ...(disabled !== undefined ? { disabled } : {}),
  }

  return (
    <div className="[&>*+*]:mt-2">
      <Label htmlFor={inputId} required={props.required ?? false}>
        {label}
      </Label>
      <div className="relative">
        <Input {...inputSpread} />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-muted-foreground absolute inset-y-0 right-0 h-full [@media(pointer:coarse)]:h-full"
          aria-pressed={revealed}
          aria-label={revealed ? "Hide password" : "Show password"}
          onClick={() => setRevealed((open) => !open)}
          {...(disabled !== undefined ? { disabled } : {})}
        >
          {revealed ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
        </Button>
      </div>
      {description ? (
        <p id={descriptionId} className="text-muted-foreground text-sm">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-destructive text-sm">
          {error}
        </p>
      ) : null}
      {capsLockOn ? (
        <p role="status" id={statusId} className="text-muted-foreground text-sm">
          Caps Lock is on
        </p>
      ) : null}
    </div>
  )
})
PasswordField.displayName = "PasswordField"

export { PasswordField }
