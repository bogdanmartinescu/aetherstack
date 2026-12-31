"use client"

import { DayPicker, labelGridcell, type DayPickerProps } from "react-day-picker"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { buttonVariants } from "./button"

export type CalendarProps = DayPickerProps

function Calendar({
  className,
  classNames,
  labels,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      labels={{
        // Keep the numeric day visible to speech input in read-only English grids.
        labelGridcell: (...args) => labelGridcell(...args).replace(/(\d+)(?:st|nd|rd|th)\b/g, "$1"),
        ...labels,
      }}
      className={cn("p-3 max-[359px]:px-1", className)}
      classNames={{
        months: "relative flex flex-col gap-4 sm:flex-row",
        month: "space-y-4",
        month_caption: "relative flex h-7 items-center justify-center",
        caption_label: "inline-flex items-center gap-1 text-sm font-medium",
        // With captionLayout="dropdown" an invisible native select sits on top of each label.
        dropdowns: "flex items-center gap-1",
        dropdown_root:
          "border-input bg-card has-[:focus-visible]:ring-ring relative inline-flex h-7 items-center rounded-md border px-2 shadow-sm has-[:focus-visible]:ring-2 [&_svg]:h-3.5 [&_svg]:w-3.5",
        dropdown:
          "bg-popover text-popover-foreground absolute inset-0 w-full cursor-pointer opacity-0",
        // The bar covers the caption, so only its buttons take clicks.
        nav: "pointer-events-none [&>button]:pointer-events-auto absolute inset-x-1 top-0 z-10 flex items-center justify-between",
        button_previous: cn(
          buttonVariants({ variant: "outline" }),
          "text-muted-foreground h-7 w-7 p-0 shadow-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        ),
        button_next: cn(
          buttonVariants({ variant: "outline" }),
          "text-muted-foreground h-7 w-7 p-0 shadow-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        ),
        month_grid: "w-full border-collapse space-y-1",
        weekdays: "flex",
        weekday: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        week: "flex w-full mt-2",
        week_number_header: "w-9",
        week_number: "text-muted-foreground w-9 text-center text-xs font-normal leading-9",
        day: "h-9 w-9 text-center leading-9 text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day_button: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100",
        ),
        range_end: "day-range-end",
        selected:
          "rounded-md bg-primary text-primary-foreground [&>button:not(:disabled):hover]:bg-transparent [&>button:not(:disabled):hover]:text-inherit",
        today: "rounded-md bg-accent text-accent-foreground",
        outside:
          "day-outside text-muted-foreground font-light aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        disabled: "text-muted-foreground line-through opacity-60",
        range_middle:
          "aria-selected:rounded-none aria-selected:bg-accent aria-selected:text-accent-foreground",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, ...rest }) =>
          orientation === "left" ? (
            <ChevronLeft className="h-4 w-4" {...rest} />
          ) : orientation === "down" ? (
            <ChevronDown className="h-4 w-4" {...rest} />
          ) : (
            <ChevronRight className="h-4 w-4" {...rest} />
          ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
