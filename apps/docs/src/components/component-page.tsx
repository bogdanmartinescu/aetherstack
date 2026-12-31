import type { ReactNode } from "react"
import { DocTabs } from "./doc-tabs"
import { CodeBlock } from "./code-block"
import { InstallCommand } from "./landing/install-command"
import type { PropDef } from "./props-table"
import { PropsTable } from "./props-table"

export interface UsageExample {
  title: string
  description?: string
  preview: ReactNode
  code: string
}

export interface ComponentPageProps {
  name: string
  description: string
  radixSource?: string
  /** Short list of features */
  features?: string[]
  /** Component preview for the hero section */
  preview: ReactNode
  /** Code for the hero preview */
  previewCode: string
  /** Steps for CLI install */
  cliInstall: string
  /** Full source code of the component file (manual install) */
  manualInstallCode: string
  /** Additional manual steps */
  manualSteps?: { title: string; code: string; filename?: string }[]
  /** Usage examples */
  examples: UsageExample[]
  /** Props definitions */
  props: PropDef[]
  /** Additional prop groups (e.g. sub-components) */
  propGroups?: { title: string; props: PropDef[] }[]
  /** Accessibility notes */
  a11yNotes?: string[]
}

export function ComponentPage({
  name,
  description,
  radixSource,
  features,
  preview,
  previewCode,
  cliInstall,
  manualInstallCode,
  manualSteps,
  examples,
  props,
  propGroups,
  a11yNotes,
}: ComponentPageProps) {
  // The registry name is also the file name the CLI writes ("alert-dialog", not "Alert Dialog")
  const fileName = cliInstall.trim().split(/\s+/).at(-1) ?? name.toLowerCase()

  return (
    <div className="max-w-3xl">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="mb-10">
        <h1 className="text-foreground mb-3 text-4xl font-bold tracking-tight">{name}</h1>
        <p className="text-muted-foreground text-lg">{description}</p>
        {radixSource && (
          <p className="text-muted-foreground mt-2 text-sm">
            Built on{" "}
            <a
              href={radixSource}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              Radix UI
            </a>
            .
          </p>
        )}
        <InstallCommand command={cliInstall} className="mt-5 flex" />
      </div>

      {/* ── Top-level tabs: Preview | Installation ───────────────────── */}
      <DocTabs
        tabs={[
          {
            id: "preview",
            label: "Preview",
            content: (
              <div className="space-y-4">
                {/* Hero preview */}
                <div className="border-border bg-card overflow-hidden rounded-lg border">
                  <div className="bg-background/60 flex min-h-[180px] items-center justify-center overflow-x-auto p-4 [justify-content:safe_center] sm:p-8">
                    {preview}
                  </div>
                </div>

                {/* Hero code */}
                <CodeBlock code={previewCode} filename={`${fileName}.tsx`} />
              </div>
            ),
          },
          {
            id: "installation",
            label: "Installation",
            content: (
              <DocTabs
                tabs={[
                  {
                    id: "cli",
                    label: "CLI",
                    content: (
                      <div className="space-y-4">
                        <p className="text-muted-foreground text-sm">
                          Run the Aether UI CLI to add this component directly to your project. The
                          CLI copies the component source into your codebase — you own the code.
                        </p>
                        <CodeBlock code={cliInstall} filename="terminal" />
                      </div>
                    ),
                  },
                  {
                    id: "manual",
                    label: "Manual",
                    content: (
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-foreground mb-2 text-sm font-medium">
                            1. Copy the component source
                          </h3>
                          <p className="text-muted-foreground mb-3 text-sm">
                            Create{" "}
                            <code className="bg-muted rounded px-1 font-mono text-xs">
                              components/ui/{fileName}.tsx
                            </code>{" "}
                            in your project and paste the following:
                          </p>
                          <CodeBlock
                            code={manualInstallCode}
                            filename={`components/ui/${fileName}.tsx`}
                          />
                        </div>
                        {manualSteps?.map((step, i) => (
                          <div key={i}>
                            <h3 className="text-foreground mb-2 text-sm font-medium">
                              {i + 2}. {step.title}
                            </h3>
                            <CodeBlock code={step.code} filename={step.filename} />
                          </div>
                        ))}
                      </div>
                    ),
                  },
                ]}
              />
            ),
          },
        ]}
      />

      {/* ── Features ────────────────────────────────────────────────────── */}
      {features && features.length > 0 && (
        <section className="mt-14">
          <h2 className="text-foreground mb-4 text-2xl font-semibold tracking-tight">Features</h2>
          <ul className="space-y-2">
            {features.map((f) => (
              <li key={f} className="text-muted-foreground flex items-start gap-2 text-sm">
                <span className="text-primary shrink-0" aria-hidden="true">
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Usage examples ──────────────────────────────────────────────── */}
      {examples.length > 0 && (
        <section className="mt-14">
          <h2 className="text-foreground mb-6 text-2xl font-semibold tracking-tight">Usage</h2>
          <div className="space-y-10">
            {examples.map((ex) => (
              <div key={ex.title}>
                <h3 className="text-foreground mb-1 text-base font-semibold">{ex.title}</h3>
                {ex.description && (
                  <p className="text-muted-foreground mb-4 text-sm">{ex.description}</p>
                )}
                <DocTabs
                  tabs={[
                    {
                      id: "preview",
                      label: "Preview",
                      content: (
                        <div className="border-border bg-background flex flex-wrap items-center justify-center gap-3 overflow-x-auto rounded-lg border p-4 [justify-content:safe_center] sm:p-8">
                          {ex.preview}
                        </div>
                      ),
                    },
                    {
                      id: "code",
                      label: "Code",
                      content: <CodeBlock code={ex.code} />,
                    },
                  ]}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Props ────────────────────────────────────────────────────────── */}
      <section className="mt-14">
        <h2 className="text-foreground mb-6 text-2xl font-semibold tracking-tight">Props</h2>
        <PropsTable props={props} />
        {propGroups?.map((group) => (
          <div key={group.title} className="mt-8">
            <h3 className="text-foreground mb-4 text-base font-semibold">{group.title}</h3>
            <PropsTable props={group.props} />
          </div>
        ))}
        <p className="text-muted-foreground mt-3 text-xs">
          <span className="text-destructive">*</span> Required props
        </p>
      </section>

      {/* ── Accessibility ────────────────────────────────────────────────── */}
      {a11yNotes && a11yNotes.length > 0 && (
        <section className="mt-14">
          <h2 className="text-foreground mb-4 text-2xl font-semibold tracking-tight">
            Accessibility
          </h2>
          <ul className="space-y-2">
            {a11yNotes.map((note) => (
              <li key={note} className="text-muted-foreground flex items-start gap-2 text-sm">
                <span className="text-primary mt-0.5 shrink-0">→</span>
                {note}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
