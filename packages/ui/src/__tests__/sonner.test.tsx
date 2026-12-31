import { act, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Toaster, toast } from "../components/sonner"

describe("Sonner Toaster", () => {
  it("paints toasts from the theme variables so they follow dark mode", async () => {
    render(<Toaster />)
    act(() => {
      toast("Saved")
    })
    const toaster = (await screen.findByText("Saved")).closest<HTMLElement>("[data-sonner-toaster]")
    expect(toaster?.style.getPropertyValue("--normal-bg")).toBe("hsl(var(--popover))")
    expect(toaster?.style.getPropertyValue("--normal-text")).toBe("hsl(var(--popover-foreground))")
  })
})
