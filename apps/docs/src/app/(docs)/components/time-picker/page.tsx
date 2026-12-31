"use client"

import { Label, TimePicker } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { TIME_PICKER_SOURCE } from "@/lib/registry-source"

export default function TimePickerPage() {
  return (
    <ComponentPage
      name="Time Picker"
      description="Type any time, or choose the hour and minute from a list. For a few fixed times, use Time Slots."
      features={[
        "Reads times such as 9:30 pm, 930p and 14",
        "12-hour and 24-hour clocks",
        "Earliest and latest time",
        "Value is always 24-hour HH:mm",
      ]}
      preview={
        <div className="w-48 space-y-2">
          <Label htmlFor="start">Start time</Label>
          <TimePicker id="start" defaultValue="09:30" />
        </div>
      }
      previewCode={`import { Label } from "@/components/ui/label"
import { TimePicker } from "@/components/ui/time-picker"

export function StartTime() {
  return (
    <>
      <Label htmlFor="start">Start time</Label>
      <TimePicker id="start" name="start" defaultValue="09:30" />
    </>
  )
}`}
      cliInstall="npx @aetherstack/cli add time-picker"
      manualInstallCode={TIME_PICKER_SOURCE}
      examples={[
        {
          title: "24-hour clock with limits",
          preview: (
            <TimePicker
              className="w-48"
              aria-label="Opening time"
              hourCycle={24}
              minuteStep={15}
              min="08:00"
              max="18:00"
              defaultValue="10:00"
            />
          ),
          code: `<TimePicker
  aria-label="Opening time"
  hourCycle={24}
  minuteStep={15}
  min="08:00"
  max="18:00"
  defaultValue="10:00"
/>`,
        },
      ]}
      props={[
        {
          name: "value / defaultValue",
          type: "string",
          default: '""',
          description: '24-hour "HH:mm", or an empty string.',
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          default: "—",
          description: "Called when a time is chosen or typing ends.",
        },
        {
          name: "min / max",
          type: "string",
          default: "—",
          description:
            'Earliest and latest time, as "HH:mm". Typed times outside them move to the nearest limit.',
        },
        {
          name: "minuteStep",
          type: "number",
          default: "5",
          description: "Minutes between choices in the list. Any minute can be typed.",
        },
        { name: "hourCycle", type: "12 | 24", default: "12", description: "Clock format." },
        {
          name: "labels",
          type: "Partial<TimePickerLabels>",
          default: "—",
          description: "Replaces the built-in English text.",
        },
        { name: "name", type: "string", default: "—", description: "Submits the 24-hour value." },
      ]}
      a11yNotes={[
        "The time can be typed without opening the list.",
        "Alt and the down arrow open the list from the field.",
        "Each list works with the arrow keys, Home and End, and Tab moves between lists.",
        "Text that is not a time restores the last value.",
      ]}
    />
  )
}
