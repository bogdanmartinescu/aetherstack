"use client"
import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { cn } from "@aetherstack/utils"

type TabsVariant = "default" | "underline" | "outline"
type TabsSize = "sm" | "default" | "lg"

const LIST_VARIANTS: Record<TabsVariant, string> = {
  default:
    "bg-muted inline-flex items-center justify-center rounded-lg p-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  underline:
    "border-border flex items-center gap-1 border-b data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-r",
  outline:
    "inline-flex items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
}

const LIST_HEIGHTS: Record<TabsSize, string> = {
  sm: "h-9 data-[orientation=vertical]:h-auto",
  default: "h-10 data-[orientation=vertical]:h-auto",
  lg: "h-12 data-[orientation=vertical]:h-auto",
}

const TRIGGER_VARIANTS: Record<TabsVariant, string> = {
  default:
    "rounded-md data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm",
  underline:
    "h-full border-transparent data-[state=active]:border-primary data-[state=active]:text-foreground data-[orientation=horizontal]:-mb-px data-[orientation=horizontal]:border-b-2 data-[orientation=vertical]:-mr-px data-[orientation=vertical]:border-r-2 data-[orientation=horizontal]:rounded-t-md data-[orientation=vertical]:rounded-l-md",
  outline:
    "rounded-md border border-transparent data-[state=active]:border-border data-[state=active]:bg-accent data-[state=active]:text-accent-foreground",
}

const TRIGGER_SIZES: Record<TabsSize, string> = {
  sm: "px-2.5 py-1 text-xs",
  default: "px-3 py-1.5 text-sm",
  lg: "px-4 py-2 text-base",
}

const TabsStyleContext = React.createContext<{ variant: TabsVariant; size: TabsSize }>({
  variant: "default",
  size: "default",
})

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Root
    ref={ref}
    className={cn("data-[orientation=vertical]:flex data-[orientation=vertical]:gap-6", className)}
    {...props}
  />
))
Tabs.displayName = "Tabs"

export interface TabsListProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
  /** `underline` suits page sections, `outline` suits filters and settings menus. */
  variant?: TabsVariant
  size?: TabsSize
  /** Shares the full width equally between the tabs. */
  fullWidth?: boolean
  /** Lets a long row scroll sideways instead of running off a small screen. */
  scrollable?: boolean
}

const TabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, TabsListProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      fullWidth = false,
      scrollable = false,
      ...props
    },
    ref,
  ) => {
    const style = React.useMemo(() => ({ variant, size }), [variant, size])
    return (
      <TabsStyleContext.Provider value={style}>
        <TabsPrimitive.List
          ref={ref}
          className={cn(
            "text-muted-foreground",
            LIST_VARIANTS[variant],
            LIST_HEIGHTS[size],
            fullWidth && "flex w-full [&>*]:flex-1",
            scrollable &&
              "max-w-full justify-start overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            className,
          )}
          {...props}
        />
      </TabsStyleContext.Provider>
    )
  },
)
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => {
  const { variant, size } = React.useContext(TabsStyleContext)
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "hover:text-foreground inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium",
        "data-[orientation=vertical]:justify-start",
        "ring-offset-background transition-all",
        "focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-2",
        // A ring outside the tab would be cut off by the list's edge or line.
        variant === "underline" ? "focus-visible:ring-inset" : "focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        TRIGGER_VARIANTS[variant],
        TRIGGER_SIZES[size],
        className,
      )}
      {...props}
    />
  )
})
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "ring-offset-background mt-2 data-[orientation=vertical]:mt-0 data-[orientation=vertical]:min-w-0 data-[orientation=vertical]:flex-1",
      "focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      className,
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
