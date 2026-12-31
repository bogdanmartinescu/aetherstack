import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { render } from "@testing-library/react"
import { Input } from "@aetherstack/ui"
import * as patterns from "../index"
import { findA11yProblems } from "./axe"

declare global {
  interface ImportMeta {
    /** Filled in by Vite, which runs these tests. */
    glob(pattern: string): Record<string, unknown>
  }
}

const noop = () => undefined

/**
 * One filled-in example per pattern, keyed by its file name. A new pattern without an example
 * fails the coverage test below.
 */
const examples: Record<string, React.ReactElement> = {
  "activity-feed": (
    <patterns.ActivityFeed
      items={[
        { id: "1", user: "Ana Pop", action: "closed", target: "#12", timestamp: "2026-01-01" },
        { id: "2", action: "Backup finished", timestamp: new Date() },
      ]}
    />
  ),
  breadcrumb: <patterns.Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Team" }]} />,
  "bulk-action-bar": (
    <patterns.BulkActionBar selectedCount={2} totalCount={5} onClear={noop} onSelectAll={noop}>
      <button type="button">Archive</button>
    </patterns.BulkActionBar>
  ),
  "chat-message-list": (
    <patterns.ChatMessageList
      messages={[
        { id: "1", role: "user", content: "Hi", timestamp: "10:00" },
        { id: "2", role: "assistant", content: "Hello" },
      ]}
    />
  ),
  "color-picker": <patterns.ColorPicker value="#ff0000" onChange={noop} presets={["#ff0000"]} />,
  "command-palette": (
    <patterns.CommandPaletteDialog open onOpenChange={noop}>
      <patterns.CommandPaletteInput placeholder="Search" />
      <patterns.CommandPaletteList>
        <patterns.CommandPaletteEmpty>Nothing</patterns.CommandPaletteEmpty>
        <patterns.CommandGroup heading="Pages">
          <patterns.CommandItem>Home</patterns.CommandItem>
        </patterns.CommandGroup>
        <patterns.CommandPaletteSeparator />
      </patterns.CommandPaletteList>
    </patterns.CommandPaletteDialog>
  ),
  "confirm-dialog": <patterns.ConfirmDialog open title="Delete it?" onConfirm={noop} />,
  "data-grid": (
    <patterns.DataGrid
      label="Team members"
      columns={[{ id: "name", header: "Name", accessor: (row) => row.name, sortable: true }]}
      data={[
        { id: "1", name: "Ana" },
        { id: "2", name: "Bob" },
      ]}
      getRowId={(row) => row.id}
      selectable
      defaultSelectedIds={["1"]}
    />
  ),
  "filter-builder": (
    <patterns.FilterBuilder
      fields={[{ id: "name", label: "Name", type: "text" }]}
      value={{
        match: "all",
        conditions: [{ id: "1", field: "name", operator: "contains", value: "Ana" }],
      }}
      onValueChange={noop}
    />
  ),
  "data-table": (
    <patterns.DataTable
      columns={[
        { key: "name", header: "Name", sortable: true },
        { key: "role", header: "Role" },
      ]}
      data={[
        { name: "Ana", role: "Admin" },
        { name: "Bob", role: "Member" },
      ]}
      pageSize={1}
      searchable
    />
  ),
  "date-range-picker": <patterns.DateRangePicker />,
  "empty-state": (
    <patterns.EmptyState title="No files" action={<button type="button">Add</button>} />
  ),
  "error-state": <patterns.ErrorState />,
  "file-dropzone": <patterns.FileDropzone onFilesSelected={noop} accept=".pdf" maxSize={1024} />,
  "form-field": (
    <patterns.FormField name="email" error="Required" required>
      <patterns.FormLabel>Email</patterns.FormLabel>
      <patterns.FormControl>
        <Input type="email" />
      </patterns.FormControl>
      <patterns.FormDescription>Work address</patterns.FormDescription>
      <patterns.FormMessage />
    </patterns.FormField>
  ),
  "inline-edit": <patterns.InlineEdit value="Title" />,
  kanban: (
    <patterns.KanbanBoard
      columns={[
        { title: "To do", items: [{ id: "1", title: "Write", badge: "Docs" }], onDrop: noop },
        { title: "Done", items: [], onDrop: noop },
      ]}
    />
  ),
  "loading-state": (
    <>
      <patterns.LoadingState />
      <patterns.LoadingState variant="skeleton" />
    </>
  ),
  "metric-card": <patterns.MetricCard label="Users" value={12} change="+3%" trend="up" />,
  "multi-select": (
    <patterns.MultiSelect
      options={[
        { value: "a", label: "Apple" },
        { value: "b", label: "Banana" },
      ]}
      value={["a"]}
    />
  ),
  nav: (
    <patterns.SidebarNav>
      <patterns.NavGroup label="Main" collapsible>
        <patterns.NavItem label="Home" href="/" active badge={2} />
        <patterns.NavItem label="Old" href="/old" disabled />
      </patterns.NavGroup>
    </patterns.SidebarNav>
  ),
  "notification-bell": <patterns.NotificationBell count={3} />,
  "page-header": (
    <patterns.PageHeader
      title="Team"
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Team" }]}
    />
  ),
  "profile-dropdown": (
    <patterns.ProfileDropdown user={{ name: "Ana Pop", email: "ana@example.com" }} />
  ),
  "search-input": <patterns.SearchInput defaultValue="abc" />,
  "section-header": (
    <patterns.SettingsSection title="Profile" description="Public">
      Fields
    </patterns.SettingsSection>
  ),
  "sortable-list": (
    <patterns.SortableList
      items={[{ id: "1" }, { id: "2" }]}
      onReorder={noop}
      renderItem={(item) => item.id}
    />
  ),
  "stat-group": (
    <patterns.StatGroup>
      <patterns.StatItem label="Sales" value="$10" delta={-2} />
    </patterns.StatGroup>
  ),
  stepper: (
    <patterns.Stepper
      steps={[
        { id: "1", label: "Plan" },
        { id: "2", label: "Pay" },
      ]}
      currentStep={1}
    />
  ),
  "table-toolbar": (
    <patterns.TableToolbar
      filters={
        <patterns.FilterToolbar
          activeFilters={[{ id: "1", label: "Active", onRemove: noop }]}
          onClearAll={noop}
        />
      }
    />
  ),
  "theme-switcher": <patterns.ThemeSwitcher />,
  "timeline-feed": (
    <patterns.TimelineFeed items={[{ id: "1", title: "Ordered", timestamp: "Monday" }]} />
  ),
  "upload-progress": (
    <patterns.UploadProgress
      files={[
        { id: "1", name: "a.pdf", progress: 40, status: "uploading" },
        { id: "2", name: "b.pdf", progress: 100, status: "done" },
        { id: "3", name: "c.pdf", progress: 10, status: "error" },
      ]}
      onRemove={noop}
    />
  ),
  "ai/ai-error-state": <patterns.AIErrorState onRetry={noop} />,
  "ai/ai-response-card": (
    <patterns.AIResponseCard content="Hi" model="model-a" onRegenerate={noop} feedbackProps={{}} />
  ),
  "ai/ai-settings-panel": <patterns.AISettingsPanel />,
  "ai/conversation-starter": (
    <patterns.ConversationStarter suggestions={[{ label: "Plan", prompt: "Plan a trip" }]} />
  ),
  "ai/conversation-thread": (
    <patterns.ConversationThread
      messages={[
        { id: "1", role: "user", content: "Hi" },
        {
          id: "2",
          role: "assistant",
          content: "Hello",
          sources: [{ title: "Source", url: "https://example.com" }],
        },
      ]}
      isThinking
    />
  ),
  "ai/model-selector": (
    <patterns.ModelSelector models={[{ id: "a", name: "One", provider: "P" }]} value="a" />
  ),
  "ai/prompt-builder": (
    <patterns.PromptBuilder
      turns={[
        { role: "system", content: "Be brief" },
        { role: "user", content: "" },
      ]}
    />
  ),
  "ai/prompt-library": (
    <patterns.PromptLibrary
      prompts={[{ id: "1", title: "Plan", content: "Plan it", category: "Work", tags: ["x"] }]}
      onInsert={noop}
      onCopy={noop}
    />
  ),
  "ai/tool-call-sequence": (
    <patterns.ToolCallSequence
      steps={[
        { id: "1", toolName: "read", status: "done", result: "ok" },
        { id: "2", toolName: "write", status: "error", error: "No access" },
      ]}
    />
  ),
  "ai/voice-input": <patterns.VoiceInput />,
}

describe("every pattern", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("has an example here", () => {
    const files = Object.keys(import.meta.glob("../components/**/*.tsx"))
      .map((path) => path.replace("../components/", "").replace(".tsx", ""))
      .sort()
    expect(Object.keys(examples).sort()).toEqual(files)
  })

  it.each(Object.entries(examples))("%s has no accessibility problems", async (_name, example) => {
    const logged = vi.spyOn(console, "error").mockImplementation(noop)
    render(example)
    expect(await findA11yProblems()).toEqual([])
    // React and Radix report missing keys, titles and invalid markup here.
    expect(logged.mock.calls.map((call) => String(call[0]))).toEqual([])
  })
})
