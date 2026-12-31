import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"
import type { VariantProps } from "class-variance-authority"
import { cn } from "@aetherstack/utils"
import { buttonVariants } from "./button"

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}
Pagination.displayName = "Pagination"

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      className={cn("flex flex-row flex-wrap items-center justify-center gap-1", className)}
      {...props}
    />
  ),
)
PaginationContent.displayName = "PaginationContent"

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(
  ({ className, ...props }, ref) => <li ref={ref} className={cn("", className)} {...props} />,
)
PaginationItem.displayName = "PaginationItem"

export type PaginationLinkProps = {
  isActive?: boolean
  /** Renders the link inert (e.g. "Previous" on the first page) while keeping its layout. */
  isDisabled?: boolean
  /** Renders your router's link instead, passed as the only child. */
  asChild?: boolean
} & Pick<VariantProps<typeof buttonVariants>, "size"> &
  React.ComponentProps<"a">

/**
 * With `href` this is a link. With only `onClick` it is a button, so lists that
 * change page without changing the address still work from the keyboard.
 */
function PaginationLink({
  className,
  isActive,
  isDisabled,
  asChild = false,
  size = "icon",
  href,
  onClick,
  ...props
}: PaginationLinkProps) {
  const classes = cn(
    buttonVariants({
      variant: isActive ? "outline" : "ghost",
      size,
    }),
    isDisabled && "pointer-events-none opacity-50",
    className,
  )

  if (!asChild && href === undefined && onClick !== undefined) {
    return (
      <button
        type="button"
        aria-current={isActive ? "page" : undefined}
        disabled={isDisabled}
        className={classes}
        {...(props as unknown as React.ComponentProps<"button">)}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>}
      />
    )
  }

  const Comp = asChild ? Slot : "a"
  return (
    <Comp
      aria-current={isActive ? "page" : undefined}
      // An anchor without an href is not a link to screen readers unless it says so.
      role={isDisabled ? "link" : undefined}
      aria-disabled={isDisabled || undefined}
      tabIndex={isDisabled ? -1 : undefined}
      {...(asChild ? {} : { href: isDisabled ? undefined : href })}
      onClick={
        isDisabled
          ? (event: React.MouseEvent<HTMLAnchorElement>) => event.preventDefault()
          : onClick
      }
      className={classes}
      {...props}
    />
  )
}
PaginationLink.displayName = "PaginationLink"

export type PaginationStepProps = Omit<PaginationLinkProps, "asChild"> & {
  /** Visible text, for other languages. */
  label?: string
  /** Shows only the arrow below the `sm` breakpoint. */
  compact?: boolean
}

function PaginationPrevious({
  className,
  label = "Previous",
  compact = false,
  ...props
}: PaginationStepProps) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1 pl-2.5", compact && "max-sm:px-2.5", className)}
      {...props}
    >
      <ChevronLeftIcon className="h-4 w-4 rtl:rotate-180" />
      <span className={cn(compact && "max-sm:hidden")}>{label}</span>
    </PaginationLink>
  )
}
PaginationPrevious.displayName = "PaginationPrevious"

function PaginationNext({
  className,
  label = "Next",
  compact = false,
  ...props
}: PaginationStepProps) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1 pr-2.5", compact && "max-sm:px-2.5", className)}
      {...props}
    >
      <span className={cn(compact && "max-sm:hidden")}>{label}</span>
      <ChevronRightIcon className="h-4 w-4 rtl:rotate-180" />
    </PaginationLink>
  )
}
PaginationNext.displayName = "PaginationNext"

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      className={cn("flex h-9 w-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontalIcon className="h-4 w-4 rtl:rotate-180" />
      <span className="sr-only">More pages</span>
    </span>
  )
}
PaginationEllipsis.displayName = "PaginationEllipsis"

/**
 * Page numbers to show, with `"ellipsis"` where pages are left out. The length
 * stays the same on every page, so the buttons do not move as people click.
 */
function getPaginationRange(options: {
  page: number
  pageCount: number
  /** Pages to show on each side of the current one. */
  siblings?: number
}): (number | "ellipsis")[] {
  const pageCount = Math.max(0, Math.floor(options.pageCount))
  const siblings = Math.max(0, Math.floor(options.siblings ?? 1))
  const page = Math.min(Math.max(1, Math.floor(options.page)), Math.max(1, pageCount))
  const sequence = (from: number, to: number) =>
    Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index)

  // First, last, current, its siblings and the two gaps.
  const slots = siblings * 2 + 5
  if (pageCount <= slots) return sequence(1, pageCount)

  const edge = slots - 2
  if (page <= siblings + 3) return [...sequence(1, edge), "ellipsis", pageCount]
  if (page >= pageCount - siblings - 2) {
    return [1, "ellipsis", ...sequence(pageCount - edge + 1, pageCount)]
  }
  return [1, "ellipsis", ...sequence(page - siblings, page + siblings), "ellipsis", pageCount]
}

export {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
}
