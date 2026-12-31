import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AIAssistantPanel,
  AIOnboarding,
  AISettings,
  AIUsageDashboard,
  AgentWorkspace,
  ChatLayout,
  ChatSidebar,
  CompareOutput,
  PromptLibraryPage,
} from "../index"

describe("AgentWorkspace", () => {
  it("opens the details of a step from the keyboard", async () => {
    const user = userEvent.setup()
    render(
      <AgentWorkspace
        steps={[
          { id: "1", toolName: "read_file", status: "done", args: { path: "a.md" }, result: "ok" },
          { id: "2", toolName: "write_file", status: "pending" },
        ]}
      />,
    )
    const step = screen.getByRole("button", { name: /read_file/ })
    expect(step).toHaveAttribute("aria-expanded", "false")
    await user.tab()
    expect(step).toHaveFocus()
    await user.keyboard("{Enter}")
    expect(step).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText(/"path": "a.md"/)).toBeInTheDocument()
    expect(screen.getByText('"ok"')).toBeInTheDocument()
    // Nothing to open.
    expect(screen.getByRole("button", { name: /write_file/ })).toBeDisabled()
  })

  it("shows progress only while it runs", () => {
    const steps = [
      { id: "1", toolName: "a", status: "done" as const },
      { id: "2", toolName: "b", status: "running" as const },
    ]
    const { rerender } = render(<AgentWorkspace task="Do it" steps={steps} isRunning />)
    expect(screen.getByRole("progressbar", { name: "Task progress" })).toHaveAttribute(
      "aria-valuenow",
      "50",
    )
    expect(screen.getByText("1 / 2 steps")).toBeInTheDocument()
    rerender(<AgentWorkspace task="Do it" steps={steps} />)
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument()
  })

  it("opens the reasoning and copies the output", async () => {
    const user = userEvent.setup()
    render(<AgentWorkspace reasoning="Reading first." output="All done." />)
    expect(screen.queryByText("Reading first.")).not.toBeInTheDocument()
    const reasoning = screen.getByRole("button", { name: "Reasoning", expanded: false })
    await user.click(reasoning)
    expect(reasoning).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("Reading first.")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Copy output" }))
    expect(await navigator.clipboard.readText()).toBe("All done.")
  })
})

describe("AIAssistantPanel", () => {
  it("is a named dialog that asks to close on Escape", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <AIAssistantPanel open onOpenChange={onOpenChange} title="Helper" footer="Footer">
        Hello
      </AIAssistantPanel>,
    )
    expect(screen.getByRole("dialog", { name: "Helper" })).toHaveTextContent("Footer")
    await user.keyboard("{Escape}")
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})

