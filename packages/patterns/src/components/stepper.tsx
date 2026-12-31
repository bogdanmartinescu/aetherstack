import * as React from "react"
import { cn } from "@aetherstack/utils"

type StepperSize = "sm" | "default" | "lg"

const CIRCLE_SIZES: Record<StepperSize, string> = {
  sm: "h-6 w-6 text-xs [&_svg]:h-3 [&_svg]:w-3",
  default: "h-8 w-8 text-sm [&_svg]:h-4 [&_svg]:w-4",
  lg: "h-10 w-10 text-base [&_svg]:h-5 [&_svg]:w-5",
}

// ── Types ─────────────────────────────────────────────────────────────────────

export interface StepperItem {
  id: string
  label: string
  description?: string
  /** Replaces the number. */
  icon?: React.ReactNode
  /** Marks the step as needing attention, whatever its position. */
  status?: "error"
  /** Shows "Optional" under the label. */
  optional?: boolean
}

export interface StepperStepProps {
  item: StepperItem
  index: number
  currentStep: number
  isFirst: boolean
  isLast: boolean
  orientation: "horizontal" | "vertical"
  size?: StepperSize
  onStepClick?: ((index: number) => void) | undefined
  /** Content under the step, in the vertical orientation. */
  children?: React.ReactNode
}

export interface StepperProps {
  steps: StepperItem[]
  currentStep: number
  orientation?: "horizontal" | "vertical"
  /**
   * `bar` draws a segment per step with the labels below. `dots` is a row of dots with "Step 2 of 4",
   * for small screens and short wizards. Both are horizontal.
   */
  variant?: "circles" | "bar" | "dots"
  size?: StepperSize
  /** Makes steps clickable. By default only finished steps, so nobody skips ahead. */
  onStepClick?: (index: number) => void
  /** Lets people click steps they have not reached yet. */
  allowSkip?: boolean
  /** Content under the current step, in the vertical orientation. */
  children?: React.ReactNode
  /** Accessible name of the list. */
  label?: string
  className?: string
}

// ── CheckIcon ─────────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function AlertIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 7v6M12 17h.01" />
    </svg>
  )
}

function stepState(item: StepperItem, index: number, currentStep: number) {
  const isError = item.status === "error"
  const isCurrent = index === currentStep
  const isCompleted = index < currentStep && !isError
  const labelClass = cn(
    "font-medium leading-tight transition-colors",
    isError
      ? "text-destructive"
      : isCurrent
        ? "text-primary"
        : isCompleted
          ? "text-foreground"
          : "text-muted-foreground",
  )
  return { isError, isCurrent, isCompleted, labelClass }
}

/** A button when the step can be clicked, plain markup when it cannot. */
function StepTarget({
  onClick,
  className,
  children,
}: {
  onClick: (() => void) | undefined
  className?: string
  children: React.ReactNode
}) {
  if (!onClick) return <div className={className}>{children}</div>
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "focus-visible:ring-ring rounded-md hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        className,
      )}
    >
      {children}
    </button>
  )
}

function StepText({
  item,
  isCompleted,
  isError,
  labelClass,
  small,
}: {
  item: StepperItem
  isCompleted: boolean
  isError: boolean
  labelClass: string
  small: boolean
}) {
  return (
    <>
      <span className={cn("block", small ? "text-xs" : "text-sm", labelClass)}>
        {item.label}
        {isCompleted && <span className="sr-only"> (completed)</span>}
        {isError && <span className="sr-only"> (needs attention)</span>}
      </span>
      {item.optional && (
        <span className="text-muted-foreground mt-0.5 block text-xs">Optional</span>
      )}
    </>
  )
}

// ── StepperStep ───────────────────────────────────────────────────────────────

export function StepperStep({
  item,
  index,
  currentStep,
  isFirst,
  isLast,
  orientation,
  size = "default",
  onStepClick,
  children,
}: StepperStepProps) {
  const { isError, isCurrent, isCompleted, labelClass } = stepState(item, index, currentStep)

  const circle = (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full border-2 font-semibold tabular-nums transition-colors",
        CIRCLE_SIZES[size],
        isError
          ? "border-destructive bg-destructive/10 text-destructive"
          : isCompleted
            ? "border-primary bg-primary text-primary-foreground"
            : isCurrent
              ? "border-primary bg-background text-primary"
              : "border-input bg-background text-muted-foreground",
      )}
    >
      {isError ? (
        <AlertIcon />
      ) : isCompleted ? (
        <CheckIcon />
      ) : (
        (item.icon ?? <span>{index + 1}</span>)
      )}
    </div>
  )
  const text = (
    <StepText
      item={item}
      isCompleted={isCompleted}
      isError={isError}
      labelClass={labelClass}
      small={size === "sm"}
    />
  )
  const handleClick = onStepClick && (() => onStepClick(index))

  // ── Horizontal ──────────────────────────────────────────────────────────────
  if (orientation === "horizontal") {
    // Each step owns two half-connectors so the circle stays centered.
    // Left half: filled when this step or a previous step is active/done.
    // Right half: filled only when this step is already completed.
    const leftFilled = !isFirst && index <= currentStep
    const rightFilled = !isLast && index < currentStep

    return (
      <li
        className="flex flex-1 flex-col items-center gap-2"
        aria-current={isCurrent ? "step" : undefined}
      >
        {/* Circle row */}
        <div className="flex w-full items-center">
          <div
            className={cn(
              "h-0.5 flex-1 transition-colors",
              isFirst ? "invisible" : leftFilled ? "bg-primary" : "bg-border",
            )}
            aria-hidden="true"
          />
          {circle}
          <div
            className={cn(
              "h-0.5 flex-1 transition-colors",
              isLast ? "invisible" : rightFilled ? "bg-primary" : "bg-border",
            )}
            aria-hidden="true"
          />
        </div>

        {/* Label */}
        <div className="px-1 text-center">
          <StepTarget onClick={handleClick}>{text}</StepTarget>
          {item.description && (
            <p className="text-muted-foreground mt-0.5 text-xs">{item.description}</p>
          )}
        </div>
      </li>
    )
  }

  // ── Vertical ────────────────────────────────────────────────────────────────
  return (
    <li className="flex gap-4" aria-current={isCurrent ? "step" : undefined}>
      {/* Circle + connector column */}
      <div className="flex flex-col items-center">
        {circle}
        {!isLast && (
          <div
            className={cn(
              "mt-1 w-0.5 flex-1 transition-colors",
              index < currentStep ? "bg-primary" : "bg-border",
            )}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Label + description */}
      <div
        className={cn(
          "min-w-0 flex-1",
          size === "sm" ? "pt-0.5" : size === "lg" ? "pt-2" : "pt-1.5",
          !isLast && (size === "sm" ? "pb-5" : "pb-8"),
        )}
      >
        <StepTarget onClick={handleClick} className="text-left">
          {text}
        </StepTarget>
        {item.description && (
          <p className={cn("text-muted-foreground mt-0.5", size === "sm" ? "text-xs" : "text-sm")}>
            {item.description}
          </p>
        )}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </li>
  )
}

