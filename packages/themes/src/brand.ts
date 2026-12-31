/** The colours that carry a brand, for one mode. Values are raw HSL, such as `"212 90% 42%"`. */
export interface ThemeBrand {
  primary: string
  primaryForeground: string
  /** Tinted fill for hover, selection and active navigation */
  accent: string
  accentForeground: string
}

/** The variables a brand colour sets, in one mode. */
export function brandVariables(brand: ThemeBrand): Record<string, string> {
  return {
    "--primary": brand.primary,
    "--primary-foreground": brand.primaryForeground,
    "--accent": brand.accent,
    "--accent-foreground": brand.accentForeground,
    "--ring": brand.primary,
    "--sidebar-primary": brand.primary,
    "--sidebar-primary-foreground": brand.primaryForeground,
    "--sidebar-accent": brand.accent,
    "--sidebar-accent-foreground": brand.accentForeground,
    "--sidebar-ring": brand.primary,
  }
}
