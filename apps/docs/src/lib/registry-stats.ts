/**
 * Build-time component count stats sourced from the canonical registry
 * manifest at registry/public/registry.json. The introduction page reads
 * these so the numbers it displays can never drift from the registry truth.
 *
 * Imported as a JSON module so Next.js inlines the contents at build time.
 */
import type { CatalogGroup } from "@/components/catalog"
import { nav } from "./docs-nav"
import registry from "../../../../registry/public/registry.json"

interface RegistryItem {
  name: string
  type: string
  title: string
  description: string
}

const items = (registry as { items: RegistryItem[] }).items

export const REGISTRY_BLOCKS: readonly Pick<RegistryItem, "name" | "title">[] = items
  .filter((i) => i.type === "registry:block")
  .map(({ name, title }) => ({ name, title }))

export const REGISTRY_STATS = {
  primitives: items.filter((i) => i.type === "registry:ui").length,
  patterns: items.filter((i) => i.type === "registry:pattern").length,
  blocks: items.filter((i) => i.type === "registry:block").length,
  total: items.length,
} as const

/** Index-page cards for one of the AI sidebar groups, described by the registry. */
export function aiCatalogGroup(group: "AI Primitives" | "AI Patterns" | "AI Blocks"): CatalogGroup {
  const links = nav.find((g) => g.group === group)?.items ?? []
  return {
    category: group,
    items: links.map(({ label, href }) => ({
      name: label,
      href,
      description: items.find((i) => i.name === href.split("/").at(-1))?.description ?? "",
    })),
  }
}
