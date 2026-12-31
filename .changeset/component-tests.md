---
"@aetherstack/ui": minor
"@aetherstack/patterns": minor
"@aetherstack/blocks": minor
---

Every component now has tests, and the problems they found are fixed.

New options:

- `KanbanBoard`: cards move with the arrow keys.
- `FileDropzone`: `onFilesRejected`. `accept`, `multiple` and `maxSize` now also apply to dropped files.
- `CommandPaletteDialog`: `title`.
- `AccountSettings`: `onChangeAvatar`. Without it the avatar button is not shown.
- Charts: `aria-label`, and arrow keys read out their values.

Fixes:

- `UptimeBar` calls `onSelect` on click, not only from the keyboard.
- `Carousel` leaves the arrow keys to fields and menus inside a slide, and uses up and down when vertical.
- `ResizableHandle` looks right between stacked panels.
- `DataTable` sorts numbers in text and empty cells sensibly, and returns to the last available page when the data shrinks.
- `PromptLibraryPage` passes the prompt's `id` to `onSave` when it was edited, so an edit no longer looks like a new prompt.
- `VoiceInput` says when the browser cannot listen, instead of typing made-up text.
- `AppHeader` and `MarketingNavbar` keep their actions within reach on phones.
- Screen readers get names, states and headings that were missing across tables, lists, menus and AI components.
