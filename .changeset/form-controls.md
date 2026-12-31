---
"@aetherstack/ui": minor
---

Form controls gain the options that were missing. Existing props keep working.

- `Slider` draws one thumb per value, so ranges work. New: `showValue`, `formatValue`, `marks`, `thumbLabels` and a vertical orientation.
- `DatePicker`: `minDate`, `maxDate`, `isDateDisabled`, `clearable`, `captionLayout`, `formatDate`, and `name` for forms. The calendar now closes once a date is picked; pass `closeOnSelect={false}` to keep it open.
- `Calendar` styles the month and year lists of `captionLayout="dropdown"`.
- Sizes for `Input` and `Textarea` (`fieldSize`), and for `SelectTrigger`, `Checkbox`, `RadioGroupItem`, `Switch`, `SegmentedControl` and `InputOTPSlot` (`size`).
- `Button`: `loadingText`. A disabled link (`asChild`) leaves the tab order and is announced as disabled.
- `ButtonGroupText`, `ButtonGroupSeparator`, `ComboboxLoading` and `ComboboxSeparator` are new. `ComboboxContent` takes `commandProps`, for example to let a server do the search.
- `Textarea`: `autoResize`. `Label`: `required`. `SelectItem`: `description`. `ToggleGroup`: `joined` and vertical layout. `Toggle`: `solid` variant and icon sizes.
- `Tag`: colors, `icon` and `disabled`. `TagGroup`: `defaultValue` and disabled items.
- `PasswordField` takes every `Input` prop, a ref, `description` and `error`.
- `PasswordStrength` generates passwords with the browser's secure random source instead of `Math.random`, and hides its button when `onPasswordChange` is missing.
- Fields use 16px text on touch screens, so iOS no longer zooms in when one is focused.
