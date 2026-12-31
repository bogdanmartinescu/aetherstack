"use client"

import { Check, Copy, FileCode2, Terminal } from "lucide-react"
import { codeLanguage, HighlightedCode } from "./highlighted-code"
import { useCopy } from "./use-copy"
import { cn } from "@aetherstack/utils"

interface CodeBlockProps {
  code: string
  lang?: string
  filename?: string
  numbered?: boolean
  className?: string
}

export function CodeBlock({ code, filename, lang, numbered = false, className }: CodeBlockProps) {
  const source = code.trim()
  const language = codeLanguage(lang, filename)
  const shell = ["sh", "shell", "bash"].includes(language)
  const Icon = shell ? Terminal : FileCode2
  const label =
    filename ?? (shell ? "Terminal" : language === "text" ? "Code" : language.toUpperCase())
  const { code: codeRef, copy, copied, manual, message } = useCopy(source)
  return (
    <div
      className={cn(
        "border-border bg-card relative min-w-0 overflow-hidden rounded-xl border shadow-sm",
        className,
      )}
    >
      <div className="border-border bg-muted/60 flex items-center justify-between gap-3 border-b px-3 py-1">
        <span className="text-foreground flex min-w-0 items-center gap-2 font-mono text-xs [overflow-wrap:anywhere]">
          <Icon className="text-muted-foreground size-4 shrink-0" aria-hidden />
          {label}
        </span>
        <button
          type="button"
          onClick={copy}
          className="focus-visible:ring-ring text-muted-foreground hover:bg-background hover:text-foreground inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2"
          aria-label={filename ? "Copy " + filename : "Copy code"}
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden />
          ) : (
            <Copy className="size-3.5" aria-hidden />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <span aria-live="polite" className={manual ? "block px-4 pt-3 text-xs" : "sr-only"}>
        {message}
      </span>
      <pre
        tabIndex={0}
        role="region"
        aria-label={label}
        data-language={language}
        className={cn(
          "focus-visible:ring-ring overflow-x-auto p-4 text-[13px] leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset",
          (numbered || shell) && "whitespace-pre-wrap [overflow-wrap:anywhere]",
        )}
      >
        <code
          ref={codeRef}
          className={cn("code-syntax text-foreground font-mono", numbered && "relative ms-8 block")}
        >
          <HighlightedCode source={source} language={language} numbered={numbered} />
        </code>
      </pre>
    </div>
  )
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-[0.85em]">
      {children}
    </code>
  )
}
