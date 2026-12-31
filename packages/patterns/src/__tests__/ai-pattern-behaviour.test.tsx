import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AIErrorState,
  AIResponseCard,
  AISettingsPanel,
  ConversationThread,
  ModelSelector,
  PromptBuilder,
  PromptLibrary,
  ToolCallSequence,
  VoiceInput,
} from "../index"
import type { Turn } from "../components/ai/prompt-builder"
import { findA11yProblems } from "./axe"

describe("VoiceInput", () => {
  class FakeRecognition {
    static last: FakeRecognition
    onresult: ((event: unknown) => void) | null = null
    onerror: (() => void) | null = null
    onend: (() => void) | null = null
    start = vi.fn()
    stop = vi.fn()
    constructor() {
      FakeRecognition.last = this
    }
  }

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("passes on what was said, then stops", async () => {
    vi.stubGlobal("SpeechRecognition", FakeRecognition)
    const user = userEvent.setup()
    const onTranscript = vi.fn()
    render(<VoiceInput onTranscript={onTranscript} />)
    await user.tab()
    await user.keyboard("{Enter}")
    expect(screen.getByRole("button", { name: "Stop recording" })).toHaveFocus()
    expect(FakeRecognition.last.start).toHaveBeenCalledTimes(1)
    act(() => FakeRecognition.last.onresult?.({ results: [[{ transcript: "Hello" }]] }))
    expect(onTranscript).toHaveBeenCalledWith("Hello")
    expect(screen.getByRole("button", { name: "Start recording" })).toBeInTheDocument()
  })

  it("stops when asked, on an error, and when it is removed", async () => {
    vi.stubGlobal("SpeechRecognition", FakeRecognition)
    const user = userEvent.setup()
    const { unmount } = render(<VoiceInput />)
    await user.click(screen.getByRole("button", { name: "Start recording" }))
    await user.click(screen.getByRole("button", { name: "Stop recording" }))
    expect(FakeRecognition.last.stop).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole("button", { name: "Start recording" }))
    act(() => FakeRecognition.last.onerror?.())
    await user.click(screen.getByRole("button", { name: "Start recording" }))
    unmount()
    expect(FakeRecognition.last.stop).toHaveBeenCalledTimes(1)
  })

  it("tells the person, not the prompt, when the browser cannot do it", async () => {
    const user = userEvent.setup()
    const onTranscript = vi.fn()
    render(<VoiceInput onTranscript={onTranscript} />)
    await user.click(screen.getByRole("button"))
    expect(screen.getByRole("alert")).toHaveTextContent("not supported")
    expect(onTranscript).not.toHaveBeenCalled()
  })

  it("does not submit a form around it", async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <VoiceInput />
      </form>,
    )
    await user.click(screen.getByRole("button"))
    expect(onSubmit).not.toHaveBeenCalled()
  })
})

describe("ToolCallSequence", () => {
  it("opens a step's details from the keyboard", async () => {
    const user = userEvent.setup()
    render(
      <ToolCallSequence
        steps={[
          { id: "1", toolName: "read", status: "done", args: { path: "a.md" }, result: 0 },
          { id: "2", toolName: "wait", status: "pending" },
          { id: "3", toolName: "write", status: "error", result: "partial", error: "No access" },
        ]}
      />,
    )
    const read = screen.getByRole("button", { name: /read/ })
    expect(read).toHaveAttribute("aria-expanded", "false")
    await user.tab()
    await user.keyboard("{Enter}")
    expect(read).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText(/"path": "a.md"/)).toBeInTheDocument()
    expect(screen.getByText("Result").nextSibling).toHaveTextContent("0")
    await user.tab()
    expect(screen.getByRole("button", { name: /write/ })).toHaveFocus()
    await user.keyboard(" ")
    expect(screen.getByText("No access")).toBeInTheDocument()
    expect(screen.queryByText('"partial"')).not.toBeInTheDocument()
  })

  it("can open a step whose only detail is an empty result", async () => {
    const user = userEvent.setup()
    render(
      <ToolCallSequence steps={[{ id: "1", toolName: "count", status: "done", result: false }]} />,
    )
    await user.click(screen.getByRole("button"))
    expect(screen.getByText("false")).toBeInTheDocument()
  })
})

describe("ConversationThread", () => {
  it("is a log with sources, a thinking line and custom messages", () => {
    const messages = [
      { id: "1", role: "user" as const, content: "Hi", name: "Ana", timestamp: "10:00" },
      {
        id: "2",
        role: "assistant" as const,
        content: "Hello",
        isStreaming: true,
        sources: [{ title: "Guide", url: "https://example.com/guide" }],
      },
    ]
    const { rerender } = render(<ConversationThread messages={messages} isThinking />)
    const log = screen.getByRole("log", { name: "Conversation" })
    expect(log).toHaveTextContent("Thinking…")
    expect(screen.getByRole("link", { name: "Guide" })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    )
    rerender(<ConversationThread messages={messages} renderMessage={(msg) => <b>{msg.role}</b>} />)
    expect(log).toHaveTextContent(/^userassistant$/)
  })

  it("scrolls to the newest message", () => {
    const scroll = vi.spyOn(Element.prototype, "scrollIntoView")
    const { rerender } = render(<ConversationThread messages={[]} />)
    scroll.mockClear()
    rerender(<ConversationThread messages={[{ id: "1", role: "user", content: "Hi" }]} />)
    expect(scroll).toHaveBeenCalledWith({ behavior: "smooth", block: "nearest" })
    scroll.mockRestore()
  })
})

