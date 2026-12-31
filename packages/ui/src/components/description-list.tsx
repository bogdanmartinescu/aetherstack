import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@aetherstack/utils"

const descriptionListVariants = cva("text-sm", {
  variants: {
    layout: {
      /** Label and value side by side, one pair per line. */
      horizontal:
        "divide-border divide-y [&>div]:grid [&>div]:gap-x-4 [&>div]:gap-y-1 [&>div]:py-3 sm:[&>div]:grid-cols-[minmax(8rem,1fr)_2fr]",
      /** Label above value. Use `columns` to place pairs next to each other. */
      stacked: "grid gap-x-6 gap-y-4 [&>div]:space-y-1",
    },
    columns: { 1: "", 2: "", 3: "" },
  },
  compoundVariants: [
    { layout: "stacked", columns: 2, className: "sm:grid-cols-2" },
    { layout: "stacked", columns: 3, className: "sm:grid-cols-2 lg:grid-cols-3" },
  ],
  defaultVariants: { layout: "horizontal", columns: 1 },
})

export interface DescriptionListProps
  extends React.HTMLAttributes<HTMLDListElement>, VariantProps<typeof descriptionListVariants> {}

const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(
  ({ className, layout, columns, ...props }, ref) => (
    <dl
      ref={ref}
      className={cn(descriptionListVariants({ layout, columns }), className)}
      {...props}
    />
  ),
)
DescriptionList.displayName = "DescriptionList"

export interface DescriptionItemProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> {
  label: React.ReactNode
  /** The value. A dash is shown when there is none. */
  children?: React.ReactNode
  /** Read by screen readers in place of the dash. */
  emptyLabel?: string
}

const DescriptionItem = React.forwardRef<HTMLDivElement, DescriptionItemProps>(
  ({ label, children, emptyLabel = "Not set", ...props }, ref) => {
    const isEmpty =
      children === undefined ||
      children === null ||
      children === "" ||
      typeof children === "boolean"
    return (
      <div ref={ref} {...props}>
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="text-foreground min-w-0 break-words font-medium">
          {isEmpty ? (
            <span className="text-muted-foreground font-normal">
              <span aria-hidden="true">–</span>
              <span className="sr-only">{emptyLabel}</span>
            </span>
          ) : (
            children
          )}
        </dd>
      </div>
    )
  },
)
DescriptionItem.displayName = "DescriptionItem"

export { DescriptionList, DescriptionItem, descriptionListVariants }
