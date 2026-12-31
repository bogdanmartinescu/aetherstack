# Supported versions

The workspace packages (`@aetherstack/ui`, `patterns`, `blocks` and `icons`) support React 18 and React 19, with Tailwind CSS 3.4 or 4.1 and later.

`pnpm consumer-install` packs `utils`, `icons`, `ui`, `patterns` and `blocks`, then installs them with npm into a clean app for each row below. CI runs it on every pull request. The rows are defined in `FIXTURE_VARIANTS` in [`tooling/scripts/src/consumer-install.ts`](../../tooling/scripts/src/consumer-install.ts).

| Framework              | React | Checks                                                                  |
| ---------------------- | ----- | ----------------------------------------------------------------------- |
| Next.js 14 (webpack)   | 18.3  | Production build and prerender of a Server Component page               |
| Next.js 16 (Turbopack) | 19    | Production build and prerender of a Server Component page               |
| Vite 5                 | 18.3  | Type check, production build, dialog, tabs and switch interaction tests |
| Vite 8                 | 19    | Type check, production build, dialog, tabs and switch interaction tests |

The React 18 rows use Tailwind CSS 3.4 and the React 19 rows use Tailwind CSS 4. Every row checks that the built CSS contains the component styles. See the [Tailwind CSS 4 guide](tailwind-4.md) for setup. The repository's own apps and component tests run on React 18 and Tailwind CSS 3.4.

## Server Components

Packages can be imported directly from a Server Component. Files built from `"use client"` sources carry that directive, and the rest, such as `Button`, `Badge` and `Card`, also render on the server. Helpers such as `buttonVariants()` can be called on the server only when their component's source has no `"use client"` directive.

The consumer fixtures pack compiled `@aetherstack/icons`. The published 0.0.1 version still needs `transpilePackages` in Next.js. The matrix installs it everywhere but renders it only in the Vite apps.

## Not supported

- React 17 and earlier.
- Next.js 13 and earlier, and Next.js 14 with React 19. They are not tested.
- `react-resizable-panels` 4.16 and later with React 18 on webpack. Those releases import `Activity`, which React 18 does not export, so the build fails. `@aetherstack/ui` stays below 4.16. Projects that copy `resizable` with the CLI should install `react-resizable-panels@4.15` when they use React 18.
