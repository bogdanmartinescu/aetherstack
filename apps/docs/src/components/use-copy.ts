"use client"

import { useEffect, useRef, useState } from "react"

/** Keep the text selectable when clipboard permissions are unavailable. */
export function useCopy(text: string) {
  const [status, setStatus] = useState<"idle" | "success" | "manual">("idle")
  const code = useRef<HTMLElement>(null)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current)
    },
    [],
  )
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      if (!code.current) return
      setStatus("success")
    } catch {
      if (!code.current) return
      window.getSelection()?.selectAllChildren(code.current)
      setStatus("manual")
    }
    if (timeout.current) clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setStatus("idle"), 4000)
  }
  const message =
    status === "success"
      ? "Copied to clipboard"
      : status === "manual"
        ? "Copy unavailable. Use your device’s Copy command."
        : ""
  return { code, copy, copied: status === "success", manual: status === "manual", message }
}