// ── Stepper ───────────────────────────────────────────────────────────────────

export function Stepper({
  steps,
  currentStep,
  orientation = "horizontal",
  variant = "circles",
  size = "default",
  onStepClick,
  allowSkip = false,
  children,
  label = "Progress steps",
  className,
}: StepperProps) {
  const clickFor = (index: number) =>
    onStepClick && index !== currentStep && (allowSkip || index < currentStep)
      ? onStepClick
      : undefined

  if (variant === "dots") {
    const shown = Math.min(currentStep, steps.length - 1)
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <ol className="flex items-center" aria-label={label}>
          {steps.map((step, index) => {
            const { isError, isCurrent, isCompleted } = stepState(step, index, currentStep)
            const click = clickFor(index)
            const dot = (
              <span
                className={cn(
                  "block h-2 rounded-full transition-all",
                  isCurrent ? "w-6" : "w-2",
                  isError
                    ? "bg-destructive"
                    : isCurrent || isCompleted
                      ? "bg-primary"
                      : "bg-muted-foreground",
                )}
              >
                <span className="sr-only">
                  {step.label}
                  {isCompleted && " (completed)"}
                  {isError && " (needs attention)"}
                </span>
              </span>
            )
            return (
              <li key={step.id} aria-current={isCurrent ? "step" : undefined}>
                {click ? (
                  <button
                    type="button"
                    onClick={() => click(index)}
                    className="focus-visible:ring-ring flex h-6 min-w-6 items-center justify-center rounded-full px-1 focus-visible:outline-none focus-visible:ring-2"
                  >
                    {dot}
                  </button>
                ) : (
                  <span className="flex h-6 items-center px-1">{dot}</span>
                )}
              </li>
            )
          })}
        </ol>
        <p className="text-muted-foreground text-sm tabular-nums">
          Step {Math.max(0, shown) + 1} of {steps.length}
        </p>
      </div>
    )
  }

  if (variant === "bar") {
    return (
      <ol className={cn("flex items-start gap-2", className)} aria-label={label}>
        {steps.map((step, index) => {
          const { isError, isCurrent, isCompleted, labelClass } = stepState(
            step,
            index,
            currentStep,
          )
          const click = clickFor(index)
          return (
            <li
              key={step.id}
              className="min-w-0 flex-1"
              aria-current={isCurrent ? "step" : undefined}
            >
              <div
                className={cn(
                  "mb-2 rounded-full transition-colors",
                  size === "lg" ? "h-2" : size === "sm" ? "h-1" : "h-1.5",
                  isError
                    ? "bg-destructive"
                    : isCurrent || isCompleted
                      ? "bg-primary"
                      : "bg-border",
                )}
                aria-hidden="true"
              />
              <StepTarget
                onClick={click && (() => click(index))}
                className="max-w-full break-words text-left"
              >
                <StepText
                  item={step}
                  isCompleted={isCompleted}
                  isError={isError}
                  labelClass={labelClass}
                  small={size === "sm"}
                />
              </StepTarget>
              {step.description && (
                <p className="text-muted-foreground mt-0.5 hidden text-xs sm:block">
                  {step.description}
                </p>
              )}
            </li>
          )
        })}
      </ol>
    )
  }

  return (
    <ol
      className={cn(orientation === "horizontal" ? "flex items-start" : "flex flex-col", className)}
      aria-label={label}
    >
      {steps.map((step, index) => (
        <StepperStep
          key={step.id}
          item={step}
          index={index}
          currentStep={currentStep}
          isFirst={index === 0}
          isLast={index === steps.length - 1}
          orientation={orientation}
          size={size}
          onStepClick={clickFor(index)}
        >
          {index === currentStep ? children : undefined}
        </StepperStep>
      ))}
    </ol>
  )
}
