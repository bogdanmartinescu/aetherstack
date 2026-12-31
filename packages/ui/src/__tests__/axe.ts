import axe from "axe-core"

/**
 * Accessibility problems axe finds in what is on screen, one readable line each.
 *
 * Off: colour contrast, which needs a real layout engine, and the rules about a whole page,
 * which do not apply to a component rendered on its own.
 */
export async function findA11yProblems(root: Element = document.body): Promise<string[]> {
  const { violations } = await axe.run(root, {
    resultTypes: ["violations"],
    rules: {
      "color-contrast": { enabled: false },
      region: { enabled: false },
      "heading-order": { enabled: false },
      "page-has-heading-one": { enabled: false },
      "landmark-one-main": { enabled: false },
    },
  })
  return violations.flatMap((violation) =>
    violation.nodes.map((node) => `${violation.id}: ${node.html.slice(0, 160)}`),
  )
}
