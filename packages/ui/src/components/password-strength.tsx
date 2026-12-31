"use client"

import { Check, Circle } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Button } from "./button"
import { VisuallyHidden } from "./visually-hidden"

const LOWER = "abcdefghijkmnopqrstuvwxyz"
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ"
const DIGITS = "23456789"
const SYMBOLS = "!@#$%*"
const ALL = LOWER + UPPER + DIGITS + SYMBOLS

const RULES = [
  { key: "length" as const, label: "At least 8 characters" },
  { key: "lowercase" as const, label: "Lowercase letter" },
  { key: "uppercase" as const, label: "Uppercase letter" },
  { key: "number" as const, label: "Number" },
  { key: "symbol" as const, label: "Symbol" },
]

const SCORE_LABELS = ["Empty", "Weak", "Fair", "Good", "Strong"] as const

export interface PasswordCheckResult {
  length: boolean
  lowercase: boolean
  uppercase: boolean
  number: boolean
  symbol: boolean
}

function countCharacterClasses(password: string): number {
  let classes = 0
  if (/[a-z]/.test(password)) classes++
  if (/[A-Z]/.test(password)) classes++
  if (/[0-9]/.test(password)) classes++
  if (/[^A-Za-z0-9]/.test(password)) classes++
  return classes
}

export function scorePassword(password: string): number {
  if (password.length === 0) return 0
  if (password.length < 8) return 1

  const classes = countCharacterClasses(password)
  if (classes < 3) return 2
  if (password.length >= 12 && classes === 4) return 4
  return 3
}

export function checkPassword(password: string): PasswordCheckResult {
  return {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  }
}

function pick(set: string, random: () => number): string {
  return set[Math.min(set.length - 1, Math.floor(random() * set.length))]!
}

function fisherYatesShuffle(chars: string[], random: () => number): void {
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(random() * (i + 1)))
    const tmp = chars[i]!
    chars[i] = chars[j]!
    chars[j] = tmp
  }
}

/** A random number from 0 up to 1 that cannot be predicted, unlike `Math.random`. */
function secureRandom(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0]! / 2 ** 32
}

export function generatePassword(length = 16, random: () => number = secureRandom): string {
  const requiredSets = [LOWER, UPPER, DIGITS, SYMBOLS]
  const takeRequired = Math.min(length, requiredSets.length)
  const chars: string[] = []

  for (let i = 0; i < takeRequired; i++) {
    chars.push(pick(requiredSets[i]!, random))
  }

  while (chars.length < length) {
    chars.push(pick(ALL, random))
  }

  fisherYatesShuffle(chars, random)
  return chars.join("")
}

export interface PasswordStrengthProps {
  password: string
  /** Receives the generated password. Without it the "Generate password" button is hidden. */
  onPasswordChange?: (next: string) => void
  /** Length of the generated password. */
  generatedLength?: number
  className?: string
}

const METER_FILL: Record<number, string> = {
  0: "w-0 bg-muted",
  1: "w-1/4 bg-destructive",
  2: "w-2/4 bg-warning",
  3: "w-3/4 bg-info",
  4: "w-full bg-success",
}

function PasswordStrength({
  password,
  onPasswordChange,
  generatedLength = 16,
  className,
}: PasswordStrengthProps) {
  const score = scorePassword(password)
  const checks = checkPassword(password)

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={score}
        aria-valuetext={SCORE_LABELS[score]}
        className="bg-secondary h-2 w-full overflow-hidden rounded-full"
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300 ease-out motion-reduce:transition-none",
            METER_FILL[score],
          )}
        />
      </div>

      <ul className="text-muted-foreground space-y-1 text-sm">
        {RULES.map((rule) => (
          <li
            key={rule.key}
            data-met={checks[rule.key] ? "true" : "false"}
            className={cn("flex items-center gap-2", checks[rule.key] && "text-foreground")}
          >
            {checks[rule.key] ? (
              <Check className="text-success h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 p-0.5" aria-hidden="true" />
            )}
            {rule.label}
            <VisuallyHidden>{checks[rule.key] ? ": met" : ": not met"}</VisuallyHidden>
          </li>
        ))}
      </ul>

      {onPasswordChange && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="self-start"
          onClick={() => onPasswordChange(generatePassword(generatedLength))}
        >
          Generate password
        </Button>
      )}
    </div>
  )
}

export { PasswordStrength }
