import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Badge,
  Button,
  TableEmpty,
} from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { TABLE_SOURCE } from "@/lib/registry-source"

const users = [
  { name: "Alice Chen", email: "alice@acme.com", role: "Admin", status: "Active" },
  { name: "Bob Marsh", email: "bob@acme.com", role: "Editor", status: "Active" },
  { name: "Carla Voss", email: "carla@acme.com", role: "Viewer", status: "Inactive" },
  { name: "Dave Yu", email: "dave@acme.com", role: "Editor", status: "Active" },
]

export default function TablePage() {
  return (
    <ComponentPage
      name="Table"
      description="A semantic HTML table with consistent Aether UI styling. Composed of eight sub-components that map directly to HTML table elements: Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, and TableCaption."
      features={[
        "Wraps in an overflow-auto container for horizontal scrolling on small screens",
        "Hover and selected row states",
        "TableFooter for summary rows",
        "TableCaption for screen reader context",
        "All sub-components forward refs",
      ]}
      preview={
        <div className="w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.slice(0, 3).map((u) => (
                <TableRow key={u.name}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>
                    <Badge variant={u.status === "Active" ? "default" : "secondary"}>
                      {u.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      }
      previewCode={`import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const users = [
  { name: "Alice Chen", role: "Admin", status: "Active" },
  { name: "Bob Marsh", role: "Editor", status: "Active" },
  { name: "Carla Voss", role: "Viewer", status: "Inactive" },
]

export function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.name}>
            <TableCell className="font-medium">{user.name}</TableCell>
            <TableCell>{user.role}</TableCell>
            <TableCell>
              <Badge variant={user.status === "Active" ? "default" : "secondary"}>
                {user.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}`}
      cliInstall={`npx @aetherstack/cli add table`}
      manualInstallCode={TABLE_SOURCE}
      examples={[
        {
          title: "Full table with footer",
          description: "Use TableFooter for summary rows like totals.",
          preview: (
            <Table>
              <TableCaption>Team member list</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-40">Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.name}>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell className="text-muted-foreground">{u.email}</TableCell>
                    <TableCell>{u.role}</TableCell>
                    <TableCell className="text-muted-foreground text-right">Jan 2025</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={3}>Total</TableCell>
                  <TableCell className="text-right">{users.length} members</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          ),
          code: `<Table>
  <TableCaption>Team member list</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Role</TableHead>
      <TableHead className="text-right">Joined</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {users.map((user) => (
      <TableRow key={user.name}>
        <TableCell className="font-medium">{user.name}</TableCell>
        <TableCell>{user.email}</TableCell>
        <TableCell>{user.role}</TableCell>
        <TableCell className="text-right">{user.joined}</TableCell>
      </TableRow>
    ))}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={3}>Total</TableCell>
      <TableCell className="text-right">{users.length} members</TableCell>
    </TableRow>
  </TableFooter>
</Table>`,
        },
        {
          title: "With row actions",
          description: "Add an actions column with inline buttons.",
          preview: (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.slice(0, 3).map((u) => (
                  <TableRow key={u.name}>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell>{u.role}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ),
          code: `<TableRow key={user.name}>
  <TableCell>{user.name}</TableCell>
  <TableCell>{user.role}</TableCell>
  <TableCell className="text-right">
    <Button variant="ghost" size="sm">Edit</Button>
    <Button variant="ghost" size="sm" className="text-destructive">Delete</Button>
  </TableCell>
</TableRow>`,
        },
        {
          title: "Compact with a sticky header",
          description: "Give the container a height, and the header stays while the rows scroll.",
          preview: (
            <div className="border-border w-full overflow-hidden rounded-lg border">
              <Table density="compact" striped stickyHeader containerClassName="max-h-48">
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.from({ length: 12 }, (_, index) => (
                    <TableRow key={index}>
                      <TableCell>#{1042 - index}</TableCell>
                      <TableCell className="text-right tabular-nums">${(index + 3) * 12}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ),
          code: `<div className="border-border w-full overflow-hidden rounded-lg border">
  <Table density="compact" striped stickyHeader containerClassName="max-h-48">
    <TableHeader>
      <TableRow>
        <TableHead>Order</TableHead>
        <TableHead className="text-right">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {Array.from({ length: 12 }, (_, index) => (
        <TableRow key={index}>
          <TableCell>#{1042 - index}</TableCell>
          <TableCell className="text-right tabular-nums">\${(index + 3) * 12}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</div>`,
        },
        {
          title: "Empty",
          description: "",
          preview: (
            <div className="border-border w-full overflow-hidden rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableEmpty colSpan={2}>No orders yet</TableEmpty>
                </TableBody>
              </Table>
            </div>
          ),
          code: `<div className="border-border w-full overflow-hidden rounded-lg border">
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Order</TableHead>
        <TableHead className="text-right">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableEmpty colSpan={2}>No orders yet</TableEmpty>
    </TableBody>
  </Table>
</div>`,
        },
      ]}
      props={[]}
      propGroups={[
        {
          title: "Table",
          props: [
            {
              name: "density",
              type: '"compact" | "default" | "comfortable"',
              default: '"default"',
              description: "Height of the rows.",
            },
            {
              name: "striped",
              type: "boolean",
              default: "false",
              description: "Shades every second row.",
            },
            {
              name: "stickyHeader",
              type: "boolean",
              default: "false",
              description: "Keeps the header in view while the rows scroll.",
            },
            {
              name: "containerClassName",
              type: "string",
              description: "Classes for the element that scrolls, such as a height.",
            },

            {
              name: "className",
              type: "string",
              description:
                "Applied to the inner <table> element. The outer wrapper is always w-full overflow-auto.",
            },
            {
              name: "...props",
              type: "React.HTMLAttributes<HTMLTableElement>",
              description: "All standard HTML table attributes.",
            },
          ],
        },
        {
          title: "TableRow",
          props: [
            {
              name: "data-[state=selected]",
              type: "—",
              description: "Add data-state='selected' to highlight a selected row.",
            },
            { name: "className", type: "string", description: "Additional classes." },
          ],
        },
        {
          title: "TableHead",
          props: [
            {
              name: "className",
              type: "string",
              description:
                "Applied to <th>. Defaults to h-12 px-4 text-left align-middle font-medium text-muted-foreground.",
            },
          ],
        },
        {
          title: "TableCell",
          props: [
            {
              name: "colSpan",
              type: "number",
              description: "Spans multiple columns (for footer totals, etc.).",
            },
            {
              name: "className",
              type: "string",
              description: "Applied to <td>. Defaults to p-4 align-middle.",
            },
          ],
        },
        {
          title: "TableCaption",
          props: [
            {
              name: "className",
              type: "string",
              description: "Applied to <caption>. Defaults to mt-4 text-sm text-muted-foreground.",
            },
          ],
        },
      ]}
      a11yNotes={[
        "Use TableCaption to provide a text description of the table — screen readers announce it before reading the table content.",
        "Use TableHead (<th>) for column headers — this creates the correct ARIA column header semantics.",
        "For row headers (first column), add scope='row' to TableCell elements.",
        "Use aria-sort on TableHead elements for sortable columns.",
      ]}
    />
  )
}
