"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"
import { cn } from "@aetherstack/utils"

type AccordionVariant = "default" | "bordered" | "separated"

const ACCORDION_VARIANTS: Record<AccordionVariant, string> = {
  default: "",
  bordered: "border-border divide-border divide-y overflow-hidden rounded-lg border",
  separated: "space-y-2",
}

const ITEM_VARIANTS: Record<AccordionVariant, string> = {
  default: "border-border border-b",
  bordered: "",
  separated: "border-border bg-card rounded-lg border",
}

const AccordionVariantContext = React.createContext<AccordionVariant>("default")

export type AccordionProps = React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root> & {
  /** `bordered` puts the items in one box, `separated` gives each its own card. */
  variant?: AccordionVariant
}

const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ className, variant = "default", ...props }, ref) => (
  <AccordionVariantContext.Provider value={variant}>
    <AccordionPrimitive.Root
      ref={ref}
      className={cn(ACCORDION_VARIANTS[variant], className)}
      {...props}
    />
  </AccordionVariantContext.Provider>
))
Accordion.displayName = "Accordion"

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => {
  const variant = React.useContext(AccordionVariantContext)
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cn(ITEM_VARIANTS[variant], className)}
      {...props}
    />
  )
})
AccordionItem.displayName = "AccordionItem"

export interface AccordionTriggerProps extends React.ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Trigger
> {
  /** Side the arrow sits on. */
  iconPosition?: "start" | "end"
  /** Replaces the arrow. It turns half way round when the item opens. */
  icon?: React.ReactNode
  /** Heading level the question gets, so it fits the outline of your page. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, iconPosition = "end", icon, headingLevel = 3, ...props }, ref) => {
  const variant = React.useContext(AccordionVariantContext)
  const Heading = `h${headingLevel}` as const
  return (
    <AccordionPrimitive.Header asChild>
      <Heading className="flex">
        <AccordionPrimitive.Trigger
          ref={ref}
          className={cn(
            "group/trigger focus-visible:ring-ring flex flex-1 items-center gap-3 rounded-sm py-4 text-left text-sm font-medium transition-all hover:underline focus-visible:outline-none focus-visible:ring-2",
            "disabled:pointer-events-none disabled:opacity-50",
            iconPosition === "end" ? "justify-between" : "flex-row-reverse justify-end",
            variant !== "default" && "px-4 focus-visible:ring-inset",
            className,
          )}
          {...props}
        >
          {children}
          <span
            aria-hidden="true"
            className="text-muted-foreground shrink-0 transition-transform duration-200 group-data-[state=open]/trigger:rotate-180 motion-reduce:transition-none [&_svg]:size-4"
          >
            {icon ?? <ChevronDown />}
          </span>
        </AccordionPrimitive.Trigger>
      </Heading>
    </AccordionPrimitive.Header>
  )
})
AccordionTrigger.displayName = "AccordionTrigger"

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const variant = React.useContext(AccordionVariantContext)
  return (
    <AccordionPrimitive.Content
      ref={ref}
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm motion-reduce:animate-none"
      {...props}
    >
      <div className={cn("pb-4 pt-0", variant !== "default" && "px-4", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
})
AccordionContent.displayName = "AccordionContent"

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
