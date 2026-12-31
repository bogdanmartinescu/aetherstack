import { Input, Label, Button } from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { INPUT_SOURCE } from "@/lib/registry-source"

export default function InputPage() {
  return (
    <ComponentPage
      name="Input"
      description="A single-line text input. Supports all HTML input types (text, email, password, number, file, etc.) and forwards all standard input attributes."
      features={[
        "Supports all HTML input types",
        "Consistent focus ring using the --ring token",
        "Placeholder, disabled, and file input states",
        "Full width by default — constrain with a wrapper",
        "Forwards ref",
      ]}
      preview={
        <div className="w-72 space-y-2">
          <Label htmlFor="email-preview">Email address</Label>
          <Input id="email-preview" type="email" placeholder="you@example.com" />
        </div>
      }
      previewCode={`import { Input, Label } from "@/components/ui/input"

export function InputDemo() {
  return (
    <div className="w-72 space-y-2">
      <Label htmlFor="email">Email address</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  )
}`}
      cliInstall={`npx @aetherstack/cli add input`}
      manualInstallCode={INPUT_SOURCE}
      examples={[
        {
          title: "With label",
          description: "Always pair an Input with a Label for accessibility.",
          preview: (
            <div className="w-72 space-y-2">
              <Label htmlFor="ex-name">Full name</Label>
              <Input id="ex-name" placeholder="Jane Smith" />
            </div>
          ),
          code: `<div className="space-y-2">
  <Label htmlFor="name">Full name</Label>
  <Input id="name" placeholder="Jane Smith" />
</div>`,
        },
        {
          title: "Input types",
          description: "Any HTML input type is supported via the type prop.",
          preview: (
            <div className="w-72 space-y-3">
              <Input type="text" placeholder="Text input" />
              <Input type="email" placeholder="Email input" />
              <Input type="password" placeholder="Password input" />
              <Input type="number" placeholder="Number input" />
              <Input type="search" placeholder="Search…" />
            </div>
          ),
          code: `<Input type="text" placeholder="Text" />
<Input type="email" placeholder="Email" />
<Input type="password" placeholder="Password" />
<Input type="number" placeholder="Number" />
<Input type="search" placeholder="Search…" />`,
        },
        {
          title: "Disabled",
          description: "Disabled inputs prevent interaction and are visually dimmed.",
          preview: (
            <div className="w-72 space-y-2">
              <Label htmlFor="dis-input">API key</Label>
              <Input id="dis-input" value="sk-••••••••••••••••" disabled readOnly />
            </div>
          ),
          code: `<Input value="sk-••••••••••••••••" disabled readOnly />`,
        },
        {
          title: "File input",
          description: "File inputs are styled consistently with a custom file selector.",
          preview: (
            <div className="w-72 space-y-2">
              <Label htmlFor="file-input">Upload file</Label>
              <Input id="file-input" type="file" />
            </div>
          ),
          code: `<div className="space-y-2">
  <Label htmlFor="file">Upload file</Label>
  <Input id="file" type="file" />
</div>`,
        },
        {
          title: "With inline button",
          description: "Pair with a Button for search or submit patterns.",
          preview: (
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input type="email" placeholder="Enter your email" />
              <Button type="submit">Subscribe</Button>
            </div>
          ),
          code: `<div className="flex items-center space-x-2">
  <Input type="email" placeholder="Enter your email" />
  <Button type="submit">Subscribe</Button>
</div>`,
        },
        {
          title: "Sizes",
          description:
            "Match the button sizes with fieldSize. The native size attribute still works.",
          preview: (
            <div className="grid w-full max-w-sm gap-3">
              <Input aria-label="Small" fieldSize="sm" placeholder="Small" />
              <Input aria-label="Default" placeholder="Default" />
              <Input aria-label="Large" fieldSize="lg" placeholder="Large" />
            </div>
          ),
          code: `<div className="grid w-full max-w-sm gap-3">
  <Input aria-label="Small" fieldSize="sm" placeholder="Small" />
  <Input aria-label="Default" placeholder="Default" />
  <Input aria-label="Large" fieldSize="lg" placeholder="Large" />
</div>`,
        },
        {
          title: "Read-only and invalid",
          description:
            "Read-only fields stay readable and focusable. aria-invalid turns the border and focus ring red.",
          preview: (
            <div className="grid w-full max-w-sm gap-3">
              <Input aria-label="Invoice number" readOnly value="INV-2041" />
              <Input aria-label="Email" aria-invalid defaultValue="name@" />
            </div>
          ),
          code: `<div className="grid w-full max-w-sm gap-3">
  <Input aria-label="Invoice number" readOnly value="INV-2041" />
  <Input aria-label="Email" aria-invalid defaultValue="name@" />
</div>`,
        },
      ]}
      props={[
        {
          name: "fieldSize",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "36, 40 or 44px tall, matching Button and SelectTrigger.",
        },

        {
          name: "type",
          type: "string",
          default: '"text"',
          description: "HTML input type (text, email, password, number, file, etc.).",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Placeholder text shown when the input is empty.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the input — prevents interaction and applies reduced opacity.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional class names merged onto the input element.",
        },
        {
          name: "...props",
          type: "React.InputHTMLAttributes<HTMLInputElement>",
          description:
            "All standard HTML input attributes (onChange, value, defaultValue, name, required, etc.).",
        },
      ]}
      a11yNotes={[
        "Always associate an Input with a Label using matching id and htmlFor attributes.",
        "For form validation, use aria-describedby to link the input to its error message.",
        "Use aria-invalid='true' when a field has an error.",
        "Never rely on placeholder text alone to label a field — placeholders disappear when typing.",
      ]}
    />
  )
}
