"use client"

import { Autocomplete, Label } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { AUTOCOMPLETE_SOURCE } from "@/lib/registry-source"

const CITIES = [
  { value: "ams", label: "Amsterdam", description: "Netherlands" },
  { value: "ath", label: "Athens", description: "Greece" },
  { value: "bcn", label: "Barcelona", description: "Spain" },
  { value: "ber", label: "Berlin", description: "Germany" },
  { value: "buc", label: "Bucharest", description: "Romania" },
  { value: "bud", label: "Budapest", description: "Hungary" },
  { value: "cph", label: "Copenhagen", description: "Denmark" },
  { value: "lis", label: "Lisbon", description: "Portugal" },
  { value: "lon", label: "London", description: "United Kingdom" },
  { value: "par", label: "Paris", description: "France" },
]

// Stands in for a server request.
async function searchCities(query: string) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return CITIES.filter((city) => city.label.toLowerCase().includes(query.trim().toLowerCase()))
}

export default function AutocompletePage() {
  return (
    <ComponentPage
      name="Autocomplete"
      description="A text field that suggests values from your server while someone types. Any text is allowed. To require a choice from a list, use Combobox."
      features={[
        "Waits for typing to pause before loading",
        "Cancels outdated requests",
        "Loading, empty and error messages",
        "Any text is allowed",
      ]}
      preview={
        <div className="w-72 space-y-2">
          <Label htmlFor="city">City</Label>
          <Autocomplete id="city" placeholder="Try “b”" loadOptions={searchCities} />
        </div>
      }
      previewCode={`import { Autocomplete } from "@/components/ui/autocomplete"
import { Label } from "@/components/ui/label"

async function searchCities(query: string, signal: AbortSignal) {
  const response = await fetch(\`/api/cities?q=\${encodeURIComponent(query)}\`, { signal })
  if (!response.ok) throw new Error("Search failed")
  return response.json() // [{ value: "ber", label: "Berlin", description: "Germany" }]
}

export function CityField() {
  return (
    <>
      <Label htmlFor="city">City</Label>
      <Autocomplete id="city" name="city" loadOptions={searchCities} />
    </>
  )
}`}
      cliInstall="npx @aetherstack/cli add autocomplete"
      manualInstallCode={AUTOCOMPLETE_SOURCE}
      examples={[]}
      props={[
        {
          name: "loadOptions",
          type: "(query, signal) => Promise<AutocompleteOption[]> | AutocompleteOption[]",
          default: "—",
          description: "Returns suggestions. Pass the signal to fetch to cancel outdated requests.",
        },
        {
          name: "value / defaultValue",
          type: "string",
          default: '""',
          description: "The text in the field.",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          default: "—",
          description: "Called on every change to the text.",
        },
        {
          name: "onSelect",
          type: "(option) => void",
          default: "—",
          description: "Called when a suggestion is chosen.",
        },
        {
          name: "minLength",
          type: "number",
          default: "1",
          description: "Characters needed before suggestions load.",
        },
        {
          name: "debounceMs",
          type: "number",
          default: "250",
          description: "How long typing must pause, in milliseconds.",
        },
        {
          name: "renderOption",
          type: "(option) => ReactNode",
          default: "—",
          description: "Custom content for each suggestion.",
        },
        {
          name: "labels",
          type: "Partial<AutocompleteLabels>",
          default: "—",
          description: "Replaces the built-in English text.",
        },
      ]}
      a11yNotes={[
        "Follows the combobox pattern: focus stays in the field while the arrow keys move through suggestions.",
        "The number of suggestions, loading and errors are announced.",
        "Escape closes the list and keeps the text.",
      ]}
    />
  )
}
