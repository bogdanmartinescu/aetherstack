"use client"

import * as React from "react"
import { Label } from "@aetherstack/ui"
import { cn } from "@aetherstack/utils"

// ── Context ──────────────────────────────────────────────────────────────────

interface FormFieldContextValue {
  id: string
  name: string | undefined
  error: string | undefined
  required: boolean | undefined
  hasDescription: boolean
  setHasDescription: (hasDescription: boolean) => void
}

const FormFieldContext = React.createContext<FormFieldContextValue | null>(null)

export function useFormField() {
  const ctx = React.useContext(FormFieldContext)
  if (!ctx) throw new Error("useFormField must be used within a FormField")
  return {
    id: ctx.id,
    name: ctx.name,
    labelId: `${ctx.id}-label`,
    descriptionId: `${ctx.id}-description`,
    messageId: `${ctx.id}-message`,
    error: ctx.error,
    required: ctx.required,
    hasDescription: ctx.hasDescription,
  }
}

// ── FormField ─────────────────────────────────────────────────────────────────

export interface FormFieldProps {
  /** Explicit id. Auto-generated from name if omitted. */
  id?: string
  name?: string
  error?: string
  required?: boolean
  className?: string
  children: React.ReactNode
}

export function FormField({
  id: explicitId,
  name,
  error,
  required,
  className,
  children,
}: FormFieldProps) {
  const generatedId = React.useId()
  const id = explicitId ?? (name ? `field-${name}` : generatedId)
  const [hasDescription, setHasDescription] = React.useState(false)

  return (
    <FormFieldContext.Provider
      value={{ id, name, error, required, hasDescription, setHasDescription }}
    >
      <div className={cn("[&>*+*]:mt-1.5", className)}>{children}</div>
    </FormFieldContext.Provider>
  )
}

// ── FormLabel ─────────────────────────────────────────────────────────────────

export interface FormLabelProps extends React.ComponentPropsWithoutRef<typeof Label> {}

export const FormLabel = React.forwardRef<React.ElementRef<typeof Label>, FormLabelProps>(
  ({ className, children, ...props }, ref) => {
    const { id, error, required } = useFormField()
    return (
      <Label
        ref={ref}
        htmlFor={id}
        className={cn(error && "text-destructive", className)}
        {...props}
      >
        {children}
        {required && (
          <span className="text-destructive ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </Label>
    )
  },
)
FormLabel.displayName = "FormLabel"

// ── FormControl ───────────────────────────────────────────────────────────────

export interface FormControlProps {
  children: React.ReactElement<React.AriaAttributes>
}

export function FormControl({ children }: FormControlProps) {
  const { id, error, required, hasDescription, descriptionId, messageId } = useFormField()
  return React.cloneElement(children, {
    id,
    "aria-describedby":
      [
        children.props["aria-describedby"],
        hasDescription ? descriptionId : undefined,
        error ? messageId : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-required": required ? true : undefined,
  } as React.HTMLAttributes<HTMLElement>)
}

// ── FormDescription ───────────────────────────────────────────────────────────

export interface FormDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const FormDescription = React.forwardRef<HTMLParagraphElement, FormDescriptionProps>(
  ({ className, ...props }, ref) => {
    const { descriptionId } = useFormField()
    const setHasDescription = React.useContext(FormFieldContext)?.setHasDescription
    React.useEffect(() => {
      setHasDescription?.(true)
      return () => setHasDescription?.(false)
    }, [setHasDescription])
    return (
      <p
        ref={ref}
        id={descriptionId}
        className={cn("text-muted-foreground text-xs", className)}
        {...props}
      />
    )
  },
)
FormDescription.displayName = "FormDescription"

// ── FormMessage ───────────────────────────────────────────────────────────────

export interface FormMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const FormMessage = React.forwardRef<HTMLParagraphElement, FormMessageProps>(
  ({ className, children, ...props }, ref) => {
    const { error, messageId } = useFormField()
    const body = error ?? children
    if (!body) return null
    return (
      <p
        ref={ref}
        id={messageId}
        role="alert"
        className={cn("text-destructive text-xs font-medium", className)}
        {...props}
      >
        {body}
      </p>
    )
  },
)
FormMessage.displayName = "FormMessage"
