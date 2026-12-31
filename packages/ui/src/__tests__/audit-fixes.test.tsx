import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { DatePicker } from "../components/date-picker"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
} from "../components/alert-dialog"
import { Dialog, DialogContent, DialogTitle } from "../components/dialog"
import { PasswordStrength } from "../components/password-strength"
import { Sheet, SheetContent, SheetTitle } from "../components/sheet"
import { Slider } from "../components/slider"
import { Toast, ToastClose, ToastProvider, ToastViewport } from "../components/toast"

const june10 = new Date(2024, 5, 10)

describe("DatePicker", () => {
  it("keeps the picked date when it is uncontrolled", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<DatePicker defaultValue={june10} onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: june10.toLocaleDateString() }))
    await user.click(screen.getByRole("button", { name: /June 12th, 2024/ }))

    const june12 = new Date(2024, 5, 12)
    expect(onValueChange).toHaveBeenCalledWith(june12)
    expect(screen.getByText(june12.toLocaleDateString())).toBeInTheDocument()
  })

  it("leaves the date to the parent when value is passed, even when it is empty", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<DatePicker value={undefined} onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: "Pick a date" }))
    await user.click(screen.getByRole("button", { name: / 12th, / }))

    expect(onValueChange).toHaveBeenCalledOnce()
    expect(screen.getByText("Pick a date")).toBeInTheDocument()
  })
})

describe("accessible names", () => {
  it("names the slider thumb", () => {
    render(<Slider aria-label="Volume" defaultValue={[50]} />)
    expect(screen.getByRole("slider", { name: "Volume" })).toBeInTheDocument()
  })

  it("names the toast close button", () => {
    render(
      <ToastProvider>
        <Toast open>
          <ToastClose />
        </Toast>
        <ToastViewport />
      </ToastProvider>,
    )
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument()
  })

  it("names the password strength meter", () => {
    render(<PasswordStrength password="abc" />)
    expect(screen.getByRole("meter", { name: "Password strength" })).toBeInTheDocument()
  })
})

describe("focus after closing an overlay that has no trigger", () => {
  const overlays = {
    Dialog: (open: boolean, setOpen: (open: boolean) => void) => (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Overlay</DialogTitle>
        </DialogContent>
      </Dialog>
    ),
    AlertDialog: (open: boolean, setOpen: (open: boolean) => void) => (
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent aria-describedby={undefined}>
          <AlertDialogTitle>Overlay</AlertDialogTitle>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    ),
    Sheet: (open: boolean, setOpen: (open: boolean) => void) => (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent aria-describedby={undefined}>
          <SheetTitle>Overlay</SheetTitle>
        </SheetContent>
      </Sheet>
    ),
  }

  it.each(Object.entries(overlays))("%s returns it to the opener", async (_name, overlay) => {
    const user = userEvent.setup()
    function Example() {
      const [open, setOpen] = React.useState(false)
      return (
        <>
          <button onClick={() => setOpen(true)}>Open</button>
          {overlay(open, setOpen)}
        </>
      )
    }
    render(<Example />)
    const opener = screen.getByRole("button", { name: "Open" })
    await user.click(opener)
    expect(await screen.findByText("Overlay")).toBeInTheDocument()
    expect(opener).not.toHaveFocus()
    await user.keyboard("{Escape}")
    await waitFor(() => expect(opener).toHaveFocus())
  })
})
