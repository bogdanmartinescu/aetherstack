export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./components/accordion"
export type { AccordionProps, AccordionTriggerProps } from "./components/accordion"

export {
  Alert,
  AlertTitle,
  AlertDescription,
  alertVariants,
  AlertActions,
} from "./components/alert"
export type { AlertProps } from "./components/alert"

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "./components/alert-dialog"
export type { AlertDialogContentProps, AlertDialogActionProps } from "./components/alert-dialog"

export { Collapsible, CollapsibleTrigger, CollapsibleContent } from "./components/collapsible"
export type { CollapsibleContentProps } from "./components/collapsible"

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerHandle,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "./components/drawer"

export { Kbd, KbdGroup } from "./components/kbd"
export type { KbdProps } from "./components/kbd"

export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
  PopoverClose,
} from "./components/popover"
export type { PopoverContentProps } from "./components/popover"

export { Spinner, spinnerVariants } from "./components/spinner"
export type { SpinnerProps } from "./components/spinner"

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from "./components/avatar"
export type { AvatarProps, AvatarGroupProps, AvatarSize } from "./components/avatar"

export { Badge, badgeVariants } from "./components/badge"
export type { BadgeProps } from "./components/badge"

export { Calendar } from "./components/calendar"
export type { CalendarProps } from "./components/calendar"

export {
  Combobox,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxInput,
  ComboboxList,
  ComboboxEmpty,
  ComboboxLoading,
  ComboboxSeparator,
  ComboboxGroup,
  ComboboxItem,
} from "./components/combobox"
export type { ComboboxContentProps } from "./components/combobox"

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuRadioGroup,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
} from "./components/context-menu"

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuRadioGroup,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "./components/dropdown-menu"

export { HoverCard, HoverCardTrigger, HoverCardContent } from "./components/hover-card"
export type { HoverCardContentProps } from "./components/hover-card"

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  getPaginationRange,
} from "./components/pagination"
export type { PaginationLinkProps, PaginationStepProps } from "./components/pagination"

export { Progress, ProgressRing } from "./components/progress"
export type { ProgressRingProps, ProgressProps, ProgressVariant } from "./components/progress"

export { ScrollArea, ScrollBar } from "./components/scroll-area"
export type { ScrollAreaProps } from "./components/scroll-area"

export { Separator } from "./components/separator"
export type { SeparatorProps } from "./components/separator"

export { Slider } from "./components/slider"
export type { SliderProps, SliderMark } from "./components/slider"

export {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
  Toaster,
  toastVariants,
  useToast,
  toast,
  VARIANT_ICONS,
} from "./components/toast"
export type {
  ToastProps,
  ToastActionElement,
  ToasterProps,
  ToastPosition,
} from "./components/toast"

export { Toggle, toggleVariants } from "./components/toggle"
export { ToggleGroup, ToggleGroupItem } from "./components/toggle-group"
export { VisuallyHidden } from "./components/visually-hidden"

export { Button, buttonVariants } from "./components/button"
export type { ButtonProps } from "./components/button"

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "./components/card"
export type { CardProps } from "./components/card"

export { Checkbox } from "./components/checkbox"
export type { CheckboxProps } from "./components/checkbox"

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "./components/dialog"
export type { DialogContentProps } from "./components/dialog"

export { Input } from "./components/input"
export type { InputProps } from "./components/input"

export { Label } from "./components/label"
export type { LabelProps } from "./components/label"

export { RadioGroup, RadioGroupItem } from "./components/radio-group"
export type { RadioGroupItemProps } from "./components/radio-group"

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from "./components/select"
export type { SelectTriggerProps, SelectItemProps } from "./components/select"

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "./components/sheet"
export type { SheetContentProps } from "./components/sheet"

export { Skeleton, SkeletonText } from "./components/skeleton"
export type { SkeletonProps, SkeletonTextProps } from "./components/skeleton"

export { Switch } from "./components/switch"
export type { SwitchProps } from "./components/switch"

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  TableEmpty,
} from "./components/table"
export type { TableProps, TableEmptyProps } from "./components/table"

export { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/tabs"
export type { TabsListProps } from "./components/tabs"

export { Textarea } from "./components/textarea"
export type { TextareaProps } from "./components/textarea"

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "./components/tooltip"
export type { TooltipContentProps } from "./components/tooltip"

// Phase 7.5 additions
export { AspectRatio } from "./components/aspect-ratio"

export { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from "./components/button-group"
export type { ButtonGroupProps, ButtonGroupTextProps } from "./components/button-group"

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
  CarouselDots,
} from "./components/carousel"
export type { CarouselApi, CarouselDotsProps } from "./components/carousel"

export {
  BarChart,
  LineChart,
  AreaChart,
  PieChart,
  DonutChart,
  Sparkline,
  HorizontalBarChart,
  DistributionChart,
  RangeChart,
  WaterfallChart,
  ChartContainer,
} from "./components/chart"
export type {
  ChartProps,
  ChartSeries,
  PieChartProps,
  BarChartProps,
  LineChartProps,
  AreaChartProps,
  DonutChartProps,
  CompactChartProps,
  RangeChartProps,
  SparklineProps,
} from "./components/chart"

export { DatePicker } from "./components/date-picker"
export type { DatePickerProps } from "./components/date-picker"

export { InputGroup, InputGroupAddon, InputGroupText } from "./components/input-group"
export type { InputGroupProps, InputGroupAddonProps } from "./components/input-group"

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "./components/input-otp"

export {
  Menubar,
  MenubarMenu,
  MenubarGroup,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarSub,
  MenubarShortcut,
} from "./components/menubar"

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from "./components/navigation-menu"

export { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "./components/resizable"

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
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
  SidebarMenuBadge,
  SidebarMenuSub,
} from "./components/sidebar"
export type { SidebarProps } from "./components/sidebar"

export { Toaster as SonnerToaster, toast as sonnerToast } from "./components/sonner"

export { StatusDot } from "./components/status-dot"
export type { StatusDotProps, StatusDotStatus } from "./components/status-dot"

export { Tag, TagGroup } from "./components/tag"
export type { TagProps, TagGroupProps, TagItem, TagVariant } from "./components/tag"

export { PriorityBars } from "./components/priority-bars"
export type { PriorityBarsProps, PriorityBarsPriority } from "./components/priority-bars"

export { SegmentedControl } from "./components/segmented-control"
export type { SegmentedControlProps, SegmentedOption } from "./components/segmented-control"

export { SocialButton, SOCIAL_PROVIDERS } from "./components/social-button"
export type { SocialButtonProps, SocialProvider } from "./components/social-button"

export { PasswordField } from "./components/password-field"
export type { PasswordFieldProps } from "./components/password-field"

export {
  PasswordStrength,
  scorePassword,
  checkPassword,
  generatePassword,
} from "./components/password-strength"
export type { PasswordStrengthProps, PasswordCheckResult } from "./components/password-strength"

export { AnimatedNumber } from "./components/animated-number"
export type { AnimatedNumberProps } from "./components/animated-number"

export { UptimeBar } from "./components/uptime-bar"
export type { UptimeBarProps, UptimeDay, UptimeStatus } from "./components/uptime-bar"

export { Heatmap } from "./components/heatmap"
export type { HeatmapProps } from "./components/heatmap"

export { FloatingDock } from "./components/floating-dock"
export type { FloatingDockProps, FloatingDockCorner } from "./components/floating-dock"

export { TimelineScrubber } from "./components/timeline-scrubber"
export type { TimelineScrubberProps } from "./components/timeline-scrubber"

export { TimeSlots } from "./components/time-slots"
export type { TimeSlotsProps, TimeSlot } from "./components/time-slots"

// AI-native UI primitives (Phase 7.5 Track D)
export * from "./components/ai"

export { Autocomplete } from "./components/autocomplete"
export type {
  AutocompleteLabels,
  AutocompleteOption,
  AutocompleteProps,
} from "./components/autocomplete"

export { NumberInput } from "./components/number-input"
export type { NumberInputProps } from "./components/number-input"

export { TimePicker } from "./components/time-picker"
export type { TimePickerLabels, TimePickerProps } from "./components/time-picker"

export {
  DescriptionItem,
  DescriptionList,
  descriptionListVariants,
} from "./components/description-list"
export type { DescriptionItemProps, DescriptionListProps } from "./components/description-list"

export { Tree } from "./components/tree"
export type { TreeNode, TreeProps } from "./components/tree"
