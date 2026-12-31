"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { PanelLeftIcon } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Button } from "./button"
import { Separator } from "./separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./sheet"

interface SidebarContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  toggle: () => void
  /** True on a small screen when the sidebar opens over the page there. */
  isMobile: boolean
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
}

const SidebarFullContext = React.createContext(false)

function useMediaQuery(query: string | null) {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      if (query === null || typeof window.matchMedia !== "function") return () => {}
      const media = window.matchMedia(query)
      media.addEventListener("change", onChange)
      return () => media.removeEventListener("change", onChange)
    },
    [query],
  )
  return React.useSyncExternalStore(
    subscribe,
    () =>
      query !== null && typeof window.matchMedia === "function" && window.matchMedia(query).matches,
    () => false,
  )
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a <SidebarProvider />")
  }
  return context
}

interface SidebarProviderProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /**
   * Below this width in pixels, `Sidebar` leaves the page and `SidebarTrigger`
   * opens it in a sheet. Tailwind's `md` is 768.
   */
  mobileBreakpoint?: number
  /** Letter that toggles the sidebar together with Ctrl or Cmd, such as `b`. */
  shortcut?: string
}

const SidebarProvider = React.forwardRef<HTMLDivElement, SidebarProviderProps>(
  (
    {
      defaultOpen = true,
      open: openProp,
      onOpenChange,
      mobileBreakpoint,
      shortcut,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
    const open = openProp ?? internalOpen

    const setOpen = React.useCallback(
      (value: boolean) => {
        setInternalOpen(value)
        onOpenChange?.(value)
      },
      [onOpenChange],
    )

    const [openMobile, setOpenMobile] = React.useState(false)
    const isMobile = useMediaQuery(
      mobileBreakpoint === undefined ? null : `(max-width: ${mobileBreakpoint - 0.02}px)`,
    )

    const toggle = React.useCallback(() => {
      if (isMobile) setOpenMobile((value) => !value)
      else setOpen(!open)
    }, [isMobile, open, setOpen])

    React.useEffect(() => {
      if (!shortcut) return
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key.toLowerCase() !== shortcut.toLowerCase()) return
        if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return
        event.preventDefault()
        toggle()
      }
      window.addEventListener("keydown", onKeyDown)
      return () => window.removeEventListener("keydown", onKeyDown)
    }, [shortcut, toggle])

    const context = React.useMemo(
      () => ({ open, setOpen, toggle, isMobile, openMobile, setOpenMobile }),
      [open, setOpen, toggle, isMobile, openMobile],
    )

    return (
      <SidebarContext.Provider value={context}>
        <div ref={ref} data-sidebar-open={open} className={cn("flex h-full", className)} {...props}>
          {children}
        </div>
      </SidebarContext.Provider>
    )
  },
)
SidebarProvider.displayName = "SidebarProvider"

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Edge of the page the sidebar is on. */
  side?: "left" | "right"
  /** Closed, `icon` keeps a narrow rail, `offcanvas` hides all of it, and `none` never closes. */
  collapsible?: "icon" | "offcanvas" | "none"
  /** Title of the sheet on small screens, for screen readers. */
  mobileTitle?: string
}

/** Collapsed to icons: the parts below hide their text. Always false inside the mobile sheet. */
function useIconOnly() {
  const { open } = useSidebar()
  const neverCollapses = React.useContext(SidebarFullContext)
  return !open && !neverCollapses
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    {
      className,
      children,
      side = "left",
      collapsible = "icon",
      mobileTitle = "Navigation",
      ...props
    },
    ref,
  ) => {
    const { open: providerOpen, isMobile, openMobile, setOpenMobile } = useSidebar()

    if (isMobile) {
      return (
        <Sheet open={openMobile} onOpenChange={setOpenMobile}>
          <SheetContent side={side} size="sm" className="flex flex-col gap-0 p-0">
            <SheetHeader className="sr-only">
              <SheetTitle>{mobileTitle}</SheetTitle>
              <SheetDescription>Links to the other pages.</SheetDescription>
            </SheetHeader>
            <SidebarFullContext.Provider value={true}>
              <aside
                ref={ref}
                data-state="open"
                className={cn("flex min-h-0 flex-1 flex-col", className, "w-full border-0")}
                {...props}
              >
                {children}
              </aside>
            </SidebarFullContext.Provider>
          </SheetContent>
        </Sheet>
      )
    }

    const open = providerOpen || collapsible === "none"
    const hidden = !open && collapsible === "offcanvas"
    return (
      <SidebarFullContext.Provider value={collapsible !== "icon"}>
        <aside
          ref={ref}
          data-state={open ? "open" : "closed"}
          data-side={side}
          className={cn(
            "border-border bg-background flex h-full shrink-0 flex-col transition-all duration-200 motion-reduce:transition-none",
            side === "left" ? "border-r" : "border-l",
            open ? "w-60" : "w-16",
            className,
            // Hidden content must not take focus either.
            hidden && "invisible w-0 min-w-0 overflow-hidden border-0",
          )}
          {...props}
        >
          {children}
        </aside>
      </SidebarFullContext.Provider>
    )
  },
)
Sidebar.displayName = "Sidebar"

const SidebarHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-2 p-2", className)} {...props} />
  ),
)
SidebarHeader.displayName = "SidebarHeader"

const SidebarContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-2", className)}
      {...props}
    />
  ),
)
SidebarContent.displayName = "SidebarContent"

const SidebarFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-2 p-2", className)} {...props} />
  ),
)
SidebarFooter.displayName = "SidebarFooter"

const SidebarGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  ),
)
SidebarGroup.displayName = "SidebarGroup"

const SidebarGroupLabel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const iconOnly = useIconOnly()
    return (
      <div
        ref={ref}
        className={cn(
          "text-muted-foreground flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium transition-all duration-200",
          iconOnly && "sr-only",
          className,
        )}
        {...props}
      />
    )
  },
)
SidebarGroupLabel.displayName = "SidebarGroupLabel"

const SidebarGroupContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full", className)} {...props} />
  ),
)
SidebarGroupContent.displayName = "SidebarGroupContent"

const SidebarMenu = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn("flex w-full min-w-0 flex-col gap-1", className)} {...props} />
  ),
)
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = React.forwardRef<HTMLLIElement, React.HTMLAttributes<HTMLLIElement>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn("group/menu-item relative", className)} {...props} />
  ),
)
SidebarMenuItem.displayName = "SidebarMenuItem"

interface SidebarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean
  asChild?: boolean
  size?: "sm" | "default" | "lg"
  /** Name shown on hover while the sidebar is collapsed to icons. */
  tooltip?: string
}

const MENU_BUTTON_SIZES = {
  sm: "p-1.5 text-xs",
  default: "p-2 text-sm",
  lg: "p-3 text-sm",
} as const

const SidebarMenuButton = React.forwardRef<HTMLButtonElement, SidebarMenuButtonProps>(
  (
    { className, isActive, asChild = false, size = "default", tooltip, children, ...props },
    ref,
  ) => {
    const iconOnly = useIconOnly()
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        ref={ref}
        data-active={isActive}
        title={iconOnly ? tooltip : undefined}
        aria-current={isActive && asChild ? "page" : undefined}
        className={cn(
          "flex w-full items-center gap-2 overflow-hidden rounded-md text-left outline-none",
          "ring-offset-background transition-colors",
          "hover:bg-accent hover:text-accent-foreground",
          "focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          "data-[active=true]:bg-accent data-[active=true]:text-accent-foreground data-[active=true]:font-medium",
          "[&>svg]:size-4 [&>svg]:shrink-0",
          MENU_BUTTON_SIZES[size],
          // The text stays for screen readers and leaves no cut-off letters.
          iconOnly && "justify-center [&>svg~span]:sr-only",
          className,
        )}
        {...props}
      >
        {children}
      </Comp>
    )
  },
)
SidebarMenuButton.displayName = "SidebarMenuButton"

/** Count or short label at the end of a menu item. Hidden while collapsed to icons. */
const SidebarMenuBadge = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => {
    const iconOnly = useIconOnly()
    return (
      <span
        ref={ref}
        className={cn(
          "text-muted-foreground pointer-events-none absolute right-2 top-1/2 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums",
          iconOnly && "sr-only",
          className,
        )}
        {...props}
      />
    )
  },
)
SidebarMenuBadge.displayName = "SidebarMenuBadge"

/** Second level of links, on a line under their parent. Hidden while collapsed to icons. */
const SidebarMenuSub = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ className, ...props }, ref) => {
    const iconOnly = useIconOnly()
    return (
      <ul
        ref={ref}
        hidden={iconOnly}
        className={cn(
          "border-border ml-4 mt-1 min-w-0 flex-col gap-1 border-l pl-2",
          iconOnly ? "hidden" : "flex",
          className,
        )}
        {...props}
      />
    )
  },
)
SidebarMenuSub.displayName = "SidebarMenuSub"

const SidebarSeparator = React.forwardRef<
  React.ElementRef<typeof Separator>,
  React.ComponentPropsWithoutRef<typeof Separator>
>(({ className, ...props }, ref) => (
  <Separator ref={ref} className={cn("mx-2 w-auto", className)} {...props} />
))
SidebarSeparator.displayName = "SidebarSeparator"

const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof Button>
>(({ className, onClick, ...props }, ref) => {
  const { open, toggle, isMobile, openMobile } = useSidebar()
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      aria-expanded={isMobile ? openMobile : open}
      className={cn("h-7 w-7", className)}
      onClick={(e) => {
        onClick?.(e)
        toggle()
      }}
      {...props}
    >
      <PanelLeftIcon className="h-4 w-4" />
      <span className="sr-only">Toggle sidebar</span>
    </Button>
  )
})
SidebarTrigger.displayName = "SidebarTrigger"

export {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
