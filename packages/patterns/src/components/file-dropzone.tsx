"use client"

import * as React from "react"
import { cn } from "@aetherstack/utils"

// ── Types ─────────────────────────────────────────────────────────────────────

export interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void
  /** Files that are too large, of the wrong type, or more than one when `multiple` is off. */
  onFilesRejected?: (files: File[]) => void
  accept?: string
  multiple?: boolean
  maxSize?: number
  className?: string
  disabled?: boolean
  children?: React.ReactNode
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** The browser applies `accept` to its file dialog only, so dropped files need the same check. */
function matchesAccept(file: File, accept: string | undefined): boolean {
  const patterns = (accept ?? "")
    .split(",")
    .map((pattern) => pattern.trim().toLowerCase())
    .filter(Boolean)
  if (patterns.length === 0) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return patterns.some((pattern) => {
    if (pattern.startsWith(".")) return name.endsWith(pattern)
    if (pattern === "*/*") return true
    if (pattern.endsWith("/*")) return type.startsWith(pattern.slice(0, -1))
    return type === pattern
  })
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Number((bytes / 1024).toFixed(1))} KB`
  return `${Number((bytes / 1024 / 1024).toFixed(1))} MB`
}

// ── FileDropzone ──────────────────────────────────────────────────────────────

export function FileDropzone({
  onFilesSelected,
  onFilesRejected,
  accept,
  multiple = false,
  maxSize,
  className,
  disabled = false,
  children,
}: FileDropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = React.useState(false)
  const dragCounterRef = React.useRef(0)

  function selectFiles(fileList: FileList) {
    const accepted: File[] = []
    const rejected: File[] = []
    for (const file of Array.from(fileList)) {
      const fits = !maxSize || file.size <= maxSize
      const hasRoom = multiple || accepted.length === 0
      const list = fits && hasRoom && matchesAccept(file, accept) ? accepted : rejected
      list.push(file)
    }
    if (accepted.length > 0) onFilesSelected(accepted)
    if (rejected.length > 0) onFilesRejected?.(rejected)
  }

  function handleDragEnter(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current += 1
    if (!disabled) setIsDragging(true)
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current -= 1
    if (dragCounterRef.current === 0) setIsDragging(false)
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current = 0
    setIsDragging(false)
    if (disabled) return
    const { files } = e.dataTransfer
    if (files.length > 0) selectFiles(files)
  }

  function handleClick() {
    if (!disabled) inputRef.current?.click()
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    // Keys pressed on something inside, such as a link passed as children, are not for us.
    if (e.target !== e.currentTarget) return
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleClick()
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { files } = e.target
    if (files && files.length > 0) selectFiles(files)
    // Reset input so same file can be selected again
    e.target.value = ""
  }

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={cn(
        "border-input/70 bg-muted/30 relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
        isDragging && "border-primary bg-primary/5",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "hover:border-primary/50 hover:bg-muted/50 cursor-pointer",
        className,
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleInputChange}
        onClick={(e) => e.stopPropagation()}
        hidden
      />

      {/* Upload icon */}
      <div className="bg-muted text-muted-foreground flex h-12 w-12 items-center justify-center rounded-full">
        <svg
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </div>

      <div className="space-y-1">
        <p className="text-foreground text-sm font-medium">Drag files here or click to browse</p>
        {maxSize && (
          <p className="text-muted-foreground text-xs">Max file size: {formatSize(maxSize)}</p>
        )}
        {accept && <p className="text-muted-foreground text-xs">Accepted: {accept}</p>}
      </div>

      {children}
    </div>
  )
}
