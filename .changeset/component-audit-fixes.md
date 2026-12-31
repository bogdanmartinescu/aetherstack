---
"@aetherstack/tokens": patch
"@aetherstack/ui": minor
"@aetherstack/patterns": minor
"@aetherstack/blocks": minor
---

Fix the most serious problems from the component audit.

- Calendar arrows sit beside the month name, and the selected day stays filled on hover.
- `DatePicker` and `DateRangePicker` work without `value` and accept `defaultValue`. The range picker shows one month on phones.
- `TimeSlots` shows each time beside its circle.
- `DashboardShell`, `AgentWorkspace` and `TeamSettings` fit phone screens.
- Sliders, dropdowns, progress bars and close buttons have accessible names. `Slider` passes `aria-label` to its thumb, and `ModelSelector` accepts `aria-label`.
- Muted text is slightly darker, so it meets the 4.5:1 contrast ratio on muted backgrounds.
- `Dialog`, `AlertDialog` and `Sheet` return keyboard focus to the element that had it before they opened, also without a trigger.
