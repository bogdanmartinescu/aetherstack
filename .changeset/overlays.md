---
"@aetherstack/ui": minor
---

Dialogs, menus and other popups handle long content and gain options. Existing props keep working.

- `Dialog`, `AlertDialog`, `Sheet` and `Drawer` scroll when their content is taller than the screen instead of running off it. Menus do the same.
- `DialogContent`, `AlertDialogContent` and `SheetContent` take a `size`. `DialogContent` and `SheetContent` take `showCloseButton` and `closeLabel`.
- `Drawer` is styled for every `direction`, not only the bottom.
- `AlertDialogAction`, `DropdownMenuItem`, `ContextMenuItem` and `MenubarItem` take `variant="destructive"`.
- Submenus open outside their parent menu, so they are no longer cut off.
- `PopoverContent`, `HoverCardContent` and `TooltipContent` take `showArrow`. Long tooltips wrap at 320px.
- `Toaster` takes `position`, `duration` and `closeLabel`. `SonnerToaster` keeps its styles when you pass `toastOptions`.
