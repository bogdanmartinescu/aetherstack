import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { PAGINATION_SOURCE } from "@/lib/registry-source"

export default function PaginationPage() {
  return (
    <ComponentPage
      name="Pagination"
      description="Navigation controls for moving through multi-page content. Renders a semantic <nav> with <a> links — no JavaScript required for basic usage."
      features={[
        "Renders semantic <nav role='navigation'> and <a> elements",
        "PaginationLink marks the active page with aria-current='page'",
        "PaginationPrevious and PaginationNext have built-in aria-labels",
        "PaginationEllipsis is aria-hidden with a screen-reader-only label",
        "Unstyled <a> links — works with any router (href, Link, etc.)",
        "No JavaScript required — fully functional with plain href attributes",
      ]}
      preview={
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious compact href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                3
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">4</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">5</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext compact href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      }
      previewCode={`import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination"

export function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious compact href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">4</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">5</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext compact href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`}
      cliInstall={`npx @aetherstack/cli add pagination`}
      manualInstallCode={PAGINATION_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install lucide-react`,
          filename: "terminal",
        },
        {
          title: "Add the Button component (used for buttonVariants)",
          code: `npx @aetherstack/cli add button`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Basic",
          description: "5 pages with the current page highlighted using isActive.",
          preview: (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious compact href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">2</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive>
                    3
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">4</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">5</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext compact href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          ),
          code: `<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="/posts?page=2" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=1">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=2">2</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=3" isActive>3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=4">4</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=5">5</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="/posts?page=4" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
        },
        {
          title: "With ellipsis",
          description:
            "Use PaginationEllipsis to indicate hidden page ranges for large page counts.",
          preview: (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious compact href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">8</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive>
                    9
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">10</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">24</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext compact href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          ),
          code: `<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="/posts?page=8" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=1">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=8">8</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=9" isActive>9</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=10">10</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="/posts?page=24">24</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="/posts?page=10" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
        },
      ]}
      props={[
        {
          name: "asChild",
          type: "boolean",
          default: "false",
          description: "Renders your router's link instead, passed as the only child.",
        },
        {
          name: "onClick",
          type: "(event) => void",
          description: "Without href, the item is a button that works from the keyboard.",
        },

        {
          name: "isActive",
          type: "boolean",
          default: "false",
          description:
            "Marks this link as the current page — applies outline style and sets aria-current='page'.",
        },
        {
          name: "isDisabled",
          type: "boolean",
          default: "false",
          description:
            "Renders the link inert (no href, aria-disabled, removed from tab order) — e.g. Previous on the first page.",
        },
        {
          name: "size",
          type: '"default" | "sm" | "lg" | "icon"',
          default: '"icon"',
          description:
            'Button size. PaginationPrevious and PaginationNext default to "default" so their labels fit.',
        },
        {
          name: "href",
          type: "string",
          description: "The URL this pagination link points to.",
        },
      ]}
      propGroups={[
        {
          title: "PaginationPrevious / PaginationNext",
          props: [
            {
              name: "label",
              type: "string",
              default: '"Previous" / "Next"',
              description: "Visible text, for other languages.",
            },
            {
              name: "compact",
              type: "boolean",
              default: "false",
              description: "Shows only the arrow on small screens.",
            },

            {
              name: "href",
              type: "string",
              description: "URL for the previous or next page.",
            },
            {
              name: "className",
              type: "string",
              description: "Additional class names merged onto the link.",
            },
          ],
        },
        {
          title: "PaginationEllipsis",
          props: [
            {
              name: "className",
              type: "string",
              description: "Additional class names for the ellipsis span.",
            },
          ],
        },
      ]}
      a11yNotes={[
        "Wrapped in <nav role='navigation' aria-label='pagination'> for screen reader landmark navigation.",
        "Active page link has aria-current='page' — screen readers announce it as the current page.",
        "PaginationPrevious has aria-label='Go to previous page'; PaginationNext has 'Go to next page'.",
        "PaginationEllipsis is aria-hidden with a visually hidden 'More pages' span for screen readers.",
        "Use real href values — not # — so keyboard users and screen readers can navigate correctly.",
      ]}
    />
  )
}
