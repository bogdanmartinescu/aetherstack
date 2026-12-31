"use client"

import * as React from "react"
import { BulkActionBar } from "@aetherstack/patterns"
import { Button, Checkbox, Label } from "@aetherstack/ui"

const FILES = ["Brand guide.pdf", "Q1 forecast.xlsx", "Team photo.jpg", "Contract.docx"]

export function BulkActionBarPreview() {
  const [selected, setSelected] = React.useState<string[]>(FILES.slice(0, 2))
  return (
    <div className="w-full max-w-lg space-y-4">
      <ul className="space-y-3">
        {FILES.map((file, index) => (
          <li key={file} className="flex items-center gap-3">
            <Checkbox
              id={`file-${index}`}
              checked={selected.includes(file)}
              onCheckedChange={(checked) =>
                setSelected(
                  checked === true ? [...selected, file] : selected.filter((f) => f !== file),
                )
              }
            />
            <Label htmlFor={`file-${index}`}>{file}</Label>
          </li>
        ))}
      </ul>
      <BulkActionBar
        selectedCount={selected.length}
        totalCount={FILES.length}
        onSelectAll={() => setSelected(FILES)}
        onClear={() => setSelected([])}
      >
        <Button variant="outline" size="xs">
          Download
        </Button>
        <Button variant="outline" size="xs">
          Move
        </Button>
      </BulkActionBar>
    </div>
  )
}