describe("ModelSelector", () => {
  it("groups models by provider and picks one from the keyboard", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <ModelSelector
        models={[
          { id: "a", name: "One", provider: "First" },
          { id: "b", name: "Two", provider: "Second", capabilities: ["vision"] },
        ]}
        value="a"
        onValueChange={onValueChange}
      />,
    )
    await user.tab()
    await user.keyboard("{Enter}")
    expect(await screen.findByRole("group", { name: "Second" })).toHaveTextContent("Twovision")
    expect(await findA11yProblems(screen.getByRole("listbox"))).toEqual([])
    await user.keyboard("{ArrowDown}{Enter}")
    expect(onValueChange).toHaveBeenCalledWith("b")
  })
})

describe("PromptBuilder", () => {
  function Example({ onChange }: { onChange: (turns: Turn[]) => void }) {
    const [turns, setTurns] = React.useState<Turn[]>([
      { role: "system", content: "Be brief" },
      { role: "user", content: "" },
    ])
    return (
      <PromptBuilder
        turns={turns}
        onTurnsChange={(next) => {
          setTurns(next)
          onChange(next)
        }}
      />
    )
  }

  it("edits, changes the role of and removes a turn", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Example onChange={onChange} />)
    await user.type(screen.getByRole("textbox", { name: "Message for turn 2" }), "Hi")
    expect(screen.getByText("2 chars")).toBeInTheDocument()
    screen.getByRole("combobox", { name: "Role for turn 2" }).focus()
    await user.keyboard("{Enter}")
    await user.click(await screen.findByRole("option", { name: "Assistant" }))
    expect(onChange).toHaveBeenLastCalledWith([
      { role: "system", content: "Be brief" },
      { role: "assistant", content: "Hi" },
    ])
    await user.click(screen.getByRole("button", { name: "Remove turn 1" }))
    expect(onChange).toHaveBeenLastCalledWith([{ role: "assistant", content: "Hi" }])
    expect(screen.queryByRole("button", { name: /Remove/ })).not.toBeInTheDocument()
  })
})

describe("PromptLibrary", () => {
  it("filters by category, and copies", async () => {
    const user = userEvent.setup()
    const onCopy = vi.fn()
    render(
      <PromptLibrary
        prompts={[
          { id: "1", title: "Plan", content: "Plan it", category: "Work" },
          { id: "2", title: "Cook", content: "Cook it", category: "Home" },
        ]}
        onCopy={onCopy}
      />,
    )
    const home = screen.getByRole("button", { name: "Home", pressed: false })
    await user.click(home)
    expect(home).toHaveAttribute("aria-pressed", "true")
    expect(screen.queryByText("Plan")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Copy" }))
    expect(onCopy).toHaveBeenCalledWith("Cook it")
    await user.click(screen.getByRole("button", { name: "All" }))
    expect(screen.getByText("Plan")).toBeInTheDocument()
  })
})

describe("AISettingsPanel", () => {
  it("says whether it is open and reports changes", async () => {
    const user = userEvent.setup()
    const onTemperatureChange = vi.fn()
    const onMaxTokensChange = vi.fn()
    const onSystemPromptChange = vi.fn()
    render(
      <AISettingsPanel {...{ onTemperatureChange, onMaxTokensChange, onSystemPromptChange }} />,
    )
    await user.click(screen.getByRole("button", { name: "Show model settings", expanded: false }))
    expect(
      screen.getByRole("button", { name: "Hide model settings", expanded: true }),
    ).toBeInTheDocument()
    screen.getByRole("slider", { name: "Temperature" }).focus()
    await user.keyboard("{ArrowLeft}")
    expect(onTemperatureChange).toHaveBeenCalledWith(0.69)
    screen.getByRole("slider", { name: "Max tokens" }).focus()
    await user.keyboard("{ArrowRight}")
    expect(onMaxTokensChange).toHaveBeenCalledWith(2304)
    await user.type(screen.getByRole("textbox", { name: "System prompt" }), "B")
    expect(onSystemPromptChange).toHaveBeenCalledWith("B")
    expect(await findA11yProblems()).toEqual([])
  })
})

describe("AIResponseCard", () => {
  it("copies the answer and remembers the rating", async () => {
    const user = userEvent.setup()
    const onCopy = vi.fn()
    const onThumbsUp = vi.fn()
    render(<AIResponseCard content="Answer" onCopy={onCopy} feedbackProps={{ onThumbsUp }} />)
    await user.click(screen.getByRole("button", { name: "Copy" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument()
    expect(await navigator.clipboard.readText()).toBe("Answer")
    expect(onCopy).toHaveBeenCalledTimes(1)
    await user.click(screen.getByRole("button", { name: "Thumbs up", pressed: false }))
    expect(onThumbsUp).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: "Thumbs up", pressed: true })).toBeEnabled()
    expect(screen.getByRole("button", { name: "Thumbs down" })).toBeDisabled()
  })
})

describe("AIErrorState", () => {
  it("is announced, with your message instead of the default", () => {
    render(<AIErrorState type="network" message="Offline since 10:00" />)
    expect(screen.getByRole("alert")).toHaveTextContent("Connection lostOffline since 10:00")
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })
})
