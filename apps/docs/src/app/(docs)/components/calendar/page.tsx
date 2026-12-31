"use client"

import { Calendar } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { CALENDAR_SOURCE } from "@/lib/registry-source"

// Keep the static HTML and the first browser render on the same local day.
const demoToday = new Date(2026, 4, 12)

export default function CalendarPage() {
  return (
    <ComponentPage
      name="Calendar"
      description="A fully styled date-picker calendar built on react-day-picker v9. Supports single, multiple, and range selection modes with full token styling — no extra CSS import required."
      features={[
        "Built on react-day-picker v9",
        "Single, multiple, and range selection modes",
        "Full token styling — uses design system colors, border-radius, and spacing",
        "No CSS import required — all styles applied via className props",
        "Outside days visible by default, easily hidden via showOutsideDays={false}",
        "Navigation arrows built with Lucide icons, styled to match Button variants",
      ]}
      preview={
        <div className="flex justify-center">
          <Calendar today={demoToday} />
        </div>
      }
      previewCode={`import { Calendar } from "@/components/ui/calendar"

export function CalendarDemo() {
  return <Calendar today={new Date(2026, 4, 12)} />
}`}
      cliInstall={`npx @aetherstack/cli add calendar`}
      manualInstallCode={CALENDAR_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install react-day-picker`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Single date selection",
          description: 'Controlled single-date picker using the mode="single" prop.',
          preview: (
            <div className="flex justify-center">
              <Calendar mode="single" today={demoToday} />
            </div>
          ),
          code: `"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"

export function SingleDatePicker() {
  const [date, setDate] = useState<Date | undefined>()

  return (
    <Calendar
      mode="single"
      today={new Date(2026, 4, 12)}
      selected={date}
      onSelect={setDate}
    />
  )
}`,
        },
        {
          title: "Date range selection",
          description: "Range mode highlights a start and end date along with all days in between.",
          preview: (
            <div className="flex justify-center">
              <Calendar mode="range" today={demoToday} />
            </div>
          ),
          code: `"use client"

import { useState } from "react"
import { DateRange } from "react-day-picker"
import { Calendar } from "@/components/ui/calendar"

export function DateRangePicker() {
  const [range, setRange] = useState<DateRange | undefined>()

  return (
    <Calendar
      mode="range"
      today={new Date(2026, 4, 12)}
      selected={range}
      onSelect={setRange}
    />
  )
}`,
        },
        {
          title: "Month and year lists",
          description: "Set startMonth and endMonth to limit the years. Good for birthdays.",
          preview: (
            <div className="w-fit rounded-lg border">
              <Calendar
                mode="single"
                captionLayout="dropdown"
                today={demoToday}
                defaultMonth={new Date(1994, 4)}
                startMonth={new Date(1940, 0)}
                endMonth={new Date(2026, 11)}
              />
            </div>
          ),
          code: `<div className="w-fit rounded-lg border">
  <Calendar
    mode="single"
    captionLayout="dropdown"
    today={new Date(2026, 4, 12)}
    defaultMonth={new Date(1994, 4)}
    startMonth={new Date(1940, 0)}
    endMonth={new Date(2026, 11)}
  />
</div>`,
        },
      ]}
      props={[
        {
          name: "mode",
          type: '"single" | "multiple" | "range" | "default"',
          default: '"default"',
          description:
            "Selection mode. Use 'single' for one date, 'multiple' for several, 'range' for a start–end span.",
        },
        {
          name: "selected",
          type: "Date | Date[] | DateRange | undefined",
          description: "The currently selected date(s). Type depends on the mode prop.",
        },
        {
          name: "onSelect",
          type: "(value: ...) => void",
          description:
            "Callback fired when the user selects a date. Receives the new selected value.",
        },
        {
          name: "showOutsideDays",
          type: "boolean",
          default: "true",
          description:
            "Whether to render days from the previous and next months in the current month grid.",
        },
        {
          name: "disabled",
          type: "Matcher | Matcher[]",
          description: "Dates or date matchers that should be disabled and non-interactive.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional class names applied to the root DayPicker element.",
        },
      ]}
      a11yNotes={[
        "Uses native button elements for day cells — fully keyboard navigable with arrow keys.",
        "Selected and disabled states are communicated via aria-selected and aria-disabled.",
        "Navigation buttons include visible focus rings and meet contrast requirements.",
        "Screen readers announce month/year via the caption element.",
      ]}
      radixSource="https://react-day-picker.js.org"
    />
  )
}
