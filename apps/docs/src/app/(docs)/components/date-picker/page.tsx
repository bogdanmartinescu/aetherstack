"use client"

import { DatePicker } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { DATE_PICKER_SOURCE } from "@/lib/registry-source"

const MANUAL_SOURCE = DATE_PICKER_SOURCE

export default function DatePickerPage() {
  return (
    <ComponentPage
      name="Date Picker"
      description="A date selection field that composes Calendar and Popover with a formatted display trigger. Supports controlled and uncontrolled modes with clear selection support."
      features={[
        "Controlled and uncontrolled modes",
        "Formats selected date via toLocaleDateString()",
        "Opens Calendar in a Popover on click",
        "Clear selection support",
      ]}
      preview={<DatePicker placeholder="Pick a date" />}
      previewCode={`"use client"

import { DatePicker } from "@/components/ui/date-picker"

export function DatePickerDemo() {
  return <DatePicker placeholder="Pick a date" />
}`}
      cliInstall={`npx @aetherstack/cli add date-picker`}
      manualInstallCode={MANUAL_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install @radix-ui/react-popover lucide-react`,
          filename: "terminal",
        },
        {
          title: "Ensure Calendar and Popover are installed",
          code: `npx @aetherstack/cli add calendar popover`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Uncontrolled",
          description: "Basic usage without external state management.",
          preview: <DatePicker placeholder="Pick a date" />,
          code: `<DatePicker placeholder="Pick a date" />`,
        },
        {
          title: "Disabled",
          description: "Use disabled to prevent interaction.",
          preview: <DatePicker placeholder="Not available" disabled />,
          code: `<DatePicker placeholder="Not available" disabled />`,
        },
        {
          title: "Limits, month lists and clearing",
          description: "People can only pick a weekday between the two dates.",
          preview: (
            <div className="w-full max-w-sm">
              <DatePicker
                aria-label="Delivery date"
                defaultValue={new Date(2026, 5, 10)}
                minDate={new Date(2026, 0, 1)}
                maxDate={new Date(2027, 11, 31)}
                isDateDisabled={(date) => date.getDay() === 0 || date.getDay() === 6}
                captionLayout="dropdown"
                clearable
              />
            </div>
          ),
          code: `<DatePicker
  aria-label="Delivery date"
  defaultValue={new Date(2026, 5, 10)}
  minDate={new Date(2026, 0, 1)}
  maxDate={new Date(2027, 11, 31)}
  isDateDisabled={(date) => date.getDay() === 0 || date.getDay() === 6}
  captionLayout="dropdown"
  clearable
/>`,
        },
      ]}
      props={[
        {
          name: "minDate / maxDate",
          type: "Date",
          description: "First and last date that can be picked.",
        },
        {
          name: "isDateDisabled",
          type: "(date: Date) => boolean",
          description: "Returns true for a date that cannot be picked, such as a holiday.",
        },
        {
          name: "clearable",
          type: "boolean",
          default: "false",
          description: "Shows a button that removes the date.",
        },
        {
          name: "closeOnSelect",
          type: "boolean",
          default: "true",
          description: "Closes the calendar once a date is picked.",
        },
        {
          name: "captionLayout",
          type: '"label" | "dropdown" | "dropdown-months" | "dropdown-years"',
          default: '"label"',
          description: "Lets people pick the month and year from lists.",
        },
        {
          name: "formatDate",
          type: "(date: Date) => string",
          default: "toLocaleDateString()",
          description: "Text shown for the selected date.",
        },
        {
          name: "name",
          type: "string",
          description: "Name for forms. The date is sent as YYYY-MM-DD.",
        },

        {
          name: "value",
          type: "Date | undefined",
          description: "Controlled selected date value. Leave it out for an uncontrolled picker.",
        },
        {
          name: "defaultValue",
          type: "Date",
          description: "Date selected at first when the picker is uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(date: Date | undefined) => void",
          description: "Callback fired when the user selects or clears a date.",
        },
        {
          name: "placeholder",
          type: "string",
          default: '"Pick a date"',
          description: "Text shown in the trigger when no date is selected.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the trigger button and prevents calendar from opening.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional Tailwind classes on the trigger button.",
        },
      ]}
      a11yNotes={[
        "The trigger is a Button — it receives focus and is keyboard activatable via Enter or Space.",
        "The Calendar inside the Popover uses Radix UI Calendar keyboard navigation (arrow keys, Tab).",
        "The Popover closes on Escape key press, returning focus to the trigger.",
        "Pair with a Label component using htmlFor to associate the label with the trigger button id.",
      ]}
    />
  )
}
