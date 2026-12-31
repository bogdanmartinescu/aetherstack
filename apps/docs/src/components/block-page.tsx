import type { ReactNode } from "react"
import { CodeBlock } from "./code-block"
import { InstallCommand } from "./landing/install-command"
import { PropsTable, type PropDef } from "./props-table"

export type BlockPropDef = PropDef

export interface BlockPageProps {
  name: string
  description: string
  category: string
  preview: ReactNode
  /** Scale factor for the preview (default 1 = full-size, 0.5 = 50% scaled) */
  previewScale?: number
  /** Fixed height for the preview container */
  previewHeight?: string
  importCode: string
  usageCode: string
  props: BlockPropDef[]
  a11yNotes?: string[]
  cliInstall?: string
}

export function BlockPage({
  name,
  description,
  category,
  preview,
  previewScale = 1,
  previewHeight = "420px",
  importCode,
  usageCode,
  props,
  a11yNotes,
  cliInstall,
}: BlockPageProps) {
  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="mb-10">
        <div className="mb-2 flex items-center gap-2">
          <span className="border-border text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs font-medium">
            {category}
          </span>
        </div>
        <h1 className="text-foreground mb-3 text-4xl font-bold tracking-tight">{name}</h1>
        <p className="text-muted-foreground text-lg">{description}</p>
        {cliInstall && <InstallCommand command={cliInstall} className="mt-5 flex" />}
      </div>

      {/* Preview */}
      <section className="mb-10">
        <div data-doc-preview className="border-border overflow-hidden rounded-lg border">
          <div className="bg-muted/20 relative overflow-hidden" style={{ height: previewHeight }}>
            {previewScale !== 1 ? (
              <div
                className="absolute left-0 top-0 origin-top-left"
                style={{
                  width: `${100 / previewScale}%`,
                  height: `${100 / previewScale}%`,
                  transform: `scale(${previewScale})`,
                }}
              >
                {preview}
              </div>
            ) : (
              <div className="h-full w-full overflow-auto">{preview}</div>
            )}
          </div>
        </div>
      </section>

      {/* Import */}
      <section className="mb-10">
        <h2 className="text-foreground mb-4 text-2xl font-semibold tracking-tight">Import</h2>
        <CodeBlock code={importCode} filename="import.tsx" />
      </section>

      {/* Usage */}
      <section className="mb-10">
        <h2 className="text-foreground mb-4 text-2xl font-semibold tracking-tight">Usage</h2>
        <CodeBlock code={usageCode} filename={`${name.toLowerCase().replace(/\s/g, "-")}.tsx`} />
      </section>

      {/* Props */}
      <section className="mb-10">
        <h2 className="text-foreground mb-4 text-2xl font-semibold tracking-tight">Props</h2>
        <PropsTable props={props} />
        <p className="text-muted-foreground mt-2 text-xs">
          <span className="text-destructive">*</span> Required
        </p>
      </section>

      {/* A11y */}
      {a11yNotes && a11yNotes.length > 0 && (
        <section>
          <h2 className="text-foreground mb-4 text-2xl font-semibold tracking-tight">
            Accessibility
          </h2>
          <ul className="space-y-2">
            {a11yNotes.map((n) => (
              <li key={n} className="text-muted-foreground flex items-start gap-2 text-sm">
                <span className="text-primary mt-0.5 shrink-0">→</span>
                {n}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
