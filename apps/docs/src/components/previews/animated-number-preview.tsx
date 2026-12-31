"use client"

import * as React from "react"
import { AnimatedNumber, Button } from "@aetherstack/ui"

export function AnimatedNumberPreview() {
  const [value, setValue] = React.useState(48210)
  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-3xl font-semibold">
        <AnimatedNumber
          value={value}
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        />
      </span>
      <Button variant="outline" size="sm" onClick={() => setValue((current) => current + 1350)}>
        Add a sale
      </Button>
    </div>
  )
}
