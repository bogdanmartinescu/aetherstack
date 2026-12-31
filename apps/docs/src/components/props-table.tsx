import { cn } from "@aetherstack/utils"

export interface PropDef {
  name: string
  type: string
  default?: string
  required?: boolean
  description: string
}

/**
 * Props reference. On phones each prop becomes a stacked entry, because four
 * columns do not fit; the explicit roles keep it a table for screen readers.
 */
export function PropsTable({ props }: { props: PropDef[] }) {
  return (
    <div className="border-border overflow-x-auto rounded-lg border">
      <table role="table" className="block w-full text-sm sm:table">
        <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
          <tr role="row" className="border-border bg-muted/50 border-b">
            {["Prop", "Type", "Default", "Description"].map((heading) => (
              <th
                key={heading}
                role="columnheader"
                className="text-foreground px-4 py-3 text-left font-semibold"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block sm:table-row-group">
          {props.map((prop, i) => (
            <tr
              key={prop.name}
              role="row"
              className={cn(
                "border-border block space-y-1.5 border-b p-4 last:border-0 sm:table-row sm:p-0",
                i % 2 === 0 ? "bg-background" : "bg-muted/20",
              )}
            >
              <td
                role="cell"
                className="text-foreground block font-mono text-xs font-medium sm:table-cell sm:px-4 sm:py-3"
              >
                {prop.name}
                {prop.required && (
                  <span className="text-destructive ml-1" title="Required">
                    *
                  </span>
                )}
              </td>
              <td
                role="cell"
                className="text-primary block break-words font-mono text-xs sm:table-cell sm:px-4 sm:py-3"
              >
                {prop.type}
              </td>
              <td
                role="cell"
                className={cn(
                  "text-muted-foreground font-mono text-xs sm:table-cell sm:px-4 sm:py-3",
                  prop.default ? "block" : "hidden",
                )}
              >
                {prop.default && <span className="font-sans sm:hidden">Default: </span>}
                {prop.default ?? "—"}
              </td>
              <td role="cell" className="text-muted-foreground block sm:table-cell sm:px-4 sm:py-3">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