describe("AIOnboarding", () => {
  it("goes through the steps and back, then finishes", async () => {
    const user = userEvent.setup()
    const onComplete = vi.fn()
    render(
      <AIOnboarding
        steps={[
          { id: "a", title: "Key", content: "First content" },
          { id: "b", title: "Model", content: "Second content" },
        ]}
        onComplete={onComplete}
      />,
    )
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled()
    await user.click(screen.getByRole("button", { name: "Continue" }))
    expect(screen.getByText("Second content")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Back" }))
    expect(screen.getByText("First content")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Continue" }))
    expect(onComplete).not.toHaveBeenCalled()
    await user.click(screen.getByRole("button", { name: "Get started" }))
    expect(onComplete).toHaveBeenCalledTimes(1)
  })
})

describe("AISettings", () => {
  it("labels, hides and reveals the API key", async () => {
    const user = userEvent.setup()
    const onApiKeyChange = vi.fn()
    render(<AISettings apiKey="secret" onApiKeyChange={onApiKeyChange} />)
    const key = screen.getByLabelText("API Key")
    expect(key).toHaveAttribute("type", "password")
    await user.click(screen.getByRole("button", { name: "Show API key" }))
    expect(key).toHaveAttribute("type", "text")
    await user.click(screen.getByRole("button", { name: "Hide API key" }))
    expect(key).toHaveAttribute("type", "password")
    await user.type(key, "1")
    expect(onApiKeyChange).toHaveBeenCalledWith("secret1")
  })

  it("moves the sliders with the arrow keys and edits the prompt", async () => {
    const user = userEvent.setup()
    const onTemperatureChange = vi.fn()
    const onMaxTokensChange = vi.fn()
    const onSystemPromptChange = vi.fn()
    render(<AISettings {...{ onTemperatureChange, onMaxTokensChange, onSystemPromptChange }} />)
    screen.getByRole("slider", { name: "Temperature" }).focus()
    await user.keyboard("{ArrowRight}")
    expect(onTemperatureChange).toHaveBeenCalledWith(0.71)
    screen.getByRole("slider", { name: "Max tokens" }).focus()
    await user.keyboard("{ArrowLeft}")
    expect(onMaxTokensChange).toHaveBeenCalledWith(1792)
    await user.type(screen.getByRole("textbox", { name: "System Prompt" }), "B")
    expect(onSystemPromptChange).toHaveBeenCalledWith("B")
  })

  it("chooses a model", async () => {
    const user = userEvent.setup()
    const onModelChange = vi.fn()
    render(
      <AISettings
        models={[
          { id: "a", name: "One", provider: "P" },
          { id: "b", name: "Two", provider: "P" },
        ]}
        model="a"
        onModelChange={onModelChange}
      />,
    )
    screen.getByRole("combobox", { name: "Model" }).focus()
    await user.keyboard("{Enter}")
    await user.click(await screen.findByRole("option", { name: "P / Two" }))
    expect(onModelChange).toHaveBeenCalledWith("b")
  })
})

describe("AIUsageDashboard", () => {
  it.each([
    [999, "999"],
    [1000, "1.0K"],
    [999_949, "999.9K"],
    [999_999, "1.0M"],
    [2_500_000, "2.5M"],
  ])("writes %i as %s", (totalTokens, text) => {
    render(<AIUsageDashboard stats={{ totalRequests: 0, totalTokens, estimatedCost: 0.5 }} />)
    expect(screen.getByText(text)).toBeInTheDocument()
    expect(screen.getByText("$0.5000")).toBeInTheDocument()
  })

  it("puts the chart's numbers in its name", () => {
    render(
      <AIUsageDashboard
        requestsOverTime={[
          { date: "2026-01-01", requests: 4, tokens: 100 },
          { date: "2026-01-02", requests: 0, tokens: 0 },
        ]}
      />,
    )
    expect(
      screen.getByRole("img", { name: "Requests over time: 01-01 4, 01-02 0" }),
    ).toBeInTheDocument()
  })

  it("lists usage by model in a table", () => {
    render(<AIUsageDashboard tokensByModel={[{ model: "model-a", tokens: 1200, cost: 0.5 }]} />)
    expect(screen.getByRole("row", { name: "model-a 1.2K $0.5000" })).toBeInTheDocument()
  })
})

describe("ChatLayout", () => {
  function Example() {
    const [open, setOpen] = React.useState(false)
    return (
      <ChatLayout sidebar="Chats" header="Title" sidebarOpen={open} onSidebarToggle={setOpen}>
        Messages
      </ChatLayout>
    )
  }

  it("opens the sidebar on phones and closes it on Escape", async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole("button", { name: "Toggle sidebar" }))
    expect(await screen.findByRole("dialog", { name: "Navigation" })).toHaveTextContent("Chats")
    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
  })

  it("has no toggle without a sidebar, and one without a header", () => {
    const { rerender } = render(<ChatLayout header="Title">Messages</ChatLayout>)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
    rerender(<ChatLayout sidebar="Chats">Messages</ChatLayout>)
    expect(screen.getByRole("button", { name: "Toggle sidebar" })).toBeInTheDocument()
    expect(screen.getByRole("main")).toHaveTextContent("Messages")
  })
})

describe("ChatSidebar", () => {
  const conversations = [
    { id: "1", title: "Trip ideas", active: true },
    { id: "2", title: "Bug report" },
  ]

  async function choose(user: ReturnType<typeof userEvent.setup>, title: string, item: string) {
    screen.getByRole("button", { name: `More options for ${title}` }).focus()
    await user.keyboard("{Enter}")
    await user.click(await screen.findByRole("menuitem", { name: item }))
  }

  it("marks the open chat, opens another and filters by title", async () => {
    const user = userEvent.setup()
    const onConversationClick = vi.fn()
    render(<ChatSidebar {...{ conversations, onConversationClick }} />)
    expect(screen.getByRole("button", { name: "Trip ideas" })).toHaveAttribute(
      "aria-current",
      "true",
    )
    await user.click(screen.getByRole("button", { name: "Bug report" }))
    expect(onConversationClick).toHaveBeenCalledWith("2")
    await user.type(screen.getByRole("textbox", { name: "Search chats" }), "TRIP")
    expect(screen.queryByRole("button", { name: "Bug report" })).not.toBeInTheDocument()
  })

  it("renames from the menu, with the cursor in the field", async () => {
    const user = userEvent.setup()
    const onConversationRename = vi.fn()
    render(<ChatSidebar {...{ conversations, onConversationRename }} />)
    await choose(user, "Trip ideas", "Rename")
    const field = await screen.findByRole("textbox", { name: "Rename Trip ideas" })
    await waitFor(() => expect(field).toHaveFocus())
    await user.clear(field)
    await user.type(field, "  Holiday {Enter}")
    expect(onConversationRename).toHaveBeenCalledWith("1", "Holiday")
    expect(screen.queryByRole("textbox", { name: /^Rename/ })).not.toBeInTheDocument()
  })

  it("does not rename on Escape or to nothing", async () => {
    const user = userEvent.setup()
    const onConversationRename = vi.fn()
    render(<ChatSidebar {...{ conversations, onConversationRename }} />)
    await choose(user, "Trip ideas", "Rename")
    await user.type(await screen.findByRole("textbox", { name: /^Rename/ }), "x{Escape}")
    expect(screen.queryByRole("textbox", { name: /^Rename/ })).not.toBeInTheDocument()
    await choose(user, "Trip ideas", "Rename")
    await user.clear(await screen.findByRole("textbox", { name: /^Rename/ }))
    await user.click(screen.getByRole("button", { name: "Save" }))
    expect(onConversationRename).not.toHaveBeenCalled()
  })

  it("deletes from the menu", async () => {
    const user = userEvent.setup()
    const onConversationDelete = vi.fn()
    render(<ChatSidebar {...{ conversations, onConversationDelete }} />)
    await choose(user, "Bug report", "Delete")
    expect(onConversationDelete).toHaveBeenCalledWith("2")
  })
})

