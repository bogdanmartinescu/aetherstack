# Tailwind CSS 3 and 4

`@aetherstack/ui`, `patterns` and `blocks` work with Tailwind CSS 3.4 and with Tailwind CSS 4.1 and later. Tailwind CSS 3 projects do not need to change anything.

## Tailwind CSS 4

Import the theme in your main stylesheet, after Tailwind. Leave out the packages you don't use:

```css
@import "tailwindcss";
@import "@aetherstack/ui/tailwind.css";
@import "@aetherstack/patterns/tailwind.css";
@import "@aetherstack/blocks/tailwind.css";
```

No `tailwind.config` file is needed. `ui/tailwind.css` holds the color variables, theme, animations and `dark` variant. Each file also tells Tailwind to scan its package for classes.

Override the variables after the imports, in the same format as before:

```css
:root {
  --primary: 221 83% 53%;
}
```

Dark mode follows a `dark` class on a parent element, as in the Tailwind CSS 3 config.

Ready-made light and dark themes are on the [Themes page](https://aether-ui.dev/themes/), and in `@aetherstack/themes` as `themePresets`.

### Components copied with the CLI

Copied components need the same theme. Install `@aetherstack/ui` and import `@aetherstack/ui/tailwind.css`, or copy [`tailwind.css`](../../packages/ui/src/styles/tailwind.css) into your project, remove its `@source` line and install `tailwindcss-animate`.

## Tailwind CSS 3

1. Install `tailwindcss-animate`.
2. Import the variables. This file already contains the `@tailwind` directives:

   ```css
   @import "@aetherstack/ui/globals.css";
   ```

3. Copy the theme from [this `tailwind.config.ts`](../../tooling/fixtures/next-app/tailwind.config.ts) and adjust the first `content` path for your project. Keep the `./node_modules/@aetherstack/*/dist/**/*.mjs` entry, because components render without styles when Tailwind doesn't scan it.

## Moving a project from 3 to 4

1. Run Tailwind's upgrade tool, `npx @tailwindcss/upgrade`, on a new branch.
2. Replace the `@aetherstack/ui/globals.css` import with the imports above. Importing both defines the variables twice.
3. Remove the Aether UI colors, radii, animations, `darkMode` and `tailwindcss-animate` from your old config. Delete the file if nothing else is left.
4. If you copied components with the CLI, copy `dialog`, `alert-dialog`, `button`, `combobox`, `multi-select`, `password-field`, `form-field` and `account-settings` again, or apply the same edits by hand. The older copies have these problems on Tailwind CSS 4:
   - Dialogs slide in from the wrong place.
   - The button's press effect does not animate.
   - The `combobox` and `multi-select` menus do not match the width of their trigger.
   - Fields sit too close to their labels.

### What looks different

- **Label spacing in your own forms.** Tailwind CSS 4 applies `space-y-*` as a bottom margin, which has no effect on inline elements such as `Label`. The gap in `<div className="space-y-2"><Label /><Input /></div>` disappears. Use `FormField`, or `className="grid gap-2"`.
- **Hover styles** apply only on devices that support hover, so a tap no longer triggers them.
- **Status colors.** The default green, amber, blue and red palettes changed slightly.
- **Small text.** Some text with a custom size, such as `Kbd` and the calendar's weekday row, is 1 to 3 pixels shorter.

The theme keeps the Tailwind CSS 3 values of `shadow-sm`, `backdrop-blur-sm`, the default border color and the pointer cursor on buttons. These also apply to your own markup.

### Class merging

`cn()` uses `tailwind-merge` 2, which knows the Tailwind CSS 3 class names. A class name that exists only in Tailwind CSS 4, such as `shadow-xs`, does not replace a component's `shadow-sm`. Both stay in the class list, and the one later in the stylesheet applies.

## How this is tested

- `tooling/scripts` checks that Tailwind CSS 4 generates every component class that Tailwind CSS 3 generates, and that the variables and themes match.
- `pnpm consumer-install` builds clean Next.js and Vite apps on both versions. See [supported versions](supported-versions.md).

Component source has to work with both versions:

- Write `w-[var(--name)]`, not `w-[--name]`.
- Use `[&>*+*]:mt-*` instead of `space-y-*` when a child is an inline element.
- List `translate`, `scale` and `rotate` next to `transform` in custom transitions.
