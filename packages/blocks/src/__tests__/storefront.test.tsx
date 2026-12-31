import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import {
  AnnouncementBar,
  FeatureTabs,
  HowItWorks,
  OrderSummary,
  ProductCard,
  VariantPicker,
} from "../index"
describe("Storefront", () => {
  it("selects available variants by keyboard without submitting", async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    const submit = vi.fn()
    const { container } = render(
      <form onSubmit={submit}>
        <VariantPicker
          required
          name="size"
          label="Size"
          defaultValue="s"
          options={[
            { value: "s", label: "Small" },
            { value: "m", label: "Medium", disabled: true },
            { value: "l", label: "Large" },
          ]}
          onValueChange={change}
        />
      </form>,
    )
    await user.tab()
    expect(screen.getByRole("radio", { name: "Small" })).toHaveFocus()
    await user.keyboard("{ArrowRight}")
    expect(change).toHaveBeenCalledWith("l")
    expect(new FormData(container.querySelector("form")!).get("size")).toBe("l")
    expect(submit).not.toHaveBeenCalled()
  })
  it("keeps product actions separate and updates the total", async () => {
    const user = userEvent.setup()
    const add = vi.fn()
    const { rerender } = render(
      <ProductCard
        name="Notebook"
        href="/paper"
        price="$24"
        actions={<button onClick={add}>Add</button>}
      />,
    )
    expect(screen.getByRole("link", { name: "Notebook" })).toHaveAttribute("href", "/paper")
    await user.click(screen.getByRole("button", { name: "Add" }))
    expect(add).toHaveBeenCalledOnce()
    rerender(<OrderSummary total="$24" lines={[]} />)
    const region = screen.getByText("$24")
    expect(region).toHaveAttribute("aria-live", "polite")
    rerender(<OrderSummary total="$48" lines={[]} />)
    expect(region).toHaveTextContent("$48")
  })
  it("supports arrow navigation in feature demos", async () => {
    const user = userEvent.setup()
    render(
      <FeatureTabs
        label="Tools"
        features={[
          { id: "a", label: "A", content: "First" },
          { id: "b", label: "B", content: "Second" },
        ]}
      />,
    )
    await user.tab()
    await user.keyboard("{ArrowRight}")
    expect(await screen.findByText("Second")).toBeVisible()
    expect(screen.getByRole("tab", { name: "B" })).toHaveFocus()
  })
  it("omits empty sections and keeps the announcement link reachable", () => {
    render(
      <>
        <FeatureTabs label="Tools" features={[]} />
        <HowItWorks title="Tasks" steps={[]} />
        <AnnouncementBar action={{ label: "Learn more", href: "/docs" }}>Update</AnnouncementBar>
      </>,
    )
    expect(screen.queryByRole("tablist")).toBeNull()
    expect(screen.queryByText("Tasks")).toBeNull()
    expect(screen.getByRole("link", { name: "Learn more" })).toHaveAttribute("href", "/docs")
  })
})