describe("CompareOutput", () => {
  it("uses one column for one answer and two for more", () => {
    const one = { model: "model-a", content: "Answer one", timestamp: "10:00" }
    const { container, rerender } = render(<CompareOutput outputs={[one]} />)
    expect(container.firstChild).not.toHaveClass("sm:grid-cols-2")
    expect(screen.getByText("10:00")).toBeInTheDocument()
    rerender(<CompareOutput outputs={[one, { model: "model-b", content: "Answer two" }]} />)
    expect(container.firstChild).toHaveClass("sm:grid-cols-2")
  })
})

describe("PromptLibraryPage", () => {
  const prompts = [
    { id: "1", title: "Summarise", content: "Summarise this", category: "Writing", tags: ["x"] },
    { id: "2", title: "Translate", content: "Translate this", category: "Language" },
  ]

  it("filters by category and by search", async () => {
    const user = userEvent.setup()
    render(<PromptLibraryPage prompts={prompts} />)
    const writing = screen.getByRole("button", { name: "Writing" })
    await user.click(writing)
    expect(writing).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false")
    expect(screen.queryByText("Translate")).not.toBeInTheDocument()
    await user.type(screen.getByRole("textbox", { name: "Search prompts" }), "translate")
    expect(screen.getByText("No prompts found")).toBeInTheDocument()
    await user.click(writing)
    expect(screen.getByText("Translate")).toBeInTheDocument()
  })

  it("inserts, copies and deletes the right prompt", async () => {
    const user = userEvent.setup()
    const onInsert = vi.fn()
    const onDelete = vi.fn()
    render(<PromptLibraryPage {...{ prompts, onInsert, onDelete }} />)
    await user.click(screen.getAllByRole("button", { name: "Insert" })[1] as HTMLElement)
    expect(onInsert).toHaveBeenCalledWith("Translate this")
    await user.click(screen.getByRole("button", { name: "Copy Summarise" }))
    expect(await navigator.clipboard.readText()).toBe("Summarise this")
    await user.click(screen.getByRole("button", { name: "Delete Translate" }))
    expect(onDelete).toHaveBeenCalledWith("2")
    expect(screen.queryByRole("button", { name: /Edit/ })).not.toBeInTheDocument()
  })

  it("creates a prompt once it has a title and a text", async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<PromptLibraryPage {...{ prompts, onSave }} />)
    await user.click(screen.getByRole("button", { name: "New prompt" }))
    const dialog = within(await screen.findByRole("dialog", { name: "New prompt" }))
    expect(dialog.getByRole("button", { name: "Save" })).toBeDisabled()
    await user.type(dialog.getByLabelText("Title"), "Plan")
    await user.type(dialog.getByLabelText("Prompt"), "Plan this")
    await user.click(dialog.getByRole("button", { name: "Save" }))
    expect(onSave).toHaveBeenCalledWith({
      title: "Plan",
      content: "Plan this",
      description: "",
      category: "",
      tags: [],
    })
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
  })

  it("says which prompt was edited", async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<PromptLibraryPage {...{ prompts, onSave }} />)
    await user.click(screen.getByRole("button", { name: "Edit Summarise" }))
    const dialog = within(await screen.findByRole("dialog", { name: "Edit prompt" }))
    const title = dialog.getByLabelText("Title")
    expect(title).toHaveValue("Summarise")
    await user.type(title, "!")
    await user.click(dialog.getByRole("button", { name: "Save" }))
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ id: "1", title: "Summarise!", tags: ["x"] }),
    )
  })
})
